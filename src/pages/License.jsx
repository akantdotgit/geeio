import { Navbar, Footer } from '../components/layout';
import { LicenseContent, CtaBanner } from '../components/sections';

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
  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between selection:bg-accent-1 selection:text-accent overflow-x-hidden mt-3 mx-3">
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
