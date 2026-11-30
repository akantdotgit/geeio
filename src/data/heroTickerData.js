import heroPhoneMockupImg from '../assets/images/6a64f206429bff76b574a103_phone-1-p-800.webp';
import plant1Img from '../assets/images/6a64f2068a837f18d051e77e_plant-1.webp';
import plant2Img from '../assets/images/6a64f205dea7200f9c543f3e_plant-2.webp';
import plant3Img from '../assets/images/6a64f2053c08fde8e74b7975_plant-3.webp';
import plant4Img from '../assets/images/6a64f2066a966372f1d2d10b_plant-4.webp';

/**
 * src/data/heroTicker.js
 * Hero card ticker cards moving behind the center smartphone mockup
 *
 * Source: export/home.html (Hero Card Ticker Behind Center Smartphone)
 */

export const HERO_TICKER_CARDS = [
  {
    id: 'snake-plant',
    type: 'badges',
    title: 'Snake plant',
    description: "Diagnose your plant. The Geeio give your result what's your plant need to serve.",
    image: {
      src: plant4Img,
      alt: 'Snake plant',
      fit: 'contain',
    },
    icons: ['water_drop', 'content_cut', 'wb_sunny'],
  },
  {
    id: 'ai-analysis',
    type: 'cta',
    title: 'AI analysis for plant care',
    description: 'Take photos, start diagnose diseases, & get plant care tips.',
    image: {
      src: plant1Img,
      alt: 'AI analysis',
      fit: 'contain',
    },
    cta: {
      label: 'Start now',
      href: '/downloads',
    },
  },
  {
    id: 'check-plant',
    type: 'cta',
    title: 'Check your plant',
    description: 'Take photos, start diagnose diseases, & get plant care tips.',
    image: {
      src: plant3Img,
      alt: 'Check your plant',
      fit: 'contain',
    },
    cta: {
      label: 'Diagnose',
      href: '/features',
    },
  },
  {
    id: 'plant-care-reminder',
    type: 'reminders',
    title: 'Plant care reminder',
    description: 'Set your plant care with Geeio',
    image: {
      src: plant2Img,
      alt: 'Plant care reminder',
      fit: 'cover',
      containerClassName: 'rounded-2xl overflow-hidden bg-surface-container',
    },
    reminders: [
      {
        id: 'watering',
        title: 'Watering',
        schedule: 'Next: Feb 25, 2027 07:00 AM',
        icon: 'water_drop',
      },
      {
        id: 'fertilising',
        title: 'Fertilising',
        schedule: 'Next: Feb 29, 2027 05:00 PM',
        icon: 'potted_plant',
      },
    ],
  },
];

/**
 * Center smartphone mockup displayed directly above the ticker track
 */
export const HERO_PHONE_MOCKUP = {
  src: heroPhoneMockupImg,
  alt: 'Geeio App Interface',
};

export default HERO_TICKER_CARDS;
