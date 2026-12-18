import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';
import { BiAward, BiBookContent, BiCheckSquare, BiHeadphone, BiHourglass, BiPackage } from 'react-icons/bi';

import CertificationBackgroundImage from './cert-bg.jpg';
import HeroImage from './hero.jpg';
import { OutlineSection } from './outline-section';
import PlaceSettingImage from './place-setting.jpg';
import WhatYoullLearnImage from './what-youll-learn.jpg';
import WhyQCImage from './why-qc.jpg';
import { AccordionFAQ } from '@/components/accordionFAQ';
import { AislePlannerSection } from '@/components/aislePlannerSection';
import { BackgroundImage } from '@/components/backgroundImage';
import type { CareerPath } from '@/components/careerPathsSection';
import { CareerPathsSection } from '@/components/careerPathsSection';
import IEDPImage from '@/components/certifications/iedp.svg';
import IEWPImage from '@/components/certifications/iewp.svg';
import IFDPImage from '@/components/certifications/ifdp.svg';
import type { CourseFitAlternative } from '@/components/courseFitSection';
import { CourseFitSection } from '@/components/courseFitSection';
import type { CourseGlanceRow } from '@/components/courseGlanceSection';
import { CourseGlanceSection } from '@/components/courseGlanceSection';
import { CourseType } from '@/components/courseType';
import { GAViewItem } from '@/components/gaViewItem';
import { GetStartedSection } from '@/components/getStartedSection';
import { GoogleReviewSection } from '@/components/googleReviewSection';
import { Hero } from '@/components/hero';
import { HeroButtons } from '@/components/hero/heroButtons';
import { CourseJsonLd } from '@/components/jsonLd/course';
import { PaymentPlanSection } from '@/components/paymentPlanSection';
import { SAFPartnerSection } from '@/components/safPartnerSection';
import type { TestimonialId } from '@/components/testimonial/data';
import { TestimonialWallSection } from '@/components/testimonialWallSection';
import { DarcieGarcia } from '@/components/tutorImages/darcieGarcia';
import { ReneeTucci } from '@/components/tutorImages/reneeTucci';
import { VirtualCommunitySection } from '@/components/virtualCommunitySection';
import type { CourseCode } from '@/domain/courseCode';
import { getCourseDescription } from '@/domain/courseCode';
import { getServerData } from '@/lib/getServerData';

const courseCode: CourseCode = 'fd';
const courseCodes: CourseCode[] = [ courseCode ];
const testimonialIds: TestimonialId[] = [ 'TE-0008', 'TE-0018', 'TE-0016', 'TE-0015', 'TE-0014', 'TE-0012' ];

export const metadata: Metadata = {
  title: 'Floral Design Course',
  description: getCourseDescription(courseCode),
  alternates: {
    canonical: '/online-event-courses/floral-design',
  },
};

