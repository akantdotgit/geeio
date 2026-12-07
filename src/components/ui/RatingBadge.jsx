import ratingStarSvg from '../../assets/icons/6a64f2356c56029a5984a5f6_rating.svg';
import { HERO_SOCIAL_PROOF } from '../../data/testimonialsData';

/**
 * RatingBadge — Trust rating badge with 5 star icons and reviews count
 *
 * @param {Object} props
 * @param {Object} [props.data=HERO_SOCIAL_PROOF] - Rating data object
 * @param {number} [props.stars=5] - Number of stars to display
 * @param {string} [props.text] - Custom label override
 * @param {string} [props.className] - Additional wrapper classes
 * @param {string} [props.starClassName] - Additional star icon classes
 * @param {string} [props.textClassName] - Additional text classes
 */
export default function RatingBadge({
  data = HERO_SOCIAL_PROOF,
  stars = data?.stars || 5,
  text,
  className = 'inline-flex items-center gap-2 px-2.5 py-1 rounded-2xl md:rounded-[40px] bg-[#e4eede] mb-6 select-none max-w-[90%]',
  starClassName = 'w-auto h-auto object-cover',
  textClassName = 'font-ui text-[14px] font-medium text-accent truncate',
}) {
  const starIcon = data?.starIcon || ratingStarSvg;
  const label =
    text ||
    (data?.rating && data?.reviewsCount
      ? `Rated ${data.rating} from ${data.reviewsCount}`
      : data?.ratingText || 'Rated 4.9/5 from 900+ Reviews');

  return (
    <div className={className}>
      <div className="flex items-center gap-0.5 text-accent shrink-0" aria-hidden="true">
        {[...Array(stars)].map((_, i) => (
          <img
            key={i}
            src={starIcon}
            alt=""
            className={starClassName}
          />
        ))}
      </div>
      <span className={textClassName}>{label}</span>
    </div>
  );
}
