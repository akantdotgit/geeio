import { useState, useEffect, useRef } from 'react';
import externalLinkIcon from '../../assets/icons/68a00c3bb90e180494494da3_corner-up-right.svg';
import { LICENSE_HEADER, LICENSE_CATEGORIES } from '../../data/licenseData';

/**
 * LicenseContent — Geeio Asset Licensing editorial directory body
 *
 * Implements:
 *   - Editorial Header with negative-tracked display heading and clear description
 *   - Data-driven license directory mapped from `src/data/licenseData.js`
 *   - Official brand corner-up-right external link SVG icon from `src/assets/icons/`
 *   - Completely borderless and shadowless per user specification
 *   - Subtle botanical color-blocking depth using `bg-surface` (#F6F7F6) with `hover:bg-surface-alt` (#E4EFD3)
 *   - Smooth fade reveal when scrolled into view via IntersectionObserver on the section element
 *   - Typography strictly adhering to Plus Jakarta Sans (editorial: display XL, headings, cards)
 *   - Full keyboard accessibility with mandatory focus rings (#3B79C3) on interactive link cards
 */
export default function LicenseContent({
  header = LICENSE_HEADER,
  categories = LICENSE_CATEGORIES,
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
      className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`.trim()}
    >
      {/* License Section */}
      <div className="w-full max-w-[1200px] flex flex-col gap-10 md:gap-13 lg:gap-18 pt-15 px-5 pb-10 md:py-20 md:px-7.5 lg:pt-25 lg:pb-35 mx-auto overflow-x-hidden">
        <div className="w-full max-w-[570px] mx-auto flex flex-col items-center text-center">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.12] tracking-[-1.5px] sm:tracking-[-2px] md:tracking-[-2.5px] text-primary mb-3 sm:mb-4">
            {header.title}
          </h1>
          <p className="font-ui text-[15px] sm:text-base lg:text-[18px] text-body font-normal">
            {header.description}
          </p>
        </div>
        <div className="w-full max-w-[700px] flex flex-col gap-8 sm:gap-10 mx-auto">
          {categories.map((category) => (
            <div key={category.id} className="flex flex-col">
              <h2 className="font-heading font-medium text-xl sm:text-2xl md:text-[28px] leading-[1.25] tracking-[-1px] text-primary mb-3 sm:mb-4">
                {category.title}
              </h2>
              <div className="flex flex-col gap-3 sm:gap-3.5">
                {category.items.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between px-5 sm:px-7 py-3.5 sm:py-5 rounded-[10px] bg-surface hover:bg-surface-alt transition-colors duration-200 text-primary font-heading font-medium text-sm sm:text-base focus-ring select-none"
                  >
                    <span className="text-primary group-hover:text-primary transition-colors">
                      {item.name}
                    </span>
                    <span
                      className="flex items-center justify-center shrink-0 w-5 h-5 ml-2"
                      aria-hidden="true"
                    >
                      <img
                        src={externalLinkIcon}
                        alt=""
                        className="w-4 h-4 object-contain opacity-40 group-hover:opacity-88 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
