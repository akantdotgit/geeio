/**
 * src/data/licenseData.js
 *
 * Licensing and asset attribution structured content.
 * Converted from export/license.html per AGENTS.md tokens.
 */

export const LICENSE_HEADER = {
  title: 'Our License',
  description:
    "All graphical assets in this template are licensed for personal and commercial use. If you'd like to use a specific asset, please check the license below.",
};

export const LICENSE_CATEGORIES = [
  {
    id: 'images',
    title: 'Images',
    items: [
      {
        name: 'Freepik.Com',
        url: 'https://www.freepik.com/',
      },
      {
        name: 'Unsplash.Com',
        url: 'https://unsplash.com/',
      },
    ],
  },
  {
    id: 'fonts',
    title: 'Fonts',
    items: [
      {
        name: 'Plus Jakarta Sans',
        url: 'https://fonts.google.com/specimen/Plus+Jakarta+Sans',
      },
      {
        name: 'Inter',
        url: 'https://fonts.google.com/specimen/Inter',
      },
    ],
  },
];

export default {
  header: LICENSE_HEADER,
  categories: LICENSE_CATEGORIES,
};
