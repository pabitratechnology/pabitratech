/**
 * PABITRA TECHNOLOGY — STATIC COMPONENT BUILDER
 *
 * 1. Injects /components/header.html and /components/footer.html into /html/*.html
 * 2. Ensures preconnects, /CSS/globals.css, /CSS/advanced.css, Lenis CDN, and /JS/ui.js (defer)
 * 3. Writes the built HTML to the clean-URL output paths (root index.html, about/index.html, etc.)
 *
 * Usage: node build.js
 */

const fs = require('fs');
const path = require('path');

const HTML_DIR = path.join(__dirname, 'html');
const HEADER_PATH = path.join(__dirname, 'components', 'header.html');
const FOOTER_PATH = path.join(__dirname, 'components', 'footer.html');

// Mapping from source /html/<name> to clean-URL output path
const FILE_MAP = {
    '404.html': '404.html',
    'about-awards.html': 'about/awards/index.html',
    'about-story.html': 'about/story/index.html',
    'about-team.html': 'about/team/index.html',
    'about-values.html': 'about/values/index.html',
    'about.html': 'about/index.html',
    'blog-post-ai-content-strategy.html': 'blog/ai-content-strategy/index.html',
    'blog-post-ai-ecommerce.html': 'blog/ai-ecommerce/index.html',
    'blog-post-cloud-migration.html': 'blog/cloud-migration/index.html',
    'blog-post-detail-6.html': 'blog/detail-6/index.html',
    'blog-post-digital-marketing-audit.html': 'blog/digital-marketing-audit/index.html',
    'blog-post-edge-computing.html': 'blog/edge-computing/index.html',
    'blog-post-google-core-update.html': 'blog/google-core-update/index.html',
    'blog-post-local-seo.html': 'blog/local-seo/index.html',
    'blog-post-mobile-first.html': 'blog/mobile-first/index.html',
    'blog-post-native-vs-cross-platform.html': 'blog/native-vs-cross-platform/index.html',
    'blog-post-pagespeed-optimization.html': 'blog/pagespeed-optimization/index.html',
    'blog-post-pmax.html': 'blog/pmax/index.html',
    'blog-post-social-commerce-india.html': 'blog/social-commerce-india/index.html',
    'blog-post-video-marketing.html': 'blog/video-marketing/index.html',
    'blog-post-web3-india.html': 'blog/web3-india/index.html',
    'blog-post-whatsapp-marketing.html': 'blog/whatsapp-marketing/index.html',
    'blog.html': 'blog/index.html',
    'careers.html': 'careers/index.html',
    'case-studies.html': 'case-studies/index.html',
    'contact.html': 'contact/index.html',
    'faqs.html': 'faqs/index.html',
    'index.html': 'index.html',
    'partners.html': 'partners/index.html',
    'portfolio.html': 'portfolio/index.html',
    'privacy.html': 'privacy/index.html',
    'service-api-cms.html': 'services/api-cms/index.html',
    'service-app-dev.html': 'services/app-dev/index.html',
    'service-automation.html': 'services/automation/index.html',
    'service-blockchain.html': 'services/blockchain/index.html',
    'service-cloud.html': 'services/cloud/index.html',
    'service-content-marketing.html': 'services/content-marketing/index.html',
    'service-crm.html': 'services/crm/index.html',
    'service-custom-software.html': 'services/custom-software/index.html',
    'service-data-analytics.html': 'services/data-analytics/index.html',
    'service-devops.html': 'services/devops/index.html',
    'service-digital-marketing-360.html': 'services/digital-marketing-360/index.html',
    'service-ecommerce.html': 'services/ecommerce/index.html',
    'service-email.html': 'services/email/index.html',
    'service-graphics-uiux.html': 'services/graphics-uiux/index.html',
    'service-influencer-marketing.html': 'services/influencer-marketing/index.html',
    'service-iot.html': 'services/iot/index.html',
    'service-machine-learning.html': 'services/machine-learning/index.html',
    'service-orm.html': 'services/orm/index.html',
    'service-ppc.html': 'services/ppc/index.html',
    'service-pwa.html': 'services/pwa/index.html',
    'service-saas.html': 'services/saas/index.html',
    'service-security.html': 'services/security/index.html',
    'service-seo.html': 'services/seo/index.html',
    'service-smm.html': 'services/smm/index.html',
    'service-web-dev.html': 'services/web-dev/index.html',
    'services.html': 'services/index.html',
    'solution-ecommerce.html': 'solutions/ecommerce/index.html',
    'solution-education.html': 'solutions/education/index.html',
    'solution-enterprise.html': 'solutions/enterprise/index.html',
    'solution-finance.html': 'solutions/finance/index.html',
    'solution-healthcare.html': 'solutions/healthcare/index.html',
    'solution-hospitality.html': 'solutions/hospitality/index.html',
    'solution-manufacturing.html': 'solutions/manufacturing/index.html',
    'solution-realestate.html': 'solutions/realestate/index.html',
    'solution-sme.html': 'solutions/sme/index.html',
    'solution-startups.html': 'solutions/startups/index.html',
    'terms.html': 'terms/index.html',
    'software-company-bhubaneswar.html': 'software-company-bhubaneswar/index.html',
    'software-company-odisha.html': 'software-company-odisha/index.html',
    'software-company-india.html': 'software-company-india/index.html',
    'it-company-odisha.html': 'it-company-odisha/index.html',
    'it-support-bhubaneswar.html': 'it-support-bhubaneswar/index.html',
    'web-development-company-bhubaneswar.html': 'web-development-company-bhubaneswar/index.html',
    'web-development-company-india.html': 'web-development-company-india/index.html',
    'digital-marketing-agency-bhubaneswar.html': 'digital-marketing-agency-bhubaneswar/index.html',
    'digital-marketing-agency-odisha.html': 'digital-marketing-agency-odisha/index.html',
    'digital-marketing-agency-india.html': 'digital-marketing-agency-india/index.html'
};

