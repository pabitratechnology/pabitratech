/**
 * Generates 50 SEO Keyword Landing Pages in /html/<slug>.html
 * Usage: node scripts/generate_seo50.js
 */
const fs = require('fs');
const path = require('path');
const items = require('./seo50_data');

const OUT_DIR = path.resolve(__dirname, '..', 'html');

const CAT_PROFILES = {
  software: {
    badge: 'Custom Software & APIs',
    lead: 'Modular business software, internal portals, and scalable APIs engineered with clean source code ownership.',
    why: [
      ['Clean Database Architecture', 'Normalized schemas and indexed queries built to scale smoothly as records grow.'],
      ['Two-Week Staging Demos', 'Review real working builds on a private staging URL before every milestone sign-off.'],
      ['Zero Vendor Lock-In', 'Full Git repository, documentation, and cloud account ownership handed over cleanly.'],
      ['Role & Security Controls', 'Granular permissions, encrypted transport, and automated off-site cloud backups.']
    ],
    services: [
      ['Custom Software Engineering', '/services/custom-software/', 'Tailored ERPs, operational portals, and workflow tools.'],
      ['API & System Integration', '/services/api-cms/', 'Connect Razorpay, WhatsApp, Tally/accounting, and CRMs.'],
      ['SaaS Product Development', '/services/saas/', 'Multi-tenant subscription platforms with billing & admin consoles.'],
      ['Cloud & DevOps Hosting', '/services/cloud/', 'Resilient AWS/cloud deployment with zero-downtime releases.']
    ],
    stack: ['TypeScript', 'React / Next.js', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Docker', 'AWS'],
    prices: [
      ['Operational Portal', '₹45,000+', 'Single-department CRM, billing, or internal workflow dashboard.'],
      ['Multi-Module Platform', '₹1,20,000+', 'Role-based ERP, third-party APIs, and automated reporting.'],
      ['Full SaaS / Enterprise Build', '₹2,20,000+', 'Multi-tenant cloud software with billing and dedicated SLA.']
    ],
    proof: [
      ['Job4Odisha (Web + Android App)', 'https://job4odisha.com/', 'Regional job portal & Google Play Android app built by our team.', 'https://play.google.com/store/apps/details?id=com.job4odisha.app'],
      ['Travel & Hotel CRM Suite', '/services/crm/', 'Proprietary CRM for tour operators, hotels, and cab fleet dispatch.'],
      ['Pabitra Fixer Platform', 'https://pabitrafixer.online/', 'Live on-demand service booking & utility web application.']
    ]
  },
  it: {
    badge: 'Managed IT & Consulting',
    lead: 'End-to-end IT consulting, cloud modernization, security hardening, and responsive technical support.',
    why: [
      ['Single Accountable Partner', 'Unify web platforms, software, cloud hosting, and security under one roadmap.'],
      ['Proactive Uptime Monitoring', 'Detect SSL expirations, downtime, and server bottlenecks before customers notice.'],
      ['Security-First Hardening', 'Cloudflare WAF, malware cleanup, and SPF/DKIM/DMARC email deliverability.'],
      ['Practical ROI Guidance', 'Honest build-vs-buy advice tailored to Indian SME and enterprise budgets.']
    ],
    services: [
      ['Cyber Security & Audits', '/services/security/', 'WAF setup, malware remediation, and vulnerability patching.'],
      ['Cloud Infrastructure', '/services/cloud/', 'VPS/cloud migration, SSL automation, and daily off-site backups.'],
      ['DevOps & CI/CD', '/services/devops/', 'Staging pipelines, automated deployments, and uptime alerts.'],
      ['Custom IT Software', '/services/custom-software/', 'Replace fragmented spreadsheets with unified internal tools.']
    ],
    stack: ['Cloudflare WAF', 'Linux / Nginx', 'AWS / DigitalOcean', 'Docker', 'Node.js / PHP', 'PostgreSQL', 'SPF / DKIM', 'Uptime Alerts'],
    prices: [
      ['IT Audit & Stabilization', '₹15,000+', 'Security scan, SSL/DNS repair, and performance bottleneck cleanup.'],
      ['Monthly IT & Web Care', '₹6,000/mo+', 'Daily backups, uptime monitoring, safe updates, and priority fixes.'],
      ['Full IT Modernization', '₹90,000+', 'Cloud migration, custom internal portals, and ongoing SLA support.']
    ],
    proof: [
      ['The Royal Journey', 'https://www.theroyaljourney.in/', 'High-converting travel web platform and digital booking funnel.'],
      ['Pabitra Fixer Web App', 'https://pabitrafixer.online/', 'Reliable service platform with cloud-backed workflows.'],
      ['Job4Odisha Portal & App', 'https://job4odisha.com/', 'High-traffic regional web platform and Android application.', 'https://play.google.com/store/apps/details?id=com.job4odisha.app']
    ]
  },
  web: {
    badge: 'Web Design & Engineering',
    lead: 'Fast, mobile-first websites engineered to pass Core Web Vitals and convert visitors into inquiries.',
    why: [
      ['Sub-2.5s Mobile Speed', 'Lean semantic HTML/CSS, self-hosted fonts, and responsive WebP imagery.'],
      ['Technical SEO Ready', 'Clean heading hierarchy, Schema.org JSON-LD, canonicals, and XML sitemaps.'],
      ['Conversion-Focused UX', 'Clear click-to-call, WhatsApp pre-fill, and spam-protected quote forms.'],
      ['Easy Content Editing', 'Choose ultra-fast static HTML, headless CMS, or hardened WordPress.']
    ],
    services: [
      ['Custom Web Development', '/services/web-dev/', 'Bespoke corporate websites, landing pages, and portals.'],
      ['UI/UX & Brand Design', '/services/graphics-uiux/', 'Clean, high-trust interfaces tailored to your buyers.'],
      ['API & CMS Integration', '/services/api-cms/', 'WordPress, headless CMS, CRM, and payment webhooks.'],
      ['Progressive Web Apps', '/services/pwa/', 'App-like speed and offline support directly in browsers.']
    ],
    stack: ['HTML5 / CSS3', 'Vanilla JS / React', 'Next.js', 'WordPress', 'Bootstrap 5', 'Cloudflare', 'Schema JSON-LD', 'GA4'],
    prices: [
      ['Business Starter Site', '₹15,000+', '5–7 responsive pages, WhatsApp/contact flow, and on-page SEO.'],
      ['Growth CMS Website', '₹35,000+', 'Custom UI/UX, blog/portfolio CMS, Schema markup, and speed tuning.'],
      ['Custom Portal / Web App', '₹65,000+', 'Interactive calculators, CRM integration, and custom backend logic.']
    ],
    proof: [
      ['The Royal Journey', 'https://www.theroyaljourney.in/', 'Travel agency website designed for organic inquiries.'],
      ['Bhubaneswar Cab', 'https://bhubaneswarcab.com/', 'Local mobility & cab booking portal built for speed.'],
      ['KBSVM Education', 'https://kbsvmeducation.in/', 'Clean educational institute portal and admission funnel.']
    ]
  },
  ecom: {
    badge: 'E-Commerce & Storefronts',
    lead: 'High-converting online stores with UPI/Razorpay checkout, GST invoicing, and mobile-first speed.',
    why: [
      ['Fast Mobile Product Pages', 'Optimized WebP catalogs that load smoothly even on Indian 4G networks.'],
      ['UPI, Cards & COD Ready', 'Seamless Razorpay, Cashfree, and shipping aggregator integrations.'],
      ['SEO-Friendly Catalogs', 'Clean product URLs, Product Schema, and structured category filtering.'],
      ['Order & CRM Sync', 'Automated WhatsApp order confirmations and inventory alerts.']
    ],
    services: [
      ['E-Commerce Development', '/services/ecommerce/', 'Custom storefronts, WooCommerce, and multi-vendor platforms.'],
      ['E-Commerce SEO', '/services/seo/', 'Category & product keyword optimization for organic buyer traffic.'],
      ['Payment & Shipping APIs', '/services/api-cms/', 'Razorpay, Cashfree, Shiprocket, and GST invoice automation.'],
      ['Performance Marketing', '/services/ppc/', 'Google Shopping, PMax, and Meta retargeting campaigns.']
    ],
    stack: ['WooCommerce', 'Next.js Commerce', 'Razorpay / Cashfree', 'Shiprocket', 'PostgreSQL', 'Cloudflare', 'GA4 Enhanced Ecom', 'WhatsApp API'],
    prices: [
      ['D2C Starter Store', '₹35,000+', 'Catalog setup, UPI/Razorpay checkout, and mobile-first theme.'],
      ['Growth Storefront', '₹65,000+', 'Custom UI, shipping automation, GST invoices, and SEO schema.'],
      ['Multi-Vendor Marketplace', '₹1,40,000+', 'Vendor dashboards, commission splits, and custom logistics APIs.']
    ],
    proof: [
      ['Coolnut India', 'https://coolnutindia.com/', 'Live D2C consumer brand storefront across India.'],
      ['Our Dream Trip', 'https://www.ourdreamtrip.com/', 'Online holiday package discovery and booking storefront.'],
      ['MK Poultry', 'https://www.mkpoultry.in/', 'Commercial agri-supply website and customer outreach.']
    ]
  },
  marketing: {
    badge: 'Digital & Social Growth',
    lead: 'Full-funnel digital marketing combining search intent, social creatives, and conversion tracking.',
    why: [
      ['Leads Over Vanity Metrics', 'Optimized for qualified calls, WhatsApp chats, and booked consultations.'],
      ['Local & National Nuance', 'Campaign messaging tailored to Bhubaneswar, Odisha, or pan-India buyers.'],
      ['Web + Marketing Synergy', 'We fix landing page speed and CTAs alongside running your campaigns.'],
      ['100% Ad Spend Transparency', 'Ad budgets go directly to your Google/Meta accounts with live reporting.']
    ],
    services: [
      ['360° Digital Marketing', '/services/digital-marketing-360/', 'Unified SEO, paid ads, content, and conversion optimization.'],
      ['Social Media Marketing', '/services/smm/', 'Instagram, Facebook, and LinkedIn brand & lead campaigns.'],
      ['Content & Video Strategy', '/services/content-marketing/', 'Authority articles, Reels scripts, and buyer guides.'],
      ['Reputation Management', '/services/orm/', 'Strengthen Google Business reviews and brand trust signals.']
    ],
    stack: ['Google Analytics 4', 'Google Tag Manager', 'Meta Ads Manager', 'Google Business Profile', 'Looker Studio', 'Canva / Figma', 'WhatsApp Tracking', 'Schema.org'],
    prices: [
      ['Social & Brand Starter', '₹12,000/mo+', 'Consistent social calendar, creative design, and local engagement.'],
      ['Lead Generation Retainer', '₹18,000/mo+', 'Targeted Meta/Google lead campaigns with landing page tuning.'],
      ['360° Growth Pod', '₹32,000/mo+', 'Combined SEO, PPC, social creatives, ORM, and monthly ROI reviews.']
    ],
    proof: [
      ['Odisha Holiday Planners', 'https://www.odishaholidayplanners.com/', 'Travel marketing, SEO, and WhatsApp lead generation.'],
      ['Shibani Tour Travels', 'https://shibanitourtravels.com/', 'Regional travel brand visibility and package inquiries.'],
      ['Growbet Partners', 'https://growbetpartners.com/', 'Partner acquisition and digital growth platform.']
    ]
  },
  ads: {
    badge: 'Performance PPC & Paid Ads',
    lead: 'High-ROI Google Search, PMax, and Meta Ads engineered for lower cost-per-lead and real pipeline.',
    why: [
      ['Tight Keyword Hygiene', 'Exact/phrase match structuring and negative keyword lists to stop wasted spend.'],
      ['Conversion-Matched Landers', 'Dedicated fast landing pages aligned to each ad group for higher Quality Scores.'],
      ['Full Call & Form Attribution', 'GA4 + GTM tracking on phone taps, WhatsApp clicks, and lead forms.'],
      ['Direct Platform Billing', 'You own your ad accounts and pay Google/Meta directly with full visibility.']
    ],
    services: [
      ['Google Ads & PPC', '/services/ppc/', 'Search, Shopping, Display, and YouTube buyer-intent campaigns.'],
      ['Meta & Instagram Ads', '/services/smm/', 'Lead-form and retargeting creatives built to convert on mobile.'],
      ['Landing Page Optimization', '/services/web-dev/', 'Sub-2.5s mobile landing pages that lift conversion rates.'],
      ['Analytics & Attribution', '/services/data-analytics/', 'Live Looker Studio dashboards tied to real lead outcomes.']
    ],
    stack: ['Google Ads', 'Performance Max', 'Meta Ads Manager', 'GA4 Conversions', 'GTM Server/Web', 'Looker Studio', 'Clarity Heatmaps', 'CRM Webhooks'],
    prices: [
      ['Single-Channel Ads', '₹15,000/mo+', 'Google Search OR Meta Ads management + conversion tracking setup.'],
      ['Dual-Channel Performance', '₹22,000/mo+', 'Combined Google + Meta funnel with weekly creative & bid testing.'],
      ['Scale E-Com / B2B Pod', '₹38,000/mo+', 'Shopping/PMax, retargeting, custom landing pages, and CRO sprints.']
    ],
    proof: [
      ['Odisha Cabs', 'https://www.odishacabs.com/', 'High-intent cab booking search & local inquiry campaigns.'],
      ['Urbania Tempo Travels', 'https://urbaniatempotravels.com/', 'Targeted group-travel & tempo booking funnel.'],
      ['Coolnut India', 'https://coolnutindia.com/', 'D2C brand acquisition and storefront growth.']
    ]
  },
  seo: {
    badge: 'Technical & Local SEO',
    lead: 'Sustainable Google Search rankings built on clean technical SEO, Core Web Vitals, and authoritative content.',
    why: [
      ['Code-Level Technical Fixes', 'We fix Core Web Vitals, crawl depth, canonicals, and Schema directly in code.'],
      ['Local Maps & Organic Synergy', 'Optimize Google Business Profile, citations, and regional landing pages together.'],
      ['Intent-Mapped Content', 'Target buyer-ready keywords instead of vanity informational traffic.'],
      ['Clean White-Hat Authority', 'Zero spammy link schemes—only durable technical and content authority.']
    ],
    services: [
      ['Technical & On-Page SEO', '/services/seo/', 'Site speed, indexation, internal linking, and Schema markup.'],
      ['Content Marketing', '/services/content-marketing/', 'Topic clusters and comparison guides that rank and convert.'],
      ['Web Speed Engineering', '/services/web-dev/', 'LCP, CLS, and mobile Lighthouse optimization.'],
      ['Local Reputation (ORM)', '/services/orm/', 'Review velocity and brand trust signals across search.']
    ],
    stack: ['Google Search Console', 'GA4', 'Schema.org JSON-LD', 'Lighthouse / CWV', 'Screaming Frog', 'Semrush', 'Google Business Profile', 'XML Sitemaps'],
    prices: [
      ['Local SEO Starter', '₹12,000/mo+', 'Google Business optimization, local pages, and on-page fixes.'],
      ['Growth SEO Retainer', '₹18,000/mo+', 'Technical SEO, content briefs/articles, Schema, and rank tracking.'],
      ['National / E-Com SEO', '₹28,000/mo+', 'Programmatic category SEO, CWV engineering, and authority outreach.']
    ],
    proof: [
      ['Odisha Cars', 'https://odishacars.com/', 'Local & regional search visibility for car rentals.'],
      ['Odisha Tour Travels', 'https://www.odishatourtravels.com/', 'Organic tour package rankings and inquiry capture.'],
      ['Bhubaneswar Cab', 'https://bhubaneswarcab.com/', 'City-focused search rankings in Bhubaneswar.']
    ]
  },
  aiseo: {
    badge: 'AI Search, GEO & Automation',
    lead: 'Optimize your brand to get cited in ChatGPT, Perplexity, and Google AI Overviews—plus practical AI workflow automation.',
    why: [
      ['Entity & Schema Precision', 'Structured Organization, Service, and FAQPage JSON-LD that LLMs parse cleanly.'],
      ['Citation-Ready Copy Structure', 'Clear factual answers, comparison tables, and transparent pricing LLMs trust.'],
      ['llms.txt & Crawl Hygiene', 'Ensure AI crawlers and search bots index your canonical pages cleanly.'],
      ['Measurable AI + Search ROI', 'Track brand mentions, referral traffic from AI engines, and organic conversions.']
    ],
    services: [
      ['AI & Generative Engine SEO', '/services/seo/', 'Structure content and entities for Google AI Overviews & ChatGPT.'],
      ['AI Workflow Automation', '/services/automation/', 'Automate lead qualification, WhatsApp bots, and ops workflows.'],
      ['Machine Learning & RAG', '/services/machine-learning/', 'Custom knowledge assistants and document intelligence.'],
      ['Technical Content Strategy', '/services/content-marketing/', 'Authoritative Q&A hubs built for human buyers and AI engines.']
    ],
    stack: ['Schema.org JSON-LD', 'llms.txt', 'Google AI Overviews', 'OpenAI / LLM APIs', 'RAG Pipelines', 'GA4 Referral Tracking', 'Search Console', 'Python / Node.js'],
    prices: [
      ['GEO & AI Search Audit', '₹18,000+', 'Entity audit, Schema JSON-LD overhaul, llms.txt, and content roadmap.'],
      ['AI SEO Growth Retainer', '₹24,000/mo+', 'Ongoing GEO content hubs, citation optimization, and technical SEO.'],
      ['Custom AI Automation Build', '₹60,000+', 'Tailored AI agents, RAG search, or automated WhatsApp/CRM workflows.']
    ],
    proof: [
      ['Job4Odisha Platform', 'https://job4odisha.com/', 'Structured job listings and high-visibility search architecture.', 'https://play.google.com/store/apps/details?id=com.job4odisha.app'],
      ['Pabitra Technology Hub', '/', 'Full Schema.org JSON-LD + llms.txt + 97-Lighthouse architecture.'],
      ['Travel & Hotel CRM', '/services/crm/', 'Automated lead routing and WhatsApp follow-up workflows.']
    ]
  },
  app: {
    badge: 'Android & iOS App Engineering',
    lead: 'Fast, reliable Android and iOS mobile applications built for smooth UX, offline resilience, and Play Store success.',
    why: [
      ['Single Codebase Efficiency', 'Cross-platform Flutter/React Native delivery for iOS and Android without doubling cost.'],
      ['Native Android Expertise', 'Proven Google Play Store deployment, push notifications, and deep linking.'],
      ['Real-Time Backend Sync', 'Clean REST/GraphQL APIs connecting your app to web admin dashboards.'],
      ['Store Launch & Compliance', 'Play Console / App Store assets, privacy policies, and release management.']
    ],
    services: [
      ['Mobile App Development', '/services/app-dev/', 'Custom Android and iOS apps for consumer and B2B workflows.'],
      ['API & Backend Engineering', '/services/api-cms/', 'Secure authentication, push alerts, and payment APIs.'],
      ['PWA Web Applications', '/services/pwa/', 'Lightweight installable web apps for instant browser access.'],
      ['UI/UX App Prototyping', '/services/graphics-uiux/', 'Interactive mobile user flows tested before coding begins.']
    ],
    stack: ['Flutter', 'React Native', 'Kotlin / Android', 'Swift / iOS', 'Firebase', 'Node.js / PostgreSQL', 'Razorpay SDK', 'REST / GraphQL'],
    prices: [
      ['Focused MVP Mobile App', '₹65,000+', 'Core user flows, backend API, and Android Play Store release.'],
      ['Android + iOS Business App', '₹1,25,000+', 'Cross-platform app with payments, push alerts, and web admin panel.'],
      ['Full Marketplace / On-Demand Suite', '₹2,40,000+', 'Customer app, partner/driver app, live tracking, and cloud backend.']
    ],
    proof: [
      ['Job4Odisha Android App', 'https://play.google.com/store/apps/details?id=com.job4odisha.app', 'Live Google Play Android app built by Pabitra Technology.', 'https://job4odisha.com/'],
      ['Pabitra Fixer Platform', 'https://pabitrafixer.online/', 'On-demand service booking workflow and mobile-first UX.'],
      ['Odisha Cabs', 'https://www.odishacabs.com/', 'Mobile-first cab booking experience across Odisha.']
    ]
  },
  cloud: {
    badge: 'Cloud & DevOps Engineering',
    lead: 'Scalable cloud architecture, automated CI/CD pipelines, and cost-controlled AWS/VPS deployments.',
    why: [
      ['Zero-Downtime Deployments', 'Automated Git-based CI/CD with staging verification before production cutover.'],
      ['Cost-Controlled Cloud Sizing', 'Right-size instances, CDN caching, and database tuning to cut monthly bills.'],
      ['Automated Daily Backups', 'Encrypted off-site snapshots with documented disaster-recovery runbooks.'],
      ['Observability & Alerts', 'Real-time uptime, CPU/memory, and error logging across services.']
    ],
    services: [
      ['Cloud Solutions', '/services/cloud/', 'AWS, GCP, and VPS migrations with zero-downtime DNS cutovers.'],
      ['DevOps & CI/CD', '/services/devops/', 'Docker containers, GitHub Actions, and automated testing.'],
      ['Cyber Security Hardening', '/services/security/', 'Firewall rules, IAM least-privilege, and SSL automation.'],
      ['API & Backend Scaling', '/services/api-cms/', 'Redis caching, load balancing, and database optimization.']
    ],
    stack: ['AWS / DigitalOcean', 'Docker', 'GitHub Actions', 'Nginx / Linux', 'Cloudflare', 'PostgreSQL / Redis', 'PM2', 'Uptime Monitoring'],
    prices: [
      ['Cloud Migration & Tuning', '₹18,000+', 'Move off slow shared hosting to tuned VPS/cloud with Cloudflare.'],
      ['CI/CD & Docker Pipeline', '₹35,000+', 'Automated staging/production builds, SSL, and backup automation.'],
      ['Managed DevOps Retainer', '₹20,000/mo+', 'Continuous monitoring, patching, scaling, and incident response.']
    ],
    proof: [
      ['Job4Odisha Portal', 'https://job4odisha.com/', 'Cloud-hosted high-availability web and mobile backend.'],
      ['The Royal Journey Platform', 'https://www.theroyaljourney.in/', 'Reliable travel web hosting and Cloudflare edge delivery.'],
      ['Pabitra Technology Core', '/', '97-Lighthouse static + CDN architecture.']
    ]
  },
  security: {
    badge: 'Cyber Security & Hardening',
    lead: 'Protect your websites, customer data, and cloud servers with practical vulnerability audits and WAF hardening.',
    why: [
      ['Rapid Malware Remediation', 'Clean injected backdoors, spam redirects, and compromised plugins fast.'],
      ['WAF & Rate Limiting', 'Block brute-force logins and automated bot scrapers at the Cloudflare edge.'],
      ['Auth & Role Hardening', 'Enforce least-privilege access, secure headers (CSP/HSTS), and credential rotation.'],
      ['Email Spoofing Protection', 'Configure SPF, DKIM, and DMARC so attackers cannot spoof your domain.']
    ],
    services: [
      ['Cyber Security Services', '/services/security/', 'Vulnerability scans, WAF setup, and malware cleanup.'],
      ['Cloud Hardening', '/services/cloud/', 'Server firewalling, SSH key lockdown, and automated backups.'],
      ['DevOps Security', '/services/devops/', 'Dependency audits and safe staging-to-production gates.'],
      ['Website Maintenance', '/it-support-bhubaneswar/', 'Ongoing patching and 24/7 uptime monitoring.']
    ],
    stack: ['Cloudflare WAF', 'OWASP Top 10 Checks', 'SSL / HSTS / CSP', 'Linux Firewall (UFW)', 'SPF / DKIM / DMARC', 'RBAC', 'Encrypted Backups', 'Log Audits'],
    prices: [
      ['Emergency Cleanup & Hardening', '₹6,500+', 'Malware removal, credential rotation, and WAF configuration.'],
      ['Web & API Security Audit', '₹22,000+', 'OWASP checks, header hardening, auth review, and fix report.'],
      ['Ongoing Security Retainer', '₹12,000/mo+', 'Continuous patching, monitoring, and backup verification.']
    ],
    proof: [
      ['Pabitra Technology Core', '/', '100/100 Best Practices & clean security headers.'],
      ['Job4Odisha Platform', 'https://job4odisha.com/', 'Hardened web and API endpoints serving Odisha users.'],
      ['Bhubaneswar IT Support', '/it-support-bhubaneswar/', 'Proactive uptime and website protection services.']
    ]
  },
  crm: {
    badge: 'CRM & ERP Systems',
    lead: 'Featuring our proprietary Travel Agency & Hotel CRM plus custom ERP and B2B CRM builds for your exact workflow.',
    why: [
      ['Built for Real Sales Teams', 'Zero bloated unused tabs—clean pipelines your staff actually enjoy using daily.'],
      ['Travel & Hotel CRM Ready', 'Pre-built itinerary builder, room tariff desk, cab dispatch, and GST billing.'],
      ['WhatsApp & Lead Auto-Capture', 'Sync website forms, Google Ads, and Meta leads straight into agent queues.'],
      ['Full Data Ownership', 'Your customer database stays on your cloud with role-based export controls.']
    ],
    services: [
      ['Travel & Hotel CRM', '/services/crm/', 'Flagship CRM for travel agencies, tour operators, and hotels.'],
      ['Custom ERP Development', '/services/custom-software/', 'Inventory, GST invoicing, HR, and multi-branch approvals.'],
      ['API & WhatsApp Sync', '/services/api-cms/', 'Connect Razorpay, Tally exports, and automated reminders.'],
      ['BI & Sales Dashboards', '/services/data-analytics/', 'Track agent conversions, trip margins, and payment dues.']
    ],
    stack: ['React / Next.js', 'Node.js', 'PostgreSQL', 'WhatsApp Business API', 'Razorpay / UPI', 'PDF Invoice Engine', 'AWS / Cloud', 'Role-Based Auth'],
    prices: [
      ['Travel & Hotel CRM Setup', '₹25,000+', 'Lead pipeline, itinerary builder, bookings, and invoice tracking.'],
      ['Custom Industry CRM', '₹65,000+', 'Tailored workflows for Real Estate, Education, Healthcare, or B2B.'],
      ['Multi-Branch Custom ERP', '₹1,40,000+', 'Full inventory, accounts, branch roles, and custom integrations.']
    ],
    proof: [
      ['Pabitra Travel & Hotel CRM', '/services/crm/', 'Our flagship CRM built for tour agencies, hotels, and cab fleets.'],
      ['Odisha Tour Travels', 'https://www.odishatourtravels.com/', 'Live travel agency web presence & inquiry pipeline.'],
      ['The Royal Journey', 'https://www.theroyaljourney.in/', 'Tour operator platform built for high-intent travel leads.']
    ]
  }
};

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function makeTitle(kw) {
  const full = `${kw} | Pabitra Technology`;
  return full.length <= 60 ? full : `${kw} | Pabitra Tech`;
}

function makeDesc(kw, region, cat) {
  const base = `${kw} by Pabitra Technology. Fast, transparent ${cat === 'seo' || cat === 'aiseo' ? 'search growth' : 'engineering'} from Bhubaneswar for ${region} businesses. Book a free audit.`;
  return base.length > 155 ? base.slice(0, 152).trim() + '...' : base;
}

function render(item) {
  const p = CAT_PROFILES[item.cat];
  const title = makeTitle(item.kw);
  const desc = makeDesc(item.kw, item.region, item.cat);
  const url = `https://pabitratechnology.com/${item.slug}/`;
  const mobHero = item.hero.replace('.webp', '-lp-mobile.webp');
  const regionNote = item.local
    ? `Serving clients across ${item.region === 'Bhubaneswar' ? 'Patia, Infocity, Saheed Nagar, and Bhubaneswar' : 'Bhubaneswar, Cuttack, Rourkela, Sambalpur, and Odisha'}.`
    : 'Headquartered in Bhubaneswar, Odisha — serving clients across India remotely with structured sprints and direct engineer access.';

  const graph = [
    {
      '@type': 'Organization',
      '@id': 'https://pabitratechnology.com/#organization',
      name: 'Pabitra Technology',
      url: 'https://pabitratechnology.com/',
      logo: 'https://pabitratechnology.com/images/pabitra250.webp',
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
    }
  ];

  const faqs = [
    [`Why choose Pabitra Technology for ${item.kw}?`, `We pair clean, maintainable code and transparent milestone pricing with direct engineer access from our Bhubaneswar hub—serving ${item.region} businesses without inflated agency overhead.`],
    [`How long does a typical ${item.kw} engagement take?`, `Focused sprints or audits start within days; standard websites and marketing setups launch in 2–4 weeks, while custom software or apps take 6–10 weeks.`],
    [`Do we keep full ownership of our code, accounts, and data?`, `Yes. You retain 100% ownership of your domain, Git repositories, ad accounts, and customer databases.`],
    [`Can we integrate WhatsApp, Razorpay/UPI, or our existing CRM?`, `Yes—WhatsApp lead notifications, UPI/Razorpay payments, and custom CRM/Tally exports are built in regularly.`],
    [`How do we track results and ROI?`, `We configure GA4, Search Console, and conversion event tracking so you see real leads, speed metrics, and cost-per-inquiry clearly.`],
    [`How do we get started?`, `Click "Get Free Audit" to request a tailored technical & growth review, or call/WhatsApp +91 8926256472.`]
  ];

  graph.push({
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  });

  if (item.local) {
    graph.push({
      '@type': 'LocalBusiness',
      name: 'Pabitra Technology',
      url: 'https://pabitratechnology.com/',
      telephone: '+918926256472',
      address: { '@type': 'PostalAddress', addressLocality: 'Bhubaneswar', addressRegion: 'Odisha', postalCode: '751020', addressCountry: 'IN' }
    });
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}">
    <meta name="keywords" content="${esc(item.kw)}, Pabitra Technology, ${esc(item.region)}">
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
                        <li aria-current="page">${esc(item.kw)}</li>
                    </ol>
                </nav>
                <div class="row align-items-center g-4">
                    <div class="col-lg-7">
                        <span class="pt-badge mb-3">${esc(p.badge)} · ${esc(item.region)}</span>
                        <h1>${esc(item.kw)}</h1>
                        <p class="lp-hero-lead">${esc(p.lead)} ${esc(regionNote)}</p>
                        <div class="d-flex flex-wrap gap-3">
                            <button type="button" class="btn btn-cta-accent pt-btn btn-lg" onclick="document.getElementById('openAuditModal')?.click();">Get Free Audit</button>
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
                    <h2>Why Businesses Choose Us for <span class="pt-gradient-text">${esc(item.kw)}</span></h2>
                    <p class="lead text-muted-light">${esc(regionNote)}</p>
                </div>
                <div class="row g-4">
                    ${p.why.map(([t, d]) => `<div class="col-md-6 col-lg-3"><div class="lp-card pt-card h-100"><h3 class="h5 mb-2">${esc(t)}</h3><p class="text-muted-light small mb-0">${esc(d)}</p></div></div>`).join('\n                    ')}
                </div>
            </div>
        </section>

        <section class="lp-section pt-section">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Core Capabilities &amp; Related Services</h2>
                    <p class="lead text-muted-light">Focused execution backed by specialized engineering, design, and growth teams.</p>
                </div>
                <div class="row g-4">
                    ${p.services.map(([t, href, d]) => `<div class="col-md-6 col-lg-3"><div class="lp-card pt-card glass-gradient-border d-flex flex-column justify-content-between"><div><h3 class="h5 mb-2">${esc(t)}</h3><p class="text-muted-light small mb-3">${esc(d)}</p></div><a href="${href}" class="text-info fw-semibold text-decoration-none">Explore Service <i class="fas fa-arrow-right ms-1" aria-hidden="true"></i></a></div></div>`).join('\n                    ')}
                </div>
            </div>
        </section>

        <section class="lp-section lp-section-alt pt-section">
            <div class="container text-center">
                <div class="section-header mb-4">
                    <h2>Technology &amp; Growth Stack</h2>
                    <p class="lead text-muted-light">Proven tools chosen for mobile speed, security, and measurable ROI.</p>
                </div>
                <div class="d-flex flex-wrap justify-content-center gap-2 mb-5">
                    ${p.stack.map(s => `<span class="lp-tech-pill"><i class="fas fa-check-circle text-info" aria-hidden="true"></i>${esc(s)}</span>`).join('\n                    ')}
                </div>
                <div class="row g-4 text-start">
                    ${p.prices.map(([tier, price, d]) => `<div class="col-md-4"><div class="lp-card pt-card"><h3 class="h5 mb-1">${esc(tier)}</h3><div class="lp-price-tag">${esc(price)}</div><p class="text-muted-light small mb-0">${esc(d)}</p></div></div>`).join('\n                    ')}
                </div>
            </div>
        </section>

        <section class="lp-section pt-section">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Live Work &amp; Delivered Platforms</h2>
                    <p class="lead text-muted-light">Explore live websites, apps, and CRM platforms delivered by Pabitra Technology.</p>
                </div>
                <div class="row g-4">
                    ${p.proof.map(([title, href, d, app]) => `<div class="col-md-4"><div class="lp-card pt-card d-flex flex-column justify-content-between"><div><h3 class="h5 mb-2">${esc(title)}</h3><p class="text-muted-light small mb-3">${esc(d)}</p></div><div class="d-flex flex-wrap gap-2"><a href="${href}" ${href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} class="btn btn-outline-info btn-sm">Visit Live Site</a>${app ? `<a href="${app}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-warning btn-sm">Android App</a>` : ''}</div></div></div>`).join('\n                    ')}
                </div>
            </div>
        </section>

        <section class="lp-section lp-section-alt pt-section">
            <div class="container">
                <div class="section-header text-center mb-5">
                    <h2>Frequently Asked Questions</h2>
                </div>
                <div class="row justify-content-center"><div class="col-lg-9"><div class="accordion lp-faq" id="lpFaq50">
                    ${faqs.map(([q, a], i) => `<div class="accordion-item"><h3 class="accordion-header" id="fh${i}"><button class="accordion-button ${i === 0 ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#fb${i}" aria-expanded="${i === 0}" aria-controls="fb${i}">${esc(q)}</button></h3><div id="fb${i}" class="accordion-collapse collapse ${i === 0 ? 'show' : ''}" aria-labelledby="fh${i}" data-bs-parent="#lpFaq50"><div class="accordion-body">${esc(a)}</div></div></div>`).join('\n                    ')}
                </div></div></div>
            </div>
        </section>

        <section class="lp-section pt-section text-center">
            <div class="container">
                <div class="lp-card pt-card glass-gradient-border py-5 px-4">
                    <h2 class="mb-3">Start Your ${esc(item.kw)} Project</h2>
                    <p class="text-muted-light mx-auto mb-4" style="max-width:60ch;">Request a free audit or chat with our Bhubaneswar team on WhatsApp for a realistic timeline and quote.</p>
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
console.log(`Generated ${items.length} SEO landing pages in /html/`);
