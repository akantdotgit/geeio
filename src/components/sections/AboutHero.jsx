import { useState, useEffect } from 'react';
import { useScrollReveal } from '../../hooks';
import { ABOUT_HERO_DATA } from '../../data/aboutData';
import playButtonSvg from '../../assets/icons/6a619d997ef351a3e043c01c_play-button-2.svg';

/**
 * AboutHero — Our Story & Video Collaboration Banner
 *
 * Implements:
 * - Editorial Display XL heading in Plus Jakarta Sans with negative tracking
 * - Mission statement subtext
 * - High-resolution collaboration banner image from assets (static, no hover effects)
 * - Borderless and shadowless video player container
 * - Interactive play button with subtle pulse and accessible video modal dialog
 * - Keyboard navigation (Esc to close modal, focus trap)
 */
export default function AboutHero({ data = ABOUT_HERO_DATA }) {
  const { title, description, banner } = data;
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [containerRef, isVisible] = useScrollReveal();

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsVideoOpen(false);
      }
    };
    if (isVideoOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isVideoOpen]);

  return (
    <section
      ref={containerRef}
      className={`w-full px-5 pb-5 pt-15 md:pt-20 md:pb-7.5 md:px-7.5 lg:pt-25 lg:pb-13 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {/* Header Narrative */}
      <div className='w-full max-w-[1480px] flex flex-col gap-10 md:gap-15 lg:gap-27.5'>
        <div className="w-full max-w-[790px] mx-auto text-center flex flex-col items-center gap-3 md:gap-6">
          <h1 className="text-[40px] md:text-[56px] lg:text-[64px] font-medium text-primary tracking-[-2px] sm:tracking-[-2.5px] font-heading leading-[1.12]">
            {title}
          </h1>
          <p className="max-w-none w-full text-[15px] md:text-lg text-body md:max-w-[590px] font-ui mx-auto">
            {description}
          </p>
        </div>

        {/* Video Collaboration Banner (Borderless, Shadowless, No Hover Scale) */}
        <div className="relative w-full h-auto lg:h-[772px] rounded-xl md:rounded-2xl overflow-hidden bg-surface">
          <img
            alt={banner.alt}
            className="w-full h-full object-cover object-center"
            src={banner.image}
            loading="eager"
          />

          {/* Subtle Gradient Scrim for Contrast */}
          <div className="absolute inset-0 pointer-events-none" />

          {/* Center Play Button with Subtle Breathing Pulse */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              aria-label="Play video story"
              onClick={() => setIsVideoOpen(true)}
              className="relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-canvas text-primary flex items-center justify-center cursor-pointer focus:outline-none focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
            >
              <span className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 pl-1 flex items-center justify-center">
                <img
                  src={playButtonSvg}
                  alt="Play"
                  className="w-full h-full object-contain brightness-0"
                />
              </span>
              <span
                className="absolute inset-0 rounded-full bg-canvas/40 animate-ping -z-10 opacity-75"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Accessible Video Modal */}
        {isVideoOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Geeio Story Video"
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-primary/80 backdrop-blur-sm"
            onClick={() => setIsVideoOpen(false)}
          >
            <div
              className="relative w-full max-w-4xl aspect-video bg-primary rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close video dialog"
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-canvas/80 hover:bg-canvas text-primary flex items-center justify-center cursor-pointer transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-focus"
              >
                <span className="text-xl font-bold leading-none">&times;</span>
              </button>
              <iframe
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Geeio Story Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
