/**
 * AccordionToggleIcon.jsx
 * Reusable morphing plus-to-minus indicator for accordions and collapsible FAQ items.
 *
 * @param {Object} props
 * @param {boolean} [props.isOpen=false] - Whether the parent item is expanded.
 * @param {string} [props.className=''] - Additional classes for sizing or styling.
 */
export default function AccordionToggleIcon({ isOpen = false, className = '' }) {
  return (
    <svg
      className={`w-4 h-4 sm:w-[18px] sm:h-[18px] text-body transition-colors group-hover:text-ink shrink-0 ${className}`}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Horizontal bar (always visible) */}
      <path
        d="M3 8H13"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Vertical bar (rotates and fades out to morph + into -) */}
      <path
        d="M8 3V13"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="transition-all duration-250 ease-out"
        style={{
          transformOrigin: '8px 8px',
          transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
          opacity: isOpen ? 0 : 1,
        }}
      />
    </svg>
  );
}
