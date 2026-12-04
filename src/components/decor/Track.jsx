import React from "react";

const LANES = [0, 30, 60, 90, 120, 150];

/**
 * Satu lajur berbentuk stadion, sama persis dengan <rect> di bawah, tapi digambar mulai
 * dari tengah sisi atas dan berlawanan arah jarum jam (arah lari di lintasan atletik).
 */
const lanePath = (d) => {
  const x = d + 2;
  const y = d + 2;
  const w = 1396 - d * 2;
  const h = 756 - d * 2;
  const r = h / 2;
  return `M${x + w / 2} ${y}H${x + r}A${r} ${r} 0 0 0 ${x + r} ${y + h}H${x + w - r}A${r} ${r} 0 0 0 ${x + w - r} ${y}Z`;
};

/**
 * Garis lintasan lari (6 lajur), motif latar. `runners` menambah garis cahaya yang
 * berlari mengelilingi lajur. Hiasan saja, disembunyikan dari pembaca layar.
 */
const Track = ({ className = "", runners = false }) => (
  <svg className={`track ${className}`} viewBox="0 0 1400 760" aria-hidden="true" focusable="false">
    {LANES.map((d, i) => (
      <rect
        key={d}
        x={d + 2}
        y={d + 2}
        width={1396 - d * 2}
        height={756 - d * 2}
        rx={378 - d}
        className={i === 2 ? "track__lane track__lane--accent" : "track__lane"}
      />
    ))}
    {runners &&
      [1, 2, 4].map((lane, i) => (
        <path
          key={lane}
          d={lanePath(LANES[lane])}
          pathLength="100"
          className={`track__runner track__runner--${i + 1}`}
        />
      ))}
  </svg>
);

export default Track;
