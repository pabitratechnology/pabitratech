/**
 * Generates the 10 Phase 2.5 Keyword Landing Pages in /html/<slug>.html
 * Usage: node scripts/generate_landing_pages.js
 */

const fs = require('fs');
const path = require('path');

const pages = [
  ...require('./landing_data_1'),
  ...require('./landing_data_2')
];
const uniqueCopy = require('./landing_unique_copy');

const OUT_DIR = path.resolve(__dirname, '..', 'html');

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildJsonLd(p) {
  const url = `https://pabitratechnology.com/${p.slug}/`;
  const graph = [
    {
      '@type': 'Organization',
      '@id': 'https://pabitratechnology.com/#organization',
      name: 'Pabitra Technology',
      url: 'https://pabitratechnology.com/',
      logo: 'https://pabitratechnology.com/images/pabitra250.webp',
      telephone: '+918926256472',
      email: 'infopabitratechnology@gmail.com',
      sameAs: [
        'https://www.facebook.com/pabitra.technology.2025',
        'https://www.instagram.com/pabitratechnology/',
        'https://www.youtube.com/@PabitraTechnology'
      ]
    },
    {
      '@type': 'Service',
      name: p.keyword,
      serviceType: p.keyword,
      description: p.description,
      url: url,
      areaServed: p.isLocal ? ['Bhubaneswar', 'Odisha', 'India'] : ['India'],
      provider: { '@id': 'https://pabitratechnology.com/#organization' }
    },
    {
      '@type': 'FAQPage',
      mainEntity: p.faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pabitratechnology.com/' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://pabitratechnology.com/services/' },
        { '@type': 'ListItem', position: 3, name: p.keyword, item: url }
      ]
    }
  ];

  if (p.isLocal) {
    graph.push({
      '@type': 'LocalBusiness',
      name: 'Pabitra Technology',
      image: 'https://pabitratechnology.com/images/pabitra250.webp',
      url: 'https://pabitratechnology.com/',
      telephone: '+918926256472',
      email: 'infopabitratechnology@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '[PLACEHOLDER: Exact Street & Suite Address, Bhubaneswar]',
        addressLocality: 'Bhubaneswar',
        addressRegion: 'Odisha',
        postalCode: '751020',
        addressCountry: 'IN'
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '18:00'
      }
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2);
}

function renderPage(p) {
  const u = uniqueCopy[p.slug];
  const url = `https://pabitratechnology.com/${p.slug}/`;
  const localAreaNote = p.isLocal
    ? 'Serving businesses across Patia, Infocity, Saheed Nagar, and wider Bhubaneswar & Odisha.'
    : 'Headquartered in Bhubaneswar, Odisha — serving clients across India remotely with structured sprints and direct engineer access.';

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escHtml(p.title)}</title>
    <meta name="description" content="${escHtml(p.description)}">
    <meta name="keywords" content="${escHtml([p.keyword, ...p.variants].join(', '))}">
    <link rel="canonical" href="${url}">

    <!-- Open Graph / Twitter -->
    <meta property="og:type" content="website">
    <meta property="og:title" content="${escHtml(p.title)}">
    <meta property="og:description" content="${escHtml(p.description)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="https://pabitratechnology.com${p.heroImage}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escHtml(p.title)}">
    <meta name="twitter:description" content="${escHtml(p.description)}">
    <meta name="twitter:image" content="https://pabitratechnology.com${p.heroImage}">

    <!-- Delayed Analytics (loads on interaction or 3.5s after load) -->
    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-P236FM72');</script>
    <!-- End Google Tag Manager -->

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA==" crossorigin="anonymous" referrerpolicy="no-referrer" media="print" onload="this.media='all'">
    <link rel="icon" href="/images/pabitra1.webp" type="image/png">
    <link rel="preload" as="image" href="${p.heroImage.replace('.webp', '-lp-mobile.webp')}" media="(max-width: 767px)" fetchpriority="high">
    <link rel="preload" as="image" href="${p.heroImage}" media="(min-width: 768px)" fetchpriority="high">
    <link rel="stylesheet" href="/CSS/landing.css">

    <script type="application/ld+json">
${buildJsonLd(p)}
    </script>
