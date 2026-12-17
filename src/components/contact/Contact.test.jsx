import React, { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Contact from "./Contact";
import Tickets from "../tickets/Tickets";

// PAYMENT diganti per test: null (rekening belum pasti) atau rekening uji,
// supaya kedua tampilan tetap teruji apa pun isi config.
const payment = vi.hoisted(() => ({ value: null }));
// Link grup WhatsApp peserta: kosong (grup belum dibuat) atau link uji.
const group = vi.hoisted(() => ({ url: "" }));
vi.mock("../../config/event", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    get PAYMENT() {
      return payment.value;
    },
    get PARTICIPANT_GROUP_URL() {
      return group.url;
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

let user;
const reply = (data) => Promise.resolve({ json: () => Promise.resolve(data) });
const sentBody = (call) => JSON.parse(fetch.mock.calls[call][1].body);
const field = (name) => screen.getByRole("textbox", { name });
const next = () => user.click(screen.getByRole("button", { name: "Berikutnya" }));
const back = () => user.click(screen.getByRole("button", { name: "Kembali" }));
const send = () => user.click(screen.getByRole("button", { name: "Kirim Pendaftaran" }));
const formShown = () => screen.queryByRole("button", { name: "Berikutnya" });

/** Tanpa `lahir` = peserta ke-2 dan seterusnya, yang tidak dimintai tanggal lahir. */
const fillPeserta = async ({ nama, lahir, gender = "Perempuan", ukuran = "L", lengan = "Pendek" }) => {
  await user.type(field("Nama lengkap"), nama);
  if (lahir) await user.type(field("Tanggal lahir"), lahir);
  await user.click(screen.getByRole("radio", { name: gender }));
  await user.click(screen.getByRole("radio", { name: ukuran }));
  await user.click(screen.getByRole("radio", { name: lengan }));
};

const fillKontak = async () => {
  await user.type(field("Nomor WhatsApp"), "+62 812-3456-7890");
  await user.type(field("Email"), "ani@contoh.id");
  await user.type(field("Alamat domisili"), "Jl. Uji No. 1, Pontianak");
  await user.type(field("Nama kontak darurat"), "Budi Uji");
  await user.type(field("Nomor WhatsApp kontak darurat"), "081298765432");
  await user.type(field("Hubungan dengan kontak darurat"), "Suami");
};

const uploadBukti = async (name = "bukti.png") => {
  await user.upload(document.getElementById("bukti"), new File(["isi bukti"], name, { type: "image/png" }));
  await screen.findByText(name); // FileReader bekerja async
};

/** Dari awal sampai bagian Pembayaran (paket Single). */
const toPayment = async () => {
  await next();
  await fillPeserta({ nama: "Ani Uji", lahir: "17081995" });
  await next();
  await fillKontak();
  await next();
};

const agree = async () => {
  await user.click(screen.getByRole("checkbox", { name: /kondisi sehat/ }));
  await user.click(screen.getByRole("checkbox", { name: /setuju panitia memakainya/ }));
};

/** Paket Single sampai halaman periksa, lalu centang pernyataan. */
const completeSingle = async (nama = "Ani Uji") => {
  await next();
  await fillPeserta({ nama, lahir: "17081995" });
  await next();
  await fillKontak();
  await next();
  await uploadBukti();
  await next();
  await agree();
};

beforeEach(() => {
  payment.value = null;
  group.url = "";
  user = userEvent.setup();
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
    expect(formShown()).toBeNull();
    expect(screen.getByRole("link", { name: "Pendaftaran Mandiri" }).href).toContain(
      "wa.me/6285393669366"
    );
  });

  it("di npm run dev tanpa endpoint: form tetap tampil untuk ditinjau, tanpa kotak peringatan", () => {
    render(<Page endpoint="" isPreview />);
    expect(formShown()).toBeInTheDocument();
    expect(screen.queryByText(/belum tersambung ke Spreadsheet/)).toBeNull();
  });

  it("saat pendaftaran ditutup: form tidak tampil walau endpoint ada, pesan top up tampil", () => {
    render(<Page isOpen={false} isPreview />);
    expect(screen.getByText("Belum bisa mendaftar")).toBeInTheDocument();
    expect(
      screen.getByText(/Top up dulu, pendaftaran belum bisa dibuka\./)
    ).toBeInTheDocument();
    expect(formShown()).toBeNull();
  });
});

describe("Bagian demi bagian", () => {
  it("bagian peserta yang kosong tidak bisa dilewati, fokus pindah ke kolom pertama yang salah", async () => {
    render(<Page />);
    await next();
    expect(screen.getByText("Bagian 2 dari 5")).toBeInTheDocument();
    await next();
    expect(field("Nama lengkap")).toHaveFocus();
    expect(screen.getByText("Isi tanggal lahir, contoh 07-08-1995.")).toBeInTheDocument();
    expect(screen.getByText("Pilih ukuran jersey.")).toBeInTheDocument();
    expect(screen.getByText("Bagian 2 dari 5")).toBeInTheDocument();
  });

  it("pilihan ukuran mengikuti poster size chart: dewasa unisex & anak-anak, dengan lebar × panjang", async () => {
    render(<Page />);
    await next();
    expect(screen.getByText("Dewasa Unisex")).toBeInTheDocument();
    expect(screen.getByText("Ukuran Anak-anak")).toBeInTheDocument();
    const sizes = ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "S KIDS", "M KIDS", "L KIDS", "XL KIDS"];
    sizes.forEach((name) => expect(screen.getByRole("radio", { name })).toBeInTheDocument());
    expect(screen.getByRole("radio", { name: "XL KIDS" })).toHaveAccessibleDescription("Lebar 44 cm, panjang 58 cm");
    expect(screen.getByText(/Satuan: cm \| Toleransi ukuran ±2 cm/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Lihat poster size chart" })).toHaveAttribute("target", "_blank");
  });

  it("tidak ada pertanyaan NIK; tanggal lahir dirapikan dan usia saat lomba langsung tampil", async () => {
    render(<Page />);
    await next();
    expect(screen.queryByRole("textbox", { name: "NIK" })).toBeNull();
    expect(screen.queryByText(/NIK/)).toBeNull();

    await user.type(field("Tanggal lahir"), "7-8-1995");
    expect(field("Tanggal lahir")).toHaveValue("07-08-1995");
    expect(screen.getByText("Usia saat lomba: 31 tahun")).toBeInTheDocument();

    await user.clear(field("Tanggal lahir"));
    await user.type(field("Tanggal lahir"), "30021995");
    expect(field("Tanggal lahir")).toHaveValue("30-02-1995");
    await next();
    expect(screen.getByText("Tanggal lahir ini tidak ada. Periksa lagi.")).toBeInTheDocument();
  });

  it("peserta ke-2 tidak dimintai tanggal lahir; nomor darurat sama dengan pendaftar ditolak", async () => {
    render(<Page />);
    await user.click(screen.getByRole("radio", { name: /Couple/ }));
    await next();
    await fillPeserta({ nama: "Ani Uji", lahir: "17081995" });
    await next();
    expect(screen.getByRole("heading", { name: /Data peserta 2/ })).toBeInTheDocument();
    expect(screen.queryByRole("textbox", { name: "NIK" })).toBeNull();
    expect(screen.queryByRole("textbox", { name: "Tanggal lahir" })).toBeNull();
    expect(screen.getByText(/Tanggal lahir hanya diminta untuk peserta 1/)).toBeInTheDocument();
    await next();
    expect(screen.getByText("Pilih lengan pendek atau lengan panjang.")).toBeInTheDocument();
    await fillPeserta({ nama: "Budi Uji" });
    await next();
    await user.type(field("Nomor WhatsApp"), "081234567890");
    await user.type(field("Nomor WhatsApp kontak darurat"), "+62 812 3456 7890");
    await next();
    expect(screen.getByText("Isi nomor orang lain, bukan nomor WhatsApp pendaftar.")).toBeInTheDocument();
  }, 20000);

  it("Kembali tidak menghapus isian, dan Ubah di ringkasan langsung kembali ke ringkasan", async () => {
    render(<Page />);
    await completeSingle();
    expect(screen.getByText("Ani Uji")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Ubah data peserta" }));
    expect(field("Nama lengkap")).toHaveValue("Ani Uji");
    await user.clear(field("Nama lengkap"));
    await user.type(field("Nama lengkap"), "Ani Uji Baru");
    await user.click(screen.getByRole("button", { name: "Simpan & lihat ringkasan" }));
    expect(screen.getByText("Ani Uji Baru")).toBeInTheDocument();

    await back();
    expect(screen.getByText("bukti.png")).toBeInTheDocument();
    await back();
    expect(field("Hubungan dengan kontak darurat")).toHaveValue("Suami");
  }, 20000);

  it("bagian Pembayaran: total & rekening tampil, bukti transfer wajib sebelum lanjut", async () => {
    payment.value = { bank: "BANK UJI", rekening: "000111222", atasNama: "Panitia Uji" };
    render(<Page />);
    await toPayment();
    expect(screen.getByText("Bagian 4 dari 5")).toBeInTheDocument();
    expect(screen.getByText("000111222")).toBeInTheDocument();
    expect(screen.getByText("Panitia Uji")).toBeInTheDocument();

    await next();
    expect(screen.getByText("Unggah foto atau screenshot bukti transfer.")).toBeInTheDocument();
    expect(document.getElementById("bukti")).toHaveFocus();

    await uploadBukti("struk.png");
    expect(screen.queryByText("Unggah foto atau screenshot bukti transfer.")).toBeNull();
    await next();
    expect(screen.getByText("Bagian 5 dari 5")).toBeInTheDocument();
    expect(screen.getByText("struk.png")).toBeInTheDocument(); // ringkasan menyebut file buktinya
  }, 20000);

  it("tanpa rekening di config: peserta diarahkan menanyakan rekening lewat WhatsApp", async () => {
    render(<Page />);
    await toPayment();
    expect(screen.getByRole("link", { name: "Tanyakan ke panitia lewat WhatsApp" }).href).toContain(
      "wa.me/6285393669366"
    );
  }, 20000);
});

describe("Mengirim", () => {
  it("kartu Couple di atas mengisi paket, dua peserta terkirim lengkap", async () => {
    fetch.mockReturnValue(reply({ ok: true }));
    render(<Page />);
    await user.click(screen.getByRole("link", { name: /Couple/ }));
    expect(screen.getByRole("radio", { name: /Couple/ })).toBeChecked();
    expect(screen.getByText("Bagian 1 dari 6")).toBeInTheDocument();

    await next();
    await fillPeserta({ nama: "Ani Uji", lahir: "17081995" });
    await next();
    expect(screen.getByRole("heading", { name: /Data peserta 2/ })).toHaveFocus();
    await fillPeserta({ nama: "Budi Uji", gender: "Laki-laki", ukuran: "XL" });
    await next();
    await fillKontak();
    await next();
    await uploadBukti();
    await next();
    await agree();
    await send();

    const body = sentBody(0);
    expect(body).toMatchObject({
      paket: "couple",
      whatsapp: "081234567890",
      email: "ani@contoh.id",
      alamat: "Jl. Uji No. 1, Pontianak",
      daruratNama: "Budi Uji",
      daruratHp: "081298765432",
      daruratHubungan: "Suami",
      club: "",
      bukti: { tipe: "image/png", data: btoa("isi bukti") },
      pernyataan: true,
      setuju: true,
    });
    expect(body.peserta).toEqual([
      { nama: "Ani Uji", tanggalLahir: "1995-08-17", gender: "Perempuan", ukuran: "L", lengan: "Pendek" }, // tanpa NIK
      { nama: "Budi Uji", gender: "Laki-laki", ukuran: "XL", lengan: "Pendek" }, // tanpa tanggal lahir
    ]);
    expect(await screen.findByText(body.kode)).toBeInTheDocument();
    expect(within(screen.getByRole("status")).getByText("Rp310.000")).toBeInTheDocument();
  }, 20000);

  it("lengan panjang menambah Rp10.000 per jersey di Pembayaran, ringkasan, dan halaman sukses", async () => {
    payment.value = { bank: "BANK UJI", rekening: "000111222", atasNama: "Panitia Uji" };
    fetch.mockReturnValue(reply({ ok: true }));
    render(<Page />);
    await user.click(screen.getByRole("radio", { name: /Couple/ }));
    await next();
    await fillPeserta({ nama: "Ani Uji", lahir: "17081995", ukuran: "S", lengan: /Panjang/ });
    await next();
    await fillPeserta({ nama: "Budi Uji", lengan: /Panjang/ });
    await next();
    await fillKontak();
    await next();

    // Bagian Pembayaran: total sudah termasuk 2 × Rp10.000, dengan rinciannya. Dicari di dalam
    // form saja: harga normal Couple di kartu harga juga Rp330.000.
    const form = within(document.querySelector("form"));
    expect(form.getByText("Rp330.000")).toBeInTheDocument();
    expect(screen.getByText("Lengan panjang × 2")).toBeInTheDocument();
    expect(screen.getByText("+Rp20.000")).toBeInTheDocument();
    await uploadBukti();
    await next();

    // Ringkasan: jersey tiap peserta + total akhir.
    expect(screen.getByText("S · lengan panjang")).toBeInTheDocument();
    expect(screen.getByText(/Total Couple · 2 orang \+ 2 lengan panjang/)).toBeInTheDocument();
    expect(within(document.querySelector("form")).getAllByText("Rp330.000").length).toBeGreaterThan(0);
    await agree();
    await send();

    expect(sentBody(0).peserta.map((p) => p.lengan)).toEqual(["Panjang", "Panjang"]);
    const status = await screen.findByRole("status");
    expect(within(status).getByText("Rp330.000")).toBeInTheDocument();
    expect(within(status).getByText("2 jersey")).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "Hubungi Panitia" });
    expect(decodeURIComponent(link.href)).toContain("Total: Rp330.000");
  }, 20000);

  it("halaman sukses: kode tampil, pesan WhatsApp tanpa NIK, dan bisa mendaftarkan peserta lain", async () => {
    fetch.mockReturnValue(reply({ ok: true }));
    render(<Page />);
    await completeSingle();
    await send();
    const link = await screen.findByRole("link", { name: "Hubungi Panitia" });
    expect(screen.getByText(sentBody(0).kode)).toBeInTheDocument();
    expect(screen.getByText("Terkirim")).toBeInTheDocument();
    expect(decodeURIComponent(link.href)).toContain(`Kode: ${sentBody(0).kode}`);
    expect(decodeURIComponent(link.href)).not.toContain("6171010101900001");

    // "Daftarkan peserta lain" mengembalikan form kosong dari bagian pertama, bukti ikut kosong.
    await user.click(screen.getByRole("button", { name: "Daftarkan peserta lain" }));
    expect(screen.getByText("Bagian 1 dari 5")).toBeInTheDocument();
    await next();
    expect(field("Nama lengkap")).toHaveValue("");
    await back();
    await completeSingle("Siti Uji");
    await send();
    await screen.findByRole("link", { name: "Hubungi Panitia" });
    expect(sentBody(1).kode).not.toBe(sentBody(0).kode);
  }, 20000);

  it("link grup peserta: tampil di halaman sukses hanya kalau sudah diisi di config", async () => {
    fetch.mockReturnValue(reply({ ok: true }));
    const { unmount } = render(<Page />);
    await completeSingle();
    await send();
    await screen.findByRole("link", { name: "Hubungi Panitia" });
    expect(screen.queryByRole("link", { name: /Gabung Grup Peserta/ })).toBeNull();
    unmount();

    group.url = "https://chat.whatsapp.com/UJI123";
    render(<Page />);
    await completeSingle();
    await send();
    const link = await screen.findByRole("link", { name: /Gabung Grup Peserta/ });
    expect(link.href).toBe("https://chat.whatsapp.com/UJI123");
    expect(link.target).toBe("_blank");
  }, 30000);

  it("pernyataan belum dicentang: tidak dikirim", async () => {
    render(<Page />);
    await completeSingle();
    await user.click(screen.getByRole("checkbox", { name: /kondisi sehat/ }));
    await send();
    expect(fetch).not.toHaveBeenCalled();
    expect(screen.getByRole("checkbox", { name: /kondisi sehat/ })).toHaveFocus();
  }, 20000);

  it("koneksi putus: isian tetap ada, kirim ulang memakai kode yang sama", async () => {
    fetch.mockRejectedValueOnce(new Error("offline")).mockReturnValueOnce(reply({ ok: true }));
    render(<Page />);
    await completeSingle();

    await send();
    expect(await screen.findByRole("alert")).toHaveTextContent("Periksa koneksi internet");
    expect(screen.getByText("Ani Uji")).toBeInTheDocument();

    await send();
    expect(await screen.findByText("Data kamu sudah kami terima")).toBeInTheDocument();
    expect(sentBody(1).kode).toBe(sentBody(0).kode);
  }, 20000);

  it("ditolak server: alasannya ditampilkan, dan data yang diperbaiki mendapat kode baru", async () => {
    fetch.mockReturnValueOnce(reply({ ok: false, error: "Ukuran jersey tidak tersedia." }));
    fetch.mockReturnValueOnce(reply({ ok: true }));
    render(<Page />);
    await completeSingle();

    await send();
    expect(await screen.findByRole("alert")).toHaveTextContent("Ukuran jersey tidak tersedia.");
    expect(screen.queryByText("Data kamu sudah kami terima")).toBeNull();

    await user.click(screen.getByRole("button", { name: "Ubah data peserta" }));
    await user.click(screen.getByRole("radio", { name: "XL" }));
    await user.click(screen.getByRole("button", { name: "Simpan & lihat ringkasan" }));
    await send();
    expect(await screen.findByText("Data kamu sudah kami terima")).toBeInTheDocument();
    expect(sentBody(1).kode).not.toBe(sentBody(0).kode);
  }, 20000);
});
