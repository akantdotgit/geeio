import { Helmet } from 'react-helmet-async';
import { Navbar, Footer } from '../components/layout';
import { PrivacyContent, CtaBanner } from '../components/sections';
import { PRIVACY_SEO } from '../data/privacyData';
import { getCanonicalUrl, getOgImageUrl } from '../data/seoData';

/**
 * PrivacyPolicy — Geeio Privacy Policy & Data Protection Page
 *
 * Implements:
 *   - Geeio Navbar with active state on Privacy Policy
 *   - Clean, borderless, shadowless legal editorial presentation
 *   - Structured, data-driven content mapped from `src/data/privacyData.js`
 *   - Checklist items with Geeio brand check SVG icons from `src/assets/icons/`
 *   - Dark CTA banner matching the Geeio brand design
 *   - Comprehensive Geeio footer
 */
export default function PrivacyPolicy() {
  const canonicalUrl = getCanonicalUrl(PRIVACY_SEO.path);
  const ogImage = getOgImageUrl(PRIVACY_SEO.image);

  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between selection:bg-accent-1 selection:text-accent overflow-x-hidden mt-3">
      <Helmet>
        <title>{PRIVACY_SEO.title}</title>
        <meta name="description" content={PRIVACY_SEO.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={PRIVACY_SEO.title} />
        <meta property="og:description" content={PRIVACY_SEO.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      {/* Navigation Header */}
      <Navbar activePage="Privacy Policy" />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <PrivacyContent />
      </main>

      {/* Dark CTA Banner */}
      <CtaBanner />

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
