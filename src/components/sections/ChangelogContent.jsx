import { useState, useEffect, useRef } from 'react';
import { Checklist } from '../ui';
import { CHANGELOG_HEADER, CHANGELOG_ENTRIES } from '../../data/changelogData';

/**
 * ChangelogContent — Geeio Changelog & Release Notes editorial section
 *
 * Implements:
 *   - Strictly borderless and shadowless layout per user specification
 *   - Geeio Design System tokens (Plus Jakarta Sans editorial, Inter UI, brand colors)
 *   - Negative tracking on display headings per AGENTS.md
 *   - Data-driven releases mapped from src/data/changelogData.js
 *   - Checklist component from ui/ using the official brand check SVG from src/assets/icons/
 *   - Smooth fade reveal when scrolled into view via IntersectionObserver on the section element
 */
export default function ChangelogContent({
  header = CHANGELOG_HEADER,
  entries = CHANGELOG_ENTRIES,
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
    <section
      ref={containerRef}
      className={`w-full max-w-[1200px] mx-auto transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`.trim()}
    >
      {/* Title */}
      <h1 className="font-heading text-[2rem] sm:text-4xl md:text-[44px] lg:text-[48px] text-center text-primary font-medium leading-[1.16] tracking-[-1.5px] lg:tracking-[-2px] mb-12 sm:mb-16 md:mb-20">
        {header.title}
      </h1>

      {/* Releases list */}
      <div className="space-y-6 md:space-y-8">
        {entries.map((entry) => (
          <article
            key={entry.id || entry.version}
            className="bg-surface rounded-3xl p-8 sm:p-10 md:p-12 border-0 shadow-none"
          >
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              {/* Version & Date */}
              <div className="w-full md:w-48 shrink-0">
                <div className="font-heading text-xl md:text-2xl font-medium text-primary">
                  {entry.version}
                </div>
                <div className="font-ui text-sm text-neutral-500 font-normal mt-1">
                  {entry.date}
                </div>
              </div>

              {/* Release details */}
              <div className="flex-1">
                <h2 className="font-heading text-xl md:text-2xl font-medium text-primary tracking-tight leading-snug">
                  {entry.title}
                </h2>
                <p className="font-heading text-body text-sm md:text-base mt-2.5 leading-relaxed">
                  {entry.description}
                </p>

                {entry.items && entry.items.length > 0 && (
                  <div className="mt-6">
                    <h3 className="font-heading text-base font-medium text-primary mb-3">
                      {entry.featuresTitle || 'What’s new'}
                    </h3>
                    <Checklist
                      items={entry.items}
                      className="space-y-2.5"
                      itemClassName="text-sm md:text-base text-neutral-700"
                    />
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
