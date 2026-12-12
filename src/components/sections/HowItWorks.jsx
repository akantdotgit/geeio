import { useId } from 'react';
import { useScrollReveal, useScrollTimeline } from '../../hooks';
import { HOW_IT_WORKS_DATA } from '../../data/howItWorksData';
import icon21 from '../../assets/icons/6a65e82b151830893c5cce90_icon-21.svg';
import icon22 from '../../assets/icons/6a65e82b7d95a8a4846a1e22_icon-22.svg';
import icon23 from '../../assets/icons/6a65e82b38ad0c6d6d137bb1_icon-23.svg';

const DEFAULT_STEP_ICONS = {
  1: icon21,
  2: icon22,
  3: icon23,
};

/**
 * HowItWorks — How It Works (3 Simple Steps) with Dynamic Scroll Timeline
 *
 * Implements:
 * - Two-column responsive layout (Dark card with smartphone on left, Timeline on right)
 * - Scroll-driven interactive timeline progress line (0% to 100%) with smooth easing
 * - Smooth step node background color transitions (neutral-2 to primary) synchronized with scroll
 * - Smooth fade reveal when scrolled into view via IntersectionObserver
 * - Uses brand SVG icon assets from src/assets/icons/ (icon-21, icon-22, icon-23)
 * - Symmetrical responsive dimensions matching the Geeio design system
 *
 * @param {Object} props
 * @param {Object} [props.data=HOW_IT_WORKS_DATA] - Steps and mockup data
 * @param {'home'|'downloads'} [props.variant='home'] - Layout variant
 * @param {string} [props.className] - Optional section classes
 */
