import HowItWorks from './HowItWorks';
import { DOWNLOADS_HOW_IT_WORKS_DATA } from '../../data/howItWorksData';

/**
 * DownloadsSteps — 3-step walkthrough section on Downloads page
 * Reuses our unified HowItWorks section component with variant="downloads".
 */
export default function DownloadsSteps({
  data = DOWNLOADS_HOW_IT_WORKS_DATA,
  className = '',
}) {
  return <HowItWorks variant="downloads" data={data} className={className} />;
}