// Auto-register all 50 SEO keyword landing pages from scripts/seo50_data.js
try {
    const seo50 = require('./scripts/seo50_data');
    seo50.forEach(item => {
        FILE_MAP[`${item.slug}.html`] = `${item.slug}/index.html`;
    });
} catch (e) {}

// Auto-register 50 additional industry & tech-stack SEO pages from scripts/seo50_more_data.js
try {
    const seo50More = require('./scripts/seo50_more_data');
    seo50More.forEach(item => {
        FILE_MAP[`${item.slug}.html`] = `${item.slug}/index.html`;
    });
} catch (e) {}

// Auto-register 28 full-content web, CMS & business software pages from scripts/seo28_solutions_data.js
try {
    const seo28 = require('./scripts/seo28_solutions_data');
    seo28.forEach(item => {
        FILE_MAP[`${item.slug}.html`] = `${item.slug}/index.html`;
    });
} catch (e) {}

// Auto-register 15 new 2026 trend blog articles from scripts/blog15_data.js
try {
    const blog15 = require('./scripts/blog15_data');
    blog15.forEach(item => {
        FILE_MAP[`blog-post-${item.slug}.html`] = `blog/${item.slug}/index.html`;
    });
} catch (e) {}

// Auto-register 20 Website Design & Digital Marketing SEO pages from scripts/web_marketing_20_data.js
try {
    const webMkt20 = require('./scripts/web_marketing_20_data');
    webMkt20.forEach(item => {
        FILE_MAP[`${item.slug}.html`] = `${item.slug}/index.html`;
    });
} catch (e) {}

// Auto-register 16 Major Indian City Location pages from scripts/locations16_data.js
try {
    const loc16 = require('./scripts/locations16_data');
    loc16.forEach(item => {
        FILE_MAP[`${item.slug}.html`] = `${item.slug}/index.html`;
    });
} catch (e) {}

if (!fs.existsSync(HEADER_PATH) || !fs.existsSync(FOOTER_PATH)) {
    console.error('Error: header.html or footer.html not found in /components/ directory.');
    process.exit(1);
}

const headerContent = fs.readFileSync(HEADER_PATH, 'utf8');
const footerContent = fs.readFileSync(FOOTER_PATH, 'utf8');

const HEADER_START = '<!-- START_HEADER_COMPONENT -->';
const HEADER_END = '<!-- END_HEADER_COMPONENT -->';
const FOOTER_START = '<!-- START_FOOTER_COMPONENT -->';
const FOOTER_END = '<!-- END_FOOTER_COMPONENT -->';

const headerReplacement = `${HEADER_START}\n${headerContent}\n${HEADER_END}`;
const footerReplacement = `${FOOTER_START}\n${footerContent}\n${FOOTER_END}`;

