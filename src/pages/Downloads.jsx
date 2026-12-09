import { Helmet } from 'react-helmet-async';
import { Navbar, Footer } from '../components/layout';
import { DownloadsHero, HowItWorks, CtaBanner } from '../components/sections';
import { DOWNLOADS_SEO } from '../data/downloadsData';
import { HOW_IT_WORKS_DATA } from '../data/howItWorksData';
import { getCanonicalUrl, getOgImageUrl } from '../data/seoData';

/**
 * Downloads — Geeio Downloads Page
 *
 * Implements:
 *   - Geeio Navbar with active state on Downloads
 *   - Downloads Hero with display heading, store badges, and phone mockup
 *   - HowItWorks (variant="downloads") 3-step walkthrough section
 *   - Geeio dark CTA banner ("Start taking care of your plant")
 *   - Geeio Footer
 */
export default function Downloads() {
  const canonicalUrl = getCanonicalUrl(DOWNLOADS_SEO.path);
  const ogImage = getOgImageUrl(DOWNLOADS_SEO.image);

  return (
    <div className="min-h-screen bg-canvas font-heading selection:bg-accent-1 selection:text-accent overflow-x-hidden flex flex-col justify-between mt-3">
      <Helmet>
        <title>{DOWNLOADS_SEO.title}</title>
        <meta name="description" content={DOWNLOADS_SEO.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={DOWNLOADS_SEO.title} />
        <meta property="og:description" content={DOWNLOADS_SEO.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      {/* ── Navigation Header ─────────────────────────────────────────── */}
      <Navbar activePage="Downloads" />

      {/* ── Main Content Container ───────────────────────────────────── */}
      <main id="main-content" tabIndex={-1} className="w-full flex-grow focus:outline-none">
        <DownloadsHero />
        <HowItWorks variant="downloads" data={HOW_IT_WORKS_DATA} />
      </main>

      {/* ── Dark CTA Banner ──────────────────────────────────────────── */}
      <CtaBanner />

      {/* ── Site Footer ──────────────────────────────────────────────── */}
      <Footer />
    </div>
  );
}
