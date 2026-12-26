/**
 * Discovery chat booking — reads your real free time and writes the
 * appointment straight into your Google Calendar.
 *
 * Paste this into a NEW Apps Script project (script.google.com → New project),
 * change the settings below, then deploy it as a web app.
 * Setup instructions are in SETUP-GUIDE.md, step 16.
 *
 * This is separate from apps-script-leads.gs. Keep them in two projects.
 */

// ── settings ──────────────────────────────────────────────────────────

const NOTIFY_EMAIL = 'your@email.com';   // where booking alerts go
const YOUR_NAME    = 'Elizabeth Chua';
const YOUR_PHONE   = '8774 6637';

const SLOT_MIN     = 20;   // how long a discovery chat runs
const GAP_MIN      = 10;   // breathing room between chats
const DAYS_AHEAD   = 14;   // how far ahead people can book
const MIN_NOTICE_H = 3;    // no bookings sooner than this many hours away
const MAX_SLOTS    = 60;   // most slots to offer at once

// When you're available. 0 = Sunday, 1 = Monday ... 6 = Saturday.
// Use 24-hour times. An empty list means you don't take chats that day.
const HOURS = {
  0: [],
  1: [['10:00', '12:00'], ['14:00', '18:00']],
  2: [['10:00', '12:00'], ['14:00', '18:00']],
  3: [['10:00', '12:00'], ['14:00', '18:00']],
  4: [['10:00', '12:00'], ['14:00', '18:00']],
  5: [['10:00', '12:00'], ['14:00', '17:00']],
  6: [['10:00', '13:00']]
};

// ── the web app ───────────────────────────────────────────────────────

function doGet(e) {
  const p  = e.parameter || {};
  const cb = (p.callback || 'cb').replace(/[^A-Za-z0-9_$.]/g, '');
  let out;
  try {
    out = p.action === 'book' ? book_(p) : { ok: true, slots: slots_() };
  } catch (err) {
    console.error(err);
    out = { ok: false, reason: 'error' };
  }
  return ContentService
    .createTextOutput(cb + '(' + JSON.stringify(out) + ')')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

/** Every open slot in the next DAYS_AHEAD days, as ISO strings. */
function slots_() {
  const cal   = CalendarApp.getDefaultCalendar();
  const now   = new Date();
  const from  = new Date(now.getTime() + MIN_NOTICE_H * 3600e3);
  const until = new Date(now.getTime() + DAYS_AHEAD * 864e5);

  // anything already in the diary that actually blocks time
  const busy = cal.getEvents(from, until).filter(function (ev) {
    if (ev.isAllDayEvent()) return false;
    if (ev.getTransparency && ev.getTransparency() === CalendarApp.EventTransparency.TRANSPARENT) return false;
    if (ev.getMyStatus && ev.getMyStatus() === CalendarApp.GuestStatus.NO) return false;
    return true;
  }).map(function (ev) { return [ev.getStartTime().getTime(), ev.getEndTime().getTime()]; });

  const out = [];
  const day = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  for (let d = 0; d <= DAYS_AHEAD && out.length < MAX_SLOTS; d++) {
    const date = new Date(day.getTime() + d * 864e5);
    const windows = HOURS[date.getDay()] || [];

    for (let w = 0; w < windows.length; w++) {
      const open  = at_(date, windows[w][0]);
      const close = at_(date, windows[w][1]);

      for (let t = open.getTime(); t + SLOT_MIN * 60e3 <= close.getTime(); t += (SLOT_MIN + GAP_MIN) * 60e3) {
        if (out.length >= MAX_SLOTS) break;
        const s = t, e = t + SLOT_MIN * 60e3;
        if (s < from.getTime()) continue;
        if (busy.some(function (b) { return s < b[1] && e > b[0]; })) continue;
        out.push(new Date(s).toISOString());
      }
    }
  }
  return out;
}

/** Create the appointment, after checking the slot is still free. */
function book_(p) {
  const name  = String(p.name  || '').trim();
  const phone = String(p.phone || '').trim();
  const email = String(p.email || '').trim();
  const owns  = String(p.owns  || '').trim();
  const note  = String(p.note  || '').trim();
  const start = new Date(p.start);

  if (!name || !phone || !email || isNaN(start.getTime())) return { ok: false, reason: 'missing' };
  if (start.getTime() < Date.now() + 60e3)                  return { ok: false, reason: 'past' };

  const end = new Date(start.getTime() + SLOT_MIN * 60e3);
  const cal = CalendarApp.getDefaultCalendar();

  // someone may have taken it while this person was filling the form in
  const clash = cal.getEvents(start, end).some(function (ev) {
    return !ev.isAllDayEvent();
  });
  if (clash) return { ok: false, reason: 'taken' };

  const ev = cal.createEvent(
    'Discovery chat — ' + name,
    start, end,
    {
      description:
        'Booked from the website.\n\n' +
        'Name:   ' + name + '\n' +
        'Mobile: ' + phone + '\n' +
        'Email:  ' + email + '\n' +
        'Owns:   ' + (owns || '-') + '\n\n' +
        (note ? 'They said:\n' + note + '\n\n' : '') +
        'WhatsApp them: https://wa.me/65' + phone.replace(/\D/g, ''),
      guests: email,
      sendInvites: true
    }
  );
  ev.addPopupReminder(30);

  notify_(name, phone, email, owns, note, start);
  return { ok: true, when: pretty_(start) };
}

// ── helpers ───────────────────────────────────────────────────────────

function at_(date, hhmm) {
  const bits = hhmm.split(':');
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), +bits[0], +bits[1], 0, 0);
}

function pretty_(d) {
  return Utilities.formatDate(d, Session.getScriptTimeZone(), "EEE d MMM 'at' h:mm a");
}

function notify_(name, phone, email, owns, note, start) {
  if (!NOTIFY_EMAIL || NOTIFY_EMAIL === 'your@email.com') return;
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: 'Discovery chat booked: ' + name + ' — ' + pretty_(start),
    body: [
      name + ' booked a discovery chat.',
      '',
      'When:   ' + pretty_(start),
      'Mobile: ' + phone,
      'Email:  ' + email,
      'Owns:   ' + (owns || '-'),
      '',
      note ? 'They said:\n' + note + '\n' : '',
      'WhatsApp them: https://wa.me/65' + phone.replace(/\D/g, ''),
      '',
      'It is already in your calendar and they have the invite.'
    ].join('\n')
  });
}

/**
 * Run this once from the editor before you deploy. It prints the first few
 * open slots it found, so you can see the availability rules are right.
 */
function testSlots() {
  const s = slots_();
  Logger.log('Found ' + s.length + ' open slots.');
  s.slice(0, 8).forEach(function (iso) { Logger.log(pretty_(new Date(iso))); });
}
