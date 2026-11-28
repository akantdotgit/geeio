import { useState, useEffect, useRef } from 'react';
import { Checklist } from '../ui';
import { TERMS_HEADER, TERMS_SECTIONS } from '../../data/termsData';

/**
 * TermsContent — Geeio Terms & Conditions editorial content
 *
 * Implements:
 *   - Strictly borderless and shadowless per specification ("remove borders and shadows")
 *   - Geeio Design System tokens (Plus Jakarta Sans editorial, Inter UI, brand colors)
 *   - Negative tracking on display headings per AGENTS.md
 *   - Clean 840px container matching export/terms.html
 *   - Reusable bullet checklist utilizing official Geeio check SVG asset
 *   - Fully data-driven from src/data/termsData.js
 *   - Smooth fade reveal when scrolled into view via IntersectionObserver
 */
export default function TermsContent({
  header = TERMS_HEADER,
  sections = TERMS_SECTIONS,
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
    <section className={`bg-canvas pt-15 px-5 pb-10 md:py-20 md:px-7.5 lg:pt-25 lg:pb-35 ${className}`.trim()}>
      {/* The div next to the opening section tag — Smooth fade reveal */}
      <div
        ref={containerRef}
        className={`w-full max-w-[1200px] mx-auto overflow-x-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Page Title & Header Section */}
        <div className="w-full max-w-[790px] mx-auto text-center mb-10 md:mb-13 lg:mb-18">
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-[-1.5px] sm:tracking-[-2px] md:tracking-[-2.5px] text-primary mb-3 sm:mb-4">
            {header.title}
          </h1>
          <p className="font-ui text-sm sm:text-base text-body font-normal">
            {header.effectiveDate}
          </p>
        </div>

        {/* Terms Content Sections */}
        <div className="w-full max-w-[790px] mx-auto space-y-8 sm:space-y-10 md:space-y-12 font-heading text-body text-sm sm:text-base md:text-[17px] leading-relaxed">
          {sections.map((section) => (
            <article key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-heading text-[22px] md:text-2xl font-medium leading-[1.25] tracking-[-1px] text-primary mb-3 sm:mb-4">
                {section.title}
              </h2>
              {(section.content || section.description) && (
                <p className="font-ui text-base leading-relaxed text-body mb-3 sm:mb-4">
                  {section.content || section.description}
                </p>
              )}
              {section.items && section.items.length > 0 && (
                <Checklist
                  items={section.items}
                  className="space-y-3 sm:space-y-3.5 text-sm sm:text-base md:text-[17px] text-body"
                />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
