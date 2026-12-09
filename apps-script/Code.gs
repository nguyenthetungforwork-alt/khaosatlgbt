// Google Apps Script: nhận phiếu khảo sát LGBT và ghi vào Google Sheet.
// Cách dùng: xem HUONG-DAN.md
const SHEET_NAME = 'Phản hồi';
const FOLDER_NAME = 'LGBT khảo sát - ảnh lỗi';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const a = d.answers || {};
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    const keys = [];
    for (let n = 1; n <= 30; n++) keys.push('q' + n, 'q' + n + '_d', 'q' + n + '_note');
    if (sh.getLastRow() === 0) sh.appendRow(['Thời gian', 'Múi giờ', 'Màn hình'].concat(keys, ['Ảnh chụp lỗi']));
    const links = (d.images || []).slice(0, 2).map(function (u, i) {
      const m = /^data:image\/jpeg;base64,(.+)$/.exec(String(u));
      if (!m) return '';
      const blob = Utilities.newBlob(Utilities.base64Decode(m[1]), 'image/jpeg', 'loi-' + Date.now() + '-' + i + '.jpg');
      return folder_().createFile(blob).getUrl();
    }).filter(String);
    const clean = function (v) {
      v = Array.isArray(v) ? v.join('; ') : (v == null ? '' : String(v));
      return /^[=+\-@]/.test(v) ? "'" + v : v.slice(0, 5000);
    };
    sh.appendRow([new Date(), clean(d.tz), clean(d.screen)].concat(keys.map(function (k) { return clean(a[k]); }), [links.join('\n')]));
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function folder_() {
  const it = DriveApp.getFoldersByName(FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
}
