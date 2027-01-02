const fs = require('fs');
const path = require('path');
const { readCollection, writeCollection } = require('./store');

function ensureSeedBlogs() {
  const existing = readCollection('blogs', []);
  if (existing.length > 0) return;

  const htmlDir = path.resolve(__dirname, '..', '..', 'html');
  if (!fs.existsSync(htmlDir)) return;

  const files = fs.readdirSync(htmlDir).filter(f => /^blog-post-.*\.html$/i.test(f));
  const seeded = [];

  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(htmlDir, file), 'utf8');
      const slug = file.replace(/^blog-post-/i, '').replace(/\.html$/i, '');
      const titleM = raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || raw.match(/<title>([\s\S]*?)<\/title>/i);
      const title = titleM ? titleM[1].replace(/<[^>]+>/g, '').replace(/\s*\|\s*Pabitra Technology.*$/i, '').replace(/\s+/g, ' ').trim() : slug;

      const descM = raw.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i);
      const metaDescription = descM ? descM[1].trim() : '';

      const catM = raw.match(/class=["'][^"']*badge[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
      const category = catM ? catM[1].replace(/<[^>]+>/g, '').trim() : 'Tech & Growth';

      const imgM = raw.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']*)["']/i);
      const coverImage = imgM ? imgM[1].replace(/^https?:\/\/pabitratechnology\.com/i, '') : '/images/hero1.webp';

      const artM = raw.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
      let contentHtml = artM ? artM[1].trim() : `<p>${metaDescription}</p>`;
      // Clean scripts/style if any inside article
      contentHtml = contentHtml.replace(/<script[\s\S]*?<\/script>/gi, '');

      seeded.push({
        id: 'blog-' + slug,
        title,
        slug,
        category,
        metaDescription,
        coverImage,
        contentHtml,
        published: true,
        author: 'Pabitra Technology',
        createdAt: new Date().toISOString()
      });
    } catch (e) {}
  }

  if (seeded.length > 0) {
    writeCollection('blogs', seeded);
  }
}

module.exports = { ensureSeedBlogs };
