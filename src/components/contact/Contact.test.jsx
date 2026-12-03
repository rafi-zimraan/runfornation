import React, { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Contact from "./Contact";
import Tickets from "../tickets/Tickets";

// PAYMENT diganti per test: null (rekening belum pasti) atau rekening uji,
// supaya kedua tampilan tetap teruji apa pun isi config.
const payment = vi.hoisted(() => ({ value: null }));
vi.mock("../../config/event", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    get PAYMENT() {
      return payment.value;
    },
  };
});

const Page = (props) => {
  const [paket, setPaket] = useState("single");
  return (
    <>
      <Tickets onSelect={setPaket} />
      <Contact
        paket={paket}
        onPaketChange={setPaket}
        endpoint="https://script.example/exec"
        isOpen
        isPreview={false}
        {...props}
      />
    </>
  );
};

const reply = (data) => Promise.resolve({ json: () => Promise.resolve(data) });
const sentBody = (call) => JSON.parse(fetch.mock.calls[call][1].body);
const submitButton = () => screen.queryByRole("button", { name: "Kirim Pendaftaran" });
const submit = () => userEvent.click(submitButton());

const fillPeserta = async (group, nama) => {
  await userEvent.type(group.getByLabelText("Nama lengkap"), nama);
  await userEvent.selectOptions(group.getByLabelText("Kategori"), "Putri");
  await userEvent.type(group.getByLabelText("Usia"), "27");
  await userEvent.selectOptions(group.getByLabelText("Ukuran jersey"), "L");
};

const fillKontak = async () => {
  await userEvent.type(screen.getByLabelText("Nomor WhatsApp"), "+62 812-3456-7890");
  await userEvent.type(screen.getByLabelText("Nama kontak darurat"), "Budi Uji");
  await userEvent.type(screen.getByLabelText("Nomor kontak darurat"), "081298765432");
  await userEvent.click(screen.getByRole("checkbox"));
};

beforeEach(() => {
  payment.value = null;
  Element.prototype.scrollIntoView = vi.fn(); // tidak ada di jsdom
  vi.stubGlobal("fetch", vi.fn());
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Kapan form tampil", () => {
  it("di website tanpa endpoint: form disembunyikan, peserta diarahkan ke WhatsApp", () => {
    render(<Page endpoint="" />);
    expect(submitButton()).toBeNull();
    expect(screen.getByRole("link", { name: "Pendaftaran Mandiri" }).href).toContain(
      "wa.me/6285393669366"
    );
  });

  it("di npm run dev tanpa endpoint: form tampil dengan peringatan belum tersambung", () => {
    render(<Page endpoint="" isPreview />);
    expect(submitButton()).toBeInTheDocument();
    expect(screen.getByText(/belum tersambung ke Spreadsheet/)).toBeInTheDocument();
  });

  it("saat pendaftaran ditutup: form tidak tampil walau endpoint ada", () => {
    render(<Page isOpen={false} isPreview />);
    expect(screen.getByText("Pendaftaran ditutup")).toBeInTheDocument();
    expect(submitButton()).toBeNull();
  });
});

describe("Mengisi dan mengirim", () => {
  it("form kosong tidak dikirim dan fokus pindah ke kolom pertama yang salah", async () => {
    render(<Page />);
    await submit();
    expect(fetch).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Nama lengkap")).toHaveFocus();
  });

  it("memilih kartu Couple mengisi paket di form dan mengirim dua peserta", async () => {
    fetch.mockReturnValue(reply({ ok: true }));
    render(<Page />);
    await userEvent.click(screen.getByRole("link", { name: /Couple/ }));
    expect(screen.getByRole("radio", { name: /Couple/ })).toBeChecked();

    await fillPeserta(within(screen.getByRole("group", { name: "Peserta 1" })), "Ani Uji");
    await fillPeserta(within(screen.getByRole("group", { name: "Peserta 2" })), "Siti Uji");
    await fillKontak();
    await submit();

    const body = sentBody(0);
    expect(body).toMatchObject({ paket: "couple", whatsapp: "081234567890", setuju: true });
    expect(body.peserta.map((p) => p.nama)).toEqual(["Ani Uji", "Siti Uji"]);
    expect(await screen.findByText(body.kode)).toBeInTheDocument();
    expect(within(screen.getByRole("status")).getByText("Rp310.000")).toBeInTheDocument();
  }, 15000);

  it("tanpa rekening: peserta diminta menanyakan pembayaran. Dengan rekening: nomornya tampil", async () => {
    fetch.mockReturnValue(reply({ ok: true }));
    render(<Page />);
    await fillPeserta(screen, "Ani Uji");
    await fillKontak();
    await submit();
    expect(await screen.findByRole("link", { name: "Minta Info Pembayaran" })).toBeInTheDocument();

    // "Daftarkan peserta lain" mengembalikan form kosong.
    await userEvent.click(screen.getByRole("button", { name: "Daftarkan peserta lain" }));
    expect(screen.getByLabelText("Nama lengkap")).toHaveValue("");

    payment.value = { bank: "BANK UJI", rekening: "000111222", atasNama: "Panitia Uji" };
    await fillPeserta(screen, "Siti Uji");
    await fillKontak();
    await submit();
    expect(await screen.findByText(/BANK UJI 000111222/)).toHaveTextContent("a.n. Panitia Uji");
    const link = screen.getByRole("link", { name: "Kirim Bukti Transfer" });
    expect(decodeURIComponent(link.href)).toContain(`Kode: ${sentBody(1).kode}`);
    expect(sentBody(1).kode).not.toBe(sentBody(0).kode);
  }, 15000);

  it("koneksi putus: isian tetap ada, kirim ulang memakai kode yang sama", async () => {
    fetch.mockRejectedValueOnce(new Error("offline")).mockReturnValueOnce(reply({ ok: true }));
    render(<Page />);
    await fillPeserta(screen, "Ani Uji");
    await fillKontak();

    await submit();
    expect(await screen.findByRole("alert")).toHaveTextContent("Periksa koneksi internet");
    expect(screen.getByLabelText("Nama lengkap")).toHaveValue("Ani Uji");

    await submit();
    expect(await screen.findByText("Data kamu sudah kami terima")).toBeInTheDocument();
    expect(sentBody(1).kode).toBe(sentBody(0).kode);
  }, 15000);

  it("ditolak server: alasannya ditampilkan, dan data yang diperbaiki mendapat kode baru", async () => {
    fetch.mockReturnValueOnce(reply({ ok: false, error: "Ukuran jersey tidak tersedia." }));
    fetch.mockReturnValueOnce(reply({ ok: true }));
    render(<Page />);
    await fillPeserta(screen, "Ani Uji");
    await fillKontak();

    await submit();
    expect(await screen.findByRole("alert")).toHaveTextContent("Ukuran jersey tidak tersedia.");
    expect(screen.queryByText("Data kamu sudah kami terima")).toBeNull();

    await userEvent.selectOptions(screen.getByLabelText("Ukuran jersey"), "XL");
    await submit();
    expect(await screen.findByText("Data kamu sudah kami terima")).toBeInTheDocument();
    expect(sentBody(1).kode).not.toBe(sentBody(0).kode);
  }, 15000);
});
