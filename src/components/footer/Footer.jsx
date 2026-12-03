import React from "react";
import GriyaLogo from "../../assets/Runners/LOGOGRIYAITNUSANTARANEW.png";
import { CONTACTS, EVENT, waUrl } from "../../config/event";

const Footer = () => (
  <footer className="footer" id="kontak">
    <div className="container footer__inner">
      <div>
        <h2 className="footer__title">Contact Person</h2>
        <ul className="footer__contacts">
          {CONTACTS.map((c) => (
            <li key={c.wa}>
              <a
                href={waUrl(c, `Halo kak, saya ingin bertanya soal ${EVENT.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="bx bxl-whatsapp" aria-hidden="true"></i>
                <span>
                  <strong>{c.display}</strong> ({c.label})
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <a
        href="https://griyaitnusantara.my.id/"
        target="_blank"
        rel="noopener noreferrer"
        className="footer__credit"
      >
        <img src={GriyaLogo} alt="" loading="lazy" />
        <span>
          Website dibuat oleh
          <strong>Griya IT Nusantara</strong>
        </span>
      </a>
    </div>
  </footer>
);

export default Footer;
