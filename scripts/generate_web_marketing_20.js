/**
 * Generates 20 Full-Content Website Design & Digital Marketing SEO Pages in /html/<slug>.html
 * Usage: node scripts/generate_web_marketing_20.js
 */
const fs = require('fs');
const path = require('path');
const items = require('./web_marketing_20_data');

const OUT_DIR = path.resolve(__dirname, '..', 'html');

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toLabel(href) {
  const clean = href.replace(/^\/|\/$/g, '');
  if (!clean) return 'Home';
  const last = clean.split('/').pop();
  return last
    .split('-')
    .map(w => (['seo', 'api', 'crm', 'erp', 'aws', 'ga4', 'gtm', 'cro', 'mvp', 'ui', 'ux', 'it', 'b2b', 'b2c', 'gmb', 'orm', 'smm', 'ppc', 'cms'].includes(w)) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function render(item) {
  const url = `https://pabitratechnology.com/${item.slug}/`;
  const title = `${item.kw} | Pabitra Technology`;
  const desc = `${item.kw}: ${item.lead} Transparent milestones, clean execution, and measurable ROI from our Bhubaneswar team.`.slice(0, 160);
  const mobHero = item.hero.replace(/\.webp$/i, '-lp-mobile.webp');

  const allFaqs = [
    ...item.faqs,
    ['Do we retain 100% ownership of our website, ad accounts, and analytics?', 'Yes. Pabitra Technology builds inside your domains, Git/CMS, and Google/Meta ad accounts with full ownership and zero lock-in.'],
    ['How quickly can we get a tailored proposal and timeline?', 'Click "Get Free Consultation" or WhatsApp +91 8926256472. We review your goals and share a clear milestone plan within 24 hours.']
  ];

  const graph = [
    {
      '@type': 'Organization',
      '@id': 'https://pabitratechnology.com/#organization',
      name: 'Pabitra Technology',
      url: 'https://pabitratechnology.com/',
      logo: 'https://pabitratechnology.com/images/pabitra1.webp',
      telephone: '+918926256472',
      email: 'infopabitratechnology@gmail.com'
    },
    {
      '@type': 'Service',
      name: item.kw,
      serviceType: item.kw,
      description: desc,
      url: url,
      areaServed: item.local ? ['Bhubaneswar', 'Odisha', 'India'] : ['India'],
      provider: { '@id': 'https://pabitratechnology.com/#organization' }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pabitratechnology.com/' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://pabitratechnology.com/services/' },
        { '@type': 'ListItem', position: 3, name: item.kw, item: url }
      ]
    },
    {
      '@type': 'FAQPage',
      mainEntity: allFaqs.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a }
      }))
    }
  ];

  if (item.local) {
    graph.push({
      '@type': 'LocalBusiness',
      name: 'Pabitra Technology',
      url: 'https://pabitratechnology.com/',
      telephone: '+918926256472',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bhubaneswar',
        addressRegion: 'Odisha',
        postalCode: '751020',
        addressCountry: 'IN'
      }
    });
  }

  const workflow = [
    ['01', 'Discovery & Funnel Audit', `Audit your current site, target ${item.region} buyers, and competitor positioning into a clear growth blueprint.`],
    ['02', 'Strategy & UX Architecture', `Design conversion-focused wireframes, messaging hierarchy, and ${item.cat} tracking instrumentation.`],
    ['03', 'Agile Build & Campaign Setup', `Ship staging builds or ad/SEO setups in weekly sprints with transparent live previews.`],
    ['04', 'Launch, Speed & Scale', `Go live with 90+ Core Web Vitals, GA4 conversion tracking, and continuous ROI optimization.`]
  ];

  const proofCards = [
    ['Pabitra Fixer Platform', 'https://pabitrafixer.online/', 'Live on-demand service booking & utility web application engineered in Bhubaneswar.', ''],
    ['Travel & Hotel CRM Suite', '/services/crm/', 'Proprietary CRM for tour operators, itinerary quotes, hotels, and cab dispatch.', ''],
    ['The Royal Journey', 'https://www.theroyaljourney.in/', 'Custom travel & tour booking website engineered for organic SEO and WhatsApp inquiries.', '']
  ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}">
    <meta name="keywords" content="${esc(item.kw)}, ${esc(item.secondaryKw)}, Pabitra Technology, ${esc(item.region)}">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(desc)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="https://pabitratechnology.com${item.hero}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(title)}">
    <meta name="twitter:description" content="${esc(desc)}">
    <meta name="twitter:image" content="https://pabitratechnology.com${item.hero}">
    <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
    <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
    <link rel="preconnect" href="https://unpkg.com" crossorigin>
    <link rel="preload" as="image" href="${mobHero}" media="(max-width: 767.98px)" fetchpriority="high">
    <link rel="preload" as="image" href="${item.hero}" media="(min-width: 768px)" fetchpriority="high">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link rel="stylesheet" href="https://unpkg.com/aos@2.3.1/dist/aos.css">
    <link rel="stylesheet" href="/CSS/core.min.css?v=20261204">
    <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>