const FloralDesignPage: FC<PageProps<'/online-event-courses/floral-design'>> = async props => {
  const { countryCode } = await getServerData(props.searchParams);

  return (
    <>
      <CourseJsonLd courseCode={courseCode} showPrice />
      <GAViewItem courseCodes={courseCodes} />
      <section className="half-padding-top">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12">
              <Hero src={HeroImage} priority objectPosition="100% 0">
                <CourseType className="mb-2 mb-xl-4">Foundation Course</CourseType>
                <h1 className="mb-2 mb-xl-4">Floral Design Course</h1>
                <div className="row">
                  <div className="col-12 col-md-10 col-lg-8 col-xl-6">
                    <p className="h5 mb-2">Become a Certified Floral Designer</p>
                    <p className="mb-3 mb-xl-5">QC Event School's Floral Design course is a self-paced online certification for beginners and event professionals. You'll learn to design arrangements, bouquets, and event florals, then start your own floral business, work in a flower shop, or add florals to your event services.</p>
                  </div>
                </div>
                <div className="d-flex justify-content-center justify-content-md-start">
                  <HeroButtons courseCodes={courseCodes} />
                </div>
              </Hero>
            </div>
          </div>
        </div>
      </section>
      <CourseGlanceSection className="bg-light" image={WhyQCImage} rows={glanceRows} schemaCourseId="#course" />
      <CareerPathsSection
        heading={<>Where the Floral Design Course <span className="d-xl-block text-nowrap">Can Take You</span></>}
        text="QC's Floral Design course is created in partnership with QC Design School. Across six parts, the course covers flower selection and care, design principles and mechanics, decorative arrangements, flowers to wear and carry, advanced event designs, and running a floral business. Graduate ready to start your own floral business, work in a flower shop, or add florals to your event services."
        careerPaths={careerPaths}
      />
      {countryCode !== 'CA' && <SAFPartnerSection />}
      <TestimonialWallSection text="More than 30,000 students and graduates have trained with QC Event School. Find out what they have to say about their courses and starting their careers." courseCodes={courseCodes} testimonialIds={testimonialIds} className="bg-light" schemaCourseId="#course" />
      <section>
        <div className="container">
          <div className="row align-items-center justify-content-center g-s">
            <div className="col-12 col-lg-6">
              <h2 className="mb-3">Here's What You'll Learn</h2>
              <p className="lead">QC's comprehensive floral design course will show you how to turn your clients' wildest dreams into a breathtaking reality. You'll learn how to:</p>
              <ul className="mb-0">
                <li>Plan and arrange beautiful floral designs for any occasion</li>
                <li>Choose and care for flowers to ensure long-lasting and fresh designs</li>
                <li>Work within a budget to design arrangements that truly wow your clients</li>
                <li>Work efficiently to increase productivity and improve your bottom line</li>
                <li>Build a brand and market your floral design business to attract clients</li>
              </ul>
            </div>
            <div className="col-12 col-sm-10 col-md-8 col-lg-6">
              <Image src={WhatYoullLearnImage} alt="" className="img-fluid" />
            </div>
          </div>
        </div>
      </section>
      <section className="text-white">
        <BackgroundImage src={CertificationBackgroundImage} />
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-lg-8 col-xxl-6 text-center">
              <IFDPImage height="166" className="mb-3" title="International Floral Design Professional certification logo" />
              <h2 className="text-white mb-3">QC's Floral Design Certification</h2>
              <p className="mb-3">Once you graduate from your online Floral Design course, you'll receive the International Floral Design Professional (IFDP™) certification. Your training and certification will cement your credibility as an industry professional and give you an advantage over other floral designers in your local industry.</p>
              <p className="mb-0 small gold">International Floral Design Professional (IFDP)</p>
            </div>
          </div>
        </div>
      </section>
      <OutlineSection />
      <CourseFitSection goodFits={goodFits} alternatives={alternatives} />
      <section id="instructors" className="bg-light">
        <div className="container">
          <div className="row g-s">
            <div className="d-none d-lg-block col-lg-6">
              <Image src={PlaceSettingImage} alt="" className="img-fluid" sizes="50vw" />
            </div>
            <div className="col-12 col-lg-6">
              <p className="mb-3 fst-italic">An International Team of Instructors</p>
              <h2 className="h3 mb-3">Meet the Floral Designers Behind This Course</h2>
              <p className="mb-5">This course was developed with leading floral designers, and your assignments are reviewed by a tutor who is a working floral designer.</p>
              <div className="row g-5">
                <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                  <div className="mb-3">
                    <ReneeTucci />
                  </div>
                  <h3 className="h6 mb-1">Renee Tucci, AIFD, PFCI, AAF</h3>
                  <p className="small fst-italic mb-3">Course Expert</p>
                  <p className="small mb-0">Renee is an international floral educator, the author of Framing Floral Techniques, and an exhibitor at the Philadelphia Flower Show for more than 16 years. She leads the course's step-by-step design tutorials.</p>
                </div>
                <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                  <div className="mb-3">
                    <DarcieGarcia />
                  </div>
                  <h3 className="h6 mb-1">Darcie Garcia, AIFD, CFD</h3>
                  <p className="small fst-italic mb-3">Tutor</p>
                  <p className="small mb-0">Darcie has more than three decades in floral design, including serving on the White House State Dinner floral team, and founded The Florapist in North Carolina.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <VirtualCommunitySection />
      <PaymentPlanSection courseCodes={courseCodes} />
      <AislePlannerSection />
      <GoogleReviewSection courseCode={courseCode} schemaCourseId="#course" />
      <section className="bg-light">
        <div itemScope itemType="https://schema.org/FAQPage">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 col-lg-10">
                <h2 className="mb-5 text-center">Frequently Asked Questions</h2>
                <AccordionFAQ heading="How much does a floral designer typically earn?" className="mb-3">
                  <p>According to ZipRecruiter, the average floral designer salary is over $37,000 per year. Your earnings could vary depending on several factors such as your location, level of experience, and whether you work for yourself or in a floral chain or an independent shop. You can increase your income and professional opportunities by enrolling in a floral design course that provides hands-on training and business education. QC Event School&apos;s online Floral Design certification program prepares you with both creative and entrepreneurial skills to help you succeed faster in the industry.</p>
                </AccordionFAQ>
                <AccordionFAQ heading="Do I need a degree or diploma to become a floral designer?" className="mb-3">
                  <p>You don&apos;t need a license or degree to work as a florist or floral designer. QC&apos;s Floral Design course will teach you how to become a floral designer by providing you with personalized feedback and advice from our top industry experts and providing you with business training to help you launch your career. When you graduate from QC Event School&apos;s Floral Design course, you will receive a certification and be able to use the designation of International Floral Design Professional (IFDP™). This prestigious certification showcases your skills and credibility for your clients and colleagues in the floral design industry.</p>
                </AccordionFAQ>
                <AccordionFAQ heading="How long does it take to become a floral designer?" className="mb-3">
                  <p>You can become a floral designer and start booking clients in 3 to 6 months! When you take QC&apos;s Floral Design course, you can work at your own pace and according to your own schedule. You&apos;ll have a full year to complete your training, giving you the flexibility to study around your personal schedule.</p>
                </AccordionFAQ>
                <AccordionFAQ heading="Can I start my own floral design or florist shop after graduating?" className="mb-3">
                  <p>Yes, absolutely! QC Event School&apos;s Floral Design course includes an optional business training unit that walks you through the process of launching your own floral design business or florist shop. You&apos;ll learn how to:</p>
                  <ul>
                    <li>Register your floral business</li>
                    <li>Create a professional business plan</li>
                    <li>Price and package your floral services</li>
                    <li>Market your business both online and offline</li>
                    <li>Build relationships with vendors and clients</li>
                  </ul>
                  <p>With your IFDP certification and business training, you&apos;ll be ready to start offering services such as custom floral arrangements for weddings, events, retail, or everyday occasions.</p>
                </AccordionFAQ>
              </div>
            </div>
          </div>
        </div>
      </section>
      <GetStartedSection title="Ready to Start Your Dream Career?" text="Become a Professionally Certified Floral Designer" courseCodes={courseCodes} />
    </>
  );
};

