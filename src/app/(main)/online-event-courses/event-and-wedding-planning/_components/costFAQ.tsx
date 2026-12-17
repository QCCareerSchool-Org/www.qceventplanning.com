import type { FC } from 'react';

import { AccordionFAQ } from '@/components/accordionFAQ';
import { withSuspense } from '@/components/withSuspense';
import type { CourseCode } from '@/domain/courseCode';
import { fetchPrice } from '@/lib/fetchPrice';
import { formatPrice } from '@/lib/formatPrice';
import { getServerData } from '@/lib/getServerData';

interface Props {
  courseCodes: CourseCode[];
  className?: string;
}

/** Uses the same live prices as PaymentPlanSection so that the two always agree */
const CostFAQBase: FC<Props> = async ({ courseCodes, className }) => {
  const { countryCode, provinceCode } = await getServerData();
  const price = await fetchPrice(courseCodes, countryCode, provinceCode, undefined, undefined, process.env.FIREWALL_BYPASS_SECRET);
  if (!price.success) {
    return null;
  }

  const { currency, plans: { full, part } } = price.value;

  return (
    <AccordionFAQ heading="How much does the course cost?" className={className}>
      <p>{`Tuition is ${currency.symbol}${formatPrice(full.total)} when you pay in full, or ${currency.symbol}${formatPrice(part.total)} on a ${part.installments}-month installment plan, starting with a ${currency.symbol}${formatPrice(part.deposit)} deposit.`}</p>
    </AccordionFAQ>
  );
};

export const CostFAQ = withSuspense(CostFAQBase);
