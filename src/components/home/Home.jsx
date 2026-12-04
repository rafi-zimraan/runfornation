import React from "react";
import LogoImg from "../../assets/Runners/seru-seru-logo.webp";
import RacePackImg from "../../assets/Runners/seru-seru-racepack.webp";
import { EVENT } from "../../config/event";
import { daysUntilEvent, eventDayName } from "../../lib/eventDate";
import SpinBadge from "../decor/SpinBadge";
import Track from "../decor/Track";

const TAPE = [EVENT.tagline, EVENT.distance, `${eventDayName()}, ${EVENT.date}`, EVENT.location];

/** Bintang berkelip di latar hero; posisi & ukurannya diatur di App.css (.spark:nth-child). */
const SPARKS = 7;

const Home = () => {
  const days = daysUntilEvent();
  // "Bukan Sekadar Lari, Ini Tentang Kebersamaan!" → bagian kedua diberi warna aksen.
  const [lead, ...rest] = EVENT.headline.split(", ");

  return (
    <>
      <section className="hero" id="home">
        <Track className="hero__track" runners />
        <div className="hero__sparks" aria-hidden="true">
          {Array.from({ length: SPARKS }, (_, i) => (
            <svg key={i} className="spark" viewBox="0 0 24 24" focusable="false">
              <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12Z" />
            </svg>
          ))}
        </div>
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="hero__kicker">
              <span className="sticker sticker--yellow hero__pop">Fun Run {EVENT.distance}</span>
              {days > 0 && (
                <span className="sticker sticker--plum hero__pop hero__countdown">H-{days}</span>
              )}
            </p>
            <h1 className="hero__brand">
              <img
                src={LogoImg}
                alt={`${EVENT.name}: ${EVENT.tagline}`}
                className="hero__logo"
                width="800"
                height="422"
              />
            </h1>
            <p className="hero__headline">
              {rest.length ? (
                <>
                  <span className="hero__line">{lead},</span>{" "}
                  <span className="hero__line hero__line--accent">{rest.join(", ")}</span>
                </>
              ) : (
                <span className="hero__line">{EVENT.headline}</span>
              )}
            </p>
            <p className="hero__intro">{EVENT.intro}</p>
            <div className="hero__actions">
              <a href="#daftar" className="btn btn--primary">
                Daftar Sekarang
                <i className="bx bx-right-arrow-alt" aria-hidden="true"></i>
              </a>
              <a href="#tiket" className="btn btn--ghost">
                Lihat Harga
              </a>
            </div>
          </div>

          <div className="hero__visual">
            <figure className="hero__pack">
              <img
                src={RacePackImg}
                alt="Jersey, race bib, dan medali finisher Seru-Seru RUN"
                width="640"
                height="495"
              />
              <figcaption className="sticker sticker--yellow">Jersey · Bib · Medali</figcaption>
            </figure>
            <SpinBadge
              className="hero__badge"
              text={`${EVENT.name} • ${EVENT.tagline} • `}
              center={EVENT.distance}
            />
          </div>
        </div>

        <div className="container">
          <ul className="facts">
            <li className="facts__item">
              <i className="bx bx-run" aria-hidden="true"></i>
              <span>
                <small>Jarak</small>
                <strong>{EVENT.distance}</strong>
              </span>
            </li>
            <li className="facts__item">
              <i className="bx bxs-calendar" aria-hidden="true"></i>
              <span>
                <small>Tanggal</small>
                <strong>
                  {eventDayName()}, {EVENT.date}
                </strong>
              </span>
            </li>
            <li className="facts__item">
              <i className="bx bxs-map" aria-hidden="true"></i>
              <span>
                <small>Lokasi</small>
                <strong>{EVENT.location}</strong>
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Hiasan: isinya sudah ada di atas, jadi disembunyikan dari pembaca layar. */}
      <div className="tape" aria-hidden="true">
        <div className="tape__band">
          <div className="tape__track">
            {/* Dua salinan identik: digeser -50% lalu berulang tanpa sambungan */}
            {[0, 1].map((copy) => (
              <span className="tape__group" key={copy}>
                {[...TAPE, ...TAPE, ...TAPE].map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
