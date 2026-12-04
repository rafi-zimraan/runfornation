import React, { useEffect, useRef } from "react";
import { CONTACTS, EVENT, waUrl } from "../../config/event";
import { formatRupiah, getPackage } from "../../lib/registration";

/**
 * Halaman setelah server menjawab { ok: true }: data dan bukti transfer sudah
 * tersimpan, tinggal menunggu panitia memeriksa pembayarannya.
 */
const Success = ({ result, onRestart }) => {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.focus();
  }, []);

  const pkg = getPackage(result.paket);
  // Sengaja tanpa NIK atau data pribadi lain: pesan WhatsApp bisa diteruskan ke mana saja.
  const text = [
    `Halo kak, saya sudah mendaftar ${EVENT.name} dan mengunggah bukti transfer.`,
    `Kode: ${result.kode}`,
    `Nama: ${result.nama}`,
    `Paket: ${pkg.label} (${pkg.people} orang)`,
    `Total: ${formatRupiah(pkg.price)}`,
  ].join("\n");

  return (
    <div className="gform__body success" ref={ref} tabIndex={-1} role="status">
      <i className="bx bxs-party success__icon" aria-hidden="true"></i>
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
        <dt>Bukti transfer</dt>
        <dd>
          <i className="bx bx-check-circle" aria-hidden="true"></i> Terkirim
        </dd>
      </dl>
      <p className="success__next">
        Panitia akan memeriksa bukti transfermu. Ada pertanyaan? Hubungi panitia lewat WhatsApp
        dan sebutkan kode di atas.
      </p>
      <a
        className="btn btn--wa"
        href={waUrl(CONTACTS[0], text)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="bx bxl-whatsapp" aria-hidden="true"></i>
        Hubungi Panitia
      </a>
      <button type="button" className="btn-text" onClick={onRestart}>
        Daftarkan peserta lain
      </button>
    </div>
  );
};

export default Success;
