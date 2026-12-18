import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';
import { BiAward, BiBookContent, BiCheckSquare, BiHeadphone, BiHourglass } from 'react-icons/bi';

import DesktopImage from './desktop.jpg';
import HeroImage from './hero.jpg';
import { OutlineSection } from './outline-section';
import WhatYoullLearnImage from './what-youll-learn.jpg';
import WhyQCImage from './why-qc.jpg';
import { AccordionFAQ } from '@/components/accordionFAQ';
import { BackgroundImage } from '@/components/backgroundImage';
import type { CareerPath } from '@/components/careerPathsSection';
import { CareerPathsSection } from '@/components/careerPathsSection';
import IEWPImage from '@/components/certifications/iewp.svg';
import LWESImage from '@/components/certifications/lwes.svg';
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
import { Overlay } from '@/components/overlay';
import { PaymentPlanSection } from '@/components/paymentPlanSection';
import type { TestimonialId } from '@/components/testimonial/data';
import { TestimonialWallSection } from '@/components/testimonialWallSection';
import { VirtualCommunitySection } from '@/components/virtualCommunitySection';
import type { CourseCode } from '@/domain/courseCode';
import { getCourseDescription } from '@/domain/courseCode';

const courseCode: CourseCode = 'eb';
const courseCodes: CourseCode[] = [ courseCode ];
const testimonialIds: TestimonialId[] = [ 'TE-0004', 'TE-0007', 'TE-0003', 'TE-0009', 'TE-0010', 'TE-0011' ];

export const metadata: Metadata = {
  title: 'Accelerate Your Business Workshop',
  description: getCourseDescription(courseCode),
  alternates: {
    canonical: '/online-event-courses/accelerate-your-business',
  },
};

const AccelerateYourBusinessPage: FC<PageProps<'/online-event-courses/accelerate-your-business'>> = () => (
  <>
    <CourseJsonLd courseCode={courseCode} showPrice />
    <GAViewItem courseCodes={courseCodes} />
    <section className="half-padding-top">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <Hero src={HeroImage} priority objectPosition="100% 0">
              <CourseType className="mb-2 mb-xl-4">Specialty Course</CourseType>
              <h1 className="mb-2 mb-xl-4">Accelerate Your Business Workshop</h1>
              <div className="row">
                <div className="col-12 col-md-10 col-lg-8 col-xl-6">
                  <p className="h5 mb-2">Market &amp; Grow Your Event Planning Business</p>
                  <p className="mb-3 mb-xl-5">QC Event School's Accelerate Your Business Workshop is a self-paced online specialization for trained event planners who want to launch or grow their business. You'll learn to build a brand, market your services online, win clients with a strong portfolio and proposals, and manage your projects and finances, then apply it all in a personal project guided by your tutor.</p>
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
      heading={<>Where the Accelerate Your Business Workshop <span className="d-xl-block text-nowrap">Can Take You</span></>}
      text="Across four parts, the workshop covers branding and promotions, your online presence, attracting your target clients, and project and financial management. Finish ready to market your services with confidence and run a more organized, profitable business."
      careerPaths={careerPaths}
    />
    <TestimonialWallSection text="More than 30,000 students and graduates have trained with QC Event School. Find out what they have to say about their courses and starting their careers." courseCodes={courseCodes} testimonialIds={testimonialIds} className="bg-light" schemaCourseId="#course" />
    <section>
      <div className="container">
        <div className="row align-items-center justify-content-center g-s">
          <div className="col-12 col-lg-6">
            <h2 className="mb-3">Here's What You'll Learn</h2>
            <p className="lead">QC's comprehensive Accelerate Your Business Workshop will show you how to turn your event planning business into a thriving success. You'll learn how to:</p>
            <ul className="mb-0">
              <li>Build a brand and gain all the knowledge you need to grow a thriving event business</li>
              <li>Use branding, social media, content marketing, search engine optimization and other advanced marketing tools</li>
              <li>Master business communications, project management and financial management, allowing you to target the aspects of business ownership you need to succeed</li>
              <li>Create a personalized development project that targets your unique business needs</li>
            </ul>
          </div>
          <div className="col-12 col-sm-10 col-md-8 col-lg-6">
            <Image src={WhatYoullLearnImage} alt="" className="img-fluid" />
          </div>
        </div>
      </div>
    </section>
    <OutlineSection />
    <CourseFitSection goodFits={goodFits} alternatives={alternatives} />
    <section className="bg-black text-white">
      <BackgroundImage src={DesktopImage} />
      <Overlay backgroundColor="rgba(0,0,0,0.5)" className="d-lg-none" />
      <div className="container">
        <div className="row justify-content-end">
          <div className="col-12 col-lg-6">
            <h2 className="h3 mb-4">Your Independent Development Project</h2>
            <p className="lead">Your business is unique, and so are your business needs. Work with a QC tutor to advance your business. Learn in-depth marketing strategies, work on building a strong portfolio, fine tune your project management practices, become more comfortable with financing and budgeting, and more. During the optional final unit of this workshop, you'll have the opportunity to hone in on the areas of your business you would most like to work on! You can ask your tutor for specific advice on your marketing strategy or website copy, or seek general advice on a tricky event plan. This is a great opportunity to learn and improve!</p>
          </div>
        </div>
      </div>
    </section>
    <VirtualCommunitySection />
    <PaymentPlanSection courseCodes={courseCodes} />
    <GoogleReviewSection courseCode={courseCode} schemaCourseId="#course" />
    <section className="bg-light">
      <div itemScope itemType="https://schema.org/FAQPage">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10">
              <h2 className="mb-5 text-center">Frequently Asked Questions</h2>
              <AccordionFAQ heading="What will QC's Accelerate Your Business course teach me?" className="mb-3">
                <p>Once you have your event planning certification, QC&apos;s Accelerate Your Business course will teach you how to build your business with the marketing, project management and communications tools you need for success. Your course materials, approved by QC&apos;s event planning experts and entrepreneurs, will tell you how to register your business, build your brand, create promotions and find your future clients.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Do I need a degree to start my own event planning business?" className="mb-3">
                <p>No! QC Event School&apos;s Accelerate Your Business course will build on your event planning courses by teaching you how to register your event planning business, write a business plan, market your services, and work with any client. QC provides a full pathway for you to progress from beginner to business owner with its online event planning and business training courses.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Can this course help me grow an existing event planning business?" className="mb-3">
                <p>Yes! If you already run an event planning business, QC&apos;s Accelerate Your Business course can help you scale it more effectively.</p>
                <p>You&apos;ll learn how to:</p>
                <ul>
                  <li>Identify new target markets</li>
                  <li>Improve client acquisition and retention</li>
                  <li>Set and adjust your pricing strategies</li>
                  <li>Streamline your workflow and client process</li>
                  <li>Optimize your marketing and branding efforts</li>
                </ul>
                <p>This course is ideal for event professionals looking to grow their revenue, expand services, or build a team. Our Student Support Team can also help you bundle this course with additional event planning certifications for a more competitive edge.</p>
              </AccordionFAQ>
            </div>
          </div>
        </div>
      </div>
    </section>
    <GetStartedSection title="Ready to Grow a Successful Event Planning Business?" text="Take the Accelerate Your Business Workshop" courseCodes={courseCodes} />
  </>
);

