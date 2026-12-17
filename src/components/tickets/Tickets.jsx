import React from "react";
import { BENEFITS, PACKAGES, PRICE_LABEL } from "../../config/event";
import { formatRupiah } from "../../lib/registration";
import { useReveal } from "../../lib/useReveal";

const perPerson = (p) => p.price / p.people;
const cheapest = Math.min(...PACKAGES.map(perPerson));
/**
 * Selisih harga normal dengan harga yang berlaku (Early Bird). Sejak 17 Des 2026; sebelumnya
 * "Hemat" = selisih dengan membeli tiket Single sebanyak jumlah pesertanya.
 */
const saving = (p) => (p.normalPrice > p.price ? p.normalPrice - p.price : 0);

/** Jersey, medali, dan bib dihitung per pelari; sisanya ditulis dalam satu baris. */
const PERKS = BENEFITS.filter((b) => b.perRunner);
const EXTRAS = BENEFITS.filter((b) => !b.perRunner)
  .map((b, i) => (i ? b.label.toLowerCase() : b.label))
  .join(" & ");

const Tickets = ({ onSelect }) => {
  const [gridRef, reveal] = useReveal();

  return (
    <section className="section tickets" id="tiket">
      <div className="container">
        <header className="section__head">
          <p className="eyebrow">Harga tiket</p>
          <h2 className="section__title">Pilih paket larimu</h2>
          <p className="section__lead">
            Lari sendiri, berdua, atau sekeluarga. Sekarang masih harga {PRICE_LABEL}, lebih murah
            dari harga normal.
          </p>
        </header>

        <ul ref={gridRef} className={`tickets__grid is-${reveal}`}>
          {PACKAGES.map((p) => {
            const best = p.people > 1 && perPerson(p) === cheapest;
            const hemat = saving(p);
            return (
              <li key={p.id} className={`ticket ticket--${p.id}${best ? " ticket--best" : ""}`}>
                {best && <span className="ticket__badge">Paling hemat</span>}
                <div className="ticket__head">
                  <span className="ticket__people" aria-hidden="true">
                    {Array.from({ length: p.people }, (_, i) => (
                      <i key={i} className="bx bx-run"></i>
                    ))}
                  </span>
                  <h3 className="ticket__name">{p.label}</h3>
                  <p className="ticket__count">{p.people} orang</p>
                </div>

                <div className="ticket__body">
                  {hemat > 0 && <p className="ticket__phase">Harga {PRICE_LABEL}</p>}
                  <p className="ticket__price">{formatRupiah(p.price)}</p>
                  {hemat > 0 && (
                    <p className="ticket__normal">
                      Normal <s>{formatRupiah(p.normalPrice)}</s>
                      <span className="ticket__save">Hemat {formatRupiah(hemat)}</span>
                    </p>
                  )}
                  <p className="ticket__per">
                    {p.people > 1 ? `${formatRupiah(perPerson(p))} per orang` : "Untuk 1 pelari"}
                  </p>
                  <ul className="ticket__perks">
                    {PERKS.map((b) => (
                      <li key={b.label}>
                        <i className={`bx ${b.icon}`} aria-hidden="true"></i>
                        {p.people} {b.label.toLowerCase()}
                      </li>
                    ))}
                    {EXTRAS && (
                      <li>
                        <i className="bx bxs-gift" aria-hidden="true"></i>
                        {EXTRAS}
                      </li>
                    )}
                  </ul>
                </div>

                <div className="ticket__tear" aria-hidden="true"></div>
                <div className="ticket__stub">
                  <a href="#daftar" className="ticket__cta" onClick={() => onSelect(p.id)}>
                    Pilih {p.label}
                    <i className="bx bx-right-arrow-alt" aria-hidden="true"></i>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Tickets;