const fontsCss = fs.existsSync(path.join(__dirname, 'CSS', 'fonts.css'))
    ? fs.readFileSync(path.join(__dirname, 'CSS', 'fonts.css'), 'utf8')
    : '';

function minifyCss(css) {
    return css
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\s+/g, ' ')
        .replace(/\s*([{}:;,>+~])\s*/g, '$1')
        .replace(/;}/g, '}')
        .trim();
}

// Build minified core.min.css from globals.css + components.css + advanced.css + landing.css
const coreCssParts = ['globals.css', 'components.css', 'advanced.css', 'landing.css']
    .map(f => path.join(__dirname, 'CSS', f))
    .filter(p => fs.existsSync(p))
    .map(p => fs.readFileSync(p, 'utf8'));
if (coreCssParts.length > 0) {
    fs.writeFileSync(path.join(__dirname, 'CSS', 'core.min.css'), minifyCss(coreCssParts.join('\n')), 'utf8');
}
const indexCssPath = path.join(__dirname, 'CSS', 'index.css');
if (fs.existsSync(indexCssPath)) {
    fs.writeFileSync(path.join(__dirname, 'CSS', 'index.min.css'), minifyCss(fs.readFileSync(indexCssPath, 'utf8')), 'utf8');
}

const CRITICAL_CSS = `
${fontsCss}
*,*::before,*::after{box-sizing:border-box;}
html{background:#0A192F;color:#E6F0FF;font-family:'Sora',system-ui,sans-serif;overflow-x:clip;}
body{margin:0;padding-top:110px;background:#0A192F;color:#E6F0FF;font-family:'Sora',system-ui,sans-serif;line-height:1.7;}
@media(max-width:991.98px){body{padding-top:72px;}}
`.trim();

const DELAYED_ANALYTICS_SNIPPET = `<!-- Delayed Analytics (loads on interaction or 3.5s after load) -->
<script>
(function(){
  if (window.__ptAnalyticsLoaded) return;
  function loadAnalytics(){
    if (window.__ptAnalyticsLoaded) return;
    window.__ptAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
    var gtm = document.createElement('script');
    gtm.async = true;
    gtm.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-P236FM72';
    document.head.appendChild(gtm);
    var gtagS = document.createElement('script');
    gtagS.async = true;
    gtagS.src = 'https://www.googletagmanager.com/gtag/js?id=G-CBBZ137X7N';
    document.head.appendChild(gtagS);
    function gtag(){window.dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-CBBZ137X7N');
  }
  ['scroll','pointerdown','keydown','touchstart'].forEach(function(ev){
    window.addEventListener(ev, loadAnalytics, { once: true, passive: true });
  });
  window.addEventListener('load', function(){ setTimeout(loadAnalytics, 3500); }, { once: true });
})();
</script>`;

