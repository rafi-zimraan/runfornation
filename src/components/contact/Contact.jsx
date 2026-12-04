import React from "react";
import {
  CONTACTS,
  EVENT,
  IS_REGISTRATION_OPEN,
  REGISTRATION_ENDPOINT,
  waUrl,
} from "../../config/event";
import RegistrationForm from "./RegistrationForm";
import Track from "../decor/Track";

/**
 * Form hanya tampil kalau pendaftaran dibuka DAN endpoint sudah diisi. Saat
 * `npm run dev` form tetap tampil tanpa endpoint (isPreview) supaya bisa ditinjau.
 */
const Contact = ({
  paket,
  onPaketChange,
  isOpen = IS_REGISTRATION_OPEN,
  endpoint = REGISTRATION_ENDPOINT,
  isPreview = import.meta.env.DEV,
}) => {
  const showForm = isOpen && (endpoint || isPreview);

  return (
    <section className="section register" id="daftar">
      <Track className="register__track" />
      <Track className="register__track register__track--right" />
      <div className="container register__wrap">
        <header className="register__head">
          <p className="eyebrow eyebrow--light">Pendaftaran</p>
          <h2 className="section__title">
            {showForm
              ? "Formulir pendaftaran"
              : isOpen
                ? "Daftar lewat WhatsApp"
                : "Sampai jumpa di garis start"}
          </h2>
          {showForm && (
            <p className="register__lead">
              Isi bagian demi bagian. Siapkan KTP atau Kartu Keluarga setiap pelari; sebelum
              mengirim, kamu transfer sesuai total lalu mengunggah bukti transfernya.
            </p>
          )}
        </header>

        {showForm ? (
          <RegistrationForm paket={paket} onPaketChange={onPaketChange} endpoint={endpoint} />
        ) : (
          <div className="card notice">
            <h3>{isOpen ? "Formulir online segera dibuka" : "Pendaftaran ditutup"}</h3>
            <p>
              {isOpen
                ? "Untuk sementara, daftar atau bertanya langsung ke panitia lewat WhatsApp."
                : "Terima kasih atas antusiasmenya. Ada pertanyaan? Hubungi panitia lewat WhatsApp."}
            </p>
            <div className="notice__actions">
              {CONTACTS.map((c) => (
                <a
                  key={c.wa}
                  className="btn btn--wa"
                  href={waUrl(c, `Halo kak, saya ingin bertanya soal pendaftaran ${EVENT.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="bx bxl-whatsapp" aria-hidden="true"></i>
                  {c.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;
