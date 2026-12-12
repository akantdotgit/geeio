import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(rootDir, 'dist-server');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(serverDir, 'entry-server.js');

const STATIC_ROUTES = [
  '/',
  '/features',
  '/pricing',
  '/contact',
  '/about',
  '/blog',
  '/downloads',
  '/privacy',
  '/terms',
  '/changelog',
  '/license',
];

const FALLBACK_TITLE_RE = /<title>.*?<\/title>\s*<!--app-head-->/s;

async function prerender() {
  const startTime = performance.now();

  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client template at ${templatePath}`);
  }
  if (!fs.existsSync(serverEntryPath)) {
    throw new Error(`Missing SSR server bundle at ${serverEntryPath}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  if (!FALLBACK_TITLE_RE.test(template)) {
    throw new Error('Expected fallback <title> and <!--app-head--> placeholder in dist/index.html');
  }
  if (!template.includes('<!--app-html-->')) {
    throw new Error('Expected <!--app-html--> placeholder in dist/index.html');
  }

  try {
    const { render, ARTICLES, WEBSITE_JSON_LD } = await import(pathToFileURL(serverEntryPath).href);
    const articleRoutes = ARTICLES.map((article) => `/blog/${article.slug}`);
    const routes = [...STATIC_ROUTES, ...articleRoutes, '/404'];

    for (const route of routes) {
      const { html, headHtml } = render(route);
      const routeHeadHtml =
        route === '/' && WEBSITE_JSON_LD
          ? `${headHtml}\n    <script type="application/ld+json">${JSON.stringify(WEBSITE_JSON_LD)}</script>`
          : headHtml;

      // Replace the dev fallback <title> + <!--app-head--> when the route provides its own <title>
      const hasRouteTitle = /<title\b/i.test(routeHeadHtml);
      const pageWithHead = hasRouteTitle
        ? template.replace(FALLBACK_TITLE_RE, () => routeHeadHtml)
        : template.replace('<!--app-head-->', () => routeHeadHtml);

      // Use replacer functions so '$' characters in content are never treated as backreferences
      const pageHtml = pageWithHead.replace('<!--app-html-->', () => html);

      let outFile;
      if (route === '/') {
        outFile = path.join(distDir, 'index.html');
      } else if (route === '/404') {
        outFile = path.join(distDir, '404.html');
      } else {
        const cleanRoute = route.replace(/^\/+/, '');
        outFile = path.join(distDir, cleanRoute, 'index.html');
      }

      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, pageHtml, 'utf-8');
      console.log(`Prerendered ${route} -> ${path.relative(rootDir, outFile)}`);
    }

    const elapsedMs = Math.round(performance.now() - startTime);
    console.log(`\nPrerendered ${routes.length} routes in ${elapsedMs}ms.`);
  } finally {
    fs.rmSync(serverDir, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exitCode = 1;
});
