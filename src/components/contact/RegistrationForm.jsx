import React, { useEffect, useRef, useState } from "react";
import {
  CONTACTS,
  EVENT,
  GENDERS,
  LONG_SLEEVE_FEE,
  PACKAGES,
  PARTICIPANT_STATEMENT,
  PAYMENT,
  PRICE_LABEL,
  SIZE_CHART,
  SIZE_CHART_NOTE,
  SLEEVES,
  waUrl,
} from "../../config/event";
import {
  ageOnEventDay,
  buildPayload,
  createCode,
  emptyForm,
  errorsForStep,
  formatBirthInput,
  formatRupiah,
  getBill,
  getSteps,
  needsIdentity,
  parseBirthDate,
  prepareBukti,
  submitRegistration,
  validateRegistration,
} from "../../lib/registration";
import { eventDayName } from "../../lib/eventDate";
import LogoImg from "../../assets/Runners/seru-seru-logo.webp";
import SizeChartImg from "../../assets/Runners/seru-seru-size-chart.webp";
import Track from "../decor/Track";
import { CheckQuestion, ChoiceQuestion, FileQuestion, Required, SizeQuestion, TextQuestion } from "./Question";
import Success from "./Success";

/**
 * Form pendaftaran bergaya Google Form RFN 2026: banner, lalu bagian demi bagian
 * (paket → satu bagian per peserta → kontak & darurat → pembayaran → periksa & kirim), dengan
 * tombol Kembali / Berikutnya dan garis progres.
 */

const intro = (stepId) => {
  if (stepId.startsWith("peserta."))
    return needsIdentity(Number(stepId.split(".")[1]))
      ? "Data pendaftar. Nama ditulis sesuai KTP atau Kartu Keluarga."
      : "Cukup nama, jenis kelamin, dan pilihan jersey. Tanggal lahir hanya diminta untuk peserta 1.";
  if (stepId === "paket")
    return "Satu paket untuk 1, 2, atau 4 pelari. Data setiap pelari diisi di bagian berikutnya.";
  if (stepId === "kontak")
    return "Panitia menghubungimu lewat nomor WhatsApp ini. Kontak darurat sebaiknya orang yang tidak ikut berlari.";
  if (stepId === "bayar")
    return "Transfer sesuai total ke rekening di bawah, lalu unggah foto atau screenshot bukti transfernya.";
  if (stepId === "kirim")
    return "Periksa lagi datanya. Begitu terkirim, kode pendaftaranmu langsung muncul.";
  return "";
};

const Banner = () => (
  <div className="gform__banner">
    <Track className="gform__track" />
    <img className="gform__logo" src={LogoImg} alt={EVENT.name} width="800" height="422" />
    <ul className="gform__facts">
      <li className="sticker sticker--yellow">Fun Run {EVENT.distance}</li>
      <li className="sticker sticker--plum">
        {eventDayName()}, {EVENT.date}
      </li>
    </ul>
  </div>
);

const PackageQuestion = ({ paket, onChange }) => (
  <div className="q">
    <p className="q__title" id="paket-title">
      Paket tiket
      <Required />
    </p>
    {PACKAGES.some((p) => p.normalPrice > p.price) && (
      <p className="q__help">Masih harga {PRICE_LABEL}. Harga normal dicoret.</p>
    )}
    <div className="pkgs" role="radiogroup" aria-labelledby="paket-title">
      {PACKAGES.map((p) => (
        <label key={p.id} className="pkg">
          <input
            type="radio"
            name="paket"
            value={p.id}
            checked={paket === p.id}
            onChange={() => onChange(p.id)}
          />
          <span className="pkg__check" aria-hidden="true">
            <i className="bx bx-check"></i>
          </span>
          <span className="pkg__text">
            <span className="pkg__name">{p.label}</span>
            <span className="pkg__meta">
              {p.people} orang
              {p.people > 1 && ` · ${formatRupiah(p.price / p.people)}/orang`}
            </span>
          </span>
          <span className="pkg__prices">
            {p.normalPrice > p.price && (
              <s className="pkg__normal" aria-hidden="true">
                {formatRupiah(p.normalPrice)}
              </s>
            )}
            <span className="pkg__price">{formatRupiah(p.price)}</span>
          </span>
        </label>
      ))}
    </div>
  </div>
);

const sleeveLabel = (option) =>
  option === "Panjang" ? (
    <>
      Panjang <small className="chip__extra">+{formatRupiah(LONG_SLEEVE_FEE)}</small>
    </>
  ) : (
    "Pendek"
  );

