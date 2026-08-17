const SHEET_NAME = 'Predictions';

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['ID','Timestamp','Real Name','Nickname','Supported Team', ...Array.from({length:20},(_,i)=>`Rank ${i+1}`)]);
  }
  sh.appendRow([data.id, data.timestamp, data.realName, data.nickname, data.supportedTeam, ...data.ranks]);
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const values = sh ? sh.getDataRange().getValues() : [];
  return ContentService.createTextOutput(JSON.stringify(values)).setMimeType(ContentService.MimeType.JSON);
}
