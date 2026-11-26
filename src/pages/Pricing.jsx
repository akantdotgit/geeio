import { Navbar, Footer } from '../components/layout';
import { Pricing as PricingSection, Faq, CtaBanner } from '../components/sections';
import { PRICING_FAQS, PRICING_FAQ_TITLE } from '../data/pricingData';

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
  const faqTitle = PRICING_FAQ_TITLE.includes('\n') ? (
    <>
      {PRICING_FAQ_TITLE.split('\n')[0]}
      <br />
      {PRICING_FAQ_TITLE.split('\n')[1]}
    </>
  ) : (
    PRICING_FAQ_TITLE
  );

  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between selection:bg-accent-1 selection:text-accent">
      <Navbar activePage="Pricing" />
      <main className="w-full flex-grow">
        <PricingSection
          title="Upgrade when you’re hooked"
          benefits={false}
          showBenefits={false}
          centerHeading={true}
          as="h1"
        />
        <Faq title={faqTitle} items={PRICING_FAQS} bg="surface-alt" />
      </main>
      <CtaBanner />
      <Footer />
    </div>
  );
}
