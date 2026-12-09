import { useParams, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ARTICLES from '../data/articlesData';
import { getCanonicalUrl, getOgImageUrl } from '../data/seoData';
import { ArticleLayout } from '../components/templates';
import { Navbar, Footer } from '../components/layout';
import { CtaBanner } from '../components/sections';

/**
 * Article — Individual editorial article detail page
 *
 * Reads :slug from URL params and matches against src/data/articlesData.js.
 * Passes matched object as `article` to ArticleLayout.
 * Redirects to /404 if no match is found.
 */
export default function Article() {
  const { slug } = useParams();
  const article = ARTICLES.find((item) => item.slug === slug);

  if (!article) {
    return <Navigate to="/404" replace />;
  }

  const articleTitle = `${article.title} | Geeio Blog`;
  const canonicalUrl = getCanonicalUrl(`/blog/${article.slug}`);
  const ogImage = getOgImageUrl(article.heroImage);

  return (
    <div className="min-h-screen bg-canvas font-heading mt-3">
      <Helmet>
        <title>{articleTitle}</title>
        <meta name="description" content={article.description} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={articleTitle} />
        <meta property="og:description" content={article.description} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={canonicalUrl} />
        <link rel="canonical" href={canonicalUrl} />
      </Helmet>
      <Navbar activePage="Blog" />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <ArticleLayout article={article} />
      </main>
      <CtaBanner />
      <Footer />
    </div>
  );
}