export default function HowItWorks({
  data = HOW_IT_WORKS_DATA,
  variant = 'home',
  className = '',
}) {
  const { title, mockup, steps } = data;
  const [sectionRef, , { isStepActive, lineProgressPercent, getSegmentFill }] = useScrollTimeline();
  const [containerRef, isVisible] = useScrollReveal();
  const headingId = useId();

  const getStepIconClasses = (
    stepNumber,
    size = 'w-15 h-15 md:w-18 lg:w-23 md:h-18 lg:h-23'
  ) => {
    const base =
      `${size} rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ease-out`;

    return isStepActive(stepNumber)
      ? `${base} bg-primary text-canvas`
      : `${base} bg-neutral-2 text-canvas`;
  };

  const resolveIconSrc = (item) => {
    if (
      item?.icon &&
      typeof item.icon === 'string' &&
      (item.icon.includes('/') || item.icon.includes('.'))
    ) {
      return item.icon;
    }
    return DEFAULT_STEP_ICONS[item?.step] || icon21;
  };

  if (variant === 'downloads' || variant === '_2') {
    const renderedTitle = title.includes('\n') ? (
      <>
        {title.split('\n')[0]}
        <br />
        {title.split('\n')[1]}
      </>
    ) : (
      title
    );

    return (
      <section
        ref={sectionRef}
        id="steps-section"
        aria-labelledby={headingId}
        className={`w-full bg-canvas px-3 relative z-10 ${className}`.trim()}
      >
        <div
          ref={containerRef}
          className={`w-full max-w-[1500px] mx-auto bg-surface-alt rounded-t-2xl md:rounded-t-3xl lg:rounded-t-[24px] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-8 overflow-hidden`}
        >
          {/* Centered Headline */}
          <div className={`text-center max-w-lg mx-auto mb-8 sm:mb-12 px-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
            <h2 id={headingId} className="font-heading text-3xl sm:text-4xl md:text-[44px] lg:text-[48px] text-primary font-medium leading-[1.16] tracking-[-1px] sm:tracking-[-1.5px] lg:tracking-[-2px]">
              {renderedTitle}
            </h2>
          </div>

          {/* Centered White Card with Dynamic Scroll Timeline */}
          <div className={`bg-canvas rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12 max-w-[592px] w-full mx-auto transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
            <div className="relative">
              {/* Steps Items */}
              <div className="space-y-8 sm:space-y-10 relative z-10">
                {steps.map((item, index) => (
                  <div
                    key={item.step || item.title}
                    className="relative flex items-start gap-4 sm:gap-6"
                  >
                    {/* Segment track line connecting to next step (never goes below the last circle) */}
                    {index < steps.length - 1 && (
                      <div
                        className="absolute left-[28px] sm:left-[32px] top-7 sm:top-8 w-[3.5px] -translate-x-1/2 bg-neutral-2/50 pointer-events-none z-0 overflow-hidden rounded-full h-[calc(100%+2rem)] sm:h-[calc(100%+2.5rem)]"
                        aria-hidden="true"
                      >
                        {/* Active Filled Progress Line */}
                        <div
                          className="w-full bg-primary rounded-full transition-all duration-200 ease-out origin-top"
                          style={{ height: `${getSegmentFill(index)}%` }}
                        />
                      </div>
                    )}

                    {/* Circle Icon Container with scroll synchronized color transition */}
                    <div
                      className={`relative z-10 ${getStepIconClasses(
                        item.step,
                        'w-14 h-14 sm:w-16 sm:h-16'
                      )}`}
                      id={`downloads-step-${item.step}-icon`}
                    >
                      <img
                        src={resolveIconSrc(item)}
                        alt=""
                        className="w-6 h-6 sm:w-7 sm:h-7 object-cover brightness-0 invert pointer-events-none select-none transition-transform duration-200"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Step Description */}
                    <div className="pt-1 text-left flex-1">
                      <h3 className="font-heading text-base sm:text-lg font-bold text-primary mb-1">
                        {item.title}
                      </h3>
                      <p className="font-heading text-body text-xs sm:text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }


  return (
    <section
      ref={sectionRef}
      id="steps-section"
      aria-labelledby={headingId}
      className={`py-15 px-5 md:py-20 md:px-7.5 lg:py-25 mx-3 bg-surface-alt rounded-xl md:rounded-2xl lg:rounded-[20px] ${className}`.trim()}
    >
      <div
        ref={containerRef}
        className={`w-full max-w-[1200px] mx-auto transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
      >
        {/* Centered Headline */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 md:mb-14 px-4">
          <h2 id={headingId} className="display-heading">
            {title}
          </h2>
        </div>

        {/* Flexible Column Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch w-full">
          {/* Left Column: Dark Card Container with Smartphone Mockup */}
          <div className=' bg-primary rounded-2xl lg:rounded-4xl px-5 pt-5 pb-0 md:pt-20 md:px-7.5 flex items-end justify-center relative overflow-hidden'>
            <div className="w-full max-w-[348px] mx-auto">
              <img
                alt={mockup.alt}
                className="relative z-10 object-cover"
                src={mockup.src}
              />
            </div>
          </div>

          {/* Right Column: Elevated White Card with Dynamic Scroll Timeline Track */}
          <div className="w-full bg-canvas rounded-2xl lg:rounded-4xl p-5 md:p-8 flex flex-col justify-between relative">
            <div className="relative flex flex-col justify-between h-full space-y-8 sm:space-y-10 lg:space-y-0">
              {/* Vertical Line Track (Centered on the circle icons on mobile and desktop) */}
              <div
                className="absolute left-7.5 md:left-9 lg:left-11.25 bottom-7.5 top-7.5 md:top-11.5 md:bottom-9.5 lg:bottom-11.5 w-[3.5px] md:w-[4px] -translate-x-1/2 bg-neutral-2/50 rounded-full overflow-hidden pointer-events-none"
                id="step-timeline-track"
                aria-hidden="true"
              >
                {/* Smooth Animated Progress Fill Line */}
                <div
                  className="w-full bg-primary rounded-full transition-all duration-200 ease-out origin-top"
                  id="step-progress-line"
                  style={{ height: `${lineProgressPercent}%` }}
                />
              </div>

              {/* Step Items */}
              {steps.map((item) => (
                <div
                  key={item.step}
                  className="relative z-10 flex items-center gap-4 sm:gap-6"
                >
                  <div
                    className={getStepIconClasses(item.step)}
                    id={`step-${item.step}-icon`}
                  >
                    <img
                      src={resolveIconSrc(item)}
                      alt=""
                      className="w-7 h-7 md:w-auto md:h-auto object-cover brightness-0 invert pointer-events-none select-none transition-transform duration-200"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="pt-1 sm:pt-1.5 text-left flex-1">
                    <h3 className="font-heading text-lg sm:text-[19px] md:text-[20px] font-semibold text-primary mb-1 sm:mb-1.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="font-ui text-xs sm:text-[14px] md:text-[15px] text-body leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
