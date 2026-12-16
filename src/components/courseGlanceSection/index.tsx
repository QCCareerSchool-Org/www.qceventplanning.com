import type { StaticImageData } from 'next/image';
import Image from 'next/image';
import type { FC, ReactNode } from 'react';
import { useId } from 'react';
import type { IconType } from 'react-icons';

import styles from './index.module.scss';

export interface CourseGlanceRow {
  icon: IconType;
  label: string;
  text: ReactNode;
}

interface Props {
  image: StaticImageData;
  rows: readonly CourseGlanceRow[];
  heading?: string;
  className?: string;
  /** the `@id` of the page's Course structured data, e.g. "#course" */
  schemaCourseId?: string;
}

export const CourseGlanceSection: FC<Props> = ({ image, rows, heading = 'The Course at a Glance', className, schemaCourseId }) => {
  const headingId = useId();

  return (
    <section className={className}>
      <div className="container">
        <div className="row align-items-center justify-content-center g-s">
          <div className="col-12 col-lg-6" itemScope itemType="https://schema.org/Table">
            {schemaCourseId && <link itemProp="about" href={schemaCourseId} />}
            <h2 id={headingId} className="h4 mb-4" itemProp="name">{heading}</h2>
            <div className={styles.tableWrapper}>
              <table className={`${styles.table} table mb-0`} aria-labelledby={headingId}>
                <tbody>
                  {rows.map(row => (
                    <tr key={row.label}>
                      <th scope="row">
                        <div className="d-flex">
                          <row.icon aria-hidden="true" className={styles.icon} />
                          {row.label}
                        </div>
                      </th>
                      <td>{row.text}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 order-lg-first text-center">
            <Image src={image} alt="" className={`${styles.image} img-fluid`} sizes="(min-width: 992px) 50vw, 100vw" />
          </div>
        </div>
      </div>
    </section>
  );
};
