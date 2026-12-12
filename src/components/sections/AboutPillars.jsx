import { useId } from 'react';
import { useScrollReveal } from '../../hooks';
import { ABOUT_PILLARS_DATA } from '../../data/aboutData';

/**
 * AboutPillars — Core Pillars (AI Plant Care) Section
 *
 * Implements:
 * - Data-driven pillar cards mapped from src/data/aboutData.js
 * - Authentic brand SVG icons from assets
 * - Negative-tracked display heading matching Geeio design tokens
 * - Borderless and shadowless flat surface cards (static, no hover translation)
 * - Accessible and responsive 3-column layout
 */
export default function AboutPillars({ data = ABOUT_PILLARS_DATA }) {
  const { title, pillars } = data;
  const [containerRef, isVisible] = useScrollReveal();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="py-15 px-5 md:py-20 md:px-7.5 lg:py-25 mx-3 bg-surface-alt rounded-xl md:rounded-2xl lg:rounded-[20px]">
      <div
        ref={containerRef}
        className={`w-full max-w-[1500px] mx-auto flex flex-col gap-10 md:gap-13 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <h2 id={headingId} className="text-[32px] md:text-[38px] lg:text-[48px] font-medium text-center text-primary tracking-[-1px] sm:tracking-[-2px] leading-tight font-heading">
          {title}
        </h2>

        {/* 3 Pillars Grid (Borderless, Shadowless, No Hover Lift) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.id}
              className={`bg-canvas rounded-xl md:rounded-2xl lg:rounded-[20px] p-5 md:p-8 flex flex-col items-start gap-15 md:gap-20 lg:gap-30 ${
                index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* Botanical Accent Icon Bubble */}
              <div className="w-12 h-12 sm:w-14 sm:h-14">
                <img
                  src={pillar.icon}
                  alt=""
                  aria-hidden="true"
                  className="w-auto h-auto object-cover"
                />
              </div>

              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-primary font-heading">
                  {pillar.title}
                </h3>

                <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-body leading-relaxed font-heading">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
