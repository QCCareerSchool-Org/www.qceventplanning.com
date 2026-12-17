import type { FC } from 'react';

import CertificateIcon from './cert.svg';
import ClockIcon from './clock.svg';
import { CountUp } from './countUp';
import styles from './guarantee.module.css';
import ShieldIcon from './shield-check.svg';

const iconHeight = 24;
const intersectionOptions: IntersectionObserverInit = { threshold: 1, rootMargin: '10px' };

interface Props {
  hideBenefits?: boolean;
}

export const PaymentSectionGuarantee: FC<Props> = ({ hideBenefits }) => (
  <div className="text-center">
    {/* always keep a bottom margin: if the section's edge clips the number, it's never fully visible and the count never starts */}
    <h3 className={hideBenefits ? 'mb-3' : 'mb-5'}>Trusted by <CountUp value={30} options={intersectionOptions} />,000+ Students and Graduates</h3>
    {!hideBenefits && (
      <div className="row justify-content-center g-5">
        <div className="col-12 col-md-8 col-lg-4 text-center">
          <CertificateIcon height={iconHeight} className={`mb-3 ${styles.contactIcon}`} />
          <h2 className="h5">Certification Upon Graduation</h2>
          <p>Receive an industry-recognized certification upon completing your course, showcasing your professional skills to future clients and employers.</p>
        </div>
        <div className="col-12 col-md-8 col-lg-4 text-center">
          <ShieldIcon height={iconHeight} className={`mb-3 ${styles.contactIcon}`} />
          <h2 className="h5">100% Money-Back Guarantee</h2>
          <p>We offer a 14-day money-back guarantee. If you're not satisfied with the course, get a full refund, no questions asked.</p>
        </div>
        <div className="col-12 col-md-8 col-lg-4 text-center">
          <ClockIcon height={iconHeight} className={`mb-3 ${styles.contactIcon}`} />
          <h2 className="h5">Lifetime Access</h2>
          <p>Gain lifetime access to all course materials, ensuring you can revisit lessons and refresh your knowledge whenever you need.</p>
        </div>
      </div>
    )}
  </div>
);
