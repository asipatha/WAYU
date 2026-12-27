// WAYU booking + review receiver. Paste into Google Sheet > Extensions > Apps Script.
const NOTIFY_EMAIL = '' // your email, to get a message for each entry

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const d = JSON.parse(e.postData.contents)
    const keys = ['subject', 'name', 'phone', 'email', 'place', 'checkIn', 'checkOut', 'travelers', 'rating', 'review', 'message']
    // the leading quote stops a value being run as a spreadsheet formula
    const clean = (v) => { const s = String(v || '').slice(0, 1000); return /^[=+\-@]/.test(s) ? "'" + s : s }
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    if (sheet.getLastRow() === 0) sheet.appendRow(['date'].concat(keys))
    sheet.appendRow([new Date()].concat(keys.map((k) => clean(d[k]))))
    if (NOTIFY_EMAIL) MailApp.sendEmail(NOTIFY_EMAIL, 'WAYU: ' + String(d.subject).slice(0, 80), keys.map((k) => k + ': ' + (d[k] || '')).join('\n'))
    return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON)
  } finally {
    lock.releaseLock()
  }
}
