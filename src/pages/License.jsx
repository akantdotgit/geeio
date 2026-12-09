import { Helmet } from 'react-helmet-async';
import { Navbar, Footer } from '../components/layout';
import { LicenseContent, CtaBanner } from '../components/sections';
import { LICENSE_SEO } from '../data/licenseData';
import { getCanonicalUrl, getOgImageUrl } from '../data/seoData';

/**
 * License — Geeio Licensing Page
 *
 * Implements:
 *   - Geeio Navbar with active state on License
 *   - Clean, borderless, shadowless legal directory presentation per AGENTS.md
 *   - Structured, data-driven content mapped from `src/data/licenseData.js`
 *   - Official corner-up-right icon from `src/assets/icons/`
 *   - Dark CTA banner matching the Geeio brand design
 *   - Geeio Footer
 */
export default function License() {
  const canonicalUrl = getCanonicalUrl(LICENSE_SEO.path);
  const ogImage = getOgImageUrl(LICENSE_SEO.image);

  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between selection:bg-accent-1 selection:text-accent overflow-x-hidden mt-3">
      <Helmet>
        <title>{LICENSE_SEO.title}</title>
        <meta name="description" content={LICENSE_SEO.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={LICENSE_SEO.title} />
        <meta property="og:description" content={LICENSE_SEO.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      {/* Navigation Header */}
      <Navbar activePage="License" />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <LicenseContent />
      </main>

      {/* Dark CTA Banner */}
      <CtaBanner />

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
