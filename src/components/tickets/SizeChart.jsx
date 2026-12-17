import React from "react";
import { SIZE_CHART, SIZE_CHART_NOTE } from "../../config/event";
import SizeChartImg from "../../assets/Runners/seru-seru-size-chart.webp";

/**
 * Poster "Size Chart Jersey" (17 Des 2026) apa adanya. Teks alt-nya dibuat dari SIZE_CHART,
 * jadi pembaca layar mendapat angka yang sama dengan gambar dan form.
 */
const ALT = [
  "Size Chart Jersey Seru-Seru RUN.",
  ...SIZE_CHART.map(
    (g) =>
      `${g.group}: ${g.sizes.map((s) => `${s.size} lebar ${s.lebar}, panjang ${s.panjang}`).join("; ")}.`
  ),
  `${SIZE_CHART_NOTE}.`,
].join(" ");

const range = (g) => `${g.sizes[0].size} sampai ${g.sizes[g.sizes.length - 1].size}`;

const SizeChart = () => (
  <section className="section sizechart" id="size">
    <div className="container sizechart__grid">
      <header className="sizechart__head">
        <p className="eyebrow">Seru-Seru RUN</p>
        <h2 className="section__title">Size Chart Jersey</h2>
        <ul className="sizechart__groups">
          {SIZE_CHART.map((g) => (
            <li key={g.group}>
              <strong>{g.group}</strong>
              <span>{range(g)}</span>
            </li>
          ))}
        </ul>
        <p className="sizechart__note">
          <i className="bx bx-info-circle" aria-hidden="true"></i>
          {SIZE_CHART_NOTE}
        </p>
        <a href="#daftar" className="btn btn--primary">
          Pilih ukuran saat daftar
          <i className="bx bx-right-arrow-alt" aria-hidden="true"></i>
        </a>
      </header>

      <figure className="sizechart__poster">
        <a href={SizeChartImg} target="_blank" rel="noopener noreferrer">
          <img src={SizeChartImg} alt={ALT} width="1024" height="1536" loading="lazy" decoding="async" />
        </a>
        <figcaption>
          <i className="bx bx-zoom-in" aria-hidden="true"></i> Ketuk poster untuk memperbesar
        </figcaption>
      </figure>
    </div>
  </section>
);

export default SizeChart;
