/**
 * Standalone newsletter API for The Image Project.
 * Paste this file into a new project at script.google.com.
 * Run setupNewsletterApi() once, then deploy the project as a Web app.
 */

const NEWSLETTER_SPREADSHEET_NAME = 'The Image Project Newsletter Subscribers';
const NEWSLETTER_SHEET_NAME = 'Subscribers';
const NEWSLETTER_SHEET_ID_PROPERTY = 'NEWSLETTER_SPREADSHEET_ID';
const NEWSLETTER_HEADERS = ['Email', 'Subscribed At', 'Source', 'Status'];

/**
 * Run once from the Apps Script editor. Creates the storage spreadsheet
 * automatically and saves its ID in Script Properties.
 */
function setupNewsletterApi() {
  const spreadsheet = getOrCreateSpreadsheet_();
  const sheet = getOrCreateNewsletterSheet_(spreadsheet);
  Logger.log('Newsletter spreadsheet: ' + spreadsheet.getUrl());
  Logger.log('Storage tab: ' + sheet.getName());
  return 'Newsletter API storage is ready: ' + spreadsheet.getUrl();
}

/** Health check: GET /exec */
function doGet() {
  return jsonResponse_({
    ok: true,
    service: 'The Image Project newsletter API',
    message: 'Ready to accept newsletter subscriptions.',
  });
}

/** Subscription endpoint: POST /exec with an email field. */
function doPost(event) {
  try {
    const data = readRequestData_(event);

    // Silently accept automated submissions without storing them.
    if (String(data['bot-field'] || '').trim()) {
      return jsonResponse_({ ok: true, message: 'Subscription received.' });
    }

    const email = String(data.email || '').trim().toLowerCase();
    if (!isValidEmail_(email)) {
      return jsonResponse_({ ok: false, message: 'Enter a valid email address.' });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const spreadsheet = getOrCreateSpreadsheet_();
      const sheet = getOrCreateNewsletterSheet_(spreadsheet);
      const lastRow = sheet.getLastRow();

      if (lastRow > 1) {
        const existingEmail = sheet
          .getRange(2, 1, lastRow - 1, 1)
          .createTextFinder(email)
          .matchCase(false)
          .matchEntireCell(true)
          .findNext();

        if (existingEmail) {
          return jsonResponse_({ ok: true, message: 'This email is already subscribed.' });
        }
      }

      sheet.appendRow([email, new Date(), 'Website newsletter form', 'Subscribed']);
      return jsonResponse_({ ok: true, message: 'Thank you for subscribing.' });
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    console.error(error);
    return jsonResponse_({
      ok: false,
      message: 'The subscription could not be saved. Please try again later.',
    });
  }
}

function getOrCreateSpreadsheet_() {
  const properties = PropertiesService.getScriptProperties();
  const savedId = properties.getProperty(NEWSLETTER_SHEET_ID_PROPERTY);
  if (savedId) return SpreadsheetApp.openById(savedId);

  const spreadsheet = SpreadsheetApp.create(NEWSLETTER_SPREADSHEET_NAME);
  properties.setProperty(NEWSLETTER_SHEET_ID_PROPERTY, spreadsheet.getId());
  return spreadsheet;
}

function getOrCreateNewsletterSheet_(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(NEWSLETTER_SHEET_NAME);
  if (!sheet) {
    const sheets = spreadsheet.getSheets();
    const defaultSheet = sheets.length === 1 && sheets[0].getName() === 'Sheet1'
      && sheets[0].getLastRow() === 0
      ? sheets[0]
      : null;
    if (defaultSheet) {
      defaultSheet.setName(NEWSLETTER_SHEET_NAME);
      sheet = defaultSheet;
    } else {
      sheet = spreadsheet.insertSheet(NEWSLETTER_SHEET_NAME);
    }
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, NEWSLETTER_HEADERS.length).setValues([NEWSLETTER_HEADERS]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, NEWSLETTER_HEADERS.length).setFontWeight('bold');
  }

  return sheet;
}

function readRequestData_(event) {
  if (!event) return {};

  const contentType = event.postData && event.postData.type
    ? event.postData.type.toLowerCase()
    : '';

  if (contentType.indexOf('application/json') !== -1) {
    return JSON.parse(event.postData.contents || '{}');
  }

  return event.parameter || {};
}

function isValidEmail_(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Apps Script ContentService cannot set CORS headers; a validated JSONP callback lets the page read the response. */
