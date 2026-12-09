import { Helmet } from 'react-helmet-async';
import { Navbar, Footer } from '../components/layout';
import { FEATURES_SEO } from '../data/featuresData';
import { getCanonicalUrl, getOgImageUrl } from '../data/seoData';
import {
  FeaturesHero,
  FeaturesThrive,
  FeaturesHappier,
  Faq,
  CtaBanner,
} from '../components/sections';

/**
 * Features — Geeio Features Page
 *
 * Implements:
 *   - Geeio Navbar with active state on Features
 *   - Features Hero with mobile app showcase & flat floating plant diagnosis card
 *   - "Everything your plants need to thrive" section with growth chart & care reminders
 *   - "A happier plant life, all in one place" grid with AI diagnosis capabilities & dark highlight card
 *   - FAQ Accordion section identical to the Home page
 *   - Geeio dark CTA banner
 *   - Geeio Footer
 */
export default function Features() {
  const canonicalUrl = getCanonicalUrl(FEATURES_SEO.path);
  const ogImage = getOgImageUrl(FEATURES_SEO.image);

  return (
    <div className="min-h-screen bg-surface font-heading selection:bg-accent-1 selection:text-accent overflow-x-hidden">
      <Helmet>
        <title>{FEATURES_SEO.title}</title>
        <meta name="description" content={FEATURES_SEO.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={FEATURES_SEO.title} />
        <meta property="og:description" content={FEATURES_SEO.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      {/* ── Hero Container with Soft Sage Botanical Gradient ─────────── */}
      <div className="hero-gradient-container">
        {/* Navigation Header */}
        <Navbar activePage="Features" />

        {/* Features Hero Section */}
        <FeaturesHero />
      </div>

      {/* ── Main Content Container ───────────────────────────────────── */}
      <main id="main-content" tabIndex={-1} className="w-full items-center mx-auto bg-surface overflow-x-hidden focus:outline-none">
        {/* Plant Thrive Section */}
        <FeaturesThrive />

        {/* Happier Plant Life Features */}
        <FeaturesHappier />

        {/* FAQ Section — Identical to Home page */}
        <Faq />
      </main>

      {/* ── Dark CTA Banner ──────────────────────────────────────────── */}
      <CtaBanner bg="surface" />

      {/* ── Site Footer ──────────────────────────────────────────────── */}
      <Footer bg="surface" />
    </div>
  );
}
