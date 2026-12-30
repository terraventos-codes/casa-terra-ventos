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

  it("returns null if AIRBNB_ICAL_URL is not set", async () => {
    const origEnv = process.env.AIRBNB_ICAL_URL;
    delete process.env.AIRBNB_ICAL_URL;
    const ranges = await getBlockedRanges();
    expect(ranges).toBeNull();
    if (origEnv !== undefined) process.env.AIRBNB_ICAL_URL = origEnv;
  });

  describe("with a feed configured", () => {
    const origEnv = process.env.AIRBNB_ICAL_URL;
    const origFetch = global.fetch;
    const respond = (ok: boolean, body: string) => ({ ok, text: async () => body }) as Response;

    beforeEach(() => {
      process.env.AIRBNB_ICAL_URL = "https://example.test/calendar.ics";
    });
    afterEach(() => {
      global.fetch = origFetch;
      if (origEnv === undefined) delete process.env.AIRBNB_ICAL_URL;
      else process.env.AIRBNB_ICAL_URL = origEnv;
    });

    it("returns the ranges when the feed works", async () => {
      global.fetch = jest.fn().mockResolvedValue(respond(true, mockIcs));
      expect(await getBlockedRanges()).toHaveLength(2);
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });

    it("returns an empty list (not null) for a valid calendar without reservations", async () => {
      global.fetch = jest.fn().mockResolvedValue(respond(true, "BEGIN:VCALENDAR\nEND:VCALENDAR"));
      expect(await getBlockedRanges()).toEqual([]);
    });

    it("recovers when only the first attempt fails", async () => {
      global.fetch = jest.fn().mockRejectedValueOnce(new Error("network")).mockResolvedValue(respond(true, mockIcs));
      expect(await getBlockedRanges()).toHaveLength(2);
    });

    it.each([
      ["network error", () => Promise.reject(new Error("network"))],
      ["HTTP error", () => Promise.resolve(respond(false, "nope"))],
      ["HTML page with status 200", () => Promise.resolve(respond(true, "<html>blocked</html>"))],
    ])("returns null on %s", async (_name, impl) => {
      global.fetch = jest.fn().mockImplementation(impl);
      expect(await getBlockedRanges()).toBeNull();
    });
  });
});
