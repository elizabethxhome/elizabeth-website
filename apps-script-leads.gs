/**
 * EC readiness check — saves each submission to your Google Sheet
 * and emails you so you see it without opening the sheet.
 *
 * Paste this whole file into Apps Script (Extensions → Apps Script in your
 * sheet), change NOTIFY_EMAIL below, then deploy it as a web app.
 * Full instructions are in SETUP-GUIDE.md, step 13.
 */

// ── change this to the address you want the alerts at ──
const NOTIFY_EMAIL = 'your@email.com';

// the tab the submissions go into. It is created automatically.
const TAB = 'ECLeads';

const HEADERS = ['When','Name','Phone','Owns now','Verdict','Budget',
                 'Income','Age','Cash','CPF','Sale proceeds','Other debt','Flags'];

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const sheet = getSheet_();

    sheet.appendRow([
      new Date(),
      d.name || '', d.phone || '', d.owns || '',
      d.verdict || '', d.budget || '',
      d.income || '', d.age || '',
      d.cash || '', d.cpf || '', d.sale || '', d.debt || '',
      d.flags || ''
    ]);

    notify_(d);
    return ContentService.createTextOutput('ok');
  } catch (err) {
    // log it so a bad submission is visible in Executions rather than lost
    console.error('EC lead failed: ' + err + ' :: ' + (e && e.postData && e.postData.contents));
    return ContentService.createTextOutput('error');
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(TAB);
  if (!sheet) {
    sheet = ss.insertSheet(TAB);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function notify_(d) {
  if (!NOTIFY_EMAIL || NOTIFY_EMAIL === 'your@email.com') return;
  const phone = String(d.phone || '').replace(/\D/g, '');
  const lines = [
    'Name:     ' + (d.name   || '-'),
    'Phone:    ' + (d.phone  || '-'),
    'Owns now: ' + (d.owns   || '-'),
    '',
    'Result:   ' + (d.verdict || '-'),
    'Budget:   ' + (d.budget  || '-'),
    '',
    'Income:   ' + (d.income || '-'),
    'Age:      ' + (d.age    || '-'),
    'Cash:     ' + (d.cash   || '-'),
    'CPF:      ' + (d.cpf    || '-'),
    'Sale:     ' + (d.sale   || '-'),
    'Debt:     ' + (d.debt   || '-'),
    'Flags:    ' + (d.flags  || 'none'),
    '',
    phone ? 'WhatsApp them: https://wa.me/65' + phone : ''
  ];
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: 'EC check: ' + (d.name || 'someone') + ' — ' + (d.verdict || ''),
    body: lines.join('\n')
  });
}

/**
 * Run this once from the editor to check everything works before you
 * put the URL on your website. It writes one test row and emails you.
 */
function testRow() {
  doPost({ postData: { contents: JSON.stringify({
    name: 'Test Person', phone: '9123 4567', owns: 'HDB flat',
    verdict: 'Yes, you look ready to buy an EC', budget: '$1.48M',
    income: 15000, age: '35.0', cash: 200000, cpf: 250000,
    sale: 400000, debt: 0, flags: ''
  })}});
}
