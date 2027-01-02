const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const targets = [
  ...fs.readdirSync(path.join(ROOT, 'components')).map(f => path.join(ROOT, 'components', f)),
  ...fs.readdirSync(path.join(ROOT, 'html')).filter(f => f.endsWith('.html')).map(f => path.join(ROOT, 'html', f)),
  path.join(ROOT, 'locations', 'index.html'),
  path.join(ROOT, 'JS', 'components.js'),
  path.join(ROOT, 'JS', 'main.js')
].filter(p => fs.existsSync(p));

let totalFixed = 0;
const fixedExamples = new Set();

for (const file of targets) {
  const orig = fs.readFileSync(file, 'utf8');
  // Match href="/path" or href="https://pabitratechnology.com/path" without trailing slash or extension
  const updated = orig.replace(
    /(href=["'])((?:https?:\/\/pabitratechnology\.com)?\/[a-z0-9/_-]+)(["'])/gi,
    (full, p1, url, p3) => {
      if (url.endsWith('/') || /\.(css|js|webp|png|jpg|jpeg|svg|ico|xml|txt|html|pdf|woff2)$/i.test(url)) {
        return full;
      }
      if (/^\/(uploads|api)\//i.test(url)) return full;
      fixedExamples.add(url + ' -> ' + url + '/');
      totalFixed++;
      return `${p1}${url}/${p3}`;
    }
  );
  if (updated !== orig) {
    fs.writeFileSync(file, updated, 'utf8');
  }
}

console.log('Total non-trailing-slash internal links fixed:', totalFixed);
if (fixedExamples.size > 0) {
  console.log([...fixedExamples].slice(0, 30).join('\n'));
}
