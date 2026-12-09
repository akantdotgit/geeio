import blog1Img from '../assets/images/6a6831c599af5bc4e8821b00_blog-1.webp';
import blog2Img from '../assets/images/6a68b0d0ffdd7cdc1ac7bd21_blog-2.webp';
import blog3Img from '../assets/images/6a68b0e9cdd095116bd2b37e_blog-3.webp';
import blog4Img from '../assets/images/6a68b1837b4e3ac024a65f94_blog-4.webp';

/**
 * src/data/blogData.js
 * Editorial blog articles and plant care guides
 *
 * Source: export/blog.html
 */

export const BLOG_SEO = {
  title: 'Blog — Plant Care Tips & Expert Botanical Insights | Geeio',
  description:
    'Explore practical plant care articles covering watering schedules, common houseplant diseases, indoor lighting tips, and seasonal care routines.',
  path: '/blog',
  image: blog1Img,
};

export const BLOG_POSTS = [
  {
    id: 'watering-schedule',
    slug: 'the-right-watering-schedule-for-every-plant',
    title: 'The right watering schedule for every plant',
    excerpt:
      'Avoid overwatering and underwatering with simple watering tips for healthier growth.',
    readTime: '6 min read',
    image: blog1Img,
    imageKey: 'blog-1',
    ctaText: 'Read More',
    href: '/blog/the-right-watering-schedule-for-every-plant',
    to: '/blog/the-right-watering-schedule-for-every-plant',
  },
  {
    id: 'common-diseases',
    slug: 'common-plant-diseases-and-easy-fixes',
    title: 'Common plant diseases and easy fixes',
    excerpt:
      'Support healthier plants with practical watering advice that helps maintain the right moisture balance.',
    readTime: '5 min read',
    image: blog2Img,
    imageKey: 'blog-2',
    ctaText: 'Read More',
    href: '/blog/common-plant-diseases-and-easy-fixes',
    to: '/blog/common-plant-diseases-and-easy-fixes',
  },
  {
    id: 'year-round-tips',
    slug: 'simple-tips-to-help-plants-thrive-year-round',
    title: 'Simple tips to help plants thrive year-round',
    excerpt:
      'Avoid overwatering and underwatering with simple watering tips for healthier growth.',
    readTime: '7 min read',
    image: blog3Img,
    imageKey: 'blog-3',
    ctaText: 'Read More',
    href: '/blog/simple-tips-to-help-plants-thrive-year-round',
    to: '/blog/simple-tips-to-help-plants-thrive-year-round',
  },
  {
    id: 'light-tips',
    slug: 'essential-light-tips-for-healthy-plants',
    title: 'Essential light tips for healthy plants',
    excerpt:
      'Protect your plants from overwatering and underwatering with simple care tips for stronger, healthier growth.',
    readTime: '4 min read',
    image: blog4Img,
    imageKey: 'blog-4',
    ctaText: 'Read More',
    href: '/blog/essential-light-tips-for-healthy-plants',
    to: '/blog/essential-light-tips-for-healthy-plants',
  },
];

export default BLOG_POSTS;