const glanceRows: CourseGlanceRow[] = [
  {
    icon: BiBookContent,
    label: 'Course Format',
    text: 'Online, self-paced',
  },
  {
    icon: BiCheckSquare,
    label: 'Prerequisites',
    text: 'None. Designed for beginners and professionals looking to advance their skills.',
  },
  {
    icon: BiHourglass,
    label: 'Time to Complete',
    text: 'Most students finish in 3 to 6 months studying part time. If you need more time, you have up to 12 months.',
  },
  {
    icon: BiAward,
    label: 'Credential',
    text: 'International Floral Design Professional (IFDP™) certification; ILEA approved.',
  },
  {
    icon: BiHeadphone,
    label: 'Support',
    text: 'Personal tutor feedback on every assignment; teaching assistants available for one-on-one support.',
  },
  {
    icon: BiPackage,
    label: 'Supplies Needed',
    text: 'Flowers, floral wire, floral tape, floral foam, vase, accessories',
  },
];

const careerPaths: CareerPath[] = [
  {
    title: 'Design arrangements for any occasion',
    text: 'Create vase designs, foam and wire arrangements, and sprays using the principles and elements of design, from a single centerpiece to a full order.',
  },
  {
    title: 'Create wedding and event florals',
    text: 'Make bouquets, boutonnieres, corsages, garlands, wreaths, large arrangements, and aisle decor that match each client\'s event.',
  },
  {
    title: 'Keep every design fresh',
    text: 'Learn plant anatomy, flower care, and processing, so your arrangements last, including designs that can\'t be kept in water.',
  },
  {
    title: 'Launch your floral business',
    text: 'Open a shop, specialize in event florals, or freelance, with training in buying wholesale, managing inventory, marketing, and sales.',
  },
  {
    title: 'Learn from expert floral designers',
    text: 'Follow video tutorials from AIFD-accredited designer Renee Tucci, and get personalized feedback from your tutor, AIFD designer Darcie Garcia.',
  },
];

const goodFits = [
  'Want to design florals for weddings, events, and everyday occasions',
  'Plan events and want to add floral design to your services',
  'Want to open a flower shop, freelance, or work for an experienced floral designer',
  'Are new to floral design, or already arrange flowers and want a recognized credential',
  'Need to study from home, around a job or family, at your own pace',
];

const alternatives: CourseFitAlternative[] = [
  {
    certification: IEDPImage,
    question: 'Want to design an event\'s full look, including lighting, color, and decor?',
    suggestion: <>Add <Link href="/online-event-courses/event-decor">Event Decor</Link></>,
  },
  {
    certification: IEWPImage,
    question: 'Want to plan weddings and events, not just design them?',
    suggestion: <>Try <Link href="/online-event-courses/event-and-wedding-planning">Event &amp; Wedding Planning</Link></>,
  },
];

export default FloralDesignPage;
