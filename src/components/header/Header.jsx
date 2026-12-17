import React, { useState } from "react";
import LogoImg from "../../assets/Runners/seru-seru-logo.webp";
import { EVENT } from "../../config/event";

const NAV_ITEMS = [
  { href: "#home", label: "Beranda" },
  { href: "#tiket", label: "Harga Tiket" },
  { href: "#benefit", label: "Benefit" },
  { href: "#size", label: "Size Chart" },
  { href: "#kontak", label: "Kontak" },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="header">
      <nav className="nav container" aria-label="Navigasi utama">
        <a href="#home" className="nav__brand" onClick={close}>
          <img src={LogoImg} alt={EVENT.name} className="nav__logo" width="800" height="422" />
        </a>

        <ul id="menu" className={`nav__list${menuOpen ? " nav__list--open" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="nav__link" onClick={close}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#daftar" className="btn btn--primary btn--sm nav__cta" onClick={close}>
          Daftar
        </a>
        <button
          type="button"
          className="nav__toggle"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i className={`bx ${menuOpen ? "bx-x" : "bx-menu"}`} aria-hidden="true"></i>
        </button>
      </nav>
    </header>
  );
};

export default Header;
