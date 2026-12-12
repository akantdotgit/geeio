import { useState, useId } from 'react';
import { useMediaQuery } from '../../hooks';
import AccordionToggleIcon from './AccordionToggleIcon';

/**
 * src/components/ui/Accordion.jsx
 *
 * Reusable Accordion with identical grid-template-rows expand/collapse animation:
 *   - Smooth grid-template-rows animation (0fr <-> 1fr)
 *   - High-precision vector SVG plus-to-minus morphing icon with 90° rotation and opacity transition
 *   - Desktop (>=1024px with hover): supports 'click' or 'hover' interaction
 *   - Mobile/Tablet (<1024px or touch): automatically uses single-open click-to-toggle
 *   - Accessible keyboard controls & ARIA attributes (:focus-visible ring per AGENTS.md)
 *   - Geeio design tokens from AGENTS.md (font-heading, primary, surface, body, focus ring)
 *
 * @param {Object} props
 * @param {Array<{id?: string|number, question?: string, title?: string, answer?: string, content?: string}>} props.items
 * @param {'click'|'hover'} [props.trigger='click'] - Desktop interaction mode ('click' or 'hover')
 * @param {boolean} [props.allowMultiple=true] - Whether multiple items can be opened simultaneously on desktop
 * @param {string|number} [props.defaultOpenId] - Initially opened item ID
 * @param {string} [props.className] - Container wrapper className
 * @param {string} [props.itemClassName] - Optional class override for individual accordion items
 */
export default function Accordion({
  items = [],
  trigger = 'click',
  allowMultiple = true,
  defaultOpenId,
  className = '',
  itemClassName = '',
}) {
  const accordionId = useId();
  const isTapDevice = useMediaQuery('(max-width: 1023px), (hover: none)');
  const isHover = trigger === 'hover' && !isTapDevice;
  const effectiveAllowMultiple = isTapDevice ? false : allowMultiple;

  const [openIds, setOpenIds] = useState(() => {
    const initial = new Set();
    if (defaultOpenId !== undefined && defaultOpenId !== null) {
      initial.add(defaultOpenId);
    }
    return initial;
  });

  const openItem = (id) => {
    setOpenIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(effectiveAllowMultiple ? prev : []);
      next.add(id);
      return next;
    });
  };

  const closeItem = (id) => {
    setOpenIds((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(effectiveAllowMultiple ? prev : []);
      if (prev.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  if (!items || items.length === 0) return null;

  const baseHeaderClass =
    'w-full flex items-center justify-between text-left cursor-pointer font-heading font-medium text-[16px] md:text-[18px] text-primary focus:outline-none focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2 rounded-lg';

  return (
    <div className={`space-y-4 ${className}`.trim()}>
      {items.map((item, index) => {
        const itemId = item.id !== undefined ? item.id : `faq-${index}`;
        const questionId = `${accordionId}-question-${itemId}`;
        const answerId = `${accordionId}-answer-${itemId}`;
        const questionText = item.question || item.title || '';
        const answerText = item.answer || item.content || '';
        const isOpen = openIds.has(itemId);

        const itemBg = itemClassName || 'bg-canvas';
        const headerContent = (
          <>
            <span>{questionText}</span>

            {/* Consistent Vector SVG Plus-to-Minus morphing icon */}
            <span
              className="flex items-center justify-center w-5 h-5 shrink-0 ml-3 sm:ml-4 text-body group-hover:text-primary transition-colors duration-200"
              aria-hidden="true"
            >
              <AccordionToggleIcon isOpen={isOpen} />
            </span>
          </>
        );

        return (
          <div
            key={itemId}
            onMouseEnter={isHover ? () => openItem(itemId) : undefined}
            onMouseLeave={isHover ? () => closeItem(itemId) : undefined}
            className={`group ${itemBg} rounded-xl sm:rounded-2xl md:rounded-[20px] px-5 py-4 sm:py-6 transition-all select-none w-full ${
              isHover ? 'cursor-pointer' : ''
            }`.trim()}
          >
            {isHover ? (
              <div
                id={questionId}
                tabIndex={0}
                aria-controls={answerId}
                onFocus={(e) => {
                  // Only expand on keyboard focus-visible, not on mouse click
                  if (e.currentTarget.matches?.(':focus-visible')) {
                    openItem(itemId);
                  }
                }}
                onBlur={() => closeItem(itemId)}
                className={baseHeaderClass}
              >
                {headerContent}
              </div>
            ) : (
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                id={questionId}
                onClick={() => toggleItem(itemId)}
                className={baseHeaderClass}
              >
                {headerContent}
              </button>
            )}

            {/* Collapsible content with smooth grid-template-rows animation */}
            <div
              id={answerId}
              role="region"
              aria-labelledby={questionId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen
                  ? '[grid-template-rows:1fr] opacity-100'
                  : '[grid-template-rows:0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="pt-3 sm:pt-4 font-heading text-xs sm:text-[14px] text-body leading-relaxed font-normal">
                  {answerText}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export { Accordion, Accordion as Faq };
