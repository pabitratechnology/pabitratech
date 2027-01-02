require('dotenv').config();
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const { readCollection, appendItem, updateItem, deleteItem, writeCollection } = require('./lib/store');
const {
  hashPassword,
  verifyPassword,
  ensureInitialAdmin,
  getSessionAdmin,
  requireAdmin,
  setSessionCookie,
  clearSessionCookie
} = require('./lib/auth');
const { getSmtpConfig, sendLeadNotification, sendCampaignEmail } = require('./lib/mailer');
const { runSeoAudit } = require('./lib/seoAudit');
const { ensureSeedBlogs } = require('./lib/seedBlogs');

const app = express();
const PORT = parseInt(process.env.PORT || '4100', 10);
const HOST = process.env.HOST || '0.0.0.0';

ensureInitialAdmin();
ensureSeedBlogs();

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));

app.use(cors({
  origin: function (origin, cb) {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return cb(null, true);
    }
    return cb(null, false);
  },
  credentials: true
}));

app.use(express.json({ limit: '12mb' }));
app.use(express.urlencoded({ extended: true, limit: '12mb' }));

const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
app.use('/uploads', express.static(UPLOAD_DIR));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    service: 'pabitratech-backend',
    port: PORT,
    uptimeSec: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// ================= PUBLIC SUBMISSION ENDPOINTS =================

