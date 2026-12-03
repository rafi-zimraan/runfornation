import React from "react";
import {
  CONTACTS,
  EVENT,
  IS_REGISTRATION_OPEN,
  REGISTRATION_ENDPOINT,
  waUrl,
} from "../../config/event";
import RegistrationForm from "./RegistrationForm";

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
}) => (
  <section className="section register" id="daftar">
    <div className="container register__inner">
      <h2 className="section__title">Pendaftaran</h2>

      {isOpen && !endpoint && isPreview && (
        <p className="preview-note">
          Pratinjau lokal: form belum tersambung ke Spreadsheet, jadi kiriman akan gagal. Pengunjung
          website melihat arahan ke WhatsApp. Isi REGISTRATION_ENDPOINT di src/config/event.js.
        </p>
      )}

      {isOpen && (endpoint || isPreview) ? (
        <RegistrationForm paket={paket} onPaketChange={onPaketChange} endpoint={endpoint} />
      ) : (
        <div className="card notice">
          <h3>{isOpen ? "Formulir online segera dibuka" : "Pendaftaran ditutup"}</h3>
          <p>
            {isOpen
              ? "Untuk sementara, daftar atau bertanya langsung ke panitia lewat WhatsApp."
              : "Terima kasih atas antusiasmenya. Ada pertanyaan? Hubungi panitia lewat WhatsApp."}
          </p>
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
      )}
    </div>
  </section>
);

export default Contact;