/** Baris rincian tagihan (di dalam <dl>): harga paket, lalu tambahan lengan panjang kalau ada. */
const BillRows = ({ bill }) => (
  <>
    <dt>
      Paket {bill.pkg.label} ({bill.pkg.people} orang)
    </dt>
    <dd>{formatRupiah(bill.pkg.price)}</dd>
    {bill.longSleeves > 0 && (
      <>
        <dt>Lengan panjang × {bill.longSleeves}</dt>
        <dd>+{formatRupiah(bill.extra)}</dd>
      </>
    )}
  </>
);

const PesertaQuestions = ({ index, data, errors, onChange }) => {
  const id = (key) => `peserta.${index}.${key}`;
  const born = parseBirthDate(data.tglLahir);
  return (
    <>
      <TextQuestion
        id={id("nama")}
        title="Nama lengkap"
        help="Sesuai KTP atau Kartu Keluarga."
        value={data.nama}
        error={errors[id("nama")]}
        maxLength={100}
        autoComplete={index === 0 ? "name" : "off"}
        autoCapitalize="words"
        onChange={onChange("nama")}
      />
      {needsIdentity(index) && (
        <>
          <TextQuestion
            id={id("tglLahir")}
            title="Tanggal lahir"
            help={
              <>
                Tanggal-bulan-tahun, contoh <span className="nowrap">07-08-1995</span>.
              </>
            }
            placeholder="DD-MM-YYYY"
            value={data.tglLahir}
            error={errors[id("tglLahir")]}
            inputMode="numeric"
            autoComplete="off"
            maxLength={10}
            meta={born ? `Usia saat lomba: ${ageOnEventDay(born)} tahun` : null}
            onChange={(value) => onChange("tglLahir")(formatBirthInput(value))}
          />
        </>
      )}
      <ChoiceQuestion
        name={id("gender")}
        title="Jenis kelamin"
        options={GENDERS}
        value={data.gender}
        error={errors[id("gender")]}
        onChange={onChange("gender")}
      />
      <SizeQuestion
        name={id("ukuran")}
        title="Ukuran jersey"
        help={
          <>
            Angka di bawah ukuran = lebar × panjang baju. {SIZE_CHART_NOTE}.{" "}
            <a href={SizeChartImg} target="_blank" rel="noopener noreferrer">
              Lihat poster size chart
            </a>
          </>
        }
        groups={SIZE_CHART}
        value={data.ukuran}
        error={errors[id("ukuran")]}
        onChange={onChange("ukuran")}
      />
      <ChoiceQuestion
        name={id("lengan")}
        title="Lengan jersey"
        help={`Lengan panjang menambah ${formatRupiah(LONG_SLEEVE_FEE)} ke total transfer.`}
        options={SLEEVES}
        labelFor={sleeveLabel}
        value={data.lengan}
        error={errors[id("lengan")]}
        onChange={onChange("lengan")}
      />
    </>
  );
};

const KontakQuestions = ({ form, errors, set }) => {
  const text = (id) => ({ id, value: form[id], error: errors[id], onChange: set(id) });
  const phone = { type: "tel", inputMode: "tel", maxLength: 20, placeholder: "08xxxxxxxxxx" };
  return (
    <>
      <TextQuestion
        {...text("whatsapp")}
        {...phone}
        title="Nomor WhatsApp"
        help="Nomor aktif pendaftar."
        autoComplete="tel"
      />
      <TextQuestion
        {...text("email")}
        title="Email"
        type="email"
        inputMode="email"
        autoComplete="email"
        maxLength={120}
        placeholder="nama@email.com"
      />
      <TextQuestion
        {...text("alamat")}
        title="Alamat domisili"
        help="Jalan, nomor rumah, kelurahan, kecamatan, kota."
        multiline
        rows={3}
        maxLength={300}
        autoComplete="street-address"
      />
      <TextQuestion
        {...text("daruratNama")}
        title="Nama kontak darurat"
        help="Orang yang bisa dihubungi bila terjadi keadaan darurat pada peserta."
        maxLength={100}
        autoComplete="off"
      />
      <TextQuestion
        {...text("daruratHp")}
        {...phone}
        title="Nomor WhatsApp kontak darurat"
        autoComplete="off"
      />
      <TextQuestion
        {...text("daruratHubungan")}
        title="Hubungan dengan kontak darurat"
        placeholder="Contoh: Ibu, Suami, Kakak"
        maxLength={50}
        autoComplete="off"
      />
      <TextQuestion
        {...text("club")}
        title="Nama club lari"
        help="Kosongkan kalau tidak ikut club atau komunitas lari."
        optional
        maxLength={100}
        autoComplete="off"
      />
    </>
  );
};

