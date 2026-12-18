import type { ComponentType, FC, ReactNode, SVGProps } from 'react';
import type { IconType } from 'react-icons';
import { BiCheckCircle, BiDownArrowCircle } from 'react-icons/bi';

import styles from './index.module.scss';

export type CourseFitAlternative = ({
  /** the suggested course's certification logo */
  certification: ComponentType<SVGProps<SVGSVGElement>>;
  icon?: never;
} | {
  /** an icon for a suggestion that has no certification, shown in a circle */
  icon: IconType;
  certification?: never;
}) & {
  question: string;
  suggestion: ReactNode;
};

interface Props {
  goodFits: readonly string[];
  alternatives: readonly CourseFitAlternative[];
  className?: string;
}

export const CourseFitSection: FC<Props> = ({ goodFits, alternatives, className }) => (
  <section className={className}>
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
                    {item.certification
                      ? <item.certification aria-hidden="true" className={styles.certification} />
                      : <span className={styles.iconCircle}><item.icon aria-hidden="true" /></span>}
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
