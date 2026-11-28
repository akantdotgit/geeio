import { useState, useEffect, useRef } from 'react';
import { Checklist } from '../ui';
import { PRIVACY_HEADER, PRIVACY_SECTIONS } from '../../data/privacyData';

/**
 * PrivacyContent — Geeio Privacy & Data Protection editorial body
 *
 * Implements:
 *   - Editorial Header with negative-tracked display heading and effective date caption
 *   - Data-driven legal articles mapped from `src/data/privacyData.js`
 *   - Integrated `Checklist` primitive utilizing official brand SVG icons from `src/assets/icons/`
 *   - Completely borderless and shadowless per design specification
 *   - Smooth fade reveal when scrolled into view via IntersectionObserver
 *   - Typography strictly adhering to Plus Jakarta Sans (editorial) & Inter (chrome/captions)
 */
export default function PrivacyContent({
  header = PRIVACY_HEADER,
  sections = PRIVACY_SECTIONS,
  className = '',
}) {
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );
  const containerRef = useRef(null);

  // Trigger smooth fade reveal when scrolled into view
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    const el = containerRef.current;
    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) {
        observer.unobserve(el);
      }
      observer.disconnect();
    };
  }, []);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Privacy Policy section */}
      <section
        ref={containerRef}
        className={`w-full flex flex-col gap-10 md:gap-13 lg:gap-18 pt-15 px-5 pb-10 md:py-20 md:px-7.5 lg:pt-25 lg:pb-35 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        } ${className}`.trim()}
      >
        <div className="max-w-[760px] mx-auto text-center flex flex-col items-center">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-[64px] font-medium leading-[1.12] tracking-[-1.5px] sm:tracking-[-2px] md:tracking-[-2.5px] text-primary mb-3 sm:mb-4">
            {header.title}
          </h1>
          <p className="font-ui text-sm sm:text-base text-body font-medium">
            {header.effectiveDate}
          </p>
        </div>
        <div className="max-w-[760px] mx-auto flex flex-col gap-10 sm:gap-12 md:gap-14 text-body">
          {sections.map((section) => (
            <article key={section.id} className="flex flex-col gap-3 sm:gap-4">
              <h2 className="font-heading text-[22px] md:text-2xl font-medium leading-[1.25] tracking-[-1px] text-primary">
                {section.title}
              </h2>
              {section.description && (
                <p className="font-ui text-base leading-relaxed text-body">
                  {section.description}
                </p>
              )}
              {section.items && section.items.length > 0 && (
                <Checklist
                  items={section.items}
                  className="text-[15px] text-body pt-1"
                />
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
