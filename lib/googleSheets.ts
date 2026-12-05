import "server-only";
import { google, type sheets_v4 } from "googleapis";
import type { RSVPInput } from "./validators";
import { sanitizeForSheets } from "./sanitize";
import { EVENT } from "./constants";

/**
 * Reception responses get their own tab. The original "RSVPs" tab, which holds
 * any engagement-ceremony responses, is never read, modified or deleted.
 */
const SHEET_TAB = "Reception RSVPs";

const HEADER = [
  "Submitted At (UTC)",
  "Event",
  "Reference",
  "Name",
  "Phone",
  "Attending",
  "Adults",
  "Children",
  "Confirmed Guests", // 0 for declines, so SUM of this column = reception headcount
  "Additional Guest Names",
  "Message",
  "User Agent",
];

function isConfigured() {
  return Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_PRIVATE_KEY &&
      process.env.GOOGLE_SHEET_ID
  );
}

let tabReady: Promise<void> | null = null;

/** Creates the reception tab (with a header row) the first time it's needed. */
function ensureTab(sheets: sheets_v4.Sheets, spreadsheetId: string) {
  tabReady ??= (async () => {
    const meta = await sheets.spreadsheets.get({
      spreadsheetId,
      fields: "sheets.properties.title",
    });
    const exists = meta.data.sheets?.some((s) => s.properties?.title === SHEET_TAB);
    if (exists) return;

    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: {
        requests: [
          {
            addSheet: {
              properties: { title: SHEET_TAB, gridProperties: { frozenRowCount: 1 } },
            },
          },
        ],
      },
    });
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `'${SHEET_TAB}'!A1`,
      valueInputOption: "RAW",
      requestBody: { values: [HEADER] },
    });
  })().catch((err) => {
    tabReady = null; // retry on the next submission rather than caching a failure
    throw err;
  });
  return tabReady;
}

/**
 * Appends one RSVP row to the private Google Sheet via a service account scoped
 * to that single sheet. If credentials aren't configured yet (e.g. local/dev
 * before the client shares a Sheet), this logs instead of throwing so the rest
 * of the flow — and the deployed preview — still works end to end.
 */
export async function appendRsvpRow(
  data: RSVPInput,
  meta: { referenceId: string; userAgent: string }
): Promise<{ persisted: boolean }> {
  if (!isConfigured()) {
    // Reference only: guest names and phone numbers are kept out of logs.
    console.warn("[rsvp] GOOGLE_* env vars not set — skipping Sheets write:", meta.referenceId);
    return { persisted: false };
  }

  const spreadsheetId = process.env.GOOGLE_SHEET_ID as string;
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: (process.env.GOOGLE_PRIVATE_KEY as string).replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  await ensureTab(sheets, spreadsheetId);

  const confirmedGuests = data.attending === "no" ? 0 : data.adults + data.children;

  const row = [
    new Date().toISOString(),
    EVENT.occasion,
    meta.referenceId,
    sanitizeForSheets(data.name),
    sanitizeForSheets(data.phone),
    data.attending,
    data.attending === "no" ? 0 : data.adults,
    data.attending === "no" ? 0 : data.children,
    confirmedGuests,
    sanitizeForSheets(data.attending === "no" ? "" : data.guestNames.join(", ")),
    sanitizeForSheets(data.message ?? ""),
    sanitizeForSheets(meta.userAgent),
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `'${SHEET_TAB}'!A:L`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [row] },
  });

  return { persisted: true };
}
