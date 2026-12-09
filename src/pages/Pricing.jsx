import { Helmet } from 'react-helmet-async';
import { Navbar, Footer } from '../components/layout';
import { Pricing as PricingSection, Faq, CtaBanner } from '../components/sections';
import { PRICING_SEO, PRICING_FAQS, PRICING_FAQ_TITLE } from '../data/pricingData';
import { getCanonicalUrl, getOgImageUrl } from '../data/seoData';

/**
 * Pricing — Full Pricing Page
 *
 * Implements:
 * - In-flow Geeio brand Navbar with activePage="Pricing"
 * - Pricing section from src/components/sections/Pricing.jsx:
 *   - Heading remains "Upgrade when you’re hooked"
 *   - Guarantees on the right removed
 * - FAQ section using the exact same section component and layout as the Home page (<Faq />),
 *   with content mapped dynamically from PRICING_FAQS and PRICING_FAQ_TITLE in src/data/pricingData.js
 * - Dark CTA banner ("Start taking care of your plant", "Book Your Appointment")
 * - Directory footer with download QR code and legal links
 */
export default function Pricing() {
  const canonicalUrl = getCanonicalUrl(PRICING_SEO.path);
  const ogImage = getOgImageUrl(PRICING_SEO.image);

  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between selection:bg-accent-1 selection:text-accent mt-3">
      <Helmet>
        <title>{PRICING_SEO.title}</title>
        <meta name="description" content={PRICING_SEO.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={PRICING_SEO.title} />
        <meta property="og:description" content={PRICING_SEO.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      <Navbar activePage="Pricing" />
      <main id="main-content" tabIndex={-1} className="w-full flex-grow focus:outline-none">
        <PricingSection
          title="Upgrade when you’re hooked"
          benefits={false}
          showBenefits={false}
          centerHeading={true}
          as="h1"
        />
        <Faq title={PRICING_FAQ_TITLE} items={PRICING_FAQS} bg="surface-alt" />
      </main>
      <CtaBanner />
      <Footer />
    </div>
  );
}
