import type { StaticImageData } from 'next/image';
import Image from 'next/image';
import Link from 'next/link';
import type { ComponentProps, FC, JSX } from 'react';

import ChevronIcon from './chevron-right.svg';
import styles from './index.module.scss';
import { SelectItemAnchor, SelectItemLink } from './selectItemLink';
import type { GAItemList, GAListItem } from '@/lib/gtag';

interface Props {
  type: 'foundation' | 'specialty';
  name: string | JSX.Element;
  description: string | string[];
  href: string;
  backgroundSrc: StaticImageData;
  certification: JSX.Element;
  message?: string;
  buttons?: 'course' | 'courseSmall' | 'courseAndTuition' | 'enroll' | 'none';
  /** When set, clicking the card's links reports a GA4 select_item event */
  selection?: Selection;
}

export interface Selection {
  itemList: GAItemList;
  item: GAListItem;
}

const CardLink: FC<ComponentProps<typeof Link> & { selection?: Selection }> = ({ selection, ...props }) => (selection
  ? <SelectItemLink {...props} itemList={selection.itemList} item={selection.item} />
  : <Link {...props} />
);

const CardAnchor: FC<ComponentProps<'a'> & { selection?: Selection }> = ({ selection, ...props }) => (selection
  ? <SelectItemAnchor {...props} itemList={selection.itemList} item={selection.item} />
  : <a {...props} />
);

export const CourseCard: FC<Props> = ({ type, name, description, href, backgroundSrc, certification, message, buttons = 'courseAndTuition', selection }) => {
  const descriptions = Array.isArray(description) ? description : [ description ];

  return (
    <div className={`${styles.courseCard} card`}>
      <div className={styles.imageWrapper}>
        <Image src={backgroundSrc} className="card-img-top" style={{ height: 'auto' }} alt="" />
        <div className={styles.certification}>
          {certification}
        </div>
        {message && <div className={styles.message}>{message}</div>}
      </div>
      <div className={`${styles.courseCardBody} card-body`}>
        <div>
          <div className={styles.type}>{type === 'foundation' ? 'Foundation Course' : 'Specialty Course'}</div>
          <h2 className="h4">{name}</h2>
          {descriptions.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        {(buttons === 'courseAndTuition' || buttons === 'course') && (
          <div className="d-flex flex-column flex-sm-row">
            <CardLink selection={selection} href={href} className="btn btn-lg btn-outline-medium mb-2 mb-sm-0" style={{ whiteSpace: 'nowrap' }}>Learn More</CardLink>
            {/* next/link doesn't scroll to the anchor */}
            {buttons === 'courseAndTuition' && (
              <CardAnchor selection={selection} href={`${href}#paymentPlans`} className="btn btn-lg btn-none" style={{ whiteSpace: 'nowrap' }}>See Tuition<span className="ms-3"><ChevronIcon /></span></CardAnchor>
            )}
          </div>
        )}
        {buttons === 'enroll' && (
          <div className="d-flex flex-column flex-sm-row">
            <CardLink selection={selection} href={href} className="btn btn-lg btn-outline-medium mb-2 mb-sm-0" style={{ whiteSpace: 'nowrap' }}>Enroll Now</CardLink>
          </div>
        )}
        {buttons === 'courseSmall' && (
          <div className="d-flex flex-column flex-sm-row">
            <CardLink selection={selection} href={href} className={styles.textLink}>Learn More &gt;</CardLink>
          </div>
        )}
      </div>
    </div>
  );
};