app.post('/api/leads', async (req, res) => {
  try {
    const body = req.body || {};
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const websiteUrl = String(body.website_url || body.website || '').trim();

    if (!email && !phone && !name) {
      return res.status(400).json({ ok: false, error: 'Please provide at least your name, email, or phone.' });
    }

    let seoAuditResult = null;
    if (websiteUrl) {
      try {
        seoAuditResult = await runSeoAudit(websiteUrl);
        appendItem('audits', {
          requestedBy: email || name || phone,
          source: body.source || 'Website Audit Form',
          ...seoAuditResult
        });
      } catch (auditErr) {
        seoAuditResult = { url: websiteUrl, error: auditErr.message };
      }
    }

    const lead = appendItem('leads', {
      source: String(body.source || body.from_name || 'Website Form'),
      name,
      email,
      phone,
      service: String(body.service || body.audit_type || ''),
      company: String(body.company || ''),
      websiteUrl,
      budget: String(body.budget || ''),
      message: String(body.message || ''),
      pageUrl: String(body.page_url || req.headers.referer || ''),
      offer: String(body.offer || ''),
      seoScore: seoAuditResult && typeof seoAuditResult.score === 'number' ? seoAuditResult.score : null,
      status: 'New'
    });

    const mailRes = await sendLeadNotification({
      ...lead,
      seoScore: seoAuditResult && typeof seoAuditResult.score === 'number' ? `${seoAuditResult.score}/100` : undefined
    });

    res.status(201).json({
      ok: true,
      id: lead.id,
      mail: mailRes,
      seoAudit: seoAuditResult
    });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/newsletter', async (req, res) => {
  try {
    const email = String((req.body && req.body.email) || '').trim().toLowerCase();
    if (!email || !email.includes('@')) {
      return res.status(400).json({ ok: false, error: 'Valid email is required.' });
    }

    const list = readCollection('newsletter', []);
    let entry = list.find(x => x.email === email);
    if (!entry) {
      entry = appendItem('newsletter', { email, active: true, source: 'Footer Newsletter' });
      await sendLeadNotification({ source: 'Newsletter Subscription', email });
    }
    res.status(201).json({ ok: true, id: entry.id, email: entry.email });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Public Published Blogs API
app.get('/api/blogs', (req, res) => {
  const blogs = readCollection('blogs', []).filter(b => b.published !== false);
  res.json({ ok: true, blogs });
});

app.get('/api/blogs/:slug', (req, res) => {
  const blogs = readCollection('blogs', []);
  const post = blogs.find(b => b.slug === req.params.slug && b.published !== false);
  if (!post) return res.status(404).json({ ok: false, error: 'Article not found' });
  res.json({ ok: true, blog: post });
});

// ================= ADMIN AUTH =================

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body || {};
  const admins = readCollection('admins', []);
  const admin = admins.find(a => a.username === String(username || '').trim());
  if (!admin || !verifyPassword(password || '', admin.passwordHash)) {
    return res.status(401).json({ ok: false, error: 'Invalid username or password.' });
  }
  const token = setSessionCookie(res, admin);
  res.json({
    ok: true,
    token,
    admin: { id: admin.id, username: admin.username, role: admin.role }
  });
});

app.post('/api/admin/logout', (req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

app.get('/api/admin/me', (req, res) => {
  const session = getSessionAdmin(req);
  if (!session) return res.status(401).json({ ok: false });
  res.json({ ok: true, admin: session });
});

app.post('/api/admin/change-password', requireAdmin, (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!newPassword || String(newPassword).length < 8) {
    return res.status(400).json({ ok: false, error: 'New password must be at least 8 characters.' });
  }
  const admins = readCollection('admins', []);
  const idx = admins.findIndex(a => a.id === req.admin.id);
  if (idx === -1 || !verifyPassword(currentPassword || '', admins[idx].passwordHash)) {
    return res.status(400).json({ ok: false, error: 'Current password is incorrect.' });
  }
  admins[idx].passwordHash = hashPassword(newPassword);
  admins[idx].updatedAt = new Date().toISOString();
  writeCollection('admins', admins);
  res.json({ ok: true, message: 'Password updated and encrypted.' });
});

// ================= PROTECTED ADMIN APIs =================

app.get('/api/admin/stats', requireAdmin, (req, res) => {
  const leads = readCollection('leads', []);
  const audits = readCollection('audits', []);
  const blogs = readCollection('blogs', []);
  const newsletter = readCollection('newsletter', []);
  const campaigns = readCollection('campaigns', []);
  const scored = audits.filter(a => typeof a.score === 'number');
  const avgSeoScore = scored.length ? Math.round(scored.reduce((s, a) => s + a.score, 0) / scored.length) : 0;
  const leadsBySource = {};
  leads.forEach(l => {
    const src = l.source || 'Website Form';
    leadsBySource[src] = (leadsBySource[src] || 0) + 1;
  });
  res.json({
    ok: true,
    stats: {
      totalLeads: leads.length,
      newLeads: leads.filter(l => l.status === 'New').length,
      totalAudits: audits.length,
      avgSeoScore,
      totalBlogs: blogs.length,
      publishedBlogs: blogs.filter(b => b.published !== false).length,
      totalSubscribers: newsletter.length,
      totalCampaigns: campaigns.length,
      leadsBySource
    }
  });
});

// Photo Upload Endpoint (base64 dataUrl -> /uploads/<file>)
app.post('/api/admin/upload', requireAdmin, (req, res) => {
  try {
    const { filename, dataUrl } = req.body || {};
    const m = String(dataUrl || '').match(/^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,([A-Za-z0-9+/=]+)$/i);
    if (!m) {
      return res.status(400).json({ ok: false, error: 'Valid PNG, JPG, WebP, or GIF image is required.' });
    }
    const extMap = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };
    const ext = extMap[m[1].toLowerCase()] || 'png';
    const safeBase = String(filename || 'upload').replace(/[^a-z0-9_-]/gi, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'image';
    const outName = `${Date.now()}-${crypto.randomBytes(4).toString('hex')}-${safeBase}.${ext}`;
    fs.writeFileSync(path.join(UPLOAD_DIR, outName), Buffer.from(m[2], 'base64'));
    res.status(201).json({ ok: true, url: `/uploads/${outName}`, filename: outName });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/admin/leads', requireAdmin, (req, res) => {
  res.json({ ok: true, leads: readCollection('leads', []) });
});

app.patch('/api/admin/leads/:id', requireAdmin, (req, res) => {
  const updated = updateItem('leads', req.params.id, { status: req.body.status });
  if (!updated) return res.status(404).json({ ok: false, error: 'Lead not found' });
  res.json({ ok: true, lead: updated });
});

app.delete('/api/admin/leads/:id', requireAdmin, (req, res) => {
  const ok = deleteItem('leads', req.params.id);
  res.json({ ok });
});

app.get('/api/admin/audits', requireAdmin, (req, res) => {
  res.json({ ok: true, audits: readCollection('audits', []) });
});

app.post('/api/admin/seo-audit', requireAdmin, async (req, res) => {
  try {
    const targetUrl = String((req.body && req.body.url) || '').trim();
    if (!targetUrl) return res.status(400).json({ ok: false, error: 'URL is required' });
    const result = await runSeoAudit(targetUrl);
    const saved = appendItem('audits', {
      requestedBy: req.admin.username,
      source: 'Admin SEO Audit',
      ...result
    });
    res.json({ ok: true, audit: saved });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get('/api/admin/blogs', requireAdmin, (req, res) => {
  res.json({ ok: true, blogs: readCollection('blogs', []) });
});

app.post('/api/admin/blogs', requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!b.title) return res.status(400).json({ ok: false, error: 'Title is required' });
  const slug = String(b.slug || b.title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const blog = appendItem('blogs', {
    title: String(b.title),
    slug,
    category: String(b.category || 'Engineering & Growth'),
    metaTitle: String(b.metaTitle || b.title),
    metaDescription: String(b.metaDescription || ''),
    tags: String(b.tags || ''),
    readTime: String(b.readTime || '5 min read'),
    coverImage: String(b.coverImage || '/images/hero1.webp'),
    contentHtml: String(b.contentHtml || ''),
    published: b.published !== false,
    featured: !!b.featured,
    author: String(b.author || req.admin.username)
  });
  res.status(201).json({ ok: true, blog });
});

app.put('/api/admin/blogs/:id', requireAdmin, (req, res) => {
  const b = req.body || {};
  const updated = updateItem('blogs', req.params.id, {
    title: b.title,
    slug: b.slug,
    category: b.category,
    metaTitle: b.metaTitle,
    metaDescription: b.metaDescription,
    tags: b.tags,
    readTime: b.readTime,
    coverImage: b.coverImage,
    contentHtml: b.contentHtml,
    published: b.published,
    featured: !!b.featured,
    author: b.author
  });
  if (!updated) return res.status(404).json({ ok: false, error: 'Blog post not found' });
  res.json({ ok: true, blog: updated });
});

app.delete('/api/admin/blogs/:id', requireAdmin, (req, res) => {
  res.json({ ok: deleteItem('blogs', req.params.id) });
});

app.get('/api/admin/newsletter', requireAdmin, (req, res) => {
  res.json({ ok: true, subscribers: readCollection('newsletter', []) });
});

app.get('/api/admin/campaigns', requireAdmin, (req, res) => {
  res.json({ ok: true, campaigns: readCollection('campaigns', []) });
});

// Mail Templates CRUD
const DEFAULT_TEMPLATES = [
  {
    id: 'tpl-ny2027',
    name: 'New Year 2027 Offer (30% OFF)',
    subject: 'Happy New Year 2027! Get 30% OFF Website & SEO Services — Pabitra Technology',
    html: '<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;"><div style="background:#0A192F;color:#fff;padding:24px;"><h2 style="margin:0;color:#00C4FF;">New Year 2027 Special — 30% OFF</h2><p style="margin:6px 0 0;color:#cbd5e1;">Hi {{email}}, celebrate 2 Years of Pabitra Technology with 30% OFF custom Websites, SEO &amp; CRM!</p></div><div style="padding:24px;color:#1e293b;"><p>Upgrade your digital presence with 90+ PageSpeed engineering and ROI-driven SEO.</p><p><a href="https://pabitratechnology.com/contact/" style="display:inline-block;background:#00C4FF;color:#051326;font-weight:700;padding:12px 22px;border-radius:8px;text-decoration:none;">Claim 30% OFF Now →</a></p></div></div>'
  },
  {
    id: 'tpl-seo-audit',
    name: 'Free Website & SEO Audit Invite',
    subject: 'Free 24-Hour Website Speed & SEO Audit for Your Business',
    html: '<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;"><h2 style="color:#0A192F;">Is Your Website Losing Google Traffic?</h2><p>Hello {{email}}, our Bhubaneswar engineering team is offering a complimentary Core Web Vitals, Technical SEO &amp; Security audit.</p><p><a href="https://pabitratechnology.com/contact/" style="display:inline-block;background:#0A192F;color:#00C4FF;font-weight:700;padding:10px 20px;border-radius:8px;text-decoration:none;">Request Free Audit</a></p></div>'
  },
  {
    id: 'tpl-travel-crm',
    name: 'Travel & Hotel CRM Demo Invite',
    subject: 'Automate Itineraries, Hotel Tariffs & WhatsApp Follow-Ups',
    html: '<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;"><h2 style="color:#0A192F;">Pabitra Travel &amp; Hotel CRM Suite</h2><p>Manage tour inquiries, 1-click PDF itineraries, cab dispatch, and GST invoicing in one dashboard.</p><p><a href="https://pabitratechnology.com/services/crm/" style="display:inline-block;background:#f59e0b;color:#051326;font-weight:700;padding:10px 20px;border-radius:8px;text-decoration:none;">Book Live Demo</a></p></div>'
  }
];

app.get('/api/admin/templates', requireAdmin, (req, res) => {
  let list = readCollection('templates', []);
  if (list.length === 0) {
    writeCollection('templates', DEFAULT_TEMPLATES);
    list = DEFAULT_TEMPLATES;
  }
  res.json({ ok: true, templates: list });
});

app.post('/api/admin/templates', requireAdmin, (req, res) => {
  const { name, subject, html } = req.body || {};
  if (!name || !subject || !html) {
    return res.status(400).json({ ok: false, error: 'Template name, subject, and HTML are required.' });
  }
  const tpl = appendItem('templates', { name: String(name), subject: String(subject), html: String(html) });
  res.status(201).json({ ok: true, template: tpl });
});

app.delete('/api/admin/templates/:id', requireAdmin, (req, res) => {
  res.json({ ok: deleteItem('templates', req.params.id) });
});

app.get('/api/admin/smtp', requireAdmin, (req, res) => {
  const cfg = getSmtpConfig();
  res.json({
    ok: true,
    smtp: {
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      user: cfg.user,
      mailTo: cfg.mailTo,
      hasPass: Boolean(cfg.pass)
    }
  });
});

app.post('/api/admin/smtp', requireAdmin, (req, res) => {
  const b = req.body || {};
  const existing = getSmtpConfig();
  const next = {
    host: String(b.host || existing.host || 'smtp.gmail.com').trim(),
    port: parseInt(b.port || existing.port || '465', 10),
    secure: b.secure !== undefined ? Boolean(b.secure) : existing.secure,
    user: String(b.user || existing.user || '').trim(),
    pass: b.pass ? String(b.pass).replace(/\s+/g, '') : existing.pass,
    mailTo: String(b.mailTo || existing.mailTo || '').trim()
  };
  writeCollection('smtp', next);
  res.json({ ok: true, hasPass: Boolean(next.pass), message: 'SMTP settings saved.' });
});

app.post('/api/admin/campaigns/send', requireAdmin, async (req, res) => {
  try {
    const { subject, html, audience, customEmails } = req.body || {};
    if (!subject || !html) {
      return res.status(400).json({ ok: false, error: 'Subject and email content are required.' });
    }

    let recipients = [];
    if (audience === 'newsletter' || audience === 'all') {
      recipients.push(...readCollection('newsletter', []).map(x => x.email));
    }
    if (audience === 'leads' || audience === 'all') {
      recipients.push(...readCollection('leads', []).map(x => x.email));
    }
    if (audience === 'custom' && customEmails) {
      recipients.push(...String(customEmails).split(/[\s,;]+/));
    }

    recipients = [...new Set(recipients.map(e => String(e || '').trim().toLowerCase()).filter(e => e.includes('@')))];
    if (recipients.length === 0) {
      return res.status(400).json({ ok: false, error: 'No valid recipient emails found for this audience.' });
    }

    const result = await sendCampaignEmail({ subject, html, recipients });
    const log = appendItem('campaigns', {
      subject,
      audience,
      recipientCount: recipients.length,
      sentCount: result.sentCount,
      failedCount: result.failedCount,
      error: result.error || null
    });

    res.json({ ok: result.ok, campaign: log, result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// ================= ADMIN PANEL UI =================
app.get(['/admin', '/admin/'], (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Pabitra Technology Backend running on http://${HOST}:${PORT}`);
  console.log(`Admin Panel available at http://localhost:${PORT}/admin`);
});
