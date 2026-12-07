import { Navbar, Footer } from '../components/layout';
import { ContactSection, CtaBanner } from '../components/sections';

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
  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between selection:bg-accent-1 selection:text-accent overflow-x-hidden mt-3 mx-3">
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
