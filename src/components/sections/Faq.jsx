import { useId } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollReveal } from '../../hooks';
import { FAQ_ITEMS } from '../../data/faqData';
import { Accordion } from '../ui';

/**
 * Faq — Geeio FAQ Accordion Section
 *
 * Implements:
 * - 2-column layout (Headline on left, FAQ accordion on right)
 * - Smooth scroll-triggered fade reveal animation:
 *     1. Heading wrapper div fades in & gently floats into position
 *     2. FAQ wrapper div follows with a staggered fade reveal
 * - Hover-triggered expand/collapse animation via Accordion primitive (<Accordion trigger="hover" />)
 * - Accessible keyboard navigation & ARIA attributes (:focus-visible ring per AGENTS.md)
 * - Data-driven mapping over src/data/faqData.js
 *
 * @param {Object} props
 * @param {Array}  [props.items] - Array of FAQ items ({ id, question, answer })
 * @param {string|React.ReactNode} [props.title] - Optional heading override
 * @param {string} [props.className] - Optional section container className
 * @param {string|number} [props.defaultOpenId] - Optional ID of initially open item
 * @param {boolean} [props.allowMultiple=true] - Whether multiple items can be open simultaneously
 * @param {string} [props.bg] - Background variant override ('surface-alt' or default)
 */
export default function Faq({
  items = FAQ_ITEMS,
  title,
  className = '',
  defaultOpenId,
  allowMultiple = true,
  bg,
}) {
  const location = useLocation();
  const isFeaturesPage = bg === 'surface-alt' || location.pathname === '/pricing';
  const bgClass = isFeaturesPage ? 'bg-surface-alt' : 'bg-surface';

  const [containerRef, isVisible] = useScrollReveal();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={`${bgClass} py-15 px-5 md:py-20 md:px-7.5 lg:py-25 mx-3 rounded-t-xl md:rounded-t-2xl lg:rounded-t-[20px] ${className}`.trim()}>
      {/* The div just next to the section element tag */}
      <div
        ref={containerRef}
        className="flex flex-col lg:flex-row gap-12 justify-between items-start w-full max-w-[1200px] mx-auto"
      >
        {/* Heading wrapper div — Fade reveal */}
        <div
          className={`w-full lg:w-5/12 text-left transition-all duration-700 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
            }`}
        >
          <h2 id={headingId} className="font-heading text-[32px] sm:text-[40px] lg:text-[48px] font-medium text-primary tracking-[-1px] sm:tracking-[-2px] leading-[1.16] whitespace-pre-line">
            {title || (
              <>
                Questions? We’ve got answers
              </>
            )}
          </h2>
        </div>

        {/* FAQ wrapper div — Staggered fade reveal */}
        <div
          className={`w-full lg:w-7/12 transition-all duration-700 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
            }`}
        >
          <Accordion
            items={items}
            trigger="hover"
            allowMultiple={allowMultiple}
            defaultOpenId={defaultOpenId}
            className="flex flex-col space-y-0"
          />
        </div>
      </div>
    </section>
  );
}
