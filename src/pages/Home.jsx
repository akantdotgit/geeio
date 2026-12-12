import { Helmet } from 'react-helmet-async';
import { Navbar, Footer } from '../components/layout';
import { HOME_SEO, WEBSITE_JSON_LD, getCanonicalUrl, getOgImageUrl } from '../data/seoData';
import {
  HomeHero,
  FeaturedIn,
  FeaturePointOnce,
  FeatureHealthyCare,
  FeatureAccordion,
  CapabilitiesGrid,
  Pricing,
  Testimonials,
  HowItWorks,
  Faq,
  CtaBanner,
} from '../components/sections';

export default function Home() {
  const canonicalUrl = getCanonicalUrl(HOME_SEO.path);
  const ogImage = getOgImageUrl(HOME_SEO.image);

  return (
    <div className="min-h-screen bg-canvas font-heading selection:bg-accent-1 selection:text-accent overflow-x-hidden">
      <Helmet>
        <title>{HOME_SEO.title}</title>
        <meta name="description" content={HOME_SEO.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={HOME_SEO.title} />
        <meta property="og:description" content={HOME_SEO.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(WEBSITE_JSON_LD)}</script>
      </Helmet>
      {/* ── Hero Container with Soft Sage Botanical Gradient ─────────── */}
      <div className="hero-gradient-container">
        {/* Navigation Header */}
        <Navbar activePage="Home" />

        {/* Hero Section Content */}
        <HomeHero />
      </div>

      {/* ── Main Content Container ───────────────────────────────────── */}
      <main id="main-content" tabIndex={-1} className="w-full items-center mx-auto bg-white overflow-x-hidden focus:outline-none">
        {/* BRAND LOGO TICKER (Left-to-Right) */}
        <FeaturedIn trackClassName="animate-marquee-ltr" />

        {/* FEATURE SECTION 1: POINT ONCE */}
        <FeaturePointOnce />

        {/* FEATURE SECTION 2: HEALTHY CARE */}
        <FeatureHealthyCare />

        {/* FEATURE SECTION 3: ACCORDION COMPANION */}
        <FeatureAccordion />

        {/* CAPABILITIES / GRID SECTION (sm:grid-cols-2) */}
        <CapabilitiesGrid />

        {/* TESTIMONIALS SECTION */}
        <Testimonials />

        {/* HOW IT WORKS (3 SIMPLE STEPS) */}
        <HowItWorks />

        {/* PRICING SECTION */}
        <Pricing />

        {/* FAQ SECTION */}
        <Faq />
      </main>

      {/* ── Dark CTA Banner ──────────────────────────────────────────── */}
      <CtaBanner />

      {/* ── Site Footer ──────────────────────────────────────────────── */}
      <Footer />
    </div>
  );
}
