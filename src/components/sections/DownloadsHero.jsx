import { useState, useRef, useEffect } from 'react';
import { DOWNLOADS_HERO_DATA } from '../../data/downloadsData';

/**
 * DownloadsHero — Geeio Downloads Page Hero Section
 *
 * Implements:
 *   - Editorial display heading in Plus Jakarta Sans with negative tracking
 *   - Subtitle copy describing multi-device experience
 *   - App Store and Google Play download badges with focus-visible accessibility rings
 *   - Mobile app interface phone mockup overlapping the subsequent steps section (-mb-48)
 *   - Scroll-triggered smooth fade reveal via IntersectionObserver
 */
export default function DownloadsHero({ data = DOWNLOADS_HERO_DATA }) {
  const {
    title,
    subtitle,
    appStoreUrl,
    playStoreUrl,
    appStoreBadge,
    playStoreBadge,
    mockupImage,
    mockupAlt,
  } = data;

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
      className="pt-12 sm:pt-16 lg:pt-20 pb-0 flex flex-col items-center text-center px-4"
      data-purpose="hero-section"
    >
      <div
        ref={containerRef}
        className={`w-full flex flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-2xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-tight sm:tracking-[-2px] lg:tracking-[-2.5px] text-primary leading-[1.15] font-heading">
            {title}
          </h1>
          <p className="font-heading text-neutral-500 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Store Download Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mt-8 mb-12">
          <a
            aria-label="Download on the App Store"
            className="inline-flex items-center transition duration-200 hover:opacity-90 shadow-sm rounded-xl overflow-hidden focus-ring"
            href={appStoreUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <img
              alt="Download on the App Store"
              className="h-12 w-auto object-contain"
              src={appStoreBadge}
            />
          </a>
          <a
            aria-label="Get it on Google Play"
            className="inline-flex items-center transition duration-200 hover:opacity-90 shadow-sm rounded-xl overflow-hidden focus-ring"
            href={playStoreUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <img
              alt="Get it on Google Play"
              className="h-12 w-auto object-contain"
              src={playStoreBadge}
            />
          </a>
        </div>

        {/* Phone Mockup overlapping behind the subsequent steps section */}
        <div
          className="w-full max-w-[320px] sm:max-w-[380px] md:max-w-[430px] mx-auto -mb-[220px] sm:-mb-[280px] md:-mb-[338px] relative z-0 pointer-events-none"
          data-purpose="mockup-container"
        >
          <div className="relative mx-auto drop-shadow-2xl">
            <img
              alt={mockupAlt}
              className="w-full h-auto object-contain block"
              src={mockupImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
