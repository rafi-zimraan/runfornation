import React from "react";

/**
 * Kartu pertanyaan, meniru satu pertanyaan di Google Form: judul (tanda * = wajib),
 * keterangan, isian, lalu pesan error. Keterangan dan error disambungkan ke isiannya
 * lewat aria-describedby supaya ikut dibacakan pembaca layar.
 */

const describedBy = (id, help, error) =>
  [help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

export const Required = () => (
  <span className="q__req" aria-hidden="true">
    *
  </span>
);

const Help = ({ id, children }) =>
  children ? (
    <p className="q__help" id={`${id}-help`}>
      {children}
    </p>
  ) : null;

const ErrorText = ({ id, children }) =>
  children ? (
    <p className="q__error" id={`${id}-error`}>
      <i className="bx bxs-error-circle" aria-hidden="true"></i>
      {children}
    </p>
  ) : null;

const cardClass = (error) => (error ? "q q--invalid" : "q");

/** Isian teks satu baris, atau beberapa baris dengan `multiline`. */
export const TextQuestion = ({ id, title, help, error, meta, multiline, optional, onChange, ...input }) => {
  const Control = multiline ? "textarea" : "input";
  return (
    <div className={cardClass(error)}>
      <label className="q__title" htmlFor={id}>
        {title}
        {optional ? <span className="q__opt"> (opsional)</span> : <Required />}
      </label>
      <Help id={id}>{help}</Help>
      <Control
        id={id}
        className="q__input"
        required={!optional}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, help, error)}
        onChange={(e) => onChange(e.target.value)}
        {...input}
      />
      {meta && <p className="q__meta">{meta}</p>}
      <ErrorText id={id}>{error}</ErrorText>
    </div>
  );
};

/**
 * Pilihan berbentuk tombol (radio): satu ketukan, tanpa membuka daftar pilihan.
 * `labelFor` opsional: teks tombol berbeda dari nilai yang disimpan ("Panjang" → "Lengan panjang +Rp10.000").
 */
export const ChoiceQuestion = ({ name, title, help, error, options, value, onChange, labelFor = (o) => o }) => (
  <div className={cardClass(error)}>
    <p className="q__title" id={`${name}-title`}>
      {title}
      <Required />
    </p>
    <Help id={name}>{help}</Help>
    <div
      className={options.length === 2 ? "chips chips--two" : "chips"}
      role="radiogroup"
      aria-labelledby={`${name}-title`}
      aria-describedby={describedBy(name, help, error)}
      aria-required="true"
      aria-invalid={!!error}
    >
      {options.map((option) => (
        <label key={option} className="chip">
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={() => onChange(option)}
          />
          <span>{labelFor(option)}</span>
        </label>
      ))}
    </div>
    <ErrorText id={name}>{error}</ErrorText>
  </div>
);

const slug = (text) => text.toLowerCase().replace(/\s+/g, "-");

/**
 * Pilihan ukuran jersey, disusun seperti tabel di poster size chart: satu kelompok per tabel
 * ("Dewasa Unisex", "Ukuran Anak-anak"), tiap tombol berisi nama ukuran lalu lebar × panjang.
 * Nama yang dibacakan untuk tiap pilihan hanya nama ukurannya; lebar & panjangnya jadi keterangan
 * (aria-describedby), supaya pilihan tetap bisa dicari dengan namanya ("XL", "S KIDS").
 */
export const SizeQuestion = ({ name, title, help, error, groups, value, onChange }) => (
  <div className={cardClass(error)}>
    <p className="q__title" id={`${name}-title`}>
      {title}
      <Required />
    </p>
    <Help id={name}>{help}</Help>
    <div
      className="sizes"
      role="radiogroup"
      aria-labelledby={`${name}-title`}
      aria-describedby={describedBy(name, help, error)}
      aria-required="true"
      aria-invalid={!!error}
    >
      {groups.map((g) => (
        <div key={g.group} className="sizes__group">
          <p className="sizes__label">{g.group}</p>
          {/* Nama panjang ("XL KIDS") dapat 2 kolom di HP, bukan 4 */}
          <div className={g.sizes.some((s) => s.size.length > 4) ? "chips chips--sizes chips--wide" : "chips chips--sizes"}>
            {g.sizes.map((s) => {
              const cm = `${name}-${slug(s.size)}-cm`;
              return (
                <label key={s.size} className="chip chip--size">
                  <input
                    type="radio"
                    name={name}
                    value={s.size}
                    checked={value === s.size}
                    aria-describedby={cm}
                    onChange={() => onChange(s.size)}
                  />
                  <span>
                    {s.size}
                    <small className="chip__extra" aria-hidden="true">
                      {s.lebar} × {s.panjang}
                    </small>
                  </span>
                  <span id={cm} hidden>
                    Lebar {s.lebar} cm, panjang {s.panjang} cm
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      ))}
    </div>
    <ErrorText id={name}>{error}</ErrorText>
  </div>
);

/** Kotak centang wajib, seperti pertanyaan "Pernyataan" di form RFN. */
export const CheckQuestion = ({ id, title, error, checked, onChange, children }) => (
  <div className={cardClass(error)}>
    <p className="q__title">
      {title}
      <Required />
    </p>
    <label className="check">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        required
        aria-invalid={!!error}
        aria-describedby={describedBy(id, null, error)}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{children}</span>
    </label>
    <ErrorText id={id}>{error}</ErrorText>
  </div>
);

/**
 * Unggah satu file. Input aslinya disembunyikan secara visual (tetap bisa difokus);
 * kotak bergaris di bawahnya adalah <label> miliknya, jadi mengetuk kotak membuka galeri.
 */
export const FileQuestion = ({ id, title, help, error, file, busy, accept, onPick }) => (
  <div className={cardClass(error)}>
    <p className="q__title" id={`${id}-title`}>
      {title}
      <Required />
    </p>
    <Help id={id}>{help}</Help>
    <input
      type="file"
      id={id}
      className="upload__input"
      accept={accept}
      required
      aria-labelledby={`${id}-title`}
      aria-describedby={describedBy(id, help, error)}
      aria-invalid={!!error}
      onChange={(e) => {
        const picked = e.target.files?.[0];
        e.target.value = ""; // supaya file yang sama bisa dipilih ulang
        if (picked) onPick(picked);
      }}
    />
    <label htmlFor={id} className={file ? "upload upload--done" : "upload"} aria-hidden="true">
      {busy ? (
        <span className="upload__empty">
          <i className="bx bx-loader-alt bx-spin" aria-hidden="true"></i>
          Menyiapkan file…
        </span>
      ) : file ? (
        <>
          {file.preview ? (
            <img className="upload__thumb" src={file.preview} alt="" />
          ) : (
            <i className="bx bxs-file-pdf upload__icon" aria-hidden="true"></i>
          )}
          <span className="upload__info">
            <strong className="upload__name">{file.nama}</strong>
            <span className="upload__change">
              <i className="bx bx-refresh" aria-hidden="true"></i>
              Ketuk untuk mengganti
            </span>
          </span>
        </>
      ) : (
        <span className="upload__empty">
          <i className="bx bx-cloud-upload" aria-hidden="true"></i>
          <strong>Pilih foto atau screenshot</strong>
          <span>JPG, PNG, atau PDF · maksimal 5 MB</span>
        </span>
      )}
    </label>
    {file && !busy && (
      <p className="q__meta" role="status">
        <i className="bx bx-check-circle" aria-hidden="true"></i> Bukti transfer siap dikirim.
      </p>
    )}
    <ErrorText id={id}>{error}</ErrorText>
  </div>
);
