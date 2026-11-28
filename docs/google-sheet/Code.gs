/**
 * Sri Sai Cooling System: lead webhook for Google Sheets.
 * Paste this whole file into Extensions → Apps Script of your "Leads" spreadsheet.
 * Setup steps: docs/google-sheet/README.md
 *
 * The website POSTs JSON:
 *   { secret, action: "append", row: { time, leadCode, name, phone, ... } }
 *   { secret, action: "update", leadCode, fields: { area, preferredTime } }
 */

// ⚠️ Paste the SAME value you put in SHEET_WEBHOOK_SECRET (Vercel + .env.local).
const SECRET = "PASTE-YOUR-SHEET_WEBHOOK_SECRET-HERE";

const SHEET_NAME = "Leads";

// [key sent by the website, column heading]. Add columns at the END only.
const COLUMNS = [
  ["time", "Time (IST)"],
  ["leadCode", "Booking ID"],
  ["name", "Name"],
  ["phone", "Mobile"],
  ["service", "Service"],
  ["area", "Area"],
  ["preferredTime", "Preferred time"],
  ["status", "Status"], // you fill this in: New / Called / Booked / Done / Lost
  ["preferredDate", "Preferred date"],
  ["acType", "AC type"],
  ["message", "Problem"],
  ["email", "Email"],
  ["source", "Form"],
  ["page", "Page"],
  ["landingPage", "Landing page"],
  ["referrer", "Referrer"],
  ["utm_source", "utm_source"],
  ["utm_medium", "utm_medium"],
  ["utm_campaign", "utm_campaign"],
  ["utm_term", "utm_term"],
  ["utm_content", "utm_content"],
  ["gclid", "gclid"],
  ["variant", "A/B variant"],
];

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.secret !== SECRET) return reply({ ok: false, error: "unauthorized" });

    const lock = LockService.getScriptLock(); // two leads at the same second never clash
    lock.waitLock(10000);
    try {
      const sheet = getSheet();
      if (body.action === "append") {
        const row = body.row || {};
        sheet.appendRow(COLUMNS.map(([key]) => (key === "status" ? "New" : safe(row[key]))));
        return reply({ ok: true });
      }
      if (body.action === "update") {
        const rowNumber = findRow(sheet, String(body.leadCode || ""));
        if (!rowNumber) return reply({ ok: false, error: "lead not found" });
        const fields = body.fields || {};
        COLUMNS.forEach(([key], i) => {
          if (fields[key]) sheet.getRange(rowNumber, i + 1).setValue(safe(fields[key]));
        });
        return reply({ ok: true });
      }
      return reply({ ok: false, error: "unknown action" });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

/** Open the Web app URL in a browser to check the deployment works. */
function doGet() {
  return reply({ ok: true, message: "Lead webhook is running. The website sends leads with POST." });
}

/** Run this once from the editor (▶ Run) to test, then delete the test row. */
function testAppend() {
  const fake = { postData: { contents: JSON.stringify({
    secret: SECRET,
    action: "append",
    row: { time: new Date().toLocaleString("en-IN"), leadCode: "SSC-TEST-0000", name: "Test Lead", phone: "+91 98765 43210", service: "AC General Service", source: "test" },
  }) } };
  Logger.log(doPost(fake).getContent());
}

/* ---------- helpers ---------- */

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map(([, heading]) => heading));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold");
  }
  return sheet;
}

function findRow(sheet, leadCode) {
  if (!/^SSC-\d{8}-\d{4}$/.test(leadCode)) return 0;
  const col = COLUMNS.findIndex(([key]) => key === "leadCode") + 1;
  const cell = sheet.getRange(1, col, sheet.getLastRow()).createTextFinder(leadCode).matchEntireCell(true).findNext();
  return cell ? cell.getRow() : 0;
}

/**
 * Text from website visitors must never run as a spreadsheet formula
 * (e.g. a "name" of =HYPERLINK(...)). A leading ' makes Sheets treat it as plain text.
 * This also keeps "+91 98765 43210" from being read as a formula.
 */
function safe(value) {
  const v = value === undefined || value === null ? "" : String(value).slice(0, 1000);
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
