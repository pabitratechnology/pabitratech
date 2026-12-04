/**
 * Generates 50 Additional Unique SEO Landing Pages in /html/<slug>.html
 * Usage: node scripts/generate_seo50_more.js
 */
const fs = require('fs');
const path = require('path');
const items = require('./seo50_more_data');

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
    .map(w => (w.length <= 3 && ['seo', 'api', 'crm', 'erp', 'aws', 'ga4', 'gtm', 'cro', 'mvp', 'ui', 'ux', 'it'].includes(w)) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function render(item) {
  const url = `https://pabitratechnology.com/${item.slug}/`;
  const title = `${item.kw} | Pabitra Technology`;
  const desc = `${item.kw}: ${item.lead} Transparent milestones, clean code ownership, and fast delivery from our Bhubaneswar engineering team.`.slice(0, 160);
  const mobHero = item.hero.replace(/\.webp$/i, '-lp-mobile.webp');

  const allFaqs = [
    ...item.faqs,
    ['Do we retain 100% ownership of source code, domains, and cloud accounts?', 'Yes. Pabitra Technology builds inside your Git repository and cloud/ad accounts with complete documentation and zero proprietary lock-in.'],
    ['How quickly can we start and see a realistic project timeline?', 'Click "Get Free Consultation" or WhatsApp +91 8926256472. We review your scope and share a clear milestone plan within 24 hours.']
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
    ['01', 'Discovery & Scope Blueprint', `Audit your current workflow, target ${item.region} buyers, and technical requirements into a clear milestone plan.`],
    ['02', 'Architecture & UX Prototype', `Design mobile-first screens, database schemas, and ${item.cat} integrations before full build.`],
    ['03', 'Agile Staging Builds', `Test real working builds on a private staging URL every sprint with direct engineer feedback.`],
    ['04', 'Launch, Speed & Handover', `Deploy with 95+ Core Web Vitals, Cloudflare SSL/security, GA4 tracking, and full code ownership.`]
  ];

  const proofCards = [
    ['Job4Odisha Portal & App', 'https://job4odisha.com/', 'Regional Odisha job portal & Google Play Android app built with our engineering team.', 'https://play.google.com/store/apps/details?id=com.job4odisha.app'],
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
    <link rel="preload" as="image" href="${mobHero}" media="(max-width: 767px)" fetchpriority="high">
    <link rel="preload" as="image" href="${item.hero}" media="(min-width: 768px)" fetchpriority="high">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA==" crossorigin="anonymous" referrerpolicy="no-referrer" media="print" onload="this.media='all'">
    <link rel="icon" href="/images/pabitra1.webp" type="image/png">
    <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>
<body>
    <div id="site-header-placeholder"></div>
    <main>
        <section class="lp-hero pt-section">
            <div class="container">
                <nav aria-label="Breadcrumb">
                    <ol class="lp-breadcrumb">
                        <li><a href="/">Home</a></li><li aria-hidden="true">/</li>
                        <li><a href="/services/">Services</a></li><li aria-hidden="true">/</li>
                        <li><a href="${esc(item.parentHub)}">${esc(toLabel(item.parentHub))}</a></li><li aria-hidden="true">/</li>
                        <li aria-current="page">${esc(item.kw)}</li>
                    </ol>
                </nav>
                <div class="row align-items-center g-4">
                    <div class="col-lg-7">
                        <span class="pt-badge mb-3">${esc(item.cat)} · ${esc(item.region)}</span>
                        <h1>${esc(item.kw)}</h1>
                        <p class="lp-hero-lead">${esc(item.lead)}</p>
                        <div class="d-flex flex-wrap gap-3">
                            <button type="button" class="btn btn-cta-accent pt-btn btn-lg" onclick="document.getElementById('openAuditModal')?.click();">Get Free Consultation</button>
                            <a href="tel:+918926256472" class="btn btn-outline-light btn-lg">Call +91 8926256472</a>
                        </div>
                    </div>
                    <div class="col-lg-5">
                        <div class="lp-hero-visual">
                            <picture>
                                <source media="(max-width: 767px)" srcset="${mobHero}">
                                <img src="${item.hero}" alt="${esc(item.kw)} — Pabitra Technology" width="480" height="360" fetchpriority="high" decoding="sync">
                            </picture>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="lp-section lp-section-alt pt-section">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Challenges We Solve for <span class="pt-gradient-text">${esc(item.kw)}</span></h2>
                    <p class="lead text-muted-light">Practical engineering and growth fixes tailored for ${esc(item.region)} organizations.</p>
                </div>
                <div class="row g-4">
                    ${item.problems.map(([t, d]) => `<div class="col-md-4"><div class="lp-card pt-card h-100"><h3 class="h5 mb-2">${esc(t)}</h3><p class="text-muted-light small mb-0">${esc(d)}</p></div></div>`).join('\n                    ')}
                </div>
            </div>
        </section>

        <section class="lp-section pt-section">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Core Deliverables &amp; <span class="pt-gradient-text">Architecture</span></h2>
                    <p class="lead text-muted-light">Every module is built for speed, security, and clear business ownership.</p>
                </div>
                <div class="row g-4">
                    ${item.deliverables.map(([t, d]) => `<div class="col-md-6 col-lg-3"><div class="lp-card pt-card glass-gradient-border h-100"><h3 class="h5 mb-2">${esc(t)}</h3><p class="text-muted-light small mb-0">${esc(d)}</p></div></div>`).join('\n                    ')}
                </div>
            </div>
        </section>

        <section class="lp-section lp-section-alt pt-section">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Our 4-Step Delivery Process</h2>
                    <p class="lead text-muted-light">Transparent milestones from discovery to production launch.</p>
                </div>
                <div class="row g-4 mb-5">
                    ${workflow.map(([num, t, d]) => `<div class="col-md-6 col-lg-3"><div class="lp-card pt-card h-100"><span class="badge bg-info text-dark mb-2">Step ${num}</span><h3 class="h5 mb-2">${esc(t)}</h3><p class="text-muted-light small mb-0">${esc(d)}</p></div></div>`).join('\n                    ')}
                </div>
                <div class="row g-4">
                    <div class="col-md-6 col-lg-3"><div class="lp-card pt-card h-100"><h3 class="h6 text-info mb-2"><i class="fas fa-bolt me-2" aria-hidden="true"></i>95+ Mobile Speed</h3><p class="text-muted-light small mb-0">Self-hosted Sora typography, WebP media, and zero CLS layout shifts.</p></div></div>
                    <div class="col-md-6 col-lg-3"><div class="lp-card pt-card h-100"><h3 class="h6 text-info mb-2"><i class="fas fa-shield-alt me-2" aria-hidden="true"></i>Security Hardened</h3><p class="text-muted-light small mb-0">SSL/TLS, Cloudflare WAF, role permissions, and automated daily backups.</p></div></div>
                    <div class="col-md-6 col-lg-3"><div class="lp-card pt-card h-100"><h3 class="h6 text-info mb-2"><i class="fas fa-plug me-2" aria-hidden="true"></i>UPI &amp; WhatsApp Ready</h3><p class="text-muted-light small mb-0">Seamless Razorpay/Cashfree payments and official WhatsApp Cloud API flows.</p></div></div>
                    <div class="col-md-6 col-lg-3"><div class="lp-card pt-card h-100"><h3 class="h6 text-info mb-2"><i class="fas fa-code-branch me-2" aria-hidden="true"></i>100% Code Ownership</h3><p class="text-muted-light small mb-0">Full Git repository and cloud account handover with zero lock-in.</p></div></div>
                </div>
            </div>
        </section>

        <section class="lp-section pt-section">
            <div class="container text-center">
                <div class="section-header mb-4">
                    <h2>Technology &amp; Tooling Stack</h2>
                    <p class="lead text-muted-light">Selected for mobile speed, reliability, and long-term maintainability.</p>
                </div>
                <div class="d-flex flex-wrap justify-content-center gap-2 mb-5">
                    ${item.stack.map(s => `<span class="lp-tech-pill"><i class="fas fa-check-circle text-info" aria-hidden="true"></i>${esc(s)}</span>`).join('\n                    ')}
                </div>
                <div class="row g-4 text-start">
                    ${proofCards.map(([title, href, d, app]) => `<div class="col-md-4"><div class="lp-card pt-card h-100 d-flex flex-column justify-content-between"><div><h3 class="h5 mb-2">${esc(title)}</h3><p class="text-muted-light small mb-3">${esc(d)}</p></div><div class="d-flex flex-wrap gap-2"><a href="${href}" ${href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn btn-outline-info btn-sm">Explore Live Work</a>${app ? `<a href="${app}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-warning btn-sm">Play Store</a>` : ''}</div></div></div>`).join('\n                    ')}
                </div>
            </div>
        </section>

        <section class="lp-section lp-section-alt pt-section">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Frequently Asked Questions</h2>
                </div>
                <div class="row justify-content-center"><div class="col-lg-9"><div class="accordion lp-faq" id="lpFaqMore">
                    ${allFaqs.map(([q, a], i) => `<div class="accordion-item"><h3 class="accordion-header" id="fh${i}"><button class="accordion-button ${i === 0 ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#fb${i}" aria-expanded="${i === 0}" aria-controls="fb${i}">${esc(q)}</button></h3><div id="fb${i}" class="accordion-collapse collapse ${i === 0 ? 'show' : ''}" aria-labelledby="fh${i}" data-bs-parent="#lpFaqMore"><div class="accordion-body">${esc(a)}</div></div></div>`).join('\n                    ')}
                </div></div></div>
            </div>
        </section>

        <section class="lp-section pt-section">
            <div class="container">
                <div class="lp-card pt-card mb-4">
                    <h2 class="h4 mb-3">Related Services &amp; Solutions</h2>
                    <div class="d-flex flex-wrap gap-2">
                        <a href="${esc(item.parentHub)}" class="btn btn-outline-info btn-sm">${esc(toLabel(item.parentHub))} Hub</a>
                        <a href="/services/" class="btn btn-outline-light btn-sm">All Services</a>
                        ${item.related.map(r => `<a href="${esc(r)}" class="btn btn-outline-light btn-sm">${esc(toLabel(r))}</a>`).join('\n                        ')}
                    </div>
                </div>
                <div class="lp-card pt-card glass-gradient-border py-5 px-4 text-center">
                    <h2 class="mb-3">Start Your ${esc(item.kw)} Project</h2>
                    <p class="text-muted-light mx-auto mb-4" style="max-width:60ch;">Request a free technical consultation or chat with our Bhubaneswar team on WhatsApp for a realistic scope and milestone quote.</p>
                    <div class="d-flex flex-wrap justify-content-center gap-3">
                        <button type="button" class="btn btn-cta-accent pt-btn btn-lg" onclick="document.getElementById('openAuditModal')?.click();">Request Free Audit</button>
                        <a href="/#quote-calculator" class="btn btn-outline-light btn-lg">Open Cost Estimator</a>
                        <a href="https://wa.me/918926256472?text=Hello%20Pabitra%20Technology,%20I%20am%20interested%20in%20${encodeURIComponent(item.kw)}." target="_blank" rel="noopener noreferrer" class="btn btn-outline-success btn-lg">WhatsApp Us</a>
                    </div>
                </div>
            </div>
        </section>
    </main>
    <div id="site-footer-placeholder"></div>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-C6RzsynM9kWDrMNeT87bh95OGNyZPhcTNXj1NW7RuBCsyN/o0jlpcV8Qyq46cDfL" crossorigin="anonymous" defer></script>
    <script src="/JS/components.js" defer></script>
    <script src="/JS/main.js" defer></script>
</body>
</html>`;
}

items.forEach(item => {
  fs.writeFileSync(path.join(OUT_DIR, `${item.slug}.html`), render(item), 'utf8');
});
console.log(`Generated ${items.length} unique SEO landing pages in /html/`);
