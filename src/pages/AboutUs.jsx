import { Helmet } from 'react-helmet-async';
import { Navbar, Footer } from '../components/layout';
import { ABOUT_SEO } from '../data/aboutData';
import { getCanonicalUrl, getOgImageUrl } from '../data/seoData';
import {
  AboutHero,
  AboutMission,
  AboutPillars,
  Team,
  CtaBanner,
} from '../components/sections';

/**
 * AboutUs — Full Geeio About Us Page
 *
 * Implements:
 * - Geeio Navbar with activePage="About Us"
 * - Section 1: Hero & Video Collaboration Banner ("Our Story")
 * - Section 2: Mission narrative, dual editorial images & quantitative metrics bento
 * - Section 3: Core AI plant care pillars with botanical SVG icons
 * - Section 4: Leadership & Team infinite marquee ticker
 * - Dark CTA banner ("Start taking care of your plant")
 * - Site Footer with QR download directory
 * - Strictly borderless and shadowless with depth via color blocking per AGENTS.md
 */
export default function AboutUs() {
  const canonicalUrl = getCanonicalUrl(ABOUT_SEO.path);
  const ogImage = getOgImageUrl(ABOUT_SEO.image);

  return (
    <div className="min-h-screen font-heading selection:bg-accent-1 selection:text-accent flex flex-col justify-between">
      <Helmet>
        <title>{ABOUT_SEO.title}</title>
        <meta name="description" content={ABOUT_SEO.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={ABOUT_SEO.title} />
        <meta property="og:description" content={ABOUT_SEO.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      <div className="hero-gradient-container">
        {/* Navigation Header */}
        <Navbar activePage="About Us" />

        {/* Main Content Area */}
        {/* Section 1: Hero & Video Banner */}
        <AboutHero />
      </div>
      <main id="main-content" tabIndex={-1} className="w-full flex-grow flex flex-col items-center focus:outline-none">
        {/* Section 2: Mission & Metrics */}
        <AboutMission />

        {/* Section 3: Core AI Plant Care Pillars */}
        <AboutPillars />

        {/* Section 4: Leadership & Team Ticker */}
        <Team />

      </main>
      {/* Dark CTA Banner */}
      <CtaBanner />

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
