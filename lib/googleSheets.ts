import "server-only";
import { google } from "googleapis";
import type { RSVPInput } from "./validators";
import { sanitizeForSheets } from "./sanitize";

const SHEET_TAB = "RSVPs";

function isConfigured() {
  return Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_PRIVATE_KEY &&
      process.env.GOOGLE_SHEET_ID
  );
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
    console.warn(
      "[rsvp] GOOGLE_* env vars not set — skipping Sheets write, logging instead:",
      { ...data, ...meta }
    );
    return { persisted: false };
  }

  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: (process.env.GOOGLE_PRIVATE_KEY as string).replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  const totalGuests = data.attending === "no" ? 0 : data.adults + data.children;

  const row = [
    new Date().toISOString(),
    meta.referenceId,
    sanitizeForSheets(data.name),
    sanitizeForSheets(data.phone),
    data.attending,
    data.adults,
    data.children,
    totalGuests,
    sanitizeForSheets(data.guestNames.join(", ")),
    sanitizeForSheets(data.message ?? ""),
    meta.userAgent,
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: `${SHEET_TAB}!A:K`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [row] },
  });

  return { persisted: true };
}
