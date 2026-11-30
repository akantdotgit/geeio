import { Link } from 'react-router-dom';
import { Button, RatingBadge } from '../ui';
import { HERO_SOCIAL_PROOF } from '../../data/testimonialsData';
import HeroCardTicker from './HeroCardTicker';

/**
 * HomeHero — Hero Section of the Geeio Landing Page
 *
 * Implements:
 * - Review trust badge wired to HERO_SOCIAL_PROOF via <RatingBadge />
 * - Negative-tracked Plus Jakarta Sans display heading
 * - Subtext description
 * - Primary pill CTA button routing to /downloads
 * - Moving ticker and center smartphone mockup via <HeroCardTicker />
 */
export default function HomeHero() {
  return (
    <section className="relative pt-15 md:pt-20 lg:pt-23 pb-0 flex flex-col items-center text-center overflow-hidden w-full">
      {/* Review Trust Badge */}
      <RatingBadge data={HERO_SOCIAL_PROOF} />

      {/* Display Heading with Negative Tracking */}
      <h1 className="font-heading text-[40px] md:text-[56px] lg:text-[64px] font-medium tracking-[-2px] lg:tracking-[-2.5px] text-primary text-center leading-[1.12] max-w-4xl mx-auto mb-4.5 md:mb-6 px-4">
        AI that helps<br />your plants thrive
      </h1>

      {/* Subtext */}
      <p className="font-ui text-[15px] md:text-lg text-body text-center max-w-xl mx-auto leading-6.5 mb-6 px-4">
        Geeio identifies the species, spots problems in the leaves,<br className="hidden sm:inline" /> and builds a care plan built around that exact plant
      </p>

      {/* CTA Button */}
      <div className="flex items-center justify-center mb-8 lg:mb-18 relative z-30 px-4">
        <Button as={Link} to="/downloads" variant="primary">
          Download Geeio For Free
        </Button>
      </div>

      {/* Hero Card Ticker Behind Center Smartphone */}
      <HeroCardTicker />
    </section>
  );
}
