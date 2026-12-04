/**
 * Generates 15 New Trend-Focused Blog Article Pages in /html/blog-post-<slug>.html
 * Usage: node scripts/generate_blog15.js
 */
const fs = require('fs');
const path = require('path');
const posts = require('./blog15_data');

const OUT_DIR = path.resolve(__dirname, '..', 'html');

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function render(post, idx) {
  const url = `https://pabitratechnology.com/blog/${post.slug}/`;
  const mobImg = post.img.replace(/\.webp$/i, '-lp-mobile.webp');
  const nextPost = posts[(idx + 1) % posts.length];
  const prevPost = posts[(idx - 1 + posts.length) % posts.length];

  const graph = [
    {
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.isoDate,
      dateModified: post.isoDate,
      image: `https://pabitratechnology.com${post.img}`,
      author: {
        '@type': 'Organization',
        name: 'Pabitra Technology Engineering & Growth Team',
        url: 'https://pabitratechnology.com/'
      },
      publisher: {
        '@type': 'Organization',
        name: 'Pabitra Technology',
        logo: { '@type': 'ImageObject', url: 'https://pabitratechnology.com/images/pabitra1.webp' }
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pabitratechnology.com/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://pabitratechnology.com/blog/' },
        { '@type': 'ListItem', position: 3, name: post.title, item: url }
      ]
    }
  ];

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(post.title)} | Pabitra Technology Blog</title>
    <meta name="description" content="${esc(post.excerpt.slice(0, 160))}">
    <meta name="keywords" content="${esc(post.tags.map(t => t.replace('#', '')).join(', '))}, Pabitra Technology Blog, Bhubaneswar">
    <link rel="canonical" href="${url}">
    <meta property="og:type" content="article">
    <meta property="og:title" content="${esc(post.title)}">
    <meta property="og:description" content="${esc(post.excerpt)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="https://pabitratechnology.com${post.img}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="preload" as="image" href="${mobImg}" media="(max-width: 767px)" fetchpriority="high">
    <link rel="preload" as="image" href="${post.img}" media="(min-width: 768px)" fetchpriority="high">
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
                        <li><a href="/blog/">Blog</a></li><li aria-hidden="true">/</li>
                        <li aria-current="page">${esc(post.badgeText)}</li>
                    </ol>
                </nav>
                <div class="row align-items-center g-4">
                    <div class="col-lg-7">
                        <div class="d-flex flex-wrap align-items-center gap-2 mb-3">
                            <span class="pt-badge">${esc(post.badgeText)}</span>
                            <span class="small text-muted-light"><i class="far fa-calendar-alt me-1"></i>${esc(post.date)}</span>
                            <span class="small text-muted-light">· ${esc(post.readTime)}</span>
                        </div>
                        <h1>${esc(post.title)}</h1>
                        <p class="lp-hero-lead">${esc(post.excerpt)}</p>
                        <div class="d-flex flex-wrap gap-2">
                            ${post.tags.map(t => `<span class="lp-tech-pill">${esc(t)}</span>`).join('\n                            ')}
                        </div>
                    </div>
                    <div class="col-lg-5">
                        <div class="lp-hero-visual">
                            <picture>
                                <source media="(max-width: 767px)" srcset="${mobImg}">
                                <img src="${post.img}" alt="${esc(post.title)}" width="480" height="360" fetchpriority="high" decoding="sync">
                            </picture>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="lp-section pt-section">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-lg-9">
                        <div class="lp-card pt-card glass-gradient-border mb-5">
                            <h2 class="h4 mb-3"><i class="fas fa-bolt text-info me-2" aria-hidden="true"></i>Key Takeaways</h2>
                            <ul class="mb-0 ps-3">
                                ${post.takeaways.map(t => `<li class="mb-2">${esc(t)}</li>`).join('\n                                ')}
                            </ul>
                        </div>

                        ${post.sections.map(([h, body]) => `<article class="mb-5">
                            <h2 class="h3 mb-3">${esc(h)}</h2>
                            <p class="mb-0" style="line-height:1.8;">${esc(body)}</p>
                        </article>`).join('\n\n                        ')}

                        <div class="lp-card pt-card glass-gradient-border p-4 mb-4">
                            <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                                <div>
                                    <h3 class="h5 mb-1">Need Help Implementing This?</h3>
                                    <p class="text-muted-light small mb-0">Talk to our Bhubaneswar engineering &amp; growth team or call/WhatsApp +91 8926256472.</p>
                                </div>
                                <div class="d-flex flex-wrap gap-2">
                                    <a href="${esc(post.relatedLink)}" class="btn btn-cta-accent pt-btn btn-sm">${esc(post.relatedLabel)}</a>
                                    <a href="/blog/" class="btn btn-outline-info btn-sm">All Blog Articles</a>
                                </div>
                            </div>
                        </div>

                        <div class="row g-3">
                            <div class="col-md-6">
                                <a href="/blog/${esc(prevPost.slug)}/" class="lp-card pt-card d-block text-decoration-none h-100">
                                    <span class="small text-info d-block mb-1"><i class="fas fa-arrow-left me-1"></i>Previous Article (${esc(prevPost.date)})</span>
                                    <strong class="d-block">${esc(prevPost.title)}</strong>
                                </a>
                            </div>
                            <div class="col-md-6">
                                <a href="/blog/${esc(nextPost.slug)}/" class="lp-card pt-card d-block text-decoration-none text-md-end h-100">
                                    <span class="small text-info d-block mb-1">Next Article (${esc(nextPost.date)}) <i class="fas fa-arrow-right ms-1"></i></span>
                                    <strong class="d-block">${esc(nextPost.title)}</strong>
                                </a>
                            </div>
                        </div>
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

posts.forEach((post, idx) => {
  fs.writeFileSync(path.join(OUT_DIR, `blog-post-${post.slug}.html`), render(post, idx), 'utf8');
});
console.log(`Generated ${posts.length} new blog article pages in /html/`);
