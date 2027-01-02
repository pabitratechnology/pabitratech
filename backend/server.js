require('dotenv').config();
const path = require('path');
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
const { sendLeadNotification, sendCampaignEmail } = require('./lib/mailer');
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

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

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
  res.json({
    ok: true,
    stats: {
      totalLeads: leads.length,
      newLeads: leads.filter(l => l.status === 'New').length,
      totalAudits: audits.length,
      totalBlogs: blogs.length,
      totalSubscribers: newsletter.length,
      totalCampaigns: campaigns.length
    }
  });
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
    metaDescription: String(b.metaDescription || ''),
    coverImage: String(b.coverImage || '/images/hero1.webp'),
    contentHtml: String(b.contentHtml || ''),
    published: b.published !== false,
    author: req.admin.username
  });
  res.status(201).json({ ok: true, blog });
});

app.put('/api/admin/blogs/:id', requireAdmin, (req, res) => {
  const b = req.body || {};
  const updated = updateItem('blogs', req.params.id, {
    title: b.title,
    slug: b.slug,
    category: b.category,
    metaDescription: b.metaDescription,
    coverImage: b.coverImage,
    contentHtml: b.contentHtml,
    published: b.published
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
