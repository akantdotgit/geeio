import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useScrollReveal } from '../hooks';
import { Navbar, Footer } from '../components/layout';
import { CtaBanner } from '../components/sections';
import { Button } from '../components/ui';
import { NOT_FOUND_SEO, getCanonicalUrl, getOgImageUrl } from '../data/seoData';
import cactusSvg from '../assets/icons/6a68d41e6d973307d3127999_404.svg';

/**
 * NotFound — 404 Page Not Found
 *
 * Faithfully built from export/404.html with local assets and AGENTS.md design tokens.
 * Features:
 *  - Official 404 botanical cactus illustration
 *  - Negative-tracked Plus Jakarta Sans display typography
 *  - Geeio dark pill Button primitive routing back to Home
 *  - Full signature CTA banner and directory footer
 */
export default function NotFound() {
  const [containerRef, isVisible] = useScrollReveal();
  const canonicalUrl = getCanonicalUrl(NOT_FOUND_SEO.path);
  const ogImage = getOgImageUrl(NOT_FOUND_SEO.image);

  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between selection:bg-accent-1 selection:text-accent mt-3">
      <Helmet>
        <title>{NOT_FOUND_SEO.title}</title>
        <meta name="description" content={NOT_FOUND_SEO.description} />
        <meta name="robots" content="noindex, nofollow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={NOT_FOUND_SEO.title} />
        <meta property="og:description" content={NOT_FOUND_SEO.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      {/* ── Navigation Header ────────────────────────────────────────── */}
      <Navbar activePage="" />

      {/* ── 404 Hero Section ─────────────────────────────────────────── */}
      <main
        id="main-content"
        tabIndex={-1}
        ref={containerRef}
        className={`w-full flex-1 flex flex-col items-center justify-center py-15 px-5 md:py-20 md:px-7.5 lg:py-30 text-center focus:outline-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="w-full max-w-[1200px] mx-auto flex flex-col items-center justify-center">
          {/* 404 Cactus Illustration */}
          <div className="w-full max-w-[500px] mx-auto flex items-center justify-center">
            <img
              src={cactusSvg}
              alt="404 Cactus Illustration"
              className="w-full h-auto object-contain max-h-[300px] sm:max-h-[360px]"
              loading="eager"
            />
          </div>

          {/* Heading & Subtext */}
          <div className="max-w-xl mx-auto flex flex-col items-center mt-6 sm:mt-8">
            <h1 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-medium tracking-[-1.5px] md:tracking-[-2px] leading-tight text-primary">
              Uh-oh! something went wrong
            </h1>
            <p className="font-heading text-base sm:text-lg text-body mt-3 mb-8 max-w-md leading-relaxed">
              We can’t find the page you’re looking for
            </p>
            <Button as={Link} to="/" variant="primary">
              Back To Home Page
            </Button>
          </div>
        </div>
      </main>

      {/* ── Dark CTA Banner & Footer ─────────────────────────────────── */}
      <div className="w-full">
        <CtaBanner />
        <Footer />
      </div>
    </div>
  );
}