/** Total + rekening tujuan, dengan tombol salin nomor rekening untuk peserta di HP. */
const PaymentInfo = ({ bill }) => {
  const { pkg } = bill;
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT.rekening);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Browser menolak akses clipboard: nomornya tetap bisa disalin manual.
    }
  };
  return (
    <div className="paycard">
      <p className="paycard__label">
        Total transfer · {pkg.label} {pkg.people} orang
      </p>
      <p className="paycard__total">{formatRupiah(bill.total)}</p>
      {bill.longSleeves > 0 && (
        <dl className="paycard__lines">
          <BillRows bill={bill} />
        </dl>
      )}
      {PAYMENT ? (
        <dl className="paycard__bank">
          <dt>Bank</dt>
          <dd>{PAYMENT.bank}</dd>
          <dt>No. rekening</dt>
          <dd className="paycard__acc">
            <span className="paycard__num">{PAYMENT.rekening}</span>
            <button type="button" className="paycard__copy" onClick={copy}>
              <i className={copied ? "bx bx-check" : "bx bx-copy"} aria-hidden="true"></i>
              {copied ? "Tersalin" : "Salin"}
            </button>
          </dd>
          <dt>Atas nama</dt>
          <dd>{PAYMENT.atasNama}</dd>
        </dl>
      ) : (
        <p className="paycard__ask">
          Nomor rekening belum tersedia.{" "}
          <a
            href={waUrl(CONTACTS[0], `Halo kak, saya mau daftar ${EVENT.name}. Mohon info nomor rekeningnya.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Tanyakan ke panitia lewat WhatsApp
          </a>
          .
        </p>
      )}
    </div>
  );
};

const Review = ({ form, bill, onEdit }) => (
  <div className="review">
    {form.peserta.slice(0, bill.pkg.people).map((p, i) => {
      const label = bill.pkg.people > 1 ? `Peserta ${i + 1}` : "Peserta";
      const born = parseBirthDate(p.tglLahir);
      return (
        <div className="review__card" key={i}>
          <div className="review__head">
            <h4 className="review__label">{label}</h4>
            <button
              type="button"
              className="review__edit"
              aria-label={`Ubah data ${label.toLowerCase()}`}
              onClick={() => onEdit(`peserta.${i}`)}
            >
              <i className="bx bx-edit-alt" aria-hidden="true"></i>
              Ubah
            </button>
          </div>
          <p className="review__name">{p.nama}</p>
          <dl className="review__list">
            {needsIdentity(i) && (
              <>
                <dt>Lahir</dt>
                <dd>
                  {p.tglLahir}
                  {born && ` (${ageOnEventDay(born)} th)`}
                </dd>
              </>
            )}
            <dt>Kelamin</dt>
            <dd>{p.gender}</dd>
            <dt>Jersey</dt>
            <dd>
              {p.ukuran} · lengan {p.lengan.toLowerCase()}
            </dd>
          </dl>
        </div>
      );
    })}
    <div className="review__card review__card--wide">
      <div className="review__head">
        <h4 className="review__label">Kontak & darurat</h4>
        <button
          type="button"
          className="review__edit"
          aria-label="Ubah kontak dan kontak darurat"
          onClick={() => onEdit("kontak")}
        >
          <i className="bx bx-edit-alt" aria-hidden="true"></i>
          Ubah
        </button>
      </div>
      <dl className="review__list">
        <dt>WhatsApp</dt>
        <dd>{form.whatsapp}</dd>
        <dt>Email</dt>
        <dd>{form.email}</dd>
        <dt>Alamat</dt>
        <dd>{form.alamat}</dd>
        <dt>Darurat</dt>
        <dd>
          {form.daruratNama} ({form.daruratHubungan}), {form.daruratHp}
        </dd>
        {form.club.trim() && (
          <>
            <dt>Club lari</dt>
            <dd>{form.club}</dd>
          </>
        )}
      </dl>
    </div>
    <div className="review__card review__card--wide">
      <div className="review__head">
        <h4 className="review__label">Pembayaran</h4>
        <button
          type="button"
          className="review__edit"
          aria-label="Ubah bukti transfer"
          onClick={() => onEdit("bayar")}
        >
          <i className="bx bx-edit-alt" aria-hidden="true"></i>
          Ubah
        </button>
      </div>
      <dl className="review__list">
        <BillRows bill={bill} />
        <dt>Total</dt>
        <dd>{formatRupiah(bill.total)}</dd>
        <dt>Bukti</dt>
        <dd>{form.bukti?.nama}</dd>
      </dl>
    </div>
  </div>
);

const RegistrationForm = ({ paket, onPaketChange, endpoint }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [stepIndex, setStepIndex] = useState(0);
  // Diisi saat menekan "Ubah" di ringkasan: setelah bagian itu beres, langsung kembali ke ringkasan.
  const [returnTo, setReturnTo] = useState(null);
  const [sending, setSending] = useState(false);
  const [buktiBusy, setBuktiBusy] = useState(false);
  const [sendError, setSendError] = useState("");
  const [result, setResult] = useState(null);
  const formRef = useRef(null);
  const headingRef = useRef(null);
  const moved = useRef(false);
  // Kirim ulang data yang sama memakai kode yang sama, supaya server tidak
  // mencatat dua kali saat jawaban pertama hilang di jalan.
  const lastAttempt = useRef({ body: "", kode: "" });

  const bill = getBill(form.peserta, paket);
  const { pkg } = bill;
  const steps = getSteps(paket);
  const step = steps[Math.min(stepIndex, steps.length - 1)];
  const isLast = step.id === "kirim";

  // Paket diganti (termasuk dari kartu harga di atas): mulai lagi dari bagian pertama.
  useEffect(() => {
    setStepIndex(0);
    setReturnTo(null);
  }, [paket]);

  // Pindah bagian: bawa layar ke awal form dan arahkan pembaca layar ke judul bagian.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    formRef.current?.scrollIntoView({ block: "start" });
    headingRef.current?.focus({ preventScroll: true });
  }, [stepIndex]);

  const goTo = (index) => {
    moved.current = true;
    setStepIndex(index);
  };

  const clearError = (key) => setErrors(({ [key]: _, ...others }) => others);

  const set = (key) => (value) => {
    setForm((f) => ({ ...f, [key]: value }));
    clearError(key);
  };

  const setPeserta = (index) => (key) => (value) => {
    setForm((f) => ({
      ...f,
      peserta: f.peserta.map((p, i) => (i === index ? { ...p, [key]: value } : p)),
    }));
    clearError(`peserta.${index}.${key}`);
  };

  const pickBukti = async (file) => {
    setBuktiBusy(true);
    clearError("bukti");
    try {
      const { bukti, error } = await prepareBukti(file);
      if (error) setErrors((e) => ({ ...e, bukti: error }));
      else set("bukti")(bukti);
    } catch (err) {
      console.error("Bukti transfer tidak terbaca:", err);
      setErrors((e) => ({ ...e, bukti: "File ini tidak bisa dibaca. Coba pilih foto lain." }));
    } finally {
      setBuktiBusy(false);
    }
  };

  const focusFirst = (found) => {
    const key = Object.keys(found)[0];
    formRef.current.querySelector(`[id="${key}"], [name="${key}"]`)?.focus();
  };

  const next = () => {
    const found = errorsForStep(validateRegistration(form, paket), step.id);
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirst(found);
      return;
    }
    if (returnTo !== null) {
      goTo(returnTo);
      setReturnTo(null);
    } else {
      goTo(stepIndex + 1);
    }
  };

  const back = () => {
    setErrors({});
    setSendError("");
    setReturnTo(null);
    goTo(stepIndex - 1);
  };

  const edit = (stepId) => {
    setErrors({});
    setSendError("");
    setReturnTo(stepIndex);
    goTo(steps.findIndex((s) => s.id === stepId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isLast) {
      next();
      return;
    }
    if (sending || buktiBusy) return;

    const found = validateRegistration(form, paket);
    setErrors(found);
    setSendError("");
    if (Object.keys(found).length) {
      // Biasanya sudah tertangkap per bagian. Kalau masih ada, buka bagian pertama yang salah.
      const target = steps.findIndex((s) => Object.keys(errorsForStep(found, s.id)).length);
      if (target === stepIndex) focusFirst(found);
      else goTo(target);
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
      if (reply.ok)
        setResult({ kode, paket, nama: payload.peserta[0].nama, longSleeves: bill.longSleeves, total: bill.total });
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
    setErrors({});
    setResult(null);
    setStepIndex(0);
    document.getElementById("daftar")?.scrollIntoView();
  };

  const pesertaIndex = step.id.startsWith("peserta.") ? Number(step.id.split(".")[1]) : -1;

  return (
    <div className="gform">
      <Banner />
      {result ? (
        <Success result={result} onRestart={restart} />
      ) : (
        <form className="gform__body" onSubmit={handleSubmit} ref={formRef} noValidate>
          <div className="gform__progress">
            <ol className="gform__bar" aria-hidden="true">
              {steps.map((s, i) => (
                <li
                  key={s.id}
                  className={i < stepIndex ? "is-done" : i === stepIndex ? "is-current" : undefined}
                />
              ))}
            </ol>
            <p className="gform__pkg">
              <i className="bx bxs-coupon" aria-hidden="true"></i>
              {pkg.label} · {formatRupiah(bill.total)}
            </p>
          </div>

          <div className="gform__section">
            <h3 className="gform__title" ref={headingRef} tabIndex={-1}>
              <span className="gform__tab">
                Bagian {stepIndex + 1} dari {steps.length}
              </span>
              {step.title}
            </h3>
            <p className="gform__intro">{intro(step.id)}</p>
            <p className="gform__required" aria-hidden="true">
              * Wajib diisi
            </p>
          </div>

          <fieldset className="gform__questions" disabled={sending}>
            {step.id === "paket" && (
              <>
                <PackageQuestion
                  paket={paket}
                  onChange={(id) => {
                    onPaketChange(id);
                    setErrors({});
                  }}
                />
                <p className="gform__tip">
                  <i className="bx bxs-user-detail" aria-hidden="true"></i>
                  Tanggal lahir hanya ditanyakan untuk peserta 1; peserta berikutnya cukup nama,
                  jenis kelamin, dan pilihan jersey.
                </p>
              </>
            )}

            {pesertaIndex >= 0 && (
              <PesertaQuestions
                key={pesertaIndex}
                index={pesertaIndex}
                data={form.peserta[pesertaIndex]}
                errors={errors}
                onChange={setPeserta(pesertaIndex)}
              />
            )}

            {step.id === "kontak" && <KontakQuestions form={form} errors={errors} set={set} />}

            {step.id === "bayar" && (
              <>
                <PaymentInfo bill={bill} />
                <FileQuestion
                  id="bukti"
                  title="Bukti transfer"
                  help="Foto struk, atau screenshot dari m-banking / e-wallet. Nominal dan tanggalnya harus terlihat."
                  // image/* (bukan daftar jenis): iPhone lalu mengubah foto HEIC jadi JPEG sendiri.
                  accept="image/*,application/pdf"
                  file={form.bukti}
                  busy={buktiBusy}
                  error={errors.bukti}
                  onPick={pickBukti}
                />
              </>
            )}

            {isLast && (
              <>
                <Review form={form} bill={bill} onEdit={edit} />
                <CheckQuestion
                  id="pernyataan"
                  title="Pernyataan tanggung jawab peserta"
                  checked={form.pernyataan}
                  error={errors.pernyataan}
                  onChange={set("pernyataan")}
                >
                  {PARTICIPANT_STATEMENT}
                </CheckQuestion>
                <CheckQuestion
                  id="setuju"
                  title="Persetujuan penggunaan data"
                  checked={form.setuju}
                  error={errors.setuju}
                  onChange={set("setuju")}
                >
                  Data di atas benar, dan saya setuju panitia memakainya untuk keperluan{" "}
                  {EVENT.name}.
                </CheckQuestion>
                <p className="gform__total">
                  <span>
                    Total {pkg.label} · {pkg.people} orang
                    {bill.longSleeves > 0 && ` + ${bill.longSleeves} lengan panjang`}
                  </span>
                  <strong>{formatRupiah(bill.total)}</strong>
                </p>
              </>
            )}
          </fieldset>

          {sendError && (
            <p className="gform__alert" role="alert">
              <i className="bx bxs-error-circle" aria-hidden="true"></i>
              <strong>Data belum terkirim.</strong> {sendError} Isianmu masih ada di halaman ini.
              Kalau tetap gagal, hubungi{" "}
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

          <div className="gform__nav">
            {stepIndex > 0 && (
              <button type="button" className="btn btn--back" onClick={back} disabled={sending}>
                <i className="bx bx-left-arrow-alt" aria-hidden="true"></i>
                Kembali
              </button>
            )}
            <button type="submit" className="btn btn--primary btn--next" disabled={sending || buktiBusy}>
              {isLast
                ? sending
                  ? "Mengirim…"
                  : "Kirim Pendaftaran"
                : returnTo !== null
                  ? "Simpan & lihat ringkasan"
                  : "Berikutnya"}
              {!isLast && <i className="bx bx-right-arrow-alt" aria-hidden="true"></i>}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default RegistrationForm;
