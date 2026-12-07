import { useId } from 'react';
import { useScrollReveal } from '../../hooks';
import { HAPPIER_FEATURES_DATA } from '../../data/featuresData';
import quoteIconSvg from '../../assets/icons/6a6732707fa09ead28b38ae8_quote-icon-2.svg';

/**
 * FeaturesHappier — "A happier plant life, all in one place" section
 *
 * Implements:
 *   - Display LG negative-tracked heading
 *   - Soft botanical sage background (#f1f8ee) per export/features.html
 *   - 2 wide top cards (Instant photo diagnosis, Advanced symptom analysis) in bg-white
 *   - 3 bottom cards (Smart care scheduling, Live expert Q&A, and Dark highlight testimonial card)
 *   - Flat, borderless, shadowless cards per design guidelines & user screenshot
 *   - Official asset icons for cards and amber testimonial quote
 */
export default function FeaturesHappier({ data = HAPPIER_FEATURES_DATA }) {
  const { heading, cards, testimonialCard } = data;
  const [containerRef, isVisible] = useScrollReveal();
  const headingId = useId();

  const topCards = cards.slice(0, 2);
  const bottomCards = cards.slice(2, 4);

  return (
    <section
      aria-labelledby={headingId}
      className="bg-surface-alt py-15 px-5 md:py-20 md:px-7.5 lg:py-30 mx-3 overflow-hidden rounded-xl md:rounded-2xl lg:rounded-[20px]"
      data-purpose="happier-plant-life-features"
    >
      <div
        ref={containerRef}
        className={`w-full max-w-[1200px] flex flex-col mx-auto gap-10 md:gap-13 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="text-center max-w-3xl mx-auto">
          <h2 id={headingId} className="display-heading">
            {heading}
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {/* Top 2 wide feature cards — Flat, borderless, shadowless */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topCards.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-2xl lg:rounded-4xl p-4 md:p-8 flex flex-col justify-between gap-7 sm:gap-13 lg:gap-25"
              >
                <div className='flex flex-col gap-2 lg:gap-2.5'>
                  <h3 className="font-heading text-lg md:text-[20px] text-primary font-medium tracking-tight">
                    {card.title}
                  </h3>
                  <p className="font-ui text-[15px] md:text-base text-body leading-5.5 md:leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
                <div>
                  <img
                    src={card.icon}
                    alt=""
                    aria-hidden="true"
                    className="w-7 h-7 md:w-10 md:h-10 object-cover"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom 3 feature cards (including featured dark stat card) — Flat, borderless, shadowless */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bottomCards.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-2xl lg:rounded-4xl p-4 md:p-8 flex flex-col justify-between gap-7 sm:gap-13 lg:gap-25"
              >
                <div className='flex flex-col gap-2 lg:gap-2.5'>
                  <h3 className="font-heading text-lg md:text-[20px] text-primary font-medium tracking-tight">
                    {card.title}
                  </h3>
                  <p className="font-ui text-[15px] md:text-base text-body leading-5.5 md:leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
                <div>
                  <img
                    src={card.icon}
                    alt=""
                    aria-hidden="true"
                    className="w-7 h-7 md:w-10 md:h-10 object-cover"
                  />
                </div>
              </div>
            ))}

            {/* Featured dark card — Flat, borderless, shadowless */}
            <div className="bg-primary text-canvas rounded-2xl lg:rounded-4xl p-5 md:p-8 flex flex-col justify-between gap-7 col-span-1 sm:col-span-2 lg:col-span-1">
              <div className='flex flex-col gap-2 md:gap-2.5 border-b border-white/10 pb-7'>
                <div className="text-3xl sm:text-4xl font-medium text-canvas tracking-tight font-heading">
                  {testimonialCard.stat}
                </div>
                <div className="font-ui text-[15px] md:text-base text-neutral-2 leading-5.5 md:leading-relaxed font-normal">
                  {testimonialCard.statLabel}
                </div>
              </div>
              <div className='flex flex-col gap-4'>
                <div>
                  <img src={quoteIconSvg} alt="" aria-hidden="true" className="w-7 h-7 object-cover" />
                  <p className="mt-2 font-ui text-[15px] md:text-base text-neutral-2 leading-5.5 md:leading-relaxed font-normal">
                    {testimonialCard.quote}
                  </p>
                </div>
                <div>
                  <div className="font-heading font-medium text-canvas text-[15px] sm:text-[16px] leading-tight">
                    {testimonialCard.author}
                  </div>
                  <div className="font-ui text-[13px] text-neutral-2 mt-1 leading-tight">
                    {testimonialCard.source}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
