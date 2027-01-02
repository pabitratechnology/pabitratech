async function runSeoAudit(rawUrl) {
  let targetUrl = String(rawUrl || '').trim();
  if (!/^https?:\/\//i.test(targetUrl)) {
    targetUrl = 'https://' + targetUrl;
  }

  const start = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  let res;
  let html = '';
  try {
    res = await fetch(targetUrl, {
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'PabitraTech-SEO-Audit-Bot/1.0 (+https://pabitratechnology.com)'
      }
    });
    html = await res.text();
  } finally {
    clearTimeout(timer);
  }

  const ttfbMs = Date.now() - start;
  const finalUrl = res.url || targetUrl;
  const isHttps = finalUrl.startsWith('https://');

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : '';

  const descMatch =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);
  const metaDescription = descMatch ? descMatch[1].trim() : '';

  const canonMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i);
  const canonical = canonMatch ? canonMatch[1].trim() : '';

  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m =>
    m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  );

  const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html);
  const hasOgTitle = /<meta[^>]+property=["']og:title["']/i.test(html);
  const hasOgImage = /<meta[^>]+property=["']og:image["']/i.test(html);
  const schemaCount = (html.match(/application\/ld\+json/gi) || []).length;

  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)];
  const imgsMissingAlt = imgs.filter(m => !/\balt\s*=\s*["'][^"']*["']/i.test(m[0])).length;

  let score = 0;
  const issues = [];

  if (res.status >= 200 && res.status < 300) score += 15;
  else issues.push(`HTTP status ${res.status}`);

  if (isHttps) score += 10;
  else issues.push('Site is not served over HTTPS');

  if (title.length >= 25 && title.length <= 68) score += 15;
  else if (title) { score += 8; issues.push(`Title length (${title.length} chars) should be 30–65 chars`); }
  else issues.push('Missing <title> tag');

  if (metaDescription.length >= 70 && metaDescription.length <= 165) score += 15;
  else if (metaDescription) { score += 8; issues.push(`Meta description (${metaDescription.length} chars) should be 70–160 chars`); }
  else issues.push('Missing meta description');

  if (canonical) score += 10;
  else issues.push('Missing canonical <link> tag');

  if (h1Matches.length === 1) score += 10;
  else if (h1Matches.length > 1) { score += 5; issues.push(`Multiple H1 tags found (${h1Matches.length})`); }
  else issues.push('Missing <h1> heading');

  if (hasViewport) score += 10;
  else issues.push('Missing mobile viewport meta tag');

  if (hasOgTitle && hasOgImage) score += 5;
  else issues.push('Incomplete Open Graph tags (og:title / og:image)');

  if (schemaCount > 0) score += 5;
  else issues.push('No JSON-LD structured data found');

  if (imgs.length === 0 || imgsMissingAlt === 0) score += 5;
  else issues.push(`${imgsMissingAlt} image(s) missing alt attributes`);

  return {
    url: finalUrl,
    status: res.status,
    ttfbMs,
    score: Math.min(100, score),
    parameters: {
      https: isHttps,
      title,
      titleLength: title.length,
      metaDescription,
      metaDescriptionLength: metaDescription.length,
      canonical,
      h1Count: h1Matches.length,
      h1Sample: h1Matches[0] || '',
      hasViewport,
      hasOpenGraph: hasOgTitle && hasOgImage,
      schemaCount,
      totalImages: imgs.length,
      imagesMissingAlt: imgsMissingAlt
    },
    issues
  };
}

module.exports = { runSeoAudit };
