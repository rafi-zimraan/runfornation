import React from "react";

/**
 * Lencana bulat dengan teks yang berputar mengelilingi tulisan di tengah. Hiasan saja:
 * teksnya sudah ada di halaman, jadi disembunyikan dari pembaca layar.
 * Hanya dipakai sekali per halaman (id lingkaran teksnya tetap).
 */
const SpinBadge = ({ text, center, className = "" }) => (
  <svg className={`spin-badge ${className}`} viewBox="0 0 160 160" aria-hidden="true" focusable="false">
    <defs>
      <path id="spin-badge-ring" d="M80 80m-58 0a58 58 0 1 1 116 0a58 58 0 1 1-116 0" />
    </defs>
    <circle className="spin-badge__disc" cx="80" cy="80" r="76" />
    <g className="spin-badge__ring">
      <text className="spin-badge__text">
        {/* Keliling lingkaran r=58 ≈ 364: teks direntangkan rata mengisi satu putaran */}
        <textPath href="#spin-badge-ring" textLength="362" lengthAdjust="spacing">
          {text.toUpperCase()}
        </textPath>
      </text>
    </g>
    <circle className="spin-badge__core" cx="80" cy="80" r="35" />
    <text className="spin-badge__center" x="80" y="81" textAnchor="middle" dominantBaseline="middle">
      {center}
    </text>
  </svg>
);

export default SpinBadge;
