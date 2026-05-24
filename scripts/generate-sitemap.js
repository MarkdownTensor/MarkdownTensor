import fs from 'fs';
import path from 'path';

const publicDir = path.resolve(process.cwd(), 'public');
const baseUrl = process.env.SITE_BASE_URL || 'http://markdowntensor.com';

if (!fs.existsSync(publicDir)) {
  console.error('public directory not found:', publicDir);
  process.exit(1);
}

const files = fs.readdirSync(publicDir).filter(f => f.endsWith('.html'));

const urls = files.map(f => {
  if (f === 'index.html') return '/';
  return '/' + f.replace(/\.html$/, '');
});

const now = new Date().toISOString().split('T')[0];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n` +
`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
urls.map(u => `  <url>\n    <loc>${baseUrl.replace(/\/$/, '')}${u}</loc>\n    <lastmod>${now}</lastmod>\n  </url>`).join('\n') +
`\n</urlset>`;

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap, 'utf8');
console.log('Wrote', path.join(publicDir, 'sitemap.xml'));
