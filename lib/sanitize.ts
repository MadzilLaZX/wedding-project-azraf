/**
 * Guards against CSV/spreadsheet formula injection (OWASP): a cell value that
 * starts with = + - @ (or tab/CR) is interpreted as a formula by Sheets/Excel.
 * Prefixing with an apostrophe forces it to be read as plain text.
 */
export function sanitizeForSheets(value: string): string {
  if (/^[=+\-@\t\r]/.test(value)) {
    return `'${value}`;
  }
  return value;
}