</head>
<body>
    <div id="site-header-placeholder"></div>

    <main>
        <!-- 1. Hero -->
        <section class="lp-hero">
            <div class="container">
                <nav aria-label="Breadcrumb">
                    <ol class="lp-breadcrumb">
                        <li><a href="/">Home</a></li>
                        <li aria-hidden="true">/</li>
                        <li><a href="/services/">Services</a></li>
                        <li aria-hidden="true">/</li>
                        <li aria-current="page">${escHtml(p.keyword)}</li>
                    </ol>
                </nav>
                <div class="row align-items-center g-4">
                    <div class="col-lg-7">
                        <span class="lp-kicker">${escHtml(p.regionLabel)}</span>
                        <h1>${escHtml(p.keyword)}</h1>
                        <p class="lp-hero-lead">${escHtml(p.heroLead)}</p>
                        <div class="d-flex flex-wrap gap-3">
                            <button type="button" class="btn btn-cta-accent btn-lg" onclick="document.getElementById('openAuditModal')?.click();">
                                <i class="fas fa-search-plus me-2" aria-hidden="true"></i>Get Free Audit
                            </button>
                            <a href="tel:+918926256472" class="btn btn-outline-light btn-lg">
                                <i class="fas fa-phone me-2" aria-hidden="true"></i>Call +91 8926256472
                            </a>
                        </div>
                    </div>
                    <div class="col-lg-5">
                        <div class="lp-hero-visual">
                            <picture>
                                <source media="(max-width: 767px)" srcset="${p.heroImage.replace('.webp', '-lp-mobile.webp')}">
                                <img src="${p.heroImage}" alt="${escHtml(p.heroImageAlt)}" width="480" height="360" fetchpriority="high" decoding="sync">
                            </picture>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Intro & Business Context -->
        <section class="lp-section">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-10">
                        <h2 class="h3 mb-3">${escHtml(u.evalHeading)}</h2>
                        ${p.introParagraphs.map(t => `<p class="text-muted-light mb-3">${escHtml(t)}</p>`).join('\n                        ')}
                        <p class="text-muted-light mb-0">Whether you are evaluating ${escHtml(p.variants[0])} or scaling ${escHtml(p.variants[1])}, our team structures every build around clear deliverables and post-launch accountability.</p>
                        <div class="row g-3 mt-3">
                            ${u.evalCards.map(([title, desc]) => `
                            <div class="col-md-4">
                                <div class="lp-card glass-card p-3">
                                    <h3 class="h6 text-info mb-1">${escHtml(title)}</h3>
                                    <p class="text-muted-light small mb-0">${escHtml(desc)}</p>
                                </div>
                            </div>`).join('')}
                        </div>
                        <p class="text-muted-light mt-3 mb-0">${escHtml(u.evalOutro)}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- 2. Why Choose Us -->
        <section class="lp-section lp-section-alt">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>${escHtml(p.whyTitle)}</h2>
                    <p class="lead text-muted-light">${escHtml(u.subWhy)}</p>
                </div>
                <div class="row g-4">
                    ${p.whyReasons.map(r => `
                    <div class="col-md-6 col-lg-3">
                        <div class="lp-card glass-card pt-tilt-card">
                            <div class="lp-icon-badge"><i class="fas ${escHtml(r.icon)}" aria-hidden="true"></i></div>
                            <h3 class="h5 mb-2">${escHtml(r.title)}</h3>
                            <p class="text-muted-light mb-0 small">${escHtml(r.desc)}</p>
                        </div>
                    </div>`).join('')}
                </div>
            </div>
        </section>

        <!-- 3. Relevant Services -->
        <section class="lp-section">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Core Capabilities &amp; ${escHtml(p.keyword)} Services</h2>
                    <p class="lead text-muted-light">${escHtml(u.subServices)}</p>
                </div>
                <div class="row g-4">
                    ${p.services.map(s => `
                    <div class="col-md-6 col-lg-3">
                        <div class="lp-card glass-card glass-gradient-border d-flex flex-column justify-content-between">
                            <div>
                                <h3 class="h5 mb-2">${escHtml(s.title)}</h3>
                                <p class="text-muted-light small mb-3">${escHtml(s.desc)}</p>
                            </div>
                            <a href="${s.href}" class="text-info fw-semibold text-decoration-none">${escHtml(s.anchor)} <i class="fas fa-arrow-right ms-1" aria-hidden="true"></i></a>
                        </div>
                    </div>`).join('')}
                </div>
            </div>
        </section>

        <!-- 4. Process Timeline -->
        <section class="lp-section lp-section-alt" id="process">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Realistic Delivery Process &amp; Timeline</h2>
                    <p class="lead text-muted-light">${escHtml(u.subProcess)}</p>
                </div>
                <div class="row g-4">
                    ${p.process.map((step, i) => `
                    <div class="col-md-6 col-lg-3">
                        <div class="lp-card glass-card process-step">
                            <div class="lp-step-num">Step 0${i + 1} · ${escHtml(step.duration)}</div>
                            <h3 class="h5 mb-2">${escHtml(step.title)}</h3>
                            <p class="text-muted-light small mb-0">${escHtml(step.desc)}</p>
                        </div>
                    </div>`).join('')}
                </div>
            </div>
        </section>

        <!-- 5. Tech Stack -->
        <section class="lp-section">
            <div class="container text-center">
                <div class="section-header mb-4">
                    <h2>Modern Technology Stack</h2>
                    <p class="lead text-muted-light">${escHtml(u.subTech)}</p>
                </div>
                <div class="d-flex flex-wrap justify-content-center gap-3">
                    ${p.techStack.map(t => `<span class="lp-tech-pill"><i class="fas fa-check-circle text-info" aria-hidden="true"></i>${escHtml(t)}</span>`).join('\n                    ')}
                </div>
            </div>
        </section>

        <!-- 6. Industries Served -->
        <section class="lp-section lp-section-alt">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Industries We Serve</h2>
                    <p class="lead text-muted-light">${escHtml(u.subInd)}</p>
                </div>
                <div class="row g-4">
                    ${p.industries.map(ind => `
                    <div class="col-md-6 col-lg-3">
                        <div class="lp-card glass-card">
                            <h3 class="h5 mb-2">${escHtml(ind.name)}</h3>
                            <p class="text-muted-light small mb-3">${escHtml(ind.desc)}</p>
                            <a href="${ind.href}" class="text-info text-decoration-none small fw-semibold">View ${escHtml(ind.name)} Solutions <i class="fas fa-arrow-right ms-1" aria-hidden="true"></i></a>
                        </div>
                    </div>`).join('')}
                </div>
            </div>
        </section>

        <!-- 7. Proof / Case Study Placeholders -->
        <section class="lp-section">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Selected Work &amp; Project Proof</h2>
                    <p class="lead text-muted-light">${escHtml(u.subProof)}</p>
                </div>
                <div class="row g-4">
                    ${p.projects.map(pr => `
                    <div class="col-md-4">
                        <div class="lp-card glass-card p-0 overflow-hidden d-flex flex-column">
                            <img src="${pr.img}" alt="${escHtml(pr.title)}" width="640" height="360" loading="lazy" decoding="async" style="width:100%;height:200px;object-fit:cover;">
                            <div class="p-4 flex-grow-1 d-flex flex-column justify-content-between">
                                <div>
                                    <h3 class="h5 mb-2">${escHtml(pr.title)}</h3>
                                    <p class="small text-muted-light mb-2"><strong>Client:</strong> ${escHtml(pr.client)}</p>
                                    <p class="small text-muted-light mb-3"><strong>Outcome:</strong> ${escHtml(pr.result)}</p>
                                </div>
                                ${pr.link && pr.link.startsWith('[PLACEHOLDER')
                                    ? `<div class="lp-placeholder-box">${escHtml(pr.link)}</div>`
                                    : `<div class="d-flex flex-wrap gap-2">
                                        <a href="${escHtml(pr.link)}" target="${pr.link.startsWith('http') ? '_blank' : '_self'}" ${pr.link.startsWith('http') ? 'rel="noopener noreferrer"' : ''} class="btn btn-outline-info btn-sm">Visit Live Site <i class="fas fa-external-link-alt ms-1" aria-hidden="true"></i></a>
                                        ${pr.appLink ? `<a href="${escHtml(pr.appLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-warning btn-sm"><i class="fab fa-google-play me-1" aria-hidden="true"></i>Android App</a>` : ''}
                                       </div>`}
                            </div>
                        </div>
                    </div>`).join('')}
                </div>
            </div>
        </section>

        <!-- 8. Honest Pricing Ranges -->
        <section class="lp-section lp-section-alt">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Transparent Starting Price Ranges</h2>
                    <p class="lead text-muted-light">${escHtml(u.subPrice)}</p>
                </div>
                <div class="row g-4 mb-4">
                    ${p.pricing.map(tier => `
                    <div class="col-md-4">
                        <div class="lp-card glass-card glass-gradient-border">
                            <h3 class="h5 mb-1">${escHtml(tier.tier)}</h3>
                            <div class="lp-price-tag">${escHtml(tier.price)}</div>
                            <p class="text-muted-light small mb-0">${escHtml(tier.desc)}</p>
                        </div>
                    </div>`).join('')}
                </div>
                <p class="text-center text-muted-light small mb-0"><strong>What affects final cost:</strong> ${escHtml(p.costFactors)}</p>
            </div>
        </section>

        <!-- 9. Unique FAQs -->
        <section class="lp-section">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Frequently Asked Questions</h2>
                    <p class="lead text-muted-light">${escHtml(u.subFaq)}</p>
                </div>
                <div class="row justify-content-center">
                    <div class="col-lg-9">
                        <div class="accordion lp-faq" id="lpFaqAccordion">
                            ${p.faqs.map((f, idx) => `
                            <div class="accordion-item">
                                <h3 class="accordion-header" id="faqHead${idx}">
                                    <button class="accordion-button ${idx === 0 ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#faqBody${idx}" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faqBody${idx}">
                                        ${escHtml(f.q)}
                                    </button>
                                </h3>
                                <div id="faqBody${idx}" class="accordion-collapse collapse ${idx === 0 ? 'show' : ''}" aria-labelledby="faqHead${idx}" data-bs-parent="#lpFaqAccordion">
                                    <div class="accordion-body">${escHtml(f.a)}</div>
                                </div>
                            </div>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 10. Local Trust Block & 11. Internal Links -->
        <section class="lp-section lp-section-alt">
            <div class="container">
                <div class="row g-4 align-items-stretch">
                    <div class="col-lg-6">
                        <div class="lp-card glass-card">
                            <h2 class="h4 mb-3">Visit or Contact Pabitra Technology</h2>
                            <p class="text-muted-light small mb-3">${escHtml(localAreaNote)}</p>
                            <ul class="list-unstyled text-muted-light small mb-4">
                                <li class="mb-2"><i class="fas fa-map-marker-alt text-info me-2" aria-hidden="true"></i><strong>Address:</strong> Bhubaneswar, Odisha, India — 751020 ([PLACEHOLDER: Exact Street &amp; Building Name])</li>
                                <li class="mb-2"><i class="fas fa-phone-alt text-info me-2" aria-hidden="true"></i><strong>Phone:</strong> <a href="tel:+918926256472" class="text-light text-decoration-none">+91 8926256472</a> / <a href="tel:+919861117158" class="text-light text-decoration-none">+91 9861117158</a></li>
                                <li class="mb-2"><i class="fas fa-envelope text-info me-2" aria-hidden="true"></i><strong>Email:</strong> <a href="mailto:infopabitratechnology@gmail.com" class="text-light text-decoration-none">infopabitratechnology@gmail.com</a></li>
                                <li><i class="fas fa-clock text-info me-2" aria-hidden="true"></i><strong>Hours:</strong> Mon – Sat: 10:00 AM – 6:00 PM (Sunday Closed)</li>
                            </ul>
                            <div class="d-flex flex-wrap gap-2">
                                <a href="https://maps.google.com/?q=Bhubaneswar,Odisha,India" target="_blank" rel="noopener noreferrer" class="btn btn-outline-info btn-sm">View on Google Maps</a>
                                <span class="lp-placeholder-box py-1 px-2">[PLACEHOLDER: Google Business Reviews Link]</span>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-6">
                        <div class="lp-card glass-card">
                            <h2 class="h4 mb-3">Related Services &amp; Regional Pages</h2>
                            <p class="text-muted-light small mb-3">Explore related engineering and growth capabilities across Bhubaneswar, Odisha, and India:</p>
                            <div class="d-flex flex-wrap gap-2">
                                ${p.internalLinks.map(l => `<a href="${l.href}" class="lp-link-chip"><i class="fas fa-arrow-right text-info" aria-hidden="true"></i>${escHtml(l.label)}</a>`).join('\n                                ')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 12. Final CTA -->
        <section class="lp-section text-center">
            <div class="container">
                <div class="lp-card glass-card glass-gradient-border py-5 px-4">
                    <h2 class="mb-3">${escHtml(u.ctaTitle)}</h2>
                    <p class="text-muted-light mx-auto mb-4" style="max-width: 62ch;">${escHtml(u.ctaDesc)}</p>
                    <div class="d-flex flex-wrap justify-content-center gap-3">
                        <button type="button" class="btn btn-cta-accent btn-lg" onclick="document.getElementById('openAuditModal')?.click();">
                            <i class="fas fa-chart-line me-2" aria-hidden="true"></i>Request Free Audit
                        </button>
                        <a href="/#quote-calculator" class="btn btn-outline-light btn-lg">
                            <i class="fas fa-calculator me-2" aria-hidden="true"></i>Open Cost Estimator
                        </a>
                        <a href="https://wa.me/918926256472?text=Hello%20Pabitra%20Technology,%20I%20am%20interested%20in%20${encodeURIComponent(p.keyword)}." target="_blank" rel="noopener noreferrer" class="btn btn-outline-success btn-lg">
                            <i class="fab fa-whatsapp me-2" aria-hidden="true"></i>Chat on WhatsApp
                        </a>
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
</html>
`;
}

pages.forEach(p => {
  const outPath = path.join(OUT_DIR, `${p.slug}.html`);
  const html = renderPage(p);
  fs.writeFileSync(outPath, html, 'utf8');
  const words = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
  console.log(`Generated html/${p.slug}.html (${words} words, title ${p.title.length} chars, desc ${p.description.length} chars)`);
});
