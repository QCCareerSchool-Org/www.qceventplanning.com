import type { FC } from 'react';
import type { IconType } from 'react-icons';

export interface TuitionInclusion {
  icon: IconType;
  title: string;
  text: string;
}

interface Props {
  inclusions: readonly TuitionInclusion[];
  className?: string;
}

export const TuitionIncludesSection: FC<Props> = ({ inclusions, className }) => (
  <section className={className}>
    <div className="container">
      <h2 className="text-center mb-5">What's Included in Your Tuition?</h2>
      <div className="row justify-content-center g-5">
        {inclusions.map(item => (
          <div className="col-12 col-sm-10 col-md-6 col-lg-4 text-center" key={item.title}>
            <item.icon aria-hidden="true" size={32} className="opacity-50 mb-3" />
            <h3 className="h5 mb-3">{item.title}</h3>
            <p className="mb-0">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
