import swiftLogo from '../assets/icons/6a651d527323c0dbae66fcc7_0a2388f52da0d2747057ce23ee65ec81_brand-logo-3.svg';
import sparkleLogo from '../assets/icons/6a651d536379d772b76a15b2_5c1a8be1d004b05ef2b1af9b90fdccd8_brand-logo-4.svg';
import pulseLogo from '../assets/icons/6a651d52adb4c1ef82542720_9c4343b03e5bfb526ac826e6c8dd6f6b_brand-logo-5.svg';
import zenzapLogo from '../assets/icons/6a651d5333086439cf0d2abd_37e04c4eea9e93d1f9e2e10d600cc3a3_brand-logo-1.svg';
import lumLabsLogo from '../assets/icons/6a651d53db0d110395cfa022_dae5f72d401ea5572dc871c5452659a4_brand-logo-2.svg';

/**
 * src/data/featuredData.js
 * Featured partner & publication brand logos for the brand ticker
 *
 * Source: export/home.html (BRAND LOGO TICKER)
 */

export const FEATURED_BRANDS = [
  {
    id: 'swift',
    name: 'Swift',
    alt: 'Swift',
    src: swiftLogo,
    fallbackSrc: swiftLogo,
  },
  {
    id: 'sparkle',
    name: 'Sparkle',
    alt: 'Sparkle',
    src: sparkleLogo,
    fallbackSrc: sparkleLogo,
  },
  {
    id: 'pulse',
    name: 'Pulse',
    alt: 'Pulse',
    src: pulseLogo,
    fallbackSrc: pulseLogo,
  },
  {
    id: 'zenzap',
    name: 'ZenZap',
    alt: 'ZenZap',
    src: zenzapLogo,
    fallbackSrc: zenzapLogo,
  },
  {
    id: 'lum-labs',
    name: 'Lum Labs',
    alt: 'Lum Labs',
    src: lumLabsLogo,
    fallbackSrc: lumLabsLogo,
  },
];

export default FEATURED_BRANDS;
