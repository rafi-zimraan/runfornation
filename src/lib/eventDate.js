import { EVENT } from "../config/event";

const DAY_MS = 24 * 60 * 60 * 1000;
// Pontianak memakai WIB (UTC+7). Hari-H dihitung dari jam 00.00 WIB.
const eventStart = () => new Date(`${EVENT.isoDate}T00:00:00+07:00`);

/** "Minggu" untuk 25 April 2027. */
export const eventDayName = () =>
  new Intl.DateTimeFormat("id-ID", { weekday: "long", timeZone: "Asia/Jakarta" }).format(
    eventStart()
  );

/** Sisa hari sampai hari-H, dibulatkan ke atas: 1 = besok, 0 atau kurang = sudah tiba. */
export const daysUntilEvent = (now = new Date()) => Math.ceil((eventStart() - now) / DAY_MS);
