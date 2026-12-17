import type { Metadata } from 'next';
import { headers } from 'next/headers';
import type { FC } from 'react';

import { BottomSection } from '../bottomSection';
import { Header } from '../header';
import { CertificationSection } from './certificationSection';
import { IndustrySection } from './industrySection';
import { JoinQCSection } from './joinQCSection';
import styles from './page.module.scss';
import { ActiveCampaginForm } from '@/components/activeCampaignForm';
import DownloadIcon from '@/components/download.svg';
import { GoogleReviewSection } from '@/components/googleReviewSection';
import { HomeHeroImage } from '@/components/homeHeroImage';
import { HowYoullLearnSection } from '@/components/howYoullLearnSection';
import { PromoSection } from '@/components/promoSection';
import { StatsSection } from '@/components/statsSection';
import { SupportSection } from '@/components/supportSection';
import { getAdClick } from '@/lib/getAdClick';
import { getParam } from '@/lib/getParam';
import { getServerData } from '@/lib/getServerData';

export const metadata: Metadata = {
  title: 'Free Course Catalog',
  alternates: {
    canonical: '/free-catalog',
  },
};

const FreeCatalogPage: FC<PageProps<'/free-catalog'>> = async props => {
  const searchParams = await props.searchParams;
  const { countryCode, date } = await getServerData(props.searchParams);

  const { gclid, gbraid, wbraid, msclkid, sessionAttributes } = await getAdClick(props.searchParams);
  const utmSource = getParam(searchParams.utm_source);
  const utmMedium = getParam(searchParams.utm_medium);
  const utmCampaign = getParam(searchParams.utm_campaign);
  const utmContent = getParam(searchParams.utm_content);
  const utmTerm = getParam(searchParams.utm_term);
  const headerList = await headers();
  const referrer = headerList.get('referer');

  return (
    <div className={styles.freeCatalog}>
      <Header buttonContent={<><span className="text-light"><DownloadIcon height="14" className="me-2" style={{ position: 'relative', top: -1 }} /></span><span className="d-none d-sm-inline">Get Your Free </span>Catalog</>} />
      <section className="text-white">
        <HomeHeroImage />
        <div className="container">
          <div className="row g-0">
            <div className="col-12 col-md-7 col-lg-6 col-xl-5 order-lg-first">
              <div className={`card bg-light ${styles.card}`}>
                <div className="card-body">
                  <h1 className="h3 mb-3 text-navy">Get a Free Event &amp; Wedding Planning Course Catalog</h1>
                  <div className={styles.formWrapper}>
                    <ActiveCampaginForm
                      successLocation={`${process.env.NEXT_PUBLIC_HOST ?? 'https://www.qceventplanning.com'}/thank-you-course-catalog`}
                      requiredIds={[ 32n ]}
                      optionalIds={[ 25n ]}
                      gclid={gclid}
                      gbraid={gbraid}
                      wbraid={wbraid}
                      msclkid={msclkid}
                      sessionAttributes={sessionAttributes}
                      utmSource={utmSource}
                      utmMedium={utmMedium}
                      utmCampaign={utmCampaign}
                      utmContent={utmContent}
                      utmTerm={utmTerm}
                      placeholders
                      referrer={referrer}
                      countryCode={countryCode}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <PromoSection date={date} countryCode={countryCode} />
      <IndustrySection className="bg-light" />
      <HowYoullLearnSection graduateTitle="Event Planner" />
      <StatsSection />
      <JoinQCSection />
      <GoogleReviewSection />
      <CertificationSection />
      <SupportSection date={date} />
      <BottomSection>
        <h2 className="mb-5">Get Started with a Free Course Catalog</h2>
      </BottomSection>
    </div>
  );
};

export default FreeCatalogPage;
