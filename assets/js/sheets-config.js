/*
 * ============================================================
 * INFRANETIX SOLUTIONS — Google Sheets Configuration
 * ============================================================
 * STEP 1: Deploy Google Apps Script (see admin/google-apps-script.js)
 * STEP 2: Paste your Web App URL below in SHEET_URL
 * STEP 3: Save this file — all forms will start sending data to Sheets
 * ============================================================
 */

const INFRANETIX_CONFIG = {
  // Paste your Google Apps Script Web App URL here after deployment:
  SHEET_URL: "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE",

  // Set to true after you paste the URL above
  SHEETS_ENABLED: false,

  // Fallback: always save to localStorage too (backup)
  LOCAL_BACKUP: true
};

/* ============================================================
   UNIVERSAL FORM SUBMITTER
   Sends data to Google Sheets + saves to localStorage backup
   ============================================================ */
async function submitToSheets(data) {
  // Always save locally first (instant, no network needed)
  saveLocally(data);

  // If Sheets not configured yet, stop here
  if (!INFRANETIX_CONFIG.SHEETS_ENABLED ||
      INFRANETIX_CONFIG.SHEET_URL === "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE") {
    console.log("Sheets not configured yet. Data saved locally only.");
    return { success: true, local: true };
  }

  // Send to Google Sheets
  try {
    const response = await fetch(INFRANETIX_CONFIG.SHEET_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain" }, // Apps Script needs text/plain
      body: JSON.stringify(data)
    });
    const result = await response.json();
    return { success: result.status === "success", sheets: true, local: true };
  } catch (err) {
    console.error("Sheets submit failed:", err);
    return { success: true, local: true, sheetsError: err.message };
  }
}

// ---- Save to localStorage ----
function saveLocally(data) {
  const key = getStorageKey(data.requestType);
  const existing = JSON.parse(localStorage.getItem(key) || "[]");
  existing.push({ ...data, savedAt: new Date().toISOString() });
  localStorage.setItem(key, JSON.stringify(existing));

  // Also save to unified list
  const all = JSON.parse(localStorage.getItem("infranetix_all_requests") || "[]");
  all.push({ ...data, savedAt: new Date().toISOString() });
  localStorage.setItem("infranetix_all_requests", JSON.stringify(all));
}

function getStorageKey(type) {
  const map = {
    "INTERNET" : "infranetix_enquiries",
    "CCTV"     : "infranetix_cctv",
    "NETWORK"  : "infranetix_network",
    "SUPPORT"  : "infranetix_tickets"
  };
  return map[type] || "infranetix_tickets";
}

// ---- Generate unique ID ----
function generateRequestId(prefix) {
  return prefix + "-" + Date.now();
}

// ---- Get all requests of a type ----
function getRequests(type) {
  return JSON.parse(localStorage.getItem(getStorageKey(type)) || "[]").reverse();
}

// ---- Update request status locally ----
function updateRequestStatus(type, id, newStatus, note) {
  const key  = getStorageKey(type);
  const list = JSON.parse(localStorage.getItem(key) || "[]");
  const idx  = list.findIndex(x => x.id === id);
  if (idx !== -1) {
    list[idx].status = newStatus;
    if (note) list[idx].statusNote = note;
    list[idx].updatedAt = new Date().toLocaleString("en-IN");
    localStorage.setItem(key, JSON.stringify(list));
  }
  // Update in all_requests too
  const all = JSON.parse(localStorage.getItem("infranetix_all_requests") || "[]");
  const ai  = all.findIndex(x => x.id === id);
  if (ai !== -1) { all[ai].status = newStatus; localStorage.setItem("infranetix_all_requests", JSON.stringify(all)); }
}