const glanceRows: CourseGlanceRow[] = [
  {
    icon: BiBookContent,
    label: 'Course Format',
    text: 'Online, self-paced specialty workshop',
  },
  {
    icon: BiCheckSquare,
    label: 'Prerequisites',
    text: 'A QC foundation course, or other event planning training or experience',
  },
  {
    icon: BiHourglass,
    label: 'Time to Complete',
    text: 'Most students finish in under 3 months studying part time. If you need more time, you have up to 12 months.',
  },
  {
    icon: BiAward,
    label: 'Credential',
    text: 'Certificate of completion',
  },
  {
    icon: BiHeadphone,
    label: 'Support',
    text: 'Teaching assistants available for one-on-one support, and an optional project with one-on-one guidance from a QC tutor',
  },
];

const careerPaths: CareerPath[] = [
  {
    title: 'Build a brand clients remember',
    text: 'Define your ideal clients with customer personas, build a brand that appeals to them, and plan promotions that bring in bookings.',
  },
  {
    title: 'Grow your business online',
    text: 'Improve your website, blog, and social media, use content marketing and search engine optimization, and respond professionally to negative reviews.',
  },
  {
    title: 'Win more of the clients you want',
    text: 'Create an eye-catching portfolio, communicate like a business owner, and write client proposals that close the sale.',
  },
  {
    title: 'Run your business smoothly',
    text: 'Choose project management tools, set up financial management, build budgets, and collect client payments with less hassle.',
  },
  {
    title: 'Get personal advice on your business',
    text: 'In the optional final project, work with a QC tutor on the area you need most, from marketing strategy and website copy to a tricky event plan.',
  },
];

const goodFits = [
  'Have completed a QC foundation course or already work as an event planner',
  'Are ready to launch your business and want a stronger start than a single business unit gives you',
  'Run an event business and want more clients, better marketing, or smoother operations',
  'Need to study from home, around clients and family, at your own pace',
];

const alternatives: CourseFitAlternative[] = [
  {
    certification: IEWPImage,
    question: 'Are new to event planning?',
    suggestion: <>Start with <Link href="/online-event-courses/event-and-wedding-planning">Event &amp; Wedding Planning</Link>, which includes business training</>,
  },
  {
    certification: LWESImage,
    question: 'Want to add new services rather than grow existing ones?',
    suggestion: <>Try a specialty such as <Link href="/online-event-courses/luxury-wedding-and-event-planning">Luxury Wedding &amp; Event Planning</Link> or <Link href="/online-event-courses/promotional-event-planning">Promotional Event Planning</Link></>,
  },
];

export default AccelerateYourBusinessPage;
