import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks';
import { Button } from '../ui';
import { FEATURES_HERO_DATA } from '../../data/featuresData';
import ratingStarSvg from '../../assets/icons/6a64f2356c56029a5984a5f6_rating.svg';
import playIconSvg from '../../assets/icons/6a66ec7d235c9b3dc95f0383_play-1.svg';
import iconWaterSchedule from '../../assets/icons/6a64f20870373f8031638d5a_icon-3.svg';
import iconPruning from '../../assets/icons/6a64f20744e4024971da0f76_icon-4.svg';
import iconSunlight from '../../assets/icons/6a64f2078ade88f1ef969690_icon-5.svg';

/**
 * FeaturesHero — Geeio Features Hero Section
 *
 * Implements:
 *   - Editorial Display XL Heading in Jakarta Sans with negative tracking
 *   - Balanced body copy
 *   - Download primary pill CTA & Watch Demo pill CTA (borderless, shadowless)
 *   - Reviewer avatars & 5 rating stars using official asset rating.svg
 *   - Mobile app interface mockup with flat borderless & shadowless floating diagnosis card
 *   - Official asset icons for play button, watering, pruning, and sunlight
 */
export default function FeaturesHero({ data = FEATURES_HERO_DATA }) {
  const { title, description, ctaPrimary, ctaSecondary, socialProof, mockup } = data;
  const [containerRef, isVisible] = useScrollReveal();

  return (
    <section
      ref={containerRef}
      className={`pt-15 pb-0 px-5 md:pt-20 md:px-7.5 lg:pt-25 w-full overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="w-full max-w-[1200px] flex flex-col lg:flex-row gap-10 lg:gap-x-7 justify-between mx-auto">
        {/* Left Hero Copy */}
        <div
          className="w-full max-w-none md:max-w-[540px] lg:max-w-[434px] mx-auto lg:mx-0 flex flex-col items-center lg:items-start justify-between gap-6 md:gap-10 text-center lg:text-left"
          data-purpose="hero-copy"
        >
          <div className='flex flex-col gap-6 lg:gap-9'>
            <div className='flex flex-col gap-5'>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-medium text-primary tracking-[-2px] lg:tracking-[-2.5px] leading-[1.12] whitespace-pre-line font-heading">
                {title}
              </h1>
              <p className="text-body text-base sm:text-lg sm:text-[19px] leading-relaxed max-w-md mx-auto lg:mx-0 font-heading">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <Button
                as={Link}
                to={ctaPrimary.to || '/downloads'}
                variant="primary"
                className="w-auto"
              >
                {ctaPrimary.label}
              </Button>
              <Button
                type="button"
                variant="demo"
                className="w-auto"
                icon={
                  <span className="w-5 h-5 flex items-center justify-center pl-0.5 select-none">
                    <img
                      src={playIconSvg}
                      alt="Play"
                      className="w-auto h-auto object-cover"
                    />
                  </span>
                }
              >
                {ctaSecondary.label}
              </Button>
            </div>
          </div>

          <div
            className="flex flex-col items-center lg:items-start gap-2 md:gap-3 lg:pb-12"
            data-purpose="social-proof"
          >
            <div className="flex -space-x-2">
              {socialProof.avatars.map((avatar) => (
                <img
                  key={avatar.id}
                  alt={avatar.alt}
                  src={avatar.src}
                  className="w-8 h-8 rounded-full border border-canvas bg-canvas object-cover shadow-xs"
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5 shrink-0 select-none">
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    src={ratingStarSvg}
                    alt="Star"
                    className="w-3.5 h-3.5 object-contain"
                  />
                ))}
              </div>
              <span className="text-sm md:text-base font-medium text-primary font-ui">
                {socialProof.ratingText}
              </span>
            </div>
          </div>
        </div>

        {/* Right Hero Mockup Showcase */}
        <div
          className="relative z-20 pointer-events-none w-4/5 max-w-none lg:max-w-[535px] flex justify-end mx-auto lg:mx-0"
          data-purpose="hero-mockup-showcase"
        >
          <img
            alt={mockup.alt}
            className="w-27/30 md:w-4/5 h-auto object-cover pointer-events-auto"
            src={mockup.phoneImg}
          />

          {/* Floating Diagnosis Card */}
          <div
            className="absolute top-[19%] -left-[23%] md:left-0 scale-[0.8] md:scale-none flex bg-white rounded-2xl gap-5 p-3.5 shadow-[0_16px_36px_-10px_rgba(28,55,34,0.14)] z-20"
            data-purpose="feature-diagnosis-card"
          >
            <div className="w-full max-w-21 flex items-center justify-center overflow-hidden">
              <img
                alt={mockup.diagnosisCard.plantName}
                className="w-auto h-auto object-cover"
                src={mockup.diagnosisCard.plantImg}
              />
            </div>
            <div className="w-full max-w-[110px] flex flex-col justify-center gap-3">
              <div className='flex flex-col gap-1'>
                <h4 className="text-xs sm:text-[14px] font-semibold text-primary leading-snug font-heading">
                  {mockup.diagnosisCard.plantName}
                </h4>
                <p className="text-[9px] sm:text-[10px] text-body leading-tight line-clamp-3 font-heading">
                  {mockup.diagnosisCard.description}
                </p>
              </div>
              <div className="flex items-center gap-1 sm:gap-1.5">
                <span
                  className="w-6.25 min-h-6.25 h-6.25 rounded-[3px] bg-surface flex items-center justify-center focus-ring cursor-pointer"
                  title="Watering Schedule"
                  aria-label="Watering Schedule"
                >
                  <img
                    src={iconWaterSchedule}
                    alt="Watering Schedule"
                    className="object-cover saturate-0 contrast-200"
                  />
                </span>
                <span
                  className="w-6.25 min-h-6.25 h-6.25 rounded-[3px] bg-surface flex items-center justify-center focus-ring cursor-pointer"
                  title="Pruning"
                  aria-label="Pruning"
                >
                  <img
                    src={iconPruning}
                    alt="Pruning"
                    className="object-cover saturate-0 contrast-200"
                  />
                </span>
                <span
                  className="w-6.25 min-h-6.25 h-6.25 rounded-[3px] bg-surface flex items-center justify-center focus-ring cursor-pointer"
                  title="Sunlight Requirement"
                  aria-label="Sunlight Requirement"
                >
                  <img
                    src={iconSunlight}
                    alt="Sunlight Requirement"
                    className="object-cover saturate-0 contrast-200"
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
