import homeHeroImg from '../assets/images/og-home.jpg';
import notFoundImg from '../assets/icons/6a68d41e6d973307d3127999_404.svg';

/**
 * src/data/seoData.js
 * Shared SEO configuration, URL helpers, and metadata for pages without
 * a standalone page-level data file (Home, NotFound).
 */

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://geeio.vercel.app').replace(/\/+$/, '');

/**
 * Resolves a route path into a full canonical URL.
 *
 * @param {string} [path='/'] - Route path starting with '/'
 * @returns {string}
 */
export function getCanonicalUrl(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}

/**
 * Resolves a Vite-imported image asset or relative path into an absolute OG image URL.
 *
 * @param {string} imageSrc - Imported asset URL or path
 * @returns {string}
 */
export function getOgImageUrl(imageSrc) {
  if (!imageSrc) return `${SITE_URL}/favicon-32x32.png`;
  if (/^(https?:)?\/\//i.test(imageSrc) || imageSrc.startsWith('data:')) {
    return imageSrc;
  }
  const normalized = imageSrc.startsWith('/') ? imageSrc : `/${imageSrc}`;
  return `${SITE_URL}${normalized}`;
}

export const WEBSITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Geeio',
  alternateName: 'Geeio Plant Care',
  url: getCanonicalUrl('/'),
};

export const HOME_SEO = {
  title: 'Geeio — AI Plant Care, Identification & Health Diagnosis',
  description:
    'Identify 15,000+ plant species in seconds, spot leaf problems early with AI diagnosis, and get personalized watering and light care plans with Geeio.',
  path: '/',
  image: homeHeroImg,
};

export const NOT_FOUND_SEO = {
  title: 'Page Not Found (404) | Geeio',
  description:
    'We could not find the page you were looking for on Geeio. Return to the home page to explore AI plant identification, disease diagnosis, and care guides.',
  path: '/404',
  image: notFoundImg,
};
