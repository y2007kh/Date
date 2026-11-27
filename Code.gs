// Google Apps Script — اربطه بجدول Google Sheets فارغ.
const SHEET_NAME = 'Bookings';
const ADMIN_KEY = 'CHANGE_THIS_TO_A_LONG_RANDOM_SECRET';
function sheet_(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  let sh=ss.getSheetByName(SHEET_NAME);
  if(!sh){sh=ss.insertSheet(SHEET_NAME);sh.appendRow(['createdAt','date','time','movie','flavor','wish']);}
  return sh;
}
function doPost(e){
  try{
    const d=JSON.parse(e.postData.contents);
    sheet_().appendRow([d.createdAt||new Date().toISOString(),d.date||'',d.time||'',d.movie||'',d.flavor||'',d.wish||'']);
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  }catch(err){return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);}
}
function doGet(e){
  if(e.parameter.action!=='list')return ContentService.createTextOutput('Popcorn booking endpoint');
  if(e.parameter.key!==ADMIN_KEY)return ContentService.createTextOutput(JSON.stringify({ok:false,error:'Unauthorized'})).setMimeType(ContentService.MimeType.JSON);
  const values=sheet_().getDataRange().getValues();
  const rows=values.slice(1).map(r=>({createdAt:r[0],date:r[1],time:r[2],movie:r[3],flavor:r[4],wish:r[5]}));
  return ContentService.createTextOutput(JSON.stringify({ok:true,rows})).setMimeType(ContentService.MimeType.JSON);
}