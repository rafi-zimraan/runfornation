import React from "react";
import RacePackImg from "../../assets/Runners/seru-seru-racepack.webp";
import { BENEFITS, PACKAGES } from "../../config/event";
import { formatRupiah } from "../../lib/registration";

const Tickets = ({ onSelect }) => (
  <section className="section tickets" id="tiket">
    <div className="container tickets__grid">
      <img
        src={RacePackImg}
        alt="Jersey, race bib, dan medali finisher Seru-Seru RUN"
        className="tickets__img"
        width="640"
        height="495"
        loading="lazy"
      />

      <div>
        <h2 className="section__title">Harga Tiket</h2>
        <ul className="tickets__list">
          {PACKAGES.map((p) => (
            <li key={p.id}>
              <a
                href="#daftar"
                className={`ticket ticket--${p.id}`}
                onClick={() => onSelect(p.id)}
              >
                <span className="ticket__people" aria-hidden="true">
                  {Array.from({ length: p.people }, (_, i) => (
                    <i key={i} className="bx bxs-user"></i>
                  ))}
                </span>
                <span className="ticket__text">
                  <span className="ticket__name">
                    {p.label} ({p.people} orang)
                  </span>
                  <span className="ticket__price">{formatRupiah(p.price)}</span>
                </span>
                <span className="ticket__cta">Pilih</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="benefit" id="benefit">
          <h3 className="benefit__title">Benefit</h3>
          <ul className="benefit__list">
            {BENEFITS.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Tickets;
