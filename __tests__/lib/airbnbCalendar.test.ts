import { parseIcsDates, getBlockedRanges } from "@/lib/airbnbCalendar";

describe("airbnbCalendar", () => {
  const mockIcs = `
BEGIN:VCALENDAR
PRODID:-//Airbnb Inc//Hosting Calendar 1.0//EN
VERSION:2.0
BEGIN:VEVENT
DTSTAMP:20260731T000000Z
DTSTART;VALUE=DATE:20260806
DTEND;VALUE=DATE:20260817
SUMMARY:Reserved
END:VEVENT
BEGIN:VEVENT
DTSTAMP:20260731T000000Z
DTSTART;VALUE=DATE:20261225
DTEND;VALUE=DATE:20270104
SUMMARY:Reserved
END:VEVENT
END:VCALENDAR
  `.trim();

  it("parses valid iCal content correctly", () => {
    const ranges = parseIcsDates(mockIcs);
    expect(ranges).toEqual([
      { start: "2026-08-06", end: "2026-08-17" },
      { start: "2026-12-25", end: "2027-01-04" },
    ]);
  });

  it("returns empty array if AIRBNB_ICAL_URL is not set", async () => {
    const origEnv = process.env.AIRBNB_ICAL_URL;
    delete process.env.AIRBNB_ICAL_URL;
    const ranges = await getBlockedRanges();
    expect(ranges).toEqual([]);
    process.env.AIRBNB_ICAL_URL = origEnv;
  });
});