function makeNonBlockingLink(tag) {
    if (/media=["']print["']/i.test(tag)) return tag;
    return tag.replace(/>$/, ' media="print" onload="this.media=\'all\'">');
}

const PRECONNECT_HOSTS = [
    { href: 'https://cdn.jsdelivr.net', crossorigin: true },
    { href: 'https://cdnjs.cloudflare.com', crossorigin: true },
    { href: 'https://unpkg.com', crossorigin: true }
];

if (!fs.existsSync(HTML_DIR)) {
    console.error('Error: html/ directory not found.');
    process.exit(1);
}

const htmlFiles = fs.readdirSync(HTML_DIR)
    .filter(f => f.endsWith('.html') && f !== 'new.html')
    .map(f => path.join(HTML_DIR, f));

console.log(`\n🚀 Starting static build for ${htmlFiles.length} pages (skipping unused new.html)...`);

let sourceUpdated = 0;
let distSynced = 0;

htmlFiles.forEach(filePath => {
    const fileName = path.basename(filePath);
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;

    // 1. Clean old hardcoded headers/footers if any
    content = content.replace(/<header class="header-sticky[\s\S]*?<\/header>/gi, '');
    content = content.replace(/<footer class="footer-section[\s\S]*?<\/footer>/gi, '');

    // 2. Inject Header
    const headerRegex = new RegExp(`${HEADER_START}[\\s\\S]*?${HEADER_END}`, 'g');
    const headerPlaceholder = '<div id="site-header-placeholder"></div>';
    if (content.includes(headerPlaceholder)) {
        content = content.replace(headerPlaceholder, headerReplacement);
    } else if (headerRegex.test(content)) {
        content = content.replace(headerRegex, headerReplacement);
    } else if (content.includes('<body>')) {
        content = content.replace('<body>', `<body>\n${headerReplacement}`);
    }

    // 3. Inject Footer
    const footerRegex = new RegExp(`${FOOTER_START}[\\s\\S]*?${FOOTER_END}`, 'g');
    const footerPlaceholder = '<div id="site-footer-placeholder"></div>';
    if (content.includes(footerPlaceholder)) {
        content = content.replace(footerPlaceholder, footerReplacement);
    } else if (footerRegex.test(content)) {
        content = content.replace(footerRegex, footerReplacement);
    } else if (content.includes('</body>')) {
        content = content.replace('</body>', `${footerReplacement}\n</body>`);
    }

    // 4. Preconnects + ensure <meta charset="UTF-8"> is strictly first in <head>
    const missingPreconnects = PRECONNECT_HOSTS
        .filter(h => !new RegExp(`rel=["']preconnect["'][^>]*href=["']${h.href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i').test(content))
        .map(h => `    <link rel="preconnect" href="${h.href}"${h.crossorigin ? ' crossorigin' : ''}>`);
    if (missingPreconnects.length > 0 && /<head>/i.test(content)) {
        content = content.replace(/<head>/i, `<head>\n${missingPreconnects.join('\n')}`);
    }
    if (/<meta\s+charset=["']UTF-8["']>/i.test(content)) {
        content = content.replace(/\s*<meta\s+charset=["']UTF-8["']>/gi, '');
        content = content.replace(/<head>/i, '<head>\n    <meta charset="UTF-8">');
    }

    // 5. Replace Google Fonts / old preloads with single Sora variable woff2 preload + inlined fonts.css
    content = content.replace(/\s*<link[^>]*fonts\.googleapis\.com\/css2[^>]*>\r?\n?/gi, '\n');
    content = content.replace(/\s*<link[^>]*animate\.min\.css[^>]*>\r?\n?/gi, '\n');
    content = content.replace(/\s*<link[^>]*href=["'][^"']*\/fonts\/(?:montserrat|roboto)[^"']*["'][^>]*>\r?\n?/gi, '\n');
    if (!/sora-latin\.woff2/i.test(content)) {
        content = content.replace(
            '</head>',
            `    <link rel="preload" as="font" type="font/woff2" href="/fonts/sora-latin.woff2" crossorigin>\n</head>`
        );
    }
    if (!/id=["']pt-critical-css["']/i.test(content)) {
        content = content.replace(
            '</head>',
            `    <style id="pt-critical-css">${CRITICAL_CSS}</style>\n</head>`
        );
    } else {
        content = content.replace(/<style id="pt-critical-css">[\s\S]*?<\/style>/i, `<style id="pt-critical-css">${CRITICAL_CSS}</style>`);
    }

    // 5b. Delay GTM / gtag.js until interaction or 3.5s after load
    content = content.replace(/<!-- Google Tag Manager -->[\s\S]*?<!-- End Google Tag Manager -->/gi, DELAYED_ANALYTICS_SNIPPET);
    content = content.replace(/<!-- Google tag \(gtag\.js\) -->[\s\S]*?gtag\('config',\s*'G-CBBZ137X7N'\);\s*<\/script>/gi, '');

    // Normalize favicon set across all pages with crisp PT monogram icons
    content = content.replace(/\s*<link[^>]*rel=["'](?:shortcut\s+icon|icon|apple-touch-icon)["'][^>]*>\r?\n?/gi, '\n');
    content = content.replace(
        '</head>',
        '    <link rel="icon" href="/favicon.svg" type="image/svg+xml">\n' +
        '    <link rel="icon" href="/images/favicon-48x48.png" sizes="48x48" type="image/png">\n' +
        '    <link rel="icon" href="/favicon.ico" sizes="any">\n' +
        '    <link rel="apple-touch-icon" href="/images/apple-touch-icon.png" sizes="180x180">\n</head>'
    );

    // Remove unused Google Fonts preconnects (Sora is self-hosted) and defer FontAwesome CSS
    content = content.replace(/\s*<link[^>]*rel=["']preconnect["'][^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>\r?\n?/gi, '\n');
    content = content.replace(/<link[^>]*href=["'][^"']*font-awesome[^"']*all\.min\.css["'][^>]*>/gi, tag => makeNonBlockingLink(tag));

    // 6. Replace individual globals/components/advanced/landing links with single minified /CSS/core.min.css
    content = content.replace(/\s*<link[^>]*href=["'][^"']*CSS\/(?:globals|components|advanced|landing|core\.min)\.css["'][^>]*>\r?\n?/gi, '\n');
    content = content.replace('</head>', '    <link rel="stylesheet" href="/CSS/core.min.css">\n</head>');
    content = content.replace(/href=["']\/CSS\/index\.css["']/gi, 'href="/CSS/index.min.css"');
    content = content.replace(/src=["']\/JS\/components\.js(?:\?v=[^"']*)?["']/gi, 'src="/JS/components.js?v=20270102d"');
    content = content.replace(/src=["']\/JS\/main\.js(?:\?v=[^"']*)?["']/gi, 'src="/JS/main.js?v=20261226b"');

    // Normalize relative sitemap.xml & contact.html links so clean-URL subpages never 404
    content = content.replace(/href=(["'])sitemap\.xml\1/gi, 'href=$1/sitemap.xml$1');
    content = content.replace(/href=(["'])contact\.html(\?[^"']*)?\1/gi, 'href=$1/contact/$2$1');

    // 6b. Remove stray whatsapp-float outside footer component & normalize heading order + above-fold delays
    const endHeaderIdx = content.indexOf(HEADER_END);
    const startFooterIdx = content.indexOf(FOOTER_START);
    if (endHeaderIdx !== -1 && startFooterIdx > endHeaderIdx) {
        const beforeBody = content.slice(0, endHeaderIdx + HEADER_END.length);
        let midBody = content.slice(endHeaderIdx + HEADER_END.length, startFooterIdx);
        const afterBody = content.slice(startFooterIdx);

        midBody = midBody.replace(/<a\b[^>]*class=["'][^"']*whatsapp-float[^"']*["'][^>]*>[\s\S]*?<\/a>/gi, '');
        midBody = midBody.replace(/\banimate__delay-[^\s"']+/gi, '');
        midBody = midBody.replace(/<(h[456])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (m, tag, attrs, inner) => {
            if (/class=["'][^"']*(?:card-subtitle|client-name)[^"']*["']/i.test(attrs)) {
                return `<p${attrs}>${inner}</p>`;
            }
            if (/class=["']([^"']*)["']/i.test(attrs)) {
                const newAttrs = attrs.replace(/class=["']([^"']*)["']/i, `class="${tag} $1"`);
                return `<h3${newAttrs}>${inner}</h3>`;
            }
            return `<h3 class="${tag}"${attrs}>${inner}</h3>`;
        });
        content = beforeBody + midBody + afterBody;
    }

    // Restore standard blocking on core layout CSS so CLS stays 0 (FontAwesome & AOS remain non-blocking)
    content = content.replace(/<link([^>]*)(bootstrap@|\/CSS\/)([^>]*) media="print" onload="this\.media='all'">/gi, '<link$1$2$3>');

    // 7. Ensure below-the-fold <img> tags have loading="lazy", decoding="async", and fallback width/height
    let imgIndex = 0;
    content = content.replace(/<img\b([^>]*)>/gi, (full, attrs) => {
        imgIndex++;
        let updated = attrs;
        const isAboveFold = (/hero-slide-img|logo-img/i.test(updated) && imgIndex <= 3) || /fetchpriority=["']high["']/i.test(updated);
        if (!isAboveFold && !/\bloading=/i.test(updated)) {
            updated += ' loading="lazy"';
        }
        if (!isAboveFold && !/\bdecoding=/i.test(updated)) {
            updated += ' decoding="async"';
        }
        if (/tech-icon|tech-logo-item|Logo/i.test(updated)) {
            if (!/\bwidth=/i.test(updated)) updated += ' width="48"';
            if (!/\bheight=/i.test(updated)) updated += ' height="48"';
        }
        return `<img${updated}>`;
    });

    // 7b. Wrap any bare inline AOS.init(...) calls in DOMContentLoaded + guard so deferred aos.js never throws ReferenceError
    content = content.replace(
        /<script>\s*AOS\.init\(([\s\S]*?)\);\s*<\/script>/gi,
        '<script>document.addEventListener("DOMContentLoaded",function(){if(typeof AOS!=="undefined"){AOS.init($1);}});</script>'
    );

    // 7c. Ensure defer on external & local scripts
    content = content.replace(/<script([^>]*)src=["']([^"']*(?:bootstrap\.bundle|aos\.js|JS\/components\.js|JS\/main\.js)[^"']*)["']([^>]*)><\/script>/gi, (m, pre, src, post) => {
        if (/\bdefer\b/i.test(pre + post)) return m;
        return `<script${pre}src="${src}"${post} defer></script>`;
    });
    if (!/JS\/components\.js/i.test(content)) {
        content = content.replace('</body>', '    <script src="/JS/components.js"></script>\n</body>');
    }
    if (!/lenis@/i.test(content)) {
        content = content.replace(
            '</body>',
            '    <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js" defer></script>\n</body>'
        );
    }
    // Remove static GSAP tags if present (JS/motion.js lazy-loads GSAP on desktop only)
    content = content.replace(/\s*<script[^>]*gsap@[^>]*><\/script>\r?\n?/gi, '\n');
    if (!/JS\/ui\.js/i.test(content)) {
        content = content.replace(
            '</body>',
            '    <script src="/JS/ui.js" defer></script>\n</body>'
        );
    }
    if (!/JS\/motion\.js/i.test(content)) {
        content = content.replace(
            '</body>',
            '    <script src="/JS/motion.js" defer></script>\n</body>'
        );
    }
    if (fileName === 'index.html' && !/JS\/three-hero\.js/i.test(content)) {
        content = content.replace(
            '</body>',
            '    <script src="/JS/three-hero.js" defer></script>\n</body>'
        );
    }

    // 7d. Inject inline consultation & quote form on all service, industry, and landing pages
    const isServiceOrIndustryPage = !/^(?:404|new|index|about.*|blog.*|careers|case-studies|contact|faqs|partners|portfolio|privacy|terms)\.html$/i.test(fileName);
    content = content.replace(/\s*<!-- PT_INLINE_INQUIRY_START -->[\s\S]*?<!-- PT_INLINE_INQUIRY_END -->\r?\n?/gi, '\n');
    if (isServiceOrIndustryPage && /<\/main>/i.test(content)) {
        const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
        const rawTopic = titleMatch ? titleMatch[1].split('|')[0].split('—')[0].trim() : 'Our Services';
        const safeTopic = rawTopic.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const inlineFormBlock = `<!-- PT_INLINE_INQUIRY_START -->
        <section class="pt-inline-inquiry-section" id="pt-inline-inquiry">
            <div class="container">
                <div class="pt-inline-inquiry-card">
                    <div class="row g-4 align-items-center">
                        <div class="col-lg-5">
                            <div class="pt-inline-eyebrow"><i class="fas fa-paper-plane" aria-hidden="true"></i> Free Consultation &amp; Quote</div>
                            <h2 class="pt-inline-title">Get a Custom Proposal for <span>${safeTopic}</span></h2>
                            <p class="small text-muted-light mb-3">Share your project goals and receive a clear scope, timeline, and transparent cost breakdown directly in your inbox.</p>
                            <ul class="pt-inline-checklist">
                                <li><i class="fas fa-check-circle" aria-hidden="true"></i> Architecture &amp; cost estimate within 24 hours</li>
                                <li><i class="fas fa-check-circle" aria-hidden="true"></i> 100% source code, domain &amp; account ownership</li>
                                <li><i class="fas fa-check-circle" aria-hidden="true"></i> Direct email &amp; WhatsApp confirmation</li>
                            </ul>
                            <div class="pt-inline-contact-strip">
                                <span><i class="fas fa-phone-alt me-1 text-info" aria-hidden="true"></i> <a href="tel:+918926256472">+91 8926256472</a></span>
                                <span><i class="fas fa-envelope me-1 text-info" aria-hidden="true"></i> <a href="mailto:analyticspabitratech@gmail.com">analyticspabitratech@gmail.com</a></span>
                            </div>
                        </div>
                        <div class="col-lg-7">
                            <form class="pt-inline-inquiry-form" action="https://formsubmit.co/analyticspabitratech@gmail.com" method="POST" novalidate>
                                <input type="hidden" name="service" value="${safeTopic}">
                                <div class="row g-3">
                                    <div class="col-md-6">
                                        <label class="form-label" for="ptInqName">Full Name *</label>
                                        <input type="text" class="form-control" id="ptInqName" name="name" placeholder="Your full name" required>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label" for="ptInqEmail">Work Email *</label>
                                        <input type="email" class="form-control" id="ptInqEmail" name="email" placeholder="you@company.com" required>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label" for="ptInqPhone">Phone / WhatsApp *</label>
                                        <input type="tel" class="form-control" id="ptInqPhone" name="phone" placeholder="+91 98XXXXXXXX" required>
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label" for="ptInqBudget">Estimated Budget</label>
                                        <select class="form-select" id="ptInqBudget" name="budget">
                                            <option value="₹15,000 – ₹45,000">₹15,000 – ₹45,000</option>
                                            <option value="₹45,000 – ₹1,20,000" selected>₹45,000 – ₹1,20,000</option>
                                            <option value="₹1,20,000 – ₹2,50,000">₹1,20,000 – ₹2,50,000</option>
                                            <option value="₹2,50,000+">₹2,50,000+ (Enterprise)</option>
                                        </select>
                                    </div>
                                    <div class="col-12">
                                        <label class="form-label" for="ptInqWebsite">Company or Website URL (Optional)</label>
                                        <input type="text" class="form-control" id="ptInqWebsite" name="website" placeholder="https://yourcompany.com">
                                    </div>
                                    <div class="col-12">
                                        <label class="form-label" for="ptInqMessage">Project Requirements</label>
                                        <textarea class="form-control" id="ptInqMessage" name="message" rows="3" placeholder="Tell us about your timeline, features, or marketing goals..."></textarea>
                                    </div>
                                    <div class="col-12">
                                        <button type="submit" class="btn btn-cta-accent w-100 py-2.5 fw-bold pt-inline-submit-btn">
                                            Send Request to Our Team <i class="fas fa-arrow-right ms-2" aria-hidden="true"></i>
                                        </button>
                                    </div>
                                    <div class="col-12">
                                        <div class="pt-inline-messages"></div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- PT_INLINE_INQUIRY_END -->\n    </main>`;
        content = content.replace(/<\/main>/i, inlineFormBlock);
    }

    // 7e. Normalize <link rel="canonical"> and <meta property="og:url"> to clean URLs for Bing/Google indexing
    const targetRel = FILE_MAP[fileName];
    if (targetRel && targetRel !== '404.html') {
        const cleanPath = targetRel === 'index.html' ? '' : targetRel.replace(/index\.html$/, '');
        const cleanUrl = `https://pabitratechnology.com/${cleanPath}`;
        if (/<link[^>]*rel=["']canonical["'][^>]*>/i.test(content)) {
            content = content.replace(
                /<link[^>]*rel=["']canonical["'][^>]*>/gi,
                `<link rel="canonical" href="${cleanUrl}">`
            );
        } else {
            content = content.replace('</head>', `    <link rel="canonical" href="${cleanUrl}">\n</head>`);
        }
        content = content.replace(
            /<meta[^>]*property=["']og:url["'][^>]*>/gi,
            `<meta property="og:url" content="${cleanUrl}">`
        );

        // 7f. Ensure complete Open Graph, Twitter Card & JSON-LD SEO tags on every page
        const titleMatch = content.match(/<title>([\s\S]*?)<\/title>/i);
        const descMatch = content.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i);
        const escAttr = (s) => String(s || '').replace(/"/g, '&quot;').trim();
        const seoTitle = escAttr(titleMatch ? titleMatch[1] : 'Pabitra Technology');
        const seoDesc = escAttr(descMatch ? descMatch[1] : 'Pabitra Technology — Premier Software, Web Development & Digital Marketing Company in Bhubaneswar, Odisha.');
        const seoAdditions = [];
        if (!/<meta[^>]*property=["']og:type["']/i.test(content)) seoAdditions.push('    <meta property="og:type" content="website">');
        if (!/<meta[^>]*property=["']og:site_name["']/i.test(content)) seoAdditions.push('    <meta property="og:site_name" content="Pabitra Technology">');
        if (!/<meta[^>]*property=["']og:title["']/i.test(content)) seoAdditions.push(`    <meta property="og:title" content="${seoTitle}">`);
        if (!/<meta[^>]*property=["']og:description["']/i.test(content)) seoAdditions.push(`    <meta property="og:description" content="${seoDesc}">`);
        if (!/<meta[^>]*property=["']og:url["']/i.test(content)) seoAdditions.push(`    <meta property="og:url" content="${cleanUrl}">`);
        if (!/<meta[^>]*property=["']og:image["']/i.test(content)) seoAdditions.push('    <meta property="og:image" content="https://pabitratechnology.com/images/pabitra1.webp">');
        if (!/<meta[^>]*name=["']twitter:card["']/i.test(content)) seoAdditions.push('    <meta name="twitter:card" content="summary_large_image">');
        if (!/<meta[^>]*name=["']twitter:title["']/i.test(content)) seoAdditions.push(`    <meta name="twitter:title" content="${seoTitle}">`);
        if (!/<meta[^>]*name=["']twitter:description["']/i.test(content)) seoAdditions.push(`    <meta name="twitter:description" content="${seoDesc}">`);
        if (!/<meta[^>]*name=["']twitter:image["']/i.test(content)) seoAdditions.push('    <meta name="twitter:image" content="https://pabitratechnology.com/images/pabitra1.webp">');
        if (!/application\/ld\+json/i.test(content)) {
            const ld = JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                name: titleMatch ? titleMatch[1].trim() : 'Pabitra Technology',
                description: descMatch ? descMatch[1].trim() : seoDesc,
                url: cleanUrl,
                publisher: { '@type': 'Organization', name: 'Pabitra Technology', url: 'https://pabitratechnology.com/' }
            });
            seoAdditions.push(`    <script type="application/ld+json">${ld}</script>`);
        }
        if (seoAdditions.length > 0) {
            content = content.replace('</head>', `${seoAdditions.join('\n')}\n</head>`);
        }
    }

    // Write back to /html/<file>
    if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
        sourceUpdated++;
    }

    // 8. Sync to clean-URL output path
    if (targetRel) {
        const targetPath = path.join(__dirname, targetRel);
        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        const prevTarget = fs.existsSync(targetPath) ? fs.readFileSync(targetPath, 'utf8') : null;
        if (prevTarget !== content) {
            fs.writeFileSync(targetPath, content, 'utf8');
            distSynced++;
        }
    }
});

// 9. Auto-generate clean, deduplicated sitemap.xml with all live clean-URL pages in FILE_MAP
const SITEMAP_PATH = path.join(__dirname, 'sitemap.xml');
{
    const nowIso = new Date().toISOString().replace(/\.\d+Z$/, '+00:00');
    const seenLocs = new Set();
    const entries = [];
    const corePaths = new Set(['services/', 'about/', 'about/story/', 'about/team/', 'portfolio/', 'contact/', 'locations/', 'blog/', 'case-studies/', 'careers/']);

    Object.values(FILE_MAP).forEach(targetRel => {
        if (!targetRel || targetRel === '404.html') return;
        const cleanPath = targetRel === 'index.html' ? '' : targetRel.replace(/index\.html$/, '');
        const loc = `https://pabitratechnology.com/${cleanPath}`;
        if (seenLocs.has(loc)) return;
        seenLocs.add(loc);

        let priority = '0.80';
        let changefreq = 'monthly';
        if (cleanPath === '') {
            priority = '1.00';
            changefreq = 'weekly';
        } else if (corePaths.has(cleanPath)) {
            priority = '0.95';
            changefreq = 'weekly';
        } else if (cleanPath.startsWith('services/')) {
            priority = '0.90';
            changefreq = 'weekly';
        } else if (cleanPath.startsWith('solutions/') || cleanPath.startsWith('blog/')) {
            priority = '0.85';
            changefreq = 'weekly';
        }
        entries.push({ loc, priority, changefreq });
    });

    entries.sort((a, b) => parseFloat(b.priority) - parseFloat(a.priority) || a.loc.localeCompare(b.loc));

    const xmlLines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    ];
    entries.forEach(({ loc, priority, changefreq }) => {
        xmlLines.push('  <url>');
        xmlLines.push(`    <loc>${loc}</loc>`);
        xmlLines.push(`    <lastmod>${nowIso}</lastmod>`);
        xmlLines.push(`    <changefreq>${changefreq}</changefreq>`);
        xmlLines.push(`    <priority>${priority}</priority>`);
        xmlLines.push('  </url>');
    });
    xmlLines.push('</urlset>\n');

    fs.writeFileSync(SITEMAP_PATH, xmlLines.join('\n'), 'utf8');
    console.log(`✅ Generated clean sitemap.xml with ${entries.length} canonical URLs.`);
}

console.log(`✅ Updated ${sourceUpdated} source files in /html/`);
console.log(`✅ Synced ${distSynced} generated clean-URL pages.`);
