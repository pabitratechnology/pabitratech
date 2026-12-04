const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const ROOT = path.resolve(__dirname, '..');
const ENV_PATH = path.join(ROOT, '.env');

function loadEnv() {
    if (!fs.existsSync(ENV_PATH)) return;
    const lines = fs.readFileSync(ENV_PATH, 'utf8').split(/\r?\n/);
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eq = trimmed.indexOf('=');
        if (eq === -1) continue;
        const key = trimmed.slice(0, eq).trim();
        let val = trimmed.slice(eq + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
        }
        if (!(key in process.env)) {
            process.env[key] = val;
        }
    }
}

loadEnv();

const MAIL_TO = process.env.MAIL_TO || 'analyticspabitratech@gmail.com';

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function getTransporter() {
    loadEnv();
    const user = process.env.SMTP_USER || '';
    const pass = process.env.SMTP_PASS || '';
    if (!user || !pass) {
        throw new Error('SMTP_USER or SMTP_PASS is not configured in .env');
    }
    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465;

    return nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass }
    });
}

async function sendFormEmail(payload) {
    const formType = String(payload.formType || 'Website Form Submission').trim();
    const replyTo = payload.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(payload.email).trim())
        ? String(payload.email).trim()
        : undefined;

    const ignoredKeys = new Set(['formType', 'access_key', '_gotcha']);
    const entries = Object.entries(payload).filter(([k, v]) => !ignoredKeys.has(k) && v !== undefined && String(v).trim() !== '');

    if (entries.length === 0) {
        throw new Error('Form submission was empty.');
    }

    const rowsHtml = entries
        .map(([k, v]) => `<tr><td style="padding:8px 12px;border:1px solid #d0d7de;font-weight:600;background:#f6f8fa;text-transform:capitalize;">${escapeHtml(k.replace(/_/g, ' '))}</td><td style="padding:8px 12px;border:1px solid #d0d7de;">${escapeHtml(v)}</td></tr>`)
        .join('');

    const textBody = [
        `New ${formType} — Pabitra Technology`,
        `Submitted: ${new Date().toISOString()}`,
        '',
        ...entries.map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`)
    ].join('\n');

    const htmlBody = `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0a192f;">
            <div style="background:#0a192f;color:#ffffff;padding:18px 24px;border-radius:8px 8px 0 0;">
                <h2 style="margin:0;font-size:18px;color:#00c4ff;">${escapeHtml(formType)}</h2>
                <p style="margin:4px 0 0;font-size:12px;color:#c8d7ee;">Pabitra Technology Website Lead Notification</p>
            </div>
            <div style="padding:20px 24px;border:1px solid #d0d7de;border-top:none;border-radius:0 0 8px 8px;">
                <table style="width:100%;border-collapse:collapse;font-size:14px;">
                    ${rowsHtml}
                </table>
                <p style="margin-top:16px;font-size:12px;color:#57606a;">Sent via Nodemailer to ${escapeHtml(MAIL_TO)}</p>
            </div>
        </div>`;

    const transporter = getTransporter();
    const sender = process.env.SMTP_USER;

    return transporter.sendMail({
        from: `"Pabitra Technology Website" <${sender}>`,
        to: MAIL_TO,
        replyTo,
        subject: `[Pabitra Tech] ${formType}${payload.name ? ' — ' + String(payload.name).trim() : ''}`,
        text: textBody,
        html: htmlBody
    });
}

module.exports = { sendFormEmail };
