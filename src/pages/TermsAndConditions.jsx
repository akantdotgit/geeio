import { Navbar, Footer } from '../components/layout';
import { TermsContent, CtaBanner } from '../components/sections';
import { TERMS_HEADER, TERMS_SECTIONS } from '../data/termsData';

/**
 * TermsAndConditions — Geeio Terms & Conditions Page
 *
 * Implements:
 *   - Non-floating Geeio brand Navbar with active state on "Terms & Condition"
 *   - TermsContent section (strictly borderless and shadowless per specification)
 *   - Geeio Design System tokens (Plus Jakarta Sans editorial, Inter UI, brand colors)
 *   - Dark CTA banner ("Start taking care of your plant")
 *   - Geeio Footer with QR code download directory and legal links
 *   - Fully responsive across mobile, tablet, and desktop breakpoints
 */
export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-canvas font-heading selection:bg-accent-1 selection:text-accent overflow-x-hidden flex flex-col justify-between mt-3 mx-3">
      {/* ── Navigation Header ─────────────────────────────────────────── */}
      <Navbar activePage="Terms & Condition" />

      {/* ── Main Content Container ───────────────────────────────────── */}
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <TermsContent header={TERMS_HEADER} sections={TERMS_SECTIONS} />
      </main>

      {/* ── Dark CTA Banner ──────────────────────────────────────────── */}
      <CtaBanner />

      {/* ── Site Footer ──────────────────────────────────────────────── */}
      <Footer />
    </div>
  );
}
