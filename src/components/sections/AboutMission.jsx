import { useId } from 'react';
import { useScrollReveal } from '../../hooks';
import { ABOUT_MISSION_DATA, ABOUT_METRICS_DATA } from '../../data/aboutData';

/**
 * AboutMission — Mission Statement, Dual Editorial Images & Quantitative Metrics Bento
 *
 * Implements:
 * - Split header with editorial typography and negative-tracked display heading
 * - Side-by-side editorial imagery with borderless and shadowless containers (no hover scale)
 * - Data-driven metrics bento with flat color-blocked surface cards
 * - Strict adherence to AGENTS.md tokens (no borders, no shadows, no hover zoom)
 */
export default function AboutMission({
  missionData = ABOUT_MISSION_DATA,
  metricsData = ABOUT_METRICS_DATA,
}) {
  const { tag, headline, narrative, editorialImages } = missionData;
  const [containerRef, isVisible] = useScrollReveal();
  const headingId = useId();

  return (
    <section
      ref={containerRef}
      aria-labelledby={headingId}
      className={`w-full mx-auto py-15 px-5 md:py-20 md:px-7.5 lg:py-30 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Split Header: Tag vs Narrative */}
      <div className='w-full max-w-[1200px] flex flex-col gap-4 mx-auto'>
        <div className='flex flex-col gap-10 md:gap-15'>
          <div className="flex flex-col items-start gap-6 md:gap-10 md:flex-row lg:justify-between">
            <div className='w-[60%]'>
              <span className="font-heading text-sm text-primary uppercase tracking-wider md:normal-case">
                {tag}
              </span>
            </div>
            <div className="w-full max-w-none md:max-w-[588px] flex flex-col gap-3.5 md:gap-7">
              <h2 id={headingId} className="text-[32px] md:text-[38px] lg:text-[48px] font-medium text-primary tracking-[-1px] sm:tracking-[-2px] leading-tight font-heading">
                {headline}
              </h2>
              <p className="text-[15px] sm:text-base text-body font-ui">
                {narrative}
              </p>
            </div>
          </div>

          {/* Editorial Images Dual Grid (Borderless, Shadowless, No Hover Scale) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {editorialImages.map((img) => (
              <div
                key={img.id}
                className="relative rounded-2xl overflow-hidden bg-surface"
              >
                <img
                  alt={img.alt}
                  className="w-full h-full object-cover object-center"
                  src={img.src}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Quantitative Metrics Bento (Flat Color-Blocked, Borderless & Shadowless) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {metricsData.map((metric) => (
            <div
              key={metric.id}
              className="bg-surface rounded-2xl p-4 md:p-6 flex flex-col justify-between gap-12.5 md:gap-20 lg:gap-33"
            >
              <span className="text-2xl md:text-[28px] lg:text-[32px] font-medium tracking-[-1px] text-primary font-heading">
                {metric.value}
              </span>
              <span className="text-base text-body font-normal font-ui">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
