import { Navbar, Footer } from '../components/layout';
import { PrivacyContent, CtaBanner } from '../components/sections';

/**
 * PrivacyPolicy — Geeio Privacy Policy & Data Protection Page
 *
 * Implements:
 *   - Geeio Navbar with active state on Privacy Policy
 *   - Clean, borderless, shadowless legal editorial presentation
 *   - Structured, data-driven content mapped from `src/data/privacyData.js`
 *   - Checklist items with Geeio brand check SVG icons from `src/assets/icons/`
 *   - Dark CTA banner matching the Geeio brand design
 *   - Comprehensive Geeio footer
 */
export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between selection:bg-accent-1 selection:text-accent overflow-x-hidden mt-3 mx-3">
      {/* Navigation Header */}
      <Navbar activePage="Privacy Policy" />

      {/* Main Content Area */}
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <PrivacyContent />
      </main>

      {/* Dark CTA Banner */}
      <CtaBanner />

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
