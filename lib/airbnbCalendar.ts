export type BlockedRange = { start: string; end: string };

function unfoldLines(ics: string): string[] {
  const rawLines = ics.split(/\r\n|\n|\r/);
  const lines: string[] = [];
  for (const line of rawLines) {
    if ((line.startsWith(" ") || line.startsWith("\t")) && lines.length > 0) {
      lines[lines.length - 1] += line.slice(1);
    } else {
      lines.push(line);
    }
  }
  return lines;
}

function toIsoDate(value: string) {
  return `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`;
}

function parseIcsDates(ics: string): BlockedRange[] {
  const ranges: BlockedRange[] = [];
  let start: string | null = null;
  let end: string | null = null;

  for (const line of unfoldLines(ics)) {
    if (line.startsWith("BEGIN:VEVENT")) {
      start = null;
      end = null;
    } else if (line.startsWith("DTSTART")) {
      const value = line.split(":")[1]?.trim();
      if (value) start = toIsoDate(value.slice(0, 8));
    } else if (line.startsWith("DTEND")) {
      const value = line.split(":")[1]?.trim();
      if (value) end = toIsoDate(value.slice(0, 8));
    } else if (line.startsWith("END:VEVENT")) {
      if (start && end) ranges.push({ start, end });
      start = null;
      end = null;
    }
  }

  return ranges;
}

// Fetches the Airbnb iCal feed and returns the blocked (reserved) date ranges.
// `end` follows iCal convention: it's the checkout day, i.e. exclusive.
export async function getBlockedRanges(): Promise<BlockedRange[]> {
  const url = process.env.AIRBNB_ICAL_URL;
  if (!url) return [];

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    return parseIcsDates(await res.text());
  } catch {
    return [];
  }
}
