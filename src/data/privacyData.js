import privacyHeroImg from '../assets/images/6a64f206429bff76b574a103_phone-1-p-800.webp';

/**
 * src/data/privacyData.js
 *
 * Privacy Policy and Data Protection structured content.
 * Converted from export/privacy.html per AGENTS.md tokens.
 */

export const PRIVACY_SEO = {
  title: 'Privacy Policy & Data Protection | Geeio',
  description:
    'Read Geeio’s Privacy Policy to learn what personal information we collect, how we safeguard your data, cookie usage, data retention, and your rights.',
  path: '/privacy',
  image: privacyHeroImg,
};

export const PRIVACY_HEADER = {
  title: 'Privacy & data protection',
  effectiveDate: 'Effective Date: 10 Jan 2027',
};

export const PRIVACY_SECTIONS = [
  {
    id: 1,
    title: 'Your privacy matters',
    description:
      'We are committed to protecting your personal information and ensuring transparency in how we collect, use, and safeguard your data. This Privacy Policy explains our practices when you use our website, services, and AI solutions.',
  },
  {
    id: 2,
    title: 'Information we collect',
    description: 'We may collect information that you voluntarily provide, including:',
    items: [
      'Name and contact information',
      'Company details',
      'Email address and phone number',
      'Project requirements and inquiries',
      'Communication and support requests',
    ],
  },
  {
    id: 3,
    title: 'How we use your information',
    description: 'We use collected information to:',
    items: [
      'Deliver and improve our services',
      'Respond to inquiries and support requests',
      'Provide project proposals and consultations',
      'Communicate updates and important information',
      'Ensure security and prevent unauthorized access',
    ],
  },
  {
    id: 4,
    title: 'Data protection & security',
    description:
      'We implement appropriate technical and organizational measures to protect your information from unauthorized access, disclosure, alteration, or loss. While no online system is completely secure, we continuously work to maintain strong security standards.',
  },
  {
    id: 5,
    title: 'Cookies & analytics',
    description:
      'Our website may use cookies and analytics tools to enhance user experience, improve website performance. You can control cookie preferences through your browser settings.',
  },
  {
    id: 6,
    title: 'Third-party services',
    description:
      'We may use trusted third-party platforms for analytics, communication, payment processing, hosting, and business operations. These providers are required to handle information responsibly and in accordance with applicable privacy standards.',
  },
  {
    id: 7,
    title: 'Data sharing',
    description:
      'We do not sell, rent, or trade personal information. Information may only be shared when necessary to provide services, comply with legal obligations, or protect our rights and security.',
  },
  {
    id: 8,
    title: 'Data retention',
    description:
      'We retain personal information only for as long as necessary to fulfill business, legal, and operational requirements. Information that is no longer needed is securely deleted or anonymized.',
  },
  {
    id: 9,
    title: 'Our rights',
    description: 'Unless otherwise specified in a separate agreement:',
    items: [
      'Access your personal information',
      'Request corrections or updates',
      'Request deletion of your data',
      'Withdraw consent where applicable',
      'Object to certain data processing activities',
    ],
  },
  {
    id: 10,
    title: 'Contact Us',
    description:
      'If you have any questions about this Privacy Policy or how your information is handled, please contact us through our website or designated support channels.',
  },
];
