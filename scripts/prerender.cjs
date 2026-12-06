const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.resolve(distDir, 'index.html');
const template = fs.readFileSync(templatePath, 'utf-8');

const { render } = require('../dist-ssr/entry-server.js');

const topicSlugs = [
  'branding',
  'ui-ux-design',
  'product-design',
  'development',
  'graphic-design',
  'social-media-design',
  'digital-marketing',
  'motion-design',
];

const routes = [
  {
    url: '/',
    title: 'Anderson — Creative Designer & Portfolio',
    description:
      'Explore Anderson’s creative portfolio featuring modern digital design, creative projects, and thoughtful visual experiences crafted for brands and businesses.',
    canonical: 'https://anderson-portfolio.framer.website/',
  },
  ...topicSlugs.map((slug) => ({
    url: `/topics/${slug}`,
    title: `${slug.replace(/-/g, ' ').toUpperCase()} — Anderson Creative Designer`,
    description:
      'Explore creative projects and thoughtful visual experiences crafted for brands and businesses.',
    canonical: `https://anderson-portfolio.framer.website/topics/${slug}`,
  })),
];

console.log(`Starting build-time pre-rendering for ${routes.length} routes...`);

for (const route of routes) {
  try {
    const appHtml = render(route.url);

    let html = template;

    // Replace title
    html = html.replace(
      /<title>[\s\S]*?<\/title>/,
      `<title>${route.title}</title>`
    );

    // Replace meta title
    html = html.replace(
      /<meta name="title" content="[\s\S]*?" \/>/,
      `<meta name="title" content="${route.title}" />`
    );

    // Replace meta description
    html = html.replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${route.description}" />`
    );

    // Replace og:title & twitter:title
    html = html.replace(
      /<meta property="og:title" content="[\s\S]*?" \/>/,
      `<meta property="og:title" content="${route.title}" />`
    );
    html = html.replace(
      /<meta name="twitter:title" content="[\s\S]*?" \/>/,
      `<meta name="twitter:title" content="${route.title}" />`
    );

    // Replace og:description & twitter:description
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${route.description}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${route.description}" />`
    );

    // Replace og:url & twitter:url
    html = html.replace(
      /<meta property="og:url" content="[\s\S]*?" \/>/,
      `<meta property="og:url" content="${route.canonical}" />`
    );
    html = html.replace(
      /<meta name="twitter:url" content="[\s\S]*?" \/>/,
      `<meta name="twitter:url" content="${route.canonical}" />`
    );

    // Inject prerendered markup into #root
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );

    // Determine target output path
    let outFilePath;
    if (route.url === '/') {
      outFilePath = path.join(distDir, 'index.html');
    } else {
      const routePath = route.url.replace(/^\//, '');
      const routeDir = path.join(distDir, routePath);
      fs.mkdirSync(routeDir, { recursive: true });
      outFilePath = path.join(routeDir, 'index.html');
    }

    fs.writeFileSync(outFilePath, html, 'utf-8');
    console.log(`✓ Pre-rendered: ${route.url} -> ${path.relative(distDir, outFilePath)}`);
  } catch (err) {
    console.error(`Error prerendering route ${route.url}:`, err);
  }
}

// Write SPA 404.html fallback
const fallbackPath = path.join(distDir, '404.html');
fs.copyFileSync(path.join(distDir, 'index.html'), fallbackPath);
console.log(`✓ Generated single-page-app host fallback: 404.html`);

// Clean up dist-ssr
const distSsrDir = path.resolve(__dirname, '../dist-ssr');
if (fs.existsSync(distSsrDir)) {
  fs.rmSync(distSsrDir, { recursive: true, force: true });
  console.log(`✓ Cleaned up temporary SSR bundle`);
}

console.log(`All routes successfully pre-rendered with metadata & previews!`);
