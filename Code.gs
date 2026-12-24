const SPREADSHEET_ID = "GANTI_DENGAN_ID_GOOGLE_SHEETS";
const SHEET_NAME = "RSVP";

function getSheet_() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Waktu kirim", "Nama", "Konfirmasi", "Jumlah tamu", "Ucapan"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doGet(e) {
  const action = e && e.parameter ? e.parameter.action : "";
  if (action === "list") {
    const sheet = getSheet_();
    const rows = sheet.getDataRange().getValues();
    const messages = rows.slice(1).map(row => ({
      timestamp: row[0] instanceof Date ? row[0].toISOString() : String(row[0]),
      name: String(row[1] || ""),
      attendance: String(row[2] || ""),
      guests: Number(row[3] || 1),
      message: String(row[4] || "")
    })).filter(item => item.message);
    return json_({ success: true, messages: messages.slice(-100) });
  }
  return json_({ success: true, message: "RSVP endpoint aktif." });
}

function doPost(e) {
  try {
    const p = e && e.parameter ? e.parameter : {};
    const name = String(p.name || "").trim().slice(0, 80);
    const attendance = String(p.attendance || "").trim();
    const guests = Math.min(5, Math.max(1, Number(p.guests || 1)));
    const message = String(p.message || "").trim().slice(0, 500);

    if (!name) return json_({ success: false, message: "Nama wajib diisi." });
    if (!["Hadir", "Berhalangan hadir"].includes(attendance)) {
      return json_({ success: false, message: "Konfirmasi kehadiran tidak valid." });
    }

    const sheet = getSheet_();
    sheet.appendRow([new Date(), name, attendance, guests, message]);
    return json_({ success: true, message: "Data berhasil disimpan." });
  } catch (error) {
    return json_({ success: false, message: error.message });
  }
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
