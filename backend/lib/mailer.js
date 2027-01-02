const nodemailer = require('nodemailer');
const { readCollection } = require('./store');

function getSmtpConfig() {
  const saved = readCollection('smtp', null);
  const host = (saved && saved.host) || process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt((saved && saved.port) || process.env.SMTP_PORT || '465', 10);
  const secure = saved && saved.secure !== undefined ? !!saved.secure : String(process.env.SMTP_SECURE || 'true') === 'true';
  const user = ((saved && saved.user) || process.env.SMTP_USER || '').trim();
  const pass = ((saved && saved.pass) || process.env.SMTP_PASS || '').trim();
  const mailTo = ((saved && saved.mailTo) || process.env.MAIL_TO || user || 'analyticspabitratech@gmail.com').trim();
  const mailFrom = (saved && saved.mailFrom) || process.env.MAIL_FROM || (user ? `"Pabitra Technology" <${user}>` : '');
  return { host, port, secure, user, pass, mailTo, mailFrom };
}

function getTransporter() {
  const cfg = getSmtpConfig();
  if (!cfg.user || !cfg.pass) return null;

  return nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: { user: cfg.user, pass: cfg.pass }
  });
}

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function htmlToPlainText(html) {
  return String(html || '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|h1|h2|h3|h4|li|tr)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

async function sendLeadNotification(lead) {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, skipped: true, reason: 'SMTP App Password not configured yet. Set it under Security & API in Admin.' };
  }

  const cfg = getSmtpConfig();
  const mailTo = cfg.mailTo;
  const mailFrom = cfg.mailFrom;
  const subject = `[New ${lead.source || 'Website'} Lead] ${lead.name || lead.email || lead.phone || 'Inquiry'} — Pabitra Technology`;

  const rows = Object.entries(lead)
    .filter(([k, v]) => v !== undefined && v !== '' && !['id', 'status'].includes(k))
    .map(([k, v]) => `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">${esc(k)}</td><td style="padding:8px 12px;border:1px solid #e2e8f0;">${esc(v)}</td></tr>`)
    .join('');

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;">
      <div style="background:#0A192F;color:#fff;padding:18px 24px;">
        <h2 style="margin:0;font-size:18px;color:#00C4FF;">New Website Submission — Pabitra Technology</h2>
        <p style="margin:4px 0 0;font-size:13px;color:#cbd5e1;">Source: ${esc(lead.source || 'Website Form')}</p>
      </div>
      <div style="padding:20px 24px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${rows}</table>
      </div>
    </div>`;

  try {
    const info = await transporter.sendMail({
      from: mailFrom,
      to: mailTo,
      replyTo: lead.email || undefined,
      subject,
      html
    });
    return { sent: true, messageId: info.messageId };
  } catch (err) {
    return { sent: false, error: err.message };
  }
}

async function sendCampaignEmail({ subject, html, recipients }) {
  const transporter = getTransporter();
  if (!transporter) {
    return { ok: false, sentCount: 0, failedCount: recipients.length, error: 'SMTP App Password not configured yet. Add it under Security & API in Admin.' };
  }

  const cfg = getSmtpConfig();
  const mailFrom = cfg.mailFrom;
  let sentCount = 0;
  let failedCount = 0;
  const errors = [];

  // Pace sends cleanly to avoid spam burst flags and include plain-text + Reply-To
  for (const to of recipients) {
    try {
      const personalizedHtml = String(html).replace(/\{\{\s*email\s*\}\}/gi, esc(to));
      await transporter.sendMail({
        from: mailFrom,
        to,
        replyTo: cfg.user,
        subject,
        text: htmlToPlainText(personalizedHtml),
        html: personalizedHtml,
        headers: {
          'List-Unsubscribe': `<mailto:${cfg.user}?subject=Unsubscribe>`
        }
      });
      sentCount++;
      if (recipients.length > 1) {
        await new Promise(r => setTimeout(r, 350));
      }
    } catch (err) {
      failedCount++;
      errors.push({ to, error: err.message });
    }
  }

  return { ok: sentCount > 0, sentCount, failedCount, errors: errors.slice(0, 15) };
}

module.exports = {
  getSmtpConfig,
  sendLeadNotification,
  sendCampaignEmail
};
