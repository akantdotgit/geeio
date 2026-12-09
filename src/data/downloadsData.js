import phoneMockupImg from '../assets/images/6a68d04197b3a915c804b42e_phone-5.webp';
import appStoreBadgeSvg from '../assets/icons/6a68d04ba22c118a34b3ec7f_app-store-button.svg';
import playStoreBadgeSvg from '../assets/icons/6a68d04197b3a915c804b38e_google-play-button.svg';

/**
 * Downloads Page Hero Data
 */
export const DOWNLOADS_SEO = {
  title: 'Download Geeio — Free iOS & Android Plant Care App | Geeio',
  description:
    'Download the Geeio mobile app for free on the App Store and Google Play to scan plants, detect problems early, and follow tailored care plans.',
  path: '/downloads',
  image: phoneMockupImg,
};

export const DOWNLOADS_HERO_DATA = {
  title: 'Download Plantap for Free',
  subtitle: 'Pick up right where you left off whether you’re on your phone, tablet, or computer.',
  appStoreUrl: 'https://www.apple.com/app-store/',
  playStoreUrl: 'https://play.google.com/store/games?hl=en',
  appStoreBadge: appStoreBadgeSvg,
  playStoreBadge: playStoreBadgeSvg,
  mockupImage: phoneMockupImg,
  mockupAlt: 'Plantap App on Mobile',
};

/**
 * Downloads Page 3-Steps Section Data
 */

export const DOWNLOADS_STEPS = [
  {
    step: 1,
    title: 'Scan your plant',
    description: 'Snap a photo of your plant. AI instantly identifies the species and understands its unique needs.',
    icon: 'scan',
  },
  {
    step: 2,
    title: 'Detect problems',
    description: 'Capture any damaged leaf or unusual spot. AI finds the cause and explains what’s affecting your plant.',
    icon: 'alert',
  },
  {
    step: 3,
    title: 'Get a care plan',
    description: 'Receive a personalized care plan with watering, light, nutrition, and recovery tips tailored to your plant.',
    icon: 'plant',
  },
];
