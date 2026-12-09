import { Helmet } from 'react-helmet-async';
import { Navbar, Footer } from '../components/layout';
import { BlogSection, CtaBanner } from '../components/sections';
import { BLOG_SEO } from '../data/blogData';
import { getCanonicalUrl, getOgImageUrl } from '../data/seoData';

/**
 * Blog — Full editorial articles listing page
 *
 * Renders Navbar, BlogSection, CtaBanner, and Footer.
 */
export default function Blog() {
  const canonicalUrl = getCanonicalUrl(BLOG_SEO.path);
  const ogImage = getOgImageUrl(BLOG_SEO.image);

  return (
    <div className="min-h-screen bg-canvas font-heading flex flex-col justify-between mt-3">
      <Helmet>
        <title>{BLOG_SEO.title}</title>
        <meta name="description" content={BLOG_SEO.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={BLOG_SEO.title} />
        <meta property="og:description" content={BLOG_SEO.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      <Navbar activePage="Blog" />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <BlogSection />
      </main>
      <CtaBanner />
      <Footer />
    </div>
  );
}
