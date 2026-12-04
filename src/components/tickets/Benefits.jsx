import React from "react";
import { BENEFITS } from "../../config/event";

const Benefits = () => (
  <section className="section benefits" id="benefit">
    <div className="container">
      <header className="section__head">
        <p className="eyebrow">Benefit</p>
        <h2 className="section__title">Yang kamu dapat</h2>
      </header>
      <ul className="benefits__list">
        {BENEFITS.map((b) => (
          <li key={b.label} className="benefit">
            <i className={`bx ${b.icon}`} aria-hidden="true"></i>
            {b.label}
          </li>
        ))}
        <li className="benefit benefit--cta">
          <a href="#daftar">
            <span className="benefit__cta-text">
              <span>Siap lari bareng?</span>
              <strong>Daftar sekarang</strong>
            </span>
            <i className="bx bx-right-arrow-alt benefit__go" aria-hidden="true"></i>
          </a>
        </li>
      </ul>
    </div>
  </section>
);

export default Benefits;
