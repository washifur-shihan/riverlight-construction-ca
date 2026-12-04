/**
 * Riverlight Development – Free Estimates + Investment ROI Appointments -> Google Sheet
 * Paste into Extensions -> Apps Script of your Google Sheet, then deploy as a Web App.
 */
const ESTIMATE_SHEET = "Free Estimates";
const ESTIMATE_HEADERS = [
  "Received At", "Name", "Phone", "Email", "Service", "Preferred Date", "Time Slot", "Details", "Photo Ref", "Status"
];

const ROI_SHEET = "ROI Appointments";
const ROI_HEADERS = [
  "Received At", "Name", "Phone", "Email", "Property Type", "Budget Range", "Investment Goal", "Preferred Date", "Time Slot", "Notes", "Status"
];

function getOrCreateSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#10223A").setFontColor("#ffffff");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (data.formType === "roi") {
      const sheet = getOrCreateSheet(ss, ROI_SHEET, ROI_HEADERS);
      sheet.appendRow([
        new Date(),
        data.name || "",
        "'" + (data.phone || ""),
        data.email || "",
        data.propertyType || "",
        data.budgetRange || "",
        data.investmentGoal || "",
        data.date || "",
        data.slot || "",
        data.details || "",
        "New",
      ]);
    } else {
      const sheet = getOrCreateSheet(ss, ESTIMATE_SHEET, ESTIMATE_HEADERS);
      sheet.appendRow([
        new Date(),
        data.name || "",
        "'" + (data.phone || ""),
        data.email || "",
        data.service || "",
        data.date || "",
        data.slot || "",
        data.details || "",
        data.photoNote || "",
        "New",
      ]);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput("Riverlight booking endpoint is running (Free Estimates & ROI Appointments).");
}
