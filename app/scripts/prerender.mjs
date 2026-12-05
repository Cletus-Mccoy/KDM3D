// Writes one static HTML file per page into dist/, plus 404.html and sitemap.xml.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';

const { render, pages, notFoundMeta, organisationJsonLd, SITE_URL } = await import(
  '../dist-ssr/entry-server.js'
);
const template = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function head(page) {
  const url = SITE_URL + page.path;
  const tags = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
  ];
  if (!page.index) tags.push('<meta name="robots" content="noindex" />');
  if (page !== notFoundMeta) {
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      '<meta property="og:type" content="website" />',
      '<meta property="og:locale" content="nl_BE" />',
      '<meta property="og:site_name" content="Kadans Konsult" />',
      `<meta property="og:title" content="${esc(page.title)}" />`,
      `<meta property="og:description" content="${esc(page.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${SITE_URL}/images/og-image.png" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta name="twitter:card" content="summary_large_image" />',
    );
  }
  if (page.path === '/') {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(organisationJsonLd).replaceAll('<', '\\u003c')}</script>`,
    );
  }
  return tags.join('\n    ');
}

for (const page of [...pages, notFoundMeta]) {
  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`;
  const html = template
    .replace('<!--head-->', () => head(page))
    .replace('<!--app-->', () => render(page.path));
  writeFileSync(`dist/${file}`, html);
  console.log('prerendered', file, `${(html.length / 1024).toFixed(1)} kB`);
}

const urls = pages.filter((p) => p.index).map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`);
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
rmSync('dist-ssr', { recursive: true, force: true });
