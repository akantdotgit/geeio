import { Navbar, Footer } from '../components/layout';
import { BlogSection, CtaBanner } from '../components/sections';

/**
 * Blog — Full editorial articles listing page
 *
 * Renders Navbar, BlogSection, CtaBanner, and Footer.
 */
export default function Blog() {
  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between mt-3 mx-3">
      <Navbar activePage="Blog" />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <BlogSection />
      </main>
      <CtaBanner />
      <Footer />
    </div>
  );
}
