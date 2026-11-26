import phoneMockupImg from '../assets/images/6a68d04197b3a915c804b42e_phone-5.webp';
import appStoreBadgeImg from '../assets/images/6a892604f669fd9b51854a89_app store.webp';
import playStoreBadgeImg from '../assets/images/6a892603ecb36dc794d3e392_paly store.webp';

/**
 * Downloads Page Hero Data
 */
export const DOWNLOADS_HERO_DATA = {
  title: 'Download Plantap for Free',
  subtitle: 'Pick up right where you left off whether you’re on your phone, tablet, or computer.',
  appStoreUrl: 'https://www.apple.com/app-store/',
  playStoreUrl: 'https://play.google.com/store/games?hl=en',
  appStoreBadge: appStoreBadgeImg,
  playStoreBadge: playStoreBadgeImg,
  mockupImage: phoneMockupImg,
  mockupAlt: 'Plantap App on Mobile',
};

/**
 * Downloads Page 3-Steps Section Data
 */
export const DOWNLOADS_STEPS_TITLE = 'Get started with easy\n3 steps';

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

export default {
  hero: DOWNLOADS_HERO_DATA,
  stepsTitle: DOWNLOADS_STEPS_TITLE,
  steps: DOWNLOADS_STEPS,
};
