import MovingTickerTrack from './MovingTickerTrack';
import { HERO_TICKER_CARDS, HERO_PHONE_MOCKUP } from '../../data/heroTickerData';

/**
 * HeroCardTicker — Hero Card Ticker Behind Center Smartphone Mockup
 *
 * Implements:
 * - Moving ticker track with continuous infinite loop behind phone mockup
 * - Centered high-resolution smartphone app preview layered directly over moving cards
 * - Data-driven with default fallback to HERO_TICKER_CARDS and HERO_PHONE_MOCKUP
 *
 * @param {Object} props
 * @param {Array} [props.cards] - Array of cards for the ticker track
 * @param {Object} [props.mockup] - Smartphone mockup image { src, alt }
 * @param {number} [props.repeat=2] - Repeat count for seamless infinite ticker loop
 * @param {string} [props.className] - Additional class name for the wrapper
 * @param {string} [props.mockupClassName] - Additional class name for the phone mockup container
 */
export default function HeroCardTicker({
  cards = HERO_TICKER_CARDS,
  mockup = HERO_PHONE_MOCKUP,
  repeat = 2,
  className = '',
  mockupClassName = '',
}) {
  return (
    <div
      className={`relative w-full overflow-hidden flex items-center justify-center ${className}`.trim()}
    >
      {/* Moving Ticker Track (behind phone) */}
      <MovingTickerTrack
        cards={cards}
        repeat={repeat}
      />

      {/* Smartphone Mockup in Foreground */}
      <div
        className={`relative z-20 pointer-events-none w-full max-w-[240px] md:max-w-[360px] mx-auto shrink-0 top-4.5 md:top-4.75 ${mockupClassName}`.trim()}
      >
        <img
          alt={mockup.alt || 'Geeio App Interface'}
          className="w-full h-auto pointer-events-auto"
          src={mockup.src}
          loading="eager"
        />
      </div>
    </div>
  );
}
