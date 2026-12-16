import Link from 'next/link';
import type { ComponentType, FC, ReactNode, SVGProps } from 'react';
import { BiCheckCircle, BiDownArrowCircle } from 'react-icons/bi';

import styles from './index.module.scss';
import ICPPImage from '@/components/certifications/icpp.svg';
import IEDPImage from '@/components/certifications/iedp.svg';
import IWPPImage from '@/components/certifications/iwpp.svg';
import LWESImage from '@/components/certifications/lwes.svg';

interface Alternative {
  certification: ComponentType<SVGProps<SVGSVGElement>>;
  question: string;
  suggestion: ReactNode;
}

export const CourseFitSection: FC = () => (
  <section>
    <div className="container">
      <h2 className="text-center mb-5">Is This Course Right for You?</h2>
      <div className="row justify-content-center g-4 g-xl-5">
        <div className="col-12 col-md-10 col-lg-6">
          <div className={`${styles.card} card h-100`}>
            <div className="card-body">
              <BiCheckCircle aria-hidden="true" className={`${styles.icon} text-primary`} />
              <h3 className="h6 mb-4">This course is a good fit if you:</h3>
              <ul className="mb-0 ps-3">
                {goodFits.map(item => <li className="mb-3" key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
        <div className="col-12 col-md-10 col-lg-6">
          <div className={`${styles.card} card h-100`}>
            <div className="card-body">
              <BiDownArrowCircle aria-hidden="true" className={`${styles.icon} ${styles.alternativeIcon}`} />
              <h3 className="h6 mb-4">Consider a different QC course if you:</h3>
              <ul className="list-unstyled mb-0">
                {alternatives.map(item => (
                  <li className="d-flex align-items-center gap-3 mb-4" key={item.question}>
                    <item.certification aria-hidden="true" className={styles.certification} />
                    <div>
                      <p className="small mb-1">{item.question}</p>
                      <p className={`${styles.suggestion} mb-0`}>{item.suggestion}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const goodFits = [
  'Want to plan both weddings and social events for your own clients',
  'Are new to event planning, or already plan events and want to formalize your skills and gain a recognized credential',
  'Are changing careers and want a structured path into events',
  'Plan to start your own planning business',
  'Need to study from home, around a job or family, at your own pace',
];

const alternatives: Alternative[] = [
  {
    certification: IWPPImage,
    question: 'Want to plan weddings only?',
    suggestion: <>Try the <Link href="/online-event-courses/wedding-planning">Wedding Planning Course</Link></>,
  },
  {
    certification: ICPPImage,
    question: 'Want to plan conferences, launches, and business events?',
    suggestion: <>Try <Link href="/online-event-courses/corporate-event-planning">Corporate Event Planning</Link></>,
  },
  {
    certification: IEDPImage,
    question: 'Want to focus on design rather than planning?',
    suggestion: <>Try <Link href="/online-event-courses/event-decor">Event Decor</Link> or <Link href="/online-event-courses/floral-design">Floral Design</Link></>,
  },
  {
    certification: LWESImage,
    question: 'Already have foundation training and want to specialize?',
    suggestion: <>Try <Link href="/online-event-courses/luxury-wedding-and-event-planning">Luxury Wedding &amp; Event Planning</Link> or <Link href="/online-event-courses/destination-wedding-planning">Destination Wedding Planning</Link></>,
  },
];
