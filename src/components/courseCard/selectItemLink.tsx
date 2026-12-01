'use client';

import Link from 'next/link';
import type { ComponentProps, FC } from 'react';

import type { GAItemList, GAListItem } from '@/lib/gtag';
import { gaSelectItem } from '@/lib/gtag';

interface SelectionProps {
  itemList: GAItemList;
  item: GAListItem;
}

/** A link that reports a GA4 select_item event when clicked */
export const SelectItemLink: FC<ComponentProps<typeof Link> & SelectionProps> = ({ itemList, item, onClick, ...props }) => {
  const handleClick: ComponentProps<typeof Link>['onClick'] = e => {
    gaSelectItem(itemList, item);
    onClick?.(e);
  };

  return <Link {...props} onClick={handleClick} />;
};

/** A plain anchor that reports a GA4 select_item event when clicked (for hash links, which next/link doesn't scroll to) */
export const SelectItemAnchor: FC<ComponentProps<'a'> & SelectionProps> = ({ itemList, item, onClick, ...props }) => {
  const handleClick: ComponentProps<'a'>['onClick'] = e => {
    gaSelectItem(itemList, item);
    onClick?.(e);
  };

  return <a {...props} onClick={handleClick} />;
};
