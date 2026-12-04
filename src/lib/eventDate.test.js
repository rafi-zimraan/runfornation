import { describe, expect, it } from "vitest";
import { daysUntilEvent, eventDayName } from "./eventDate";

describe("Tanggal event", () => {
  it("4 April 2027 jatuh pada hari Minggu", () => {
    expect(eventDayName()).toBe("Minggu");
  });

  it("hitung mundur memakai WIB dan habis tepat pada hari-H", () => {
    expect(daysUntilEvent(new Date("2026-12-03T12:00:00+07:00"))).toBe(122);
    expect(daysUntilEvent(new Date("2027-04-03T23:59:00+07:00"))).toBe(1);
    expect(daysUntilEvent(new Date("2027-04-04T00:00:00+07:00"))).toBe(0);
    expect(daysUntilEvent(new Date("2027-04-05T08:00:00+07:00"))).toBeLessThan(0);
  });
});
