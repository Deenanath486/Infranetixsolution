/*
 * ============================================================
 * INFRANETIX SOLUTIONS — Google Apps Script Web App
 * ============================================================
 * SETUP INSTRUCTIONS:
 * 1. Go to: https://sheets.google.com
 * 2. Create a new spreadsheet — name it: "INFRANETIX CRM"
 * 3. Open: Extensions > Apps Script
 * 4. Delete existing code, paste THIS entire file
 * 5. Click "Save" (Ctrl+S)
 * 6. Click "Deploy" > "New Deployment"
 * 7. Type: "Web App"
 * 8. Execute as: "Me"
 * 9. Who has access: "Anyone"
 * 10. Click "Deploy" — Copy the Web App URL
 * 11. Paste that URL in: assets/js/sheets-config.js → SHEET_URL
 * ============================================================
 */

const SHEET_NAMES = {
  INTERNET  : "Internet Enquiries",
  CCTV      : "CCTV Requests",
  NETWORK   : "Network & NOC Jobs",
  SUPPORT   : "Support Tickets",
  ALL       : "All Submissions"
};

// ---- Main entry point ----
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss   = SpreadsheetApp.getActiveSpreadsheet();
    const type = data.requestType || "SUPPORT";

    // Write to specific sheet
    writeToSheet(ss, getSheetName(type), data);

    // Always write to ALL sheet too
    writeToSheet(ss, SHEET_NAMES.ALL, data);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success", id: data.id }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ---- CORS preflight ----
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", message: "INFRANETIX CRM API running" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getSheetName(type) {
  const map = {
    "INTERNET" : SHEET_NAMES.INTERNET,
    "CCTV"     : SHEET_NAMES.CCTV,
    "NETWORK"  : SHEET_NAMES.NETWORK,
    "SUPPORT"  : SHEET_NAMES.SUPPORT,
  };
  return map[type] || SHEET_NAMES.SUPPORT;
}

function writeToSheet(ss, sheetName, data) {
  let sheet = ss.getSheetByName(sheetName);

  // Create sheet if it doesn't exist
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    // Add headers based on sheet type
    addHeaders(sheet, sheetName);
  }

  // Build row based on type
  const row = buildRow(data, sheetName);
  sheet.appendRow(row);

  // Auto-resize columns
  sheet.autoResizeColumns(1, row.length);
}

function addHeaders(sheet, sheetName) {
  let headers = [];

  if (sheetName === SHEET_NAMES.INTERNET) {
    headers = ["Ref ID","Date","Time","Full Name","Mobile","Email","Location",
               "Service Type","Bandwidth","Usage Type","Static IP","SLA",
               "Users/Devices","Additional Notes","Status","Quotation (₹/mo)"];
  } else if (sheetName === SHEET_NAMES.CCTV) {
    headers = ["Ticket ID","Date","Time","Full Name","Mobile","Email","Location",
               "Request Type","No. of Cameras","Camera Type","Existing System",
               "Issue Description","Priority","Status","Assigned To"];
  } else if (sheetName === SHEET_NAMES.NETWORK) {
    headers = ["Job ID","Date","Time","Full Name","Mobile","Email","Location",
               "Service Type","Device/Equipment","Network Details",
               "Job Description","Priority","Status","Assigned To"];
  } else if (sheetName === SHEET_NAMES.SUPPORT) {
    headers = ["Ticket ID","Date","Time","Full Name","Mobile","Email",
               "Issue Type","Priority","Description","Status","Resolved By","Resolution Notes"];
  } else {
    // ALL sheet
    headers = ["ID","Date","Time","Type","Full Name","Mobile","Email",
               "Location","Service/Issue","Details","Priority","Status"];
  }

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length)
    .setBackground("#0a1628")
    .setFontColor("#ffffff")
    .setFontWeight("bold");
  sheet.setFrozenRows(1);
}

function buildRow(data, sheetName) {
  const now  = new Date();
  const date = Utilities.formatDate(now, "Asia/Kolkata", "dd/MM/yyyy");
  const time = Utilities.formatDate(now, "Asia/Kolkata", "HH:mm:ss");

  if (sheetName === SHEET_NAMES.INTERNET) {
    return [
      data.id || generateId("ENQ"),
      date, time,
      data.fullName    || "",
      data.mobile      || "",
      data.email       || "",
      data.location    || "",
      data.serviceType || "",
      data.bandwidth   || "",
      data.usageType   || "",
      data.staticIP    || "No",
      data.sla         || "Standard",
      data.users       || "",
      data.requirements|| "",
      "New", ""
    ];
  } else if (sheetName === SHEET_NAMES.CCTV) {
    return [
      data.id || generateId("CCTV"),
      date, time,
      data.fullName      || "",
      data.mobile        || "",
      data.email         || "",
      data.location      || "",
      data.cctvRequestType|| "New Installation",
      data.numCameras    || "",
      data.cameraType    || "",
      data.existingSystem|| "No",
      data.description   || "",
      data.priority      || "Normal",
      "New", ""
    ];
  } else if (sheetName === SHEET_NAMES.NETWORK) {
    return [
      data.id || generateId("JOB"),
      date, time,
      data.fullName    || "",
      data.mobile      || "",
      data.email       || "",
      data.location    || "",
      data.serviceType || "",
      data.equipment   || "",
      data.networkDetails|| "",
      data.description || "",
      data.priority    || "Normal",
      "New", ""
    ];
  } else if (sheetName === SHEET_NAMES.SUPPORT) {
    return [
      data.id || generateId("TKT"),
      date, time,
      data.fullName    || "",
      data.mobile      || "",
      data.email       || "",
      data.issueType   || "",
      data.priority    || "Normal",
      data.description || "",
      "Open", "", ""
    ];
  } else {
    // ALL sheet
    return [
      data.id || "",
      date, time,
      data.requestType || "SUPPORT",
      data.fullName    || "",
      data.mobile      || "",
      data.email       || "",
      data.location    || "",
      data.serviceType || data.issueType || "",
      data.description || data.requirements || "",
      data.priority    || "Normal",
      "New"
    ];
  }
}

function generateId(prefix) {
  return prefix + "-" + new Date().getTime();
}
