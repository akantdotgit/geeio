import changelogHeroImg from '../assets/images/6a64f2062b5d37745f8122d5_phone-2.webp';

/**
 * src/data/changelogData.js
 *
 * Structured changelog entries and release notes per AGENTS.md data-driven requirements.
 */

export const CHANGELOG_SEO = {
  title: 'Changelog — Product Updates & Release Notes | Geeio',
  description:
    'See what’s new in Geeio across releases v2.9.0 through v3.2.0, including smarter AI plant identification, leaf symptom detection, and Geeio Premium.',
  path: '/changelog',
  image: changelogHeroImg,
};

export const CHANGELOG_HEADER = {
  title: 'Changelog',
};

export const CHANGELOG_ENTRIES = [
  {
    id: 'v3-2-0',
    version: 'v3.2.0',
    date: '11 July 2026',
    title: 'Smarter plant care with AI',
    description:
      'Geeio now delivers faster plant identification, more accurate disease detection, and personalized care recommendations to keep every plant healthy.',
    featuresTitle: 'What’s new',
    items: [
      'More accurate AI plant identification',
      'Improved disease diagnosis engine',
      'Personalised care plans for every species',
      'Faster scan and image processing',
    ],
  },
  {
    id: 'v3-1-0',
    version: 'v3.1.0',
    date: '24 June 2026',
    title: 'Better plant health insights',
    description:
      'We’ve improved plant health analysis and added smarter recommendations based on your plant’s growth stage.',
    featuresTitle: 'What’s new',
    items: [
      'Advanced leaf symptom detection',
      'Growth stage recommendations',
      'Improved fertilizer suggestions',
      'Better care history tracking',
    ],
  },
  {
    id: 'v3-0-0',
    version: 'v3.0.0',
    date: '08 June 2026',
    title: 'Introducing Geeio premium',
    description:
      'Unlock unlimited AI scans, personalized care plans, and premium features with our new subscription experience.',
    featuresTitle: 'What’s new',
    items: [
      'Geeio Premium launched',
      'Unlimited plant identification',
      'Unlimited disease diagnosis',
      'Smart care reminders',
    ],
  },
  {
    id: 'v2-9-0',
    version: 'v2.9.0',
    date: '20 May 2026',
    title: 'A faster and smoother experience',
    description:
      'This update focuses on speed, stability, and a better overall user experience.',
    featuresTitle: 'What’s new',
    items: [
      'Faster app startup',
      'Improved image upload performance',
      'Reduced loading times',
      'Fixed minor bugs',
    ],
  },
];

export default {
  seo: CHANGELOG_SEO,
  header: CHANGELOG_HEADER,
  entries: CHANGELOG_ENTRIES,
};
