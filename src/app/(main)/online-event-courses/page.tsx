import type { Metadata } from 'next';
import type { FC } from 'react';
import type { Course, EducationalOrganization, ItemList, WithContext } from 'schema-dts';

import { OnlineCourseSection } from './onlineCourseSection';
import { GetStartedSection } from '@/components/getStartedSection';
import { GoogleReviewSection } from '@/components/googleReviewSection';
import { ILEASection } from '@/components/ileaSection';
import type { CourseCode } from '@/domain/courseCode';
import { courseCodes, getCourseCertification, getCourseDescription, getCourseName, getCourseUrl } from '@/domain/courseCode';
import { getServerData } from '@/lib/getServerData';
import type { GAItemList } from '@/lib/gtag';

export const metadata: Metadata = {
  title: 'Online Event Courses',
  alternates: {
    canonical: '/online-event-courses',
  },
};

const itemList: GAItemList = { item_list_id: 'online_courses', item_list_name: 'Online Courses' }; // eslint-disable-line camelcase

const CoursesPage: FC<PageProps<'/online-event-courses'>> = async ({ searchParams }) => {
  const { countryCode, provinceCode } = await getServerData(searchParams);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(providerJsonLD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListjsonLD) }} />
      <OnlineCourseSection countryCode={countryCode} provinceCode={provinceCode} itemList={itemList} />
      <ILEASection />
      <GoogleReviewSection className="bg-light" />
      <GetStartedSection title="Get Started Today" text="Enroll Online and Start on Your Path to Becoming a Certified Event Planner" />
    </>
  );
};

const getCourseSchema = (c: CourseCode): Course => {
  const courseCertificate = getCourseCertification(c);
  return {
    '@type': 'Course',
    'url': getCourseUrl(c),
    'name': getCourseName(c),
    'description': getCourseDescription(c),
    'educationalCredentialAwarded': courseCertificate ? {
      '@type': 'EducationalOccupationalCredential',
      'name': courseCertificate,
    } : undefined,
    'provider': {
      '@id': '#provider',
    },
  };
};

const providerJsonLD: WithContext<EducationalOrganization> = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  '@id': '#provider',
  'name': 'QC Event School',
  'sameAs': [
    'https://www.linkedin.com/company/qc-career-school',
    'https://www.facebook.com/QCEventPlanning',
    'https://www.instagram.com/qceventschool',
    'https://www.youtube.com/@QCEvent',
  ],
};

const itemListjsonLD: WithContext<ItemList> = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  'itemListElement': courseCodes.map((c, i) => ({
    '@type': 'ListItem',
    'position': i + 1,
    'item': getCourseSchema(c),
  })),
};

export default CoursesPage;
