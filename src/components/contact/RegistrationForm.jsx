import React, { useEffect, useRef, useState } from "react";
import { CONTACTS, EVENT, GENDERS, JERSEY_SIZES, PACKAGES, PAYMENT, waUrl } from "../../config/event";
import {
  buildPayload,
  createCode,
  emptyForm,
  formatRupiah,
  getPackage,
  submitRegistration,
  validateRegistration,
} from "../../lib/registration";

/** Label + input/select + pesan error yang terhubung untuk pembaca layar. */
const Field = ({ id, label, error, options, onChange, ...rest }) => {
  const props = {
    id,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-error` : undefined,
    onChange: (e) => onChange(e.target.value),
    ...rest,
  };
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select {...props}>
          <option value="">Pilih</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input {...props} />
      )}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
};

const Success = ({ result, onRestart }) => {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.focus();
  }, []);

  const pkg = getPackage(result.paket);
  const text = [
    `Halo kak, saya sudah mendaftar ${EVENT.name}.`,
    `Kode: ${result.kode}`,
    `Nama: ${result.nama}`,
    `Paket: ${pkg.label} (${pkg.people} orang)`,
    `Total: ${formatRupiah(pkg.price)}`,
    PAYMENT ? "Berikut bukti transfer saya." : "Mohon info pembayarannya.",
  ].join("\n");

  return (
    <div className="card success" ref={ref} tabIndex={-1} role="status">
      <h3>Data kamu sudah kami terima</h3>
      <p>Simpan kode pendaftaran ini:</p>
      <p className="success__code">{result.kode}</p>
      <dl className="success__bill">
        <dt>Paket</dt>
        <dd>
          {pkg.label} ({pkg.people} orang)
        </dd>
        <dt>Total</dt>
        <dd>{formatRupiah(pkg.price)}</dd>
        {PAYMENT && (
          <>
            <dt>Transfer ke</dt>
            <dd>
              {PAYMENT.bank} {PAYMENT.rekening}
              <br />
              a.n. {PAYMENT.atasNama}
            </dd>
          </>
        )}
      </dl>
      <p>
        {PAYMENT
          ? "Satu langkah lagi: transfer sesuai total, lalu kirim buktinya lewat WhatsApp."
          : "Satu langkah lagi: minta info pembayaran ke panitia lewat WhatsApp."}
      </p>
      <a
        className="btn btn--wa"
        href={waUrl(CONTACTS[0], text)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="bx bxl-whatsapp" aria-hidden="true"></i>
        {PAYMENT ? "Kirim Bukti Transfer" : "Minta Info Pembayaran"}
      </a>
      <button type="button" className="btn-text" onClick={onRestart}>
        Daftarkan peserta lain
      </button>
    </div>
  );
};

const RegistrationForm = ({ paket, onPaketChange, endpoint }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [result, setResult] = useState(null);
  const formRef = useRef(null);
  // Kirim ulang data yang sama memakai kode yang sama, supaya server tidak
  // mencatat dua kali saat jawaban pertama hilang di jalan.
  const lastAttempt = useRef({ body: "", kode: "" });

  const pkg = getPackage(paket);

  const clearError = (key) => setErrors(({ [key]: _, ...others }) => others);

  const set = (key) => (value) => {
    setForm((f) => ({ ...f, [key]: value }));
    clearError(key);
  };

  const setPeserta = (index, key) => (value) => {
    setForm((f) => ({
      ...f,
      peserta: f.peserta.map((p, i) => (i === index ? { ...p, [key]: value } : p)),
    }));
    clearError(`peserta.${index}.${key}`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    const found = validateRegistration(form, paket);
    setErrors(found);
    setSendError("");
    if (Object.keys(found).length) {
      formRef.current.querySelector(`[id="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    const payload = buildPayload(form, paket);
    const body = JSON.stringify(payload);
    if (lastAttempt.current.body !== body) {
      lastAttempt.current = { body, kode: createCode() };
    }
    const { kode } = lastAttempt.current;

    setSending(true);
    try {
      const reply = await submitRegistration(endpoint, { ...payload, kode });
      if (reply.ok) setResult({ kode, paket, nama: payload.peserta[0].nama });
      else setSendError(reply.error || "Server menolak data ini.");
    } catch (err) {
      console.error("Pendaftaran gagal terkirim:", err);
      setSendError("Periksa koneksi internet, lalu tekan tombol kirim lagi.");
    } finally {
      setSending(false);
    }
  };

  const restart = () => {
    setForm(emptyForm());
    setResult(null);
    document.getElementById("daftar")?.scrollIntoView();
  };

  if (result) return <Success result={result} onRestart={restart} />;

  return (
    <form className="card form" onSubmit={handleSubmit} ref={formRef} noValidate>
      <fieldset disabled={sending}>
        <legend>Paket tiket</legend>
        <div className="packages">
          {PACKAGES.map((p) => (
            <label key={p.id} className="package">
              <input
                type="radio"
                name="paket"
                value={p.id}
                checked={paket === p.id}
                onChange={() => {
                  onPaketChange(p.id);
                  setErrors({});
                }}
              />
              <span className="package__name">{p.label}</span>
              <span>{p.people} orang</span>
              <span className="package__price">{formatRupiah(p.price)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {form.peserta.slice(0, pkg.people).map((p, i) => {
        const field = (key) => ({
          id: `peserta.${i}.${key}`,
          value: p[key],
          error: errors[`peserta.${i}.${key}`],
          onChange: setPeserta(i, key),
        });
        return (
          <fieldset key={i} disabled={sending}>
            <legend>{pkg.people > 1 ? `Peserta ${i + 1}` : "Data peserta"}</legend>
            <Field
              {...field("nama")}
              label="Nama lengkap"
              maxLength={100}
              autoComplete={i === 0 ? "name" : "off"}
            />
            <div className="form__row">
              <Field {...field("gender")} label="Kategori" options={GENDERS} />
              <Field {...field("usia")} label="Usia" inputMode="numeric" maxLength={2} />
              <Field {...field("ukuran")} label="Ukuran jersey" options={JERSEY_SIZES} />
            </div>
          </fieldset>
        );
      })}

      <fieldset disabled={sending}>
        <legend>Kontak</legend>
        <div className="form__row form__row--two">
          <Field
            id="whatsapp"
            label="Nomor WhatsApp"
            type="tel"
            autoComplete="tel"
            maxLength={20}
            value={form.whatsapp}
            error={errors.whatsapp}
            onChange={set("whatsapp")}
          />
          <Field
            id="email"
            label="Email (opsional)"
            type="email"
            autoComplete="email"
            maxLength={120}
            value={form.email}
            error={errors.email}
            onChange={set("email")}
          />
          <Field
            id="daruratNama"
            label="Nama kontak darurat"
            autoComplete="off"
            maxLength={100}
            value={form.daruratNama}
            error={errors.daruratNama}
            onChange={set("daruratNama")}
          />
          <Field
            id="daruratHp"
            label="Nomor kontak darurat"
            type="tel"
            autoComplete="off"
            maxLength={20}
            value={form.daruratHp}
            error={errors.daruratHp}
            onChange={set("daruratHp")}
          />
        </div>
      </fieldset>

      <div className="field">
        <label className="consent">
          <input
            type="checkbox"
            id="setuju"
            checked={form.setuju}
            disabled={sending}
            aria-invalid={!!errors.setuju}
            aria-describedby={errors.setuju ? "setuju-error" : undefined}
            onChange={(e) => set("setuju")(e.target.checked)}
          />
          <span>
            Data di atas benar, dan saya setuju panitia memakainya untuk keperluan {EVENT.name}.
          </span>
        </label>
        {errors.setuju && (
          <p className="field__error" id="setuju-error">
            {errors.setuju}
          </p>
        )}
      </div>

      {sendError && (
        <p className="form__alert" role="alert">
          <strong>Data belum terkirim.</strong> {sendError} Isianmu masih ada di halaman ini. Kalau
          tetap gagal, hubungi{" "}
          <a
            href={waUrl(CONTACTS[0], `Halo kak, saya gagal mengirim form pendaftaran ${EVENT.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            panitia lewat WhatsApp
          </a>
          .
        </p>
      )}

      <div className="form__submit">
        <p>
          Total <strong>{formatRupiah(pkg.price)}</strong>
        </p>
        <button type="submit" className="btn btn--pink" disabled={sending}>
          {sending ? "Mengirim…" : "Kirim Pendaftaran"}
        </button>
      </div>
    </form>
  );
};

export default RegistrationForm;
