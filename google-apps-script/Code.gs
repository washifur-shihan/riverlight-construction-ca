/**
 * Riverlight Development – Free Estimates + Investment ROI Appointments -> Google Sheet + Email Notification
 * Paste into Extensions -> Apps Script of your Google Sheet, then deploy as a Web App.
 */
const DEFAULT_NOTIFY_EMAIL = "roveniq.technologies@gmail.com";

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

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sendNotificationEmail(data) {
  const recipient = (data.notifyEmail || DEFAULT_NOTIFY_EMAIL).trim();
  if (!recipient) return;

  const isRoi = data.formType === "roi";
  const subject = isRoi
    ? "[Riverlight] New Investment ROI Appointment — " + (data.name || "Client")
    : "[Riverlight] New Free Estimate Request — " + (data.name || "Client");

  const rows = isRoi
    ? [
        ["Appointment Type", "Investment ROI Appointment"],
        ["Name", data.name],
        ["Phone", data.phone],
        ["Email", data.email],
        ["Property Type", data.propertyType],
        ["Capital / Budget Range", data.budgetRange],
        ["Primary Investment Goal", data.investmentGoal],
        ["Preferred Date", data.date],
        ["Time Slot", data.slot],
        ["Notes", data.details || "—"],
      ]
    : [
        ["Appointment Type", "Free Estimate"],
        ["Name", data.name],
        ["Phone", data.phone],
        ["Email", data.email],
        ["Service", data.service],
        ["Preferred Date", data.date],
        ["Time Slot", data.slot],
        ["Project Details", data.details || "—"],
        ["Photo Reference", data.photoNote || "—"],
      ];

  const textBody = rows.map(function (r) { return r[0] + ": " + (r[1] || ""); }).join("\n");
  const htmlRows = rows
    .map(function (r) {
      return (
        "<tr>" +
        '<td style="padding:8px 12px;border:1px solid #e5e1d6;background:#f7f5ef;font-weight:600;color:#10223a;width:180px;">' + escapeHtml(r[0]) + "</td>" +
        '<td style="padding:8px 12px;border:1px solid #e5e1d6;color:#1b2433;">' + escapeHtml(r[1]) + "</td>" +
        "</tr>"
      );
    })
    .join("");

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;max-width:600px;color:#1b2433;">' +
    '<div style="background:#10223a;color:#ffffff;padding:16px 20px;border-bottom:3px solid #c4a35a;">' +
    '<strong style="letter-spacing:2px;">RIVERLIGHT DEVELOPMENT</strong>' +
    '<div style="font-size:13px;color:#c4a35a;margin-top:4px;">' + (isRoi ? "Investment ROI Appointment" : "Free Estimate Request") + "</div>" +
    "</div>" +
    '<table style="width:100%;border-collapse:collapse;margin-top:16px;font-size:14px;">' + htmlRows + "</table>" +
    '<p style="font-size:12px;color:#5f6b7d;margin-top:16px;">Reply directly to this email to contact ' + escapeHtml(data.name || "the client") + ".</p>" +
    "</div>";

  const options = {
    to: recipient,
    subject: subject,
    body: textBody,
    htmlBody: htmlBody,
  };
  if (data.email) {
    options.replyTo = data.email;
  }

  MailApp.sendEmail(options);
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

    let emailSent = false;
    try {
      sendNotificationEmail(data);
      emailSent = true;
    } catch (mailErr) {
      Logger.log("Email failed: " + mailErr);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true, emailSent: emailSent })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput("Riverlight booking endpoint is running (Free Estimates & ROI Appointments -> Sheets + Email).");
}
