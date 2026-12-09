import termsHeroImg from '../assets/images/6a64f206429bff76b574a103_phone-1-p-800.webp';

/**
 * Terms & Conditions Page Data
 *
 * Structured content for the Geeio Terms & Conditions page per AGENTS.md conventions:
 * "Repeated markup (cards, features, testimonials) must render from arrays in src/data/."
 */

export const TERMS_SEO = {
  title: 'Terms & Conditions | Geeio',
  description:
    'Review the Geeio Terms & Conditions covering service scope, client responsibilities, intellectual property, confidentiality, AI usage, and liability.',
  path: '/terms',
  image: termsHeroImg,
};

export const TERMS_HEADER = {
  title: 'Terms & Conditions',
  effectiveDate: 'Effective Date: 10 Jan 2027',
};

export const TERMS_SECTIONS = [
  {
    id: 'terms-of-service',
    title: 'Terms of service',
    content:
      'Please read these Terms & Conditions carefully before using our website, products, and services. By accessing or using our services, you agree to be bound by these terms.',
  },
  {
    id: 'acceptance-of-terms',
    title: 'Acceptance of terms',
    content:
      'By accessing our website or engaging our services, you acknowledge that you have read, understood, and agreed to these Terms & Conditions. If you do not agree with any part of these terms, please refrain from using our services.',
  },
  {
    id: 'services',
    title: 'Services',
    content:
      'We provide AI consulting, automation solutions, software integrations, custom AI development, and related digital services. The scope of work, deliverables, timelines, and pricing will be defined in individual agreements or project proposals.',
  },
  {
    id: 'client-responsibilities',
    title: 'Client responsibilities',
    content: 'To ensure successful project delivery, clients agree to:',
    items: [
      'Payments must be made according to agreed terms',
      'Late payments may result in project delays or service suspension',
      'Fees are generally non-refundable unless otherwise stated in writing',
    ],
  },
  {
    id: 'intellectual-property',
    title: 'Intellectual property',
    content: 'Unless otherwise specified in a separate agreement:',
    items: [
      'Clients retain ownership of their proprietary data and content',
      'Upon full payment, clients receive rights to approved deliverables',
      'We retain ownership of our methodologies, frameworks, tools',
    ],
  },
  {
    id: 'confidentiality',
    title: 'Confidentiality',
    content:
      'Both parties agree to keep confidential information private and not disclose it to unauthorized third parties unless required by law or with written consent.',
  },
  {
    id: 'ai-and-technology-usage',
    title: 'AI & technology usage',
    content:
      'Our AI solutions are designed to support business operations and decision-making. Clients acknowledge that:',
    items: [
      'AI-generated outputs may require human review',
      'Results may vary based on data quality and implementation',
      'We do not guarantee specific business outcomes or performance results',
    ],
  },
  {
    id: 'data-sharing',
    title: 'Data sharing',
    content:
      'We do not sell, rent, or trade personal information. Information may only be shared when necessary to provide services, comply with legal obligations, or protect our rights and security.',
  },
  {
    id: 'limitation-of-liability',
    title: 'Limitation of liability',
    content:
      'To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from the use of our services. Our total liability shall not exceed the amount paid for the services directly related to the claim.',
  },
  {
    id: 'service-availability',
    title: 'Service availability',
    content:
      'We strive to provide reliable services but do not guarantee uninterrupted availability. Maintenance, updates, or circumstances beyond our control may occasionally affect service performance.',
  },
  {
    id: 'contact-information',
    title: 'Contact information',
    content:
      'If you have any questions regarding these Terms & Conditions, please contact our team through our website or official support channels.',
  },
];

export default {
  seo: TERMS_SEO,
  header: TERMS_HEADER,
  sections: TERMS_SECTIONS,
};