<body>
<!-- HEADER_INJECTED_BY_BUILD -->

<main>
  <section class="lp-hero">
    <div class="container">
      <div class="row align-items-center g-5">
        <div class="col-lg-7">
          <nav aria-label="Breadcrumb">
            <ol class="lp-breadcrumb">
              <li><a href="/">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/services/">Services</a></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">${esc(item.kw)}</li>
            </ol>
          </nav>
          <span class="lp-kicker">${esc(item.cat)} · ${esc(item.region)}</span>
          <h1>${esc(item.kw)}</h1>
          <p class="lp-hero-lead">${esc(item.lead)}</p>
          <div class="d-flex flex-wrap gap-3 mb-4">
            <a href="/contact/" class="btn btn-cta-accent btn-lg px-4">Get Free Consultation <i class="fas fa-arrow-right ms-2"></i></a>
            <a href="https://wa.me/918926256472?text=${encodeURIComponent('Hi Pabitra Technology, I want to discuss ' + item.kw)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-lg px-4"><i class="fab fa-whatsapp me-2"></i>WhatsApp +91 8926256472</a>
          </div>
          <div class="d-flex flex-wrap gap-2">
            <span class="lp-tech-pill"><i class="fas fa-shield-alt text-info"></i>100% Ownership</span>
            <span class="lp-tech-pill"><i class="fas fa-bolt text-warning"></i>90+ Core Web Vitals</span>
            <span class="lp-tech-pill"><i class="fas fa-map-marker-alt text-info"></i>Bhubaneswar · Odisha · India</span>
          </div>
        </div>
        <div class="col-lg-5">
          <div class="lp-hero-visual">
            <picture>
              <source media="(max-width: 767.98px)" srcset="${mobHero}">
              <img src="${item.hero}" alt="${esc(item.kw)} by Pabitra Technology" width="900" height="600" fetchpriority="high" decoding="sync">
            </picture>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="lp-section lp-section-alt">
    <div class="container">
      <div class="text-center mb-5">
        <span class="lp-kicker">Why Businesses Switch to Us</span>
        <h2>Problems Solved by Our ${esc(item.cat)} Team</h2>
        <p class="text-muted-light mx-auto" style="max-width:65ch;">Built around real commercial outcomes for ${esc(item.region)} organizations—faster growth, stronger trust, and measurable ROI.</p>
      </div>
      <div class="row g-4">
        ${item.problems.map(([t, d]) => `
        <div class="col-md-4">
          <div class="glass-card lp-card h-100">
            <div class="lp-icon-badge"><i class="fas fa-exclamation-triangle"></i></div>
            <h3 class="h5">${esc(t)}</h3>
            <p class="text-muted-light mb-0">${esc(d)}</p>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="lp-section">
    <div class="container">
      <div class="text-center mb-5">
        <span class="lp-kicker">What You Get</span>
        <h2>Key Deliverables &amp; Architecture for ${esc(item.kw)}</h2>
      </div>
      <div class="row g-4">
        ${item.deliverables.map(([t, d]) => `
        <div class="col-md-6 col-lg-3">
          <div class="glass-card lp-card h-100">
            <div class="lp-icon-badge"><i class="fas fa-check-circle"></i></div>
            <h3 class="h5">${esc(t)}</h3>
            <p class="text-muted-light mb-0">${esc(d)}</p>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <section class="lp-section lp-section-alt">
    <div class="container">
      <div class="row align-items-center g-4 mb-4">
        <div class="col-lg-8">
          <span class="lp-kicker">Execution Roadmap</span>
          <h2>How We Deliver ${esc(item.kw)}</h2>
        </div>
        <div class="col-lg-4 text-lg-end">
          <a href="${esc(item.parentHub)}" class="btn btn-outline-info">Explore ${esc(item.cat)} Hub <i class="fas fa-arrow-right ms-2"></i></a>
        </div>
      </div>
      <div class="row g-4 mb-5">
        ${workflow.map(([num, titleStep, descStep]) => `
        <div class="col-md-6 col-lg-3">
          <div class="glass-card lp-card h-100">
            <div class="lp-step-num">Step ${num}</div>
            <h3 class="h5">${esc(titleStep)}</h3>
            <p class="text-muted-light mb-0">${esc(descStep)}</p>
          </div>
        </div>`).join('')}
      </div>
      <div class="glass-card lp-card">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <h3 class="h5 mb-1">Core Stack &amp; Tooling</h3>
            <p class="text-muted-light small mb-0">Production-proven platforms, tracking, and security tooling used in every deployment.</p>
          </div>
          <div class="d-flex flex-wrap gap-2">
            ${item.stack.map(s => `<span class="lp-tech-pill">${esc(s)}</span>`).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="lp-section">
    <div class="container">
      <div class="text-center mb-5">
        <span class="lp-kicker">Live Proof of Work</span>
        <h2>Verified Platforms Built by Pabitra Technology</h2>
      </div>
      <div class="row g-4">
        ${proofCards.map(([name, href, blurb]) => {
          const isExt = href.startsWith('http');
          return `
        <div class="col-md-4">
          <div class="glass-card lp-card h-100 d-flex flex-column justify-content-between">
            <div>
              <span class="lp-step-num">Live Deployment</span>
              <h3 class="h5">${esc(name)}</h3>
              <p class="text-muted-light">${esc(blurb)}</p>
            </div>
            <a href="${esc(href)}"${isExt ? ' target="_blank" rel="noopener noreferrer"' : ''} class="lp-link-chip mt-2">View Live Platform <i class="fas fa-external-link-alt ms-auto"></i></a>
          </div>
        </div>`;
        }).join('')}
      </div>
    </div>
  </section>

  <section class="lp-section lp-section-alt">
    <div class="container">
      <div class="row g-5">
        <div class="col-lg-7">
          <span class="lp-kicker">Common Questions</span>
          <h2 class="mb-4">${esc(item.kw)} — FAQs</h2>
          <div class="accordion lp-faq" id="lpFaqAcc">
            ${allFaqs.map(([q, a], idx) => `
            <div class="accordion-item">
              <h3 class="accordion-header" id="faqH${idx}">
                <button class="accordion-button${idx === 0 ? '' : ' collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#faqC${idx}" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faqC${idx}">${esc(q)}</button>
              </h3>
              <div id="faqC${idx}" class="accordion-collapse collapse${idx === 0 ? ' show' : ''}" aria-labelledby="faqH${idx}" data-bs-parent="#lpFaqAcc">
                <div class="accordion-body">${esc(a)}</div>
              </div>
            </div>`).join('')}
          </div>
        </div>
        <div class="col-lg-5">
          <div class="glass-card lp-card h-100 d-flex flex-column justify-content-between">
            <div>
              <span class="lp-kicker">Explore Related Services</span>
              <h3 class="h4 mb-3">Connected Solutions</h3>
              <p class="text-muted-light">Combine ${esc(item.kw)} with our specialized web, SEO, and growth capabilities:</p>
              <div class="d-grid gap-2 mb-4">
                ${item.related.map(r => `<a href="${esc(r)}" class="lp-link-chip">${esc(toLabel(r))} <i class="fas fa-arrow-right ms-auto"></i></a>`).join('')}
              </div>
            </div>
            <div class="p-3 rounded-3" style="background:rgba(0,196,255,0.08);border:1px solid rgba(0,196,255,0.22);">
              <h4 class="h6 mb-1">Start With a Free Scope &amp; Strategy Call</h4>
              <p class="small text-muted-light mb-3">Talk directly with our Bhubaneswar engineering &amp; marketing team.</p>
              <a href="/contact/" class="btn btn-cta-accent w-100">Request Free Quote <i class="fas fa-paper-plane ms-2"></i></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>

<!-- FOOTER_INJECTED_BY_BUILD -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" defer></script>
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js" defer></script>
<script src="/JS/components.js?v=20261204b" defer></script>
<script src="/JS/main.js?v=20261204b" defer></script>
</body>
</html>
`;
}

let count = 0;
for (const item of items) {
  const outPath = path.join(OUT_DIR, `${item.slug}.html`);
  fs.writeFileSync(outPath, render(item), 'utf8');
  count++;
}
console.log(`Generated ${count} Website & Digital Marketing pages in /html/.`);

const SITEMAP_PATH = path.resolve(__dirname, '..', 'sitemap.xml');
if (fs.existsSync(SITEMAP_PATH)) {
  let sm = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const now = new Date().toISOString().replace(/\.\d+Z$/, '+00:00');
  let added = 0;
  for (const item of items) {
    const loc = `https://pabitratechnology.com/${item.slug}/`;
    if (!sm.includes(`<loc>${loc}</loc>`)) {
      sm = sm.replace('</urlset>', `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${now}</lastmod>\n    <priority>0.80</priority>\n  </url>\n</urlset>`);
      added++;
    }
  }
  if (added > 0) fs.writeFileSync(SITEMAP_PATH, sm, 'utf8');
  console.log(`Added ${added} new URLs to sitemap.xml.`);
}
