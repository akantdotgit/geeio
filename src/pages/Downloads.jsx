import { Navbar, Footer } from '../components/layout';
import { DownloadsHero, HowItWorks, CtaBanner } from '../components/sections';
import { HOW_IT_WORKS_DATA } from '../data/howItWorksData';

/**
 * Downloads — Geeio Downloads Page
 *
 * Implements:
 *   - Geeio Navbar with active state on Downloads
 *   - Downloads Hero with display heading, store badges, and phone mockup
 *   - HowItWorks (variant="downloads") 3-step walkthrough section
 *   - Geeio dark CTA banner ("Start taking care of your plant")
 *   - Geeio Footer
 */
export default function Downloads() {
  return (
    <div className="min-h-screen bg-canvas font-heading selection:bg-accent-1 selection:text-accent overflow-x-hidden flex flex-col justify-between mt-3 mx-3">
      {/* ── Navigation Header ─────────────────────────────────────────── */}
      <Navbar activePage="Downloads" />

      {/* ── Main Content Container ───────────────────────────────────── */}
      <main id="main-content" tabIndex={-1} className="w-full flex-grow focus:outline-none">
        <DownloadsHero />
        <HowItWorks variant="downloads" data={HOW_IT_WORKS_DATA} />
      </main>

      {/* ── Dark CTA Banner ──────────────────────────────────────────── */}
      <CtaBanner />

      {/* ── Site Footer ──────────────────────────────────────────────── */}
      <Footer />
    </div>
  );
}
