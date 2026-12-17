import type { FC, PropsWithChildren } from 'react';

import type { TestimonialId } from '../testimonial/data';
import { Testimonial } from '@/components/testimonial';
import type { CourseCode } from '@/domain/courseCode';

type HeaderSize = 1 | 2 | 3 | 4 | 5 | 6;

interface Props {
  h?: HeaderSize;
  courseCodes?: CourseCode[];
  testimonialIds: TestimonialId[];
  className?: string;
  hideHeading?: boolean;
  /** the text shown under the heading */
  text?: string;
  schemaCourseId?: string;
}

const defaultText = 'We\'ve helped 30,000+ students and graduates start their own successful event and wedding planning businesses!';

export const TestimonialWallSection: FC<PropsWithChildren<Props>> = ({ h, courseCodes, testimonialIds, className, hideHeading, text = defaultText, schemaCourseId, children }) => (
  <section className={className}>
    <div className="container">
      {!hideHeading && (
        <div className="row justify-content-center">
          <div className="col-12 col-lg-9 col-xl-8 col-xxl-7 text-lg-center">
            <h2 className={`mb-4 ${headerClass(h)}`}>Hear From Students and Grads</h2>
            <p className="lead mb-5">{text}</p>
          </div>
        </div>
      )}
      <div className="row justify-content-center g-5">
        {testimonialIds.map(id => (
          <div key={id} className="col-12 col-sm-8 col-lg-4">
            <Testimonial id={id} courseCodes={courseCodes} schemaCourseId={schemaCourseId} />
          </div>
        ))}
      </div>
      {children}
    </div>
  </section>
);

const headerClass = (h?: HeaderSize): string => (typeof h === 'undefined' ? '' : `h${h}`);
