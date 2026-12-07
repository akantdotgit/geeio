import { useId } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks';
import { Button } from '../ui';
import { THRIVE_FEATURES_DATA } from '../../data/featuresData';
import iconWater from '../../assets/icons/6a64f205eec212cbe876069c_icon-1.svg';
import iconFertilise from '../../assets/icons/6a64f2087109a67a8957b955_icon-2.svg';
import iconCheck from '../../assets/icons/6a653860558f120d4039f6e8_check.svg';

/**
 * FeaturesThrive — "Everything your plants need to thrive" section
 *
 * Implements:
 *   - Display LG negative-tracked heading
 *   - Featured 2-col card (Weekly growth chart + Instant diagnosis checklist & CTA)
 *   - 2-card secondary grid (Personalized reminder card & progress tracker)
 *   - Borderless, shadowless, flat color-blocked cards per AGENTS.md & user screenshots
 *   - Soft botanical sage (#f1f8ee) section background per export/features.html
 *   - Clean inline checkmarks for checklist items
 */
export default function FeaturesThrive({ data = THRIVE_FEATURES_DATA }) {
  const { heading, mainCard, subCards } = data;
  const [containerRef, isVisible] = useScrollReveal();
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="w-full bg-surface py-15 px-5 md:py-20 md:px-7.5 lg:py-30"
      data-purpose="plant-thrive-features"
    >
      <div
        ref={containerRef}
        className={`w-full max-w-[1200px] mx-auto overflow-x-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 md:mb-20">
          <h2 id={headingId} className="display-heading">
            {heading}
          </h2>
        </div>

        <div className="flex flex-col gap-6 sm:gap-8">
          {/* Main 2-column feature card — Flat, borderless, shadowless */}
          <div className="bg-canvas rounded-2xl sm:rounded-[2.5rem] p-5 sm:p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            <div className="w-full max-w-[485px] mx-auto lg:mx-0 lg:col-span-6 rounded-xl sm:rounded-3xl relative overflow-hidden flex items-center justify-center">
              <img
                alt={mainCard.chartImg.alt}
                className="w-full h-auto object-cover rounded-xl sm:rounded-2xl"
                src={mainCard.chartImg.src}
              />
            </div>

            <div className="w-full max-w-[568px] mx-auto lg:mx-0 lg:col-span-6 flex flex-col justify-center lg:pl-4">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-primary mb-3 sm:mb-4 tracking-tight font-heading">
                {mainCard.title}
              </h3>
              <p className="text-body text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-8 max-w-lg font-heading">
                {mainCard.description}
              </p>

              <ul className="space-y-2.5 sm:space-y-3.5 mb-8 sm:mb-10 text-primary text-xs sm:text-sm md:text-base font-medium font-ui">
                {mainCard.checklist.map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <img
                      src={iconCheck}
                      alt=""
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0 object-contain select-none"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div>
                <Button as={Link} to={mainCard.ctaTo || '/downloads'} variant="primary">
                  {mainCard.ctaText}
                </Button>
              </div>
            </div>
          </div>

          {/* 2-column sub-cards grid — Flat, borderless, shadowless */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Sub-card 1: Care made personal with plant care reminder card */}
            <div className="bg-white rounded-2xl sm:rounded-[2.5rem] p-5 sm:p-8 md:p-10 flex flex-col gap-6 sm:gap-8 justify-between">
              <div className="bg-surface rounded-xl sm:rounded-3xl p-4 sm:p-6 md:p-8 flex flex-col sm:flex-row items-center sm:justify-between gap-4 sm:gap-6">
                <div className="w-full max-w-[180px] bg-canvas rounded-xl sm:rounded-2xl flex items-center justify-center overflow-hidden">
                  <img
                    alt={subCards[0].reminderData.plantImg.alt}
                    className="w-full h-auto object-cover"
                    src={subCards[0].reminderData.plantImg.src}
                  />
                </div>
                <div className="w-full flex flex-col justify-center">
                  <p className="text-base sm:text-lg font-bold text-primary font-heading">
                    {subCards[0].reminderData.title}
                  </p>
                  <p className="text-xs text-body mb-3 sm:mb-4 font-heading">
                    {subCards[0].reminderData.subtitle}
                  </p>
                  <div className="space-y-3 sm:space-y-3.5">
                    {subCards[0].reminderData.reminders.map((reminder) => (
                      <div
                        key={reminder.id}
                        className="flex items-center gap-3"
                      >
                        <div className="w-8 h-8 rounded-lg bg-surface-alt flex items-center justify-center shrink-0">
                          <img
                            src={reminder.type === 'water' ? iconWater : iconFertilise}
                            alt=""
                            aria-hidden="true"
                            className="w-4 h-4 object-cover"
                          />
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-semibold text-primary font-heading">
                            {reminder.label}
                          </div>
                          <div className="text-[10px] sm:text-xs text-body font-ui">
                            {reminder.schedule}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-1 sm:px-2">
                <h3 className="text-xl sm:text-2xl font-bold text-primary mb-2 sm:mb-2.5 tracking-tight font-heading">
                  {subCards[0].title}
                </h3>
                <p className="text-body text-xs sm:text-sm md:text-base leading-relaxed font-heading">
                  {subCards[0].description}
                </p>
              </div>
            </div>

            {/* Sub-card 2: Instant diagnosis tracker */}
            <div className="bg-canvas rounded-2xl sm:rounded-[2.5rem] p-5 sm:p-8 md:p-10 flex flex-col gap-6 sm:gap-8 justify-between">
              <div className="rounded-xl sm:rounded-3xl flex items-center justify-center">
                <img
                  alt={subCards[1].trackerImg.alt}
                  className="w-full h-auto object-cover rounded-xl sm:rounded-2xl"
                  src={subCards[1].trackerImg.src}
                />
              </div>
              <div className="px-1 sm:px-2">
                <h3 className="text-xl sm:text-2xl font-bold text-primary mb-2 sm:mb-2.5 tracking-tight font-heading">
                  {subCards[1].title}
                </h3>
                <p className="text-body text-xs sm:text-sm md:text-base leading-relaxed font-heading">
                  {subCards[1].description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
