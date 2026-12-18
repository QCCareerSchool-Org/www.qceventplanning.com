import type { FC, ReactNode } from 'react';

import styles from './index.module.scss';

export interface CareerPath {
  title: string;
  text: string;
}

interface Props {
  heading: ReactNode;
  text: ReactNode;
  careerPaths: readonly CareerPath[];
  /** an optional note shown below the cards */
  footer?: ReactNode;
  className?: string;
}

export const CareerPathsSection: FC<Props> = ({ heading, text, careerPaths, footer, className }) => (
  <section className={className}>
    <div className="container">
      <div className="row justify-content-center text-center mb-5">
        <div className="col-12">
          <h2 className="mb-4">{heading}</h2>
        </div>
        <div className="col-12 col-lg-10 col-xl-8">
          <p className="lead mb-0">{text}</p>
        </div>
      </div>
      <div className="row justify-content-center g-4 g-xl-5">
        {careerPaths.map(item => (
          <div className="col-12 col-md-6 col-lg-4" key={item.title}>
            <div className={`${styles.card} card h-100`}>
              <div className="card-body">
                <h3 className="h6 mb-2">{item.title}</h3>
                <p className="small mb-0">{item.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {footer && <p className="text-center mt-5 mb-0">{footer}</p>}
    </div>
  </section>
);
