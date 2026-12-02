/**
 * Riverlight Development – booking form → Google Sheet
 * Paste into Extensions → Apps Script of your Google Sheet, then deploy as a Web App.
 * See ../README.md for step-by-step instructions.
 */
const SHEET_NAME = "Bookings";
const HEADERS = ["Received At", "Name", "Phone", "Email", "Service", "Preferred Date", "Time Slot", "Details", "Status"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#10223A").setFontColor("#ffffff");
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      new Date(),
      data.name || "",
      "'" + (data.phone || ""),   // leading ' keeps phone numbers as text
      data.email || "",
      data.service || "",
      data.date || "",
      data.slot || "",
      data.details || "",
      "New",
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: visiting the URL in a browser confirms the deployment is live.
function doGet() {
  return ContentService.createTextOutput("Riverlight booking endpoint is running.");
}
