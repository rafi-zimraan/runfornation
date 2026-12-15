import { describe, expect, it } from "vitest";
import { daysUntilEvent, eventDayName } from "./eventDate";

describe("Tanggal event", () => {
  it("25 April 2027 jatuh pada hari Minggu", () => {
    expect(eventDayName()).toBe("Minggu");
  });

  it("hitung mundur memakai WIB dan habis tepat pada hari-H", () => {
    expect(daysUntilEvent(new Date("2026-12-03T12:00:00+07:00"))).toBe(143);
    expect(daysUntilEvent(new Date("2027-04-24T23:59:00+07:00"))).toBe(1);
    expect(daysUntilEvent(new Date("2027-04-25T00:00:00+07:00"))).toBe(0);
    expect(daysUntilEvent(new Date("2027-04-26T08:00:00+07:00"))).toBeLessThan(0);
  });
});
