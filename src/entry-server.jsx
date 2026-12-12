import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';

export { default as ARTICLES } from './data/articlesData.js';
export { WEBSITE_JSON_LD } from './data/seoData.js';

// React 19's renderToString prepends hoisted head elements (<link>, <title>, <meta>, <base>)
// before the root application element when rendering a subtree instead of <html>.
const LEADING_HEAD_TAGS_RE =
  /^(?:<(?:link|meta|base)\b[^>]*\/?>|<title\b[^>]*>[\s\S]*?<\/title>)+/i;

/**
 * Node prerender entry point invoked by scripts/prerender.js.
 *
 * @param {string} url - Route pathname to render (e.g. '/', '/features', '/404')
 * @returns {{ html: string, headHtml: string }}
 */
export function render(url) {
  const helmetContext = {};

  const rawHtml = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>
  );

  const match = rawHtml.match(LEADING_HEAD_TAGS_RE);
  let headHtml = match ? match[0] : '';
  const html = match ? rawHtml.slice(headHtml.length) : rawHtml;

  // Fallback for React <19 Helmet context if present
  if (!headHtml && helmetContext.helmet) {
    headHtml = [
      helmetContext.helmet.title?.toString() ?? '',
      helmetContext.helmet.meta?.toString() ?? '',
      helmetContext.helmet.link?.toString() ?? '',
    ]
      .filter(Boolean)
      .join('\n    ');
  }

  return { html, headHtml };
}
