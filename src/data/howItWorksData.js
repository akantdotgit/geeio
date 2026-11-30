/**
 * src/data/howItWorksData.js
 * 3-step plant onboarding and care workflow
 *
 * Source: export/home.html and export/downloads.html
 */

import icon21 from '../assets/icons/6a65e82b151830893c5cce90_icon-21.svg';
import icon22 from '../assets/icons/6a65e82b7d95a8a4846a1e22_icon-22.svg';
import icon23 from '../assets/icons/6a65e82b38ad0c6d6d137bb1_icon-23.svg';
import phone3Img from '../assets/images/6a65e82c6a5afe2ac4069efa_phone-3.webp';

export const HOW_IT_WORKS_DATA = {
  title: 'Smarter plant care in three simple steps',
  mockup: {
    alt: 'Geeio Plant Care App Interface',
    src: phone3Img,
  },
  steps: [
    {
      step: 1,
      title: 'Scan your plant',
      description:
        'Snap a photo of your plant. AI instantly identifies the species and understands its unique needs.',
      icon: icon21,
      iconName: 'icon-21',
    },
    {
      step: 2,
      title: 'Detect problems',
      description:
        "Capture any damaged leaf or unusual spot. AI finds the cause and explains what's affecting your plant.",
      icon: icon22,
      iconName: 'icon-22',
    },
    {
      step: 3,
      title: 'Get a care plan',
      description:
        'Receive a personalized care plan with watering, light, nutrition, and recovery tips tailored to your plant.',
      icon: icon23,
      iconName: 'icon-23',
    },
  ],
};
