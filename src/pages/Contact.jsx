import { Helmet } from 'react-helmet-async';
import { Navbar, Footer } from '../components/layout';
import { ContactSection, CtaBanner } from '../components/sections';
import { CONTACT_SEO } from '../data/contactData';
import { getCanonicalUrl, getOgImageUrl } from '../data/seoData';

/**
 * Contact — Geeio Contact & Support Page
 *
 * Implements:
 *   - Geeio Navbar with active state on Contact
 *   - Contact hero section with botanical accent, negative-tracked heading, and data-driven methods list
 *   - Flat, borderless, and shadowless contact form container with reusable Input and Button primitives
 *   - Dark CTA banner matching the Geeio brand design
 *   - Comprehensive Geeio footer
 */
export default function Contact() {
  const canonicalUrl = getCanonicalUrl(CONTACT_SEO.path);
  const ogImage = getOgImageUrl(CONTACT_SEO.image);

  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between selection:bg-accent-1 selection:text-accent overflow-x-hidden mt-3">
      <Helmet>
        <title>{CONTACT_SEO.title}</title>
        <meta name="description" content={CONTACT_SEO.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={CONTACT_SEO.title} />
        <meta property="og:description" content={CONTACT_SEO.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      {/* Navigation Header */}
      <Navbar activePage="Contact" />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="grow flex items-center justify-center pt-15 pb-10 px-5 md:px-7.5 md:py-20 lg:pt-25 lg:pb-35 focus:outline-none">
        <ContactSection />
      </main>

      {/* Dark CTA Banner */}
      <CtaBanner />

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
