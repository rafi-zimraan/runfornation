import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../../App";

describe("Header", () => {
  it("setiap link navigasi mengarah ke section yang benar-benar ada di halaman", () => {
    const { container } = render(<App />);
    ["Beranda", "Harga Tiket", "Benefit", "Size Chart", "Kontak", "Daftar"].forEach((name) => {
      const href = screen.getByRole("link", { name }).getAttribute("href");
      expect(container.querySelector(href), `${name} → ${href}`).not.toBeNull();
    });
  });

  it("tombol menu membuka lalu menutup saat link dipilih", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Buka menu" }));
    expect(screen.getByRole("button", { name: "Tutup menu" })).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(screen.getByRole("link", { name: "Benefit" }));
    expect(screen.getByRole("button", { name: "Buka menu" })).toHaveAttribute("aria-expanded", "false");
  });
});
