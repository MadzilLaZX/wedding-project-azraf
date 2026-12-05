import { COUPLE, EVENT, SITE_URL } from "./constants";

const summary = `Wedding Reception of ${COUPLE.groom.full} & ${COUPLE.bride.full}`;
const location = `${EVENT.venue.name}, ${EVENT.venue.addressLines.join(" ")}`;
const details = `With the blessings of our families, you are cordially invited.\n${SITE_URL}`;

/** 2026-12-29T19:00:00+06:00 → "20261229T130000Z" */
function toUtcStamp(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/**
 * Google Calendar needs a range; start === end keeps it a point-in-time entry
 * rather than inventing an end time the families haven't published.
 */
export function googleCalendarUrl() {
  const start = toUtcStamp(EVENT.isoDateTime);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: summary,
    dates: `${start}/${start}`,
    ctz: EVENT.timeZone,
    location,
    details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcs(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

/** RFC 5545 event with DTSTART only (no DTEND), plus a day-before reminder. */
export function icsFile() {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${COUPLE.groom.short} & ${COUPLE.bride.short}//Wedding Reception//EN`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:wedding-reception-20261229@wedding-project-esham.vercel.app",
    "DTSTAMP:20261205T000000Z",
    `DTSTART:${toUtcStamp(EVENT.isoDateTime)}`,
    `SUMMARY:${escapeIcs(summary)}`,
    `LOCATION:${escapeIcs(location)}`,
    `DESCRIPTION:${escapeIcs(details)}`,
    `URL:${SITE_URL}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeIcs(summary)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
