import React from "react";
import LogoImg from "../../assets/Runners/seru-seru-logo.webp";
import GriyaLogo from "../../assets/Runners/LOGOGRIYAITNUSANTARANEW.png";
import { CONTACTS, EVENT, waUrl } from "../../config/event";
import { eventDayName } from "../../lib/eventDate";

const Footer = () => (
  <footer className="footer" id="kontak">
    <div className="container footer__grid">
      <div className="footer__brand">
        <img src={LogoImg} alt={EVENT.name} width="800" height="422" loading="lazy" />
        <p>
          {EVENT.distance} · {eventDayName()}, {EVENT.date}
          <br />
          {EVENT.location}
        </p>
      </div>

      <div>
        <h2 className="footer__title">Ada pertanyaan?</h2>
        <p className="footer__text">Chat panitia lewat WhatsApp.</p>
        <ul className="footer__contacts">
          {CONTACTS.map((c) => (
            <li key={c.wa}>
              <a
                href={waUrl(c, `Halo kak, saya ingin bertanya soal ${EVENT.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="contact"
              >
                <i className="bx bxl-whatsapp contact__icon" aria-hidden="true"></i>
                <span className="contact__text">
                  <strong>{c.display}</strong>
                  {c.label}
                </span>
                <i className="bx bx-right-arrow-alt contact__arrow" aria-hidden="true"></i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="container">
      <div className="footer__bottom">
        <p>{EVENT.tagline}</p>
        <a
          href="https://griyaitnusantara.my.id/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer__credit"
        >
          <img src={GriyaLogo} alt="" loading="lazy" />
          <span>
            Website dibuat oleh <strong>Griya IT Nusantara</strong>
          </span>
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
