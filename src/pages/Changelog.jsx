import { Helmet } from 'react-helmet-async';
import { Navbar, Footer } from '../components/layout';
import { ChangelogContent, CtaBanner } from '../components/sections';
import { CHANGELOG_SEO, CHANGELOG_HEADER, CHANGELOG_ENTRIES } from '../data/changelogData';
import { getCanonicalUrl, getOgImageUrl } from '../data/seoData';

/**
 * Changelog — Geeio Product Updates and Release Notes Page
 *
 * Implements:
 *   - Geeio Navbar with activePage="Changelog"
 *   - Strictly borderless and shadowless presentation per specification
 *   - Editorial styling following AGENTS.md design tokens
 *   - Data-driven changelog releases mapped from src/data/changelogData.js
 *   - Reusable Checklist UI primitive using official Geeio check SVG asset
 *   - Dark CTA banner ("Start taking care of your plant")
 *   - Geeio site footer
 */
export default function Changelog() {
  const canonicalUrl = getCanonicalUrl(CHANGELOG_SEO.path);
  const ogImage = getOgImageUrl(CHANGELOG_SEO.image);

  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between selection:bg-accent-1 selection:text-accent overflow-x-hidden mt-3">
      <Helmet>
        <title>{CHANGELOG_SEO.title}</title>
        <meta name="description" content={CHANGELOG_SEO.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={CHANGELOG_SEO.title} />
        <meta property="og:description" content={CHANGELOG_SEO.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      {/* Navigation Header */}
      <Navbar activePage="Changelog" />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="w-full pt-15 px-5 pb-10 md:py-20 md:px-7.5 lg:pt-25 lg:pb-35 focus:outline-none">
        <ChangelogContent header={CHANGELOG_HEADER} entries={CHANGELOG_ENTRIES} />
      </main>

      {/* Dark CTA Banner */}
      <CtaBanner />

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
