'use client';

import type { FC, PropsWithChildren } from 'react';

import { gaDownloadBrochure } from '@/lib/gtag';

interface Props {
  href: string;
}

/** A link that reports a GA4 brochure_download event when clicked */
export const DownloadLink: FC<PropsWithChildren<Props>> = ({ href, children }) => {
  const handleClick = () => {
    gaDownloadBrochure(href);
  };

  return <a href={href} onClick={handleClick}>{children}</a>;
};
