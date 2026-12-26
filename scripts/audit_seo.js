const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const smPath = path.join(ROOT, 'sitemap.xml');
let sm = fs.readFileSync(smPath, 'utf8');

const skipDirs = new Set([
  '.git', '.github', '.vscode', 'node_modules', 'html', 'components',
  'CSS', 'JS', 'images', 'fonts', 'scripts', 'assets', 'webfonts'
]);

const dirs = [];
function walk(dir, rel) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory() && !skipDirs.has(e.name)) {
      const idx = path.join(dir, e.name, 'index.html');
      const r = rel ? `${rel}/${e.name}` : e.name;
      if (fs.existsSync(idx)) dirs.push(r);
      walk(path.join(dir, e.name), r);
    }
  }
}
walk(ROOT, '');

const missingInSitemap = [];
for (const d of dirs) {
  const url = `https://pabitratechnology.com/${d}/`;
  if (!sm.includes(`<loc>${url}</loc>`)) {
    missingInSitemap.push(url);
  }
}

const seoIssues = [];
const allPages = [''].concat(dirs);
for (const d of allPages) {
  const filePath = d ? path.join(ROOT, d, 'index.html') : path.join(ROOT, 'index.html');
  const html = fs.readFileSync(filePath, 'utf8');
  const expected = d ? `https://pabitratechnology.com/${d}/` : 'https://pabitratechnology.com/';
  const canonMatches = html.match(/<link[^>]+rel=["']canonical["'][^>]*>/gi) || [];
  const hasTitle = /<title>[^<]+<\/title>/i.test(html);
  const hasDesc = /<meta[^>]+name=["']description["'][^>]+content=["'][^"']+["']/i.test(html);
  const hasOg = /<meta[^>]+property=["']og:title["']/i.test(html);
  const hasTw = /<meta[^>]+name=["']twitter:title["']/i.test(html);
  const hasH1 = /<h1[\s>]/i.test(html);
  const hasSchema = /application\/ld\+json/i.test(html);

  if (canonMatches.length !== 1 || !canonMatches[0].includes(expected) || !hasTitle || !hasDesc || !hasOg || !hasTw || !hasH1 || !hasSchema) {
    seoIssues.push({
      page: d || '/',
      canons: canonMatches.length,
      canonOk: canonMatches[0] ? canonMatches[0].includes(expected) : false,
      hasTitle,
      hasDesc,
      hasOg,
      hasTw,
      hasH1,
      hasSchema
    });
  }
}

console.log('Total clean-URL subdirectories:', dirs.length);
console.log('Missing in sitemap.xml:', missingInSitemap.length);
if (missingInSitemap.length) {
  console.log(missingInSitemap.join('\n'));
}
console.log('Pages with SEO gaps:', seoIssues.length);
if (seoIssues.length) {
  console.log(JSON.stringify(seoIssues, null, 2));
}
