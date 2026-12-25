/**
 * IRIS TOURS Mongolia — Google Sheets Inquiry Webhook & Email Alert Script
 *
 * Paste this entire file into Extensions → Apps Script inside your Google Sheet.
 * See SETUP-GUIDE.md for the 2-minute deployment steps.
 */

const RECIPIENTS = [
  'info@iristours.mn',
  'ninjind@gmail.com',
  'khotul.sarankhukhuu@gmail.com'
];

const SHEET_NAME = 'Inquiries';
const HEADERS = [
  'Timestamp',
  'Type',
  'Status',
  'Reference',
  'Language',
  'Name',
  'Email',
  'Phone / Messaging',
  'Tour / Subject',
  'Departure Date',
  'Travelers',
  'Lodging',
  'Message'
];

// Set to true if you also want travelers to receive a short automatic confirmation email.
const SEND_AUTO_REPLY = false;

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// Prevent spreadsheet formula injection (CWE-1236)
function sanitizeCell(value, maxLen) {
  const s = String(value == null ? '' : value)
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLen || 2000);
  if (/^[=+\-@\t\r]/.test(s)) {
    return "'" + s;
  }
  return s;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#f1f5f9');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doGet() {
  return jsonResponse({ status: 'ok', service: 'IRIS TOURS Inquiry Webhook' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    if (!lock.tryLock(10000)) {
      return jsonResponse({ ok: false, error: 'busy' });
    }

    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    // Basic spam honeypot check
    if (data.website && String(data.website).trim() !== '') {
      return jsonResponse({ ok: true });
    }

    const name = sanitizeCell(data.name, 200);
    const email = String(data.email || '').trim().slice(0, 200);
    const type = data.type === 'booking' ? 'Booking' : 'Contact';

    if (!name || !isValidEmail(email)) {
      return jsonResponse({ ok: false, error: 'invalid_input' });
    }

    const reference = sanitizeCell(data.reference || '', 60);
    const language = sanitizeCell(data.language || 'en', 10);
    const phone = sanitizeCell(data.phone || '', 120);
    const tourOrSubject = sanitizeCell(data.tourOrSubject || '', 250);
    const departureDate = sanitizeCell(data.departureDate || '', 40);
    const travelers = data.travelers ? sanitizeCell(data.travelers, 10) : '';
    const lodging = sanitizeCell(data.lodging || '', 60);
    const message = sanitizeCell(data.message || '', 4000);
    const timestamp = new Date().toISOString();

    const sheet = getOrCreateSheet();
    sheet.appendRow([
      timestamp,
      type,
      'New',
      reference,
      language,
      name,
      sanitizeCell(email, 200),
      phone,
      tourOrSubject,
      departureDate,
      travelers,
      lodging,
      message
    ]);

    const subject = '[IRIS TOURS ' + type + (reference ? ' ' + reference : '') + '] ' + (tourOrSubject || name);
    const bodyLines = [
      'New website ' + type.toLowerCase() + ' received:',
      '',
      'Reference: ' + (reference || '-'),
      'Language: ' + language.toUpperCase(),
      'Name: ' + name,
      'Email: ' + email,
      phone ? 'Phone / Messaging: ' + phone : null,
      tourOrSubject ? (type === 'Booking' ? 'Tour / Region: ' : 'Subject: ') + tourOrSubject : null,
      departureDate ? 'Departure Date: ' + departureDate : null,
      travelers ? 'Travelers: ' + travelers : null,
      lodging ? 'Lodging: ' + lodging : null,
      '',
      'Message / Notes:',
      message || '(none)',
      '',
      'Hit Reply to respond directly to ' + email + '.',
      'All inquiries are logged in your Google Sheet.'
    ].filter(function (line) { return line !== null; });

    MailApp.sendEmail({
      to: RECIPIENTS.join(','),
      subject: subject,
      body: bodyLines.join('\n'),
      replyTo: email,
      name: 'IRIS TOURS Website'
    });

    if (SEND_AUTO_REPLY) {
      MailApp.sendEmail({
        to: email,
        subject: 'Thank you for contacting IRIS TOURS Mongolia (' + (reference || 'Inquiry') + ')',
        body: [
          'Dear ' + name + ',',
          '',
          'Thank you for reaching out to IRIS TOURS Mongolia. We have received your ' + type.toLowerCase() + (reference ? ' (Reference: ' + reference + ')' : '') + ' and our Ulaanbaatar team will reply shortly.',
          '',
          'Best regards,',
          'IRIS TOURS LLC',
          'info@iristours.mn'
        ].join('\n'),
        name: 'IRIS TOURS LLC'
      });
    }

    return jsonResponse({ ok: true, reference: reference });
  } catch (err) {
    return jsonResponse({ ok: false, error: 'server_error' });
  } finally {
    try {
      lock.releaseLock();
    } catch (e2) {
      // ignore release failure
    }
  }
}
