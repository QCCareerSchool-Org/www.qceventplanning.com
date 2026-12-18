import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';
import { BiAward, BiBookContent, BiCheckSquare, BiHeadphone, BiHourglass } from 'react-icons/bi';

import CertificationBackgroundImage from './cert-bg.jpg';
import HeroImage from './hero.jpg';
import { OutlineSection } from './outline-section';
import PlaceSettingImage from './place-setting.jpg';
import WhatYoullLearnImage from './what-youll-learn.jpg';
import WhyQCImage from './why-qc.jpg';
import { AccordionFAQ } from '@/components/accordionFAQ';
import { BackgroundImage } from '@/components/backgroundImage';
import type { CareerPath } from '@/components/careerPathsSection';
import { CareerPathsSection } from '@/components/careerPathsSection';
import ICPPImage from '@/components/certifications/icpp.svg';
import IEDPImage from '@/components/certifications/iedp.svg';
import IEPPImage from '@/components/certifications/iepp.svg';
import IEWPImage from '@/components/certifications/iewp.svg';
import IWPPImage from '@/components/certifications/iwpp.svg';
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
import type { TestimonialId } from '@/components/testimonial/data';
import { TestimonialWallSection } from '@/components/testimonialWallSection';
import { AlyssaPerna } from '@/components/tutorImages/alyssaPerna';
import { KimberlyJerkins } from '@/components/tutorImages/kimberlyJerkins';
import { VirtualCommunitySection } from '@/components/virtualCommunitySection';
import type { CourseCode } from '@/domain/courseCode';
import { getCourseDescription } from '@/domain/courseCode';

const courseCode: CourseCode = 'ce';
const courseCodes: CourseCode[] = [ courseCode ];
const testimonialIds: TestimonialId[] = [ 'TE-0015', 'TE-0001', 'TE-0003', 'TE-0017', 'TE-0002', 'TE-0018' ];

export const metadata: Metadata = {
  title: 'Event Planning Course',
  description: getCourseDescription(courseCode),
  alternates: {
    canonical: '/online-event-courses/event-planning',
  },
};

const EventPlanningPage: FC<PageProps<'/online-event-courses/event-planning'>> = () => (
  <>
    <CourseJsonLd courseCode={courseCode} showPrice />
    <GAViewItem courseCodes={courseCodes} />
    <section className="half-padding-top">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <Hero src={HeroImage} priority objectPosition="100% 0">
              <CourseType className="mb-2 mb-xl-4">Foundation Course</CourseType>
              <h1 className="mb-2 mb-xl-4">Event Planning Course</h1>
              <div className="row">
                <div className="col-12 col-md-10 col-lg-8 col-xl-6">
                  <p className="h5 mb-2">Become a Certified Event Planner</p>
                  <p className="mb-3 mb-xl-5">QC Event School's Event Planning course is a self-paced online certification for new and working planners. You'll learn to plan birthdays, milestone celebrations, holiday parties, religious celebrations, and charity and community events, then start your own planning business or join an event team.</p>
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
      heading={<>Where the Event Planning Course <span className="d-xl-block text-nowrap">Can Take You</span></>}
      text="Across four parts, the course covers event concepts, budgets and timelines, venues and catering, the planning process for every kind of celebration, and risk management. Graduate ready to plan social and community events, start your own business, or join an event team."
      careerPaths={careerPaths}
      footer={<>Want to plan weddings too? <Link href="/online-event-courses/event-and-wedding-planning">Event &amp; Wedding Planning</Link> covers weddings and social events in one course.</>}
    />
    <TestimonialWallSection text="More than 30,000 students and graduates have trained with QC Event School. Find out what they have to say about their courses and starting their careers." courseCodes={courseCodes} testimonialIds={testimonialIds} className="bg-light" schemaCourseId="#course" />
    <section>
      <div className="container">
        <div className="row align-items-center justify-content-center g-s">
          <div className="col-12 col-lg-6">
            <h2 className="mb-3">Here's What You'll Learn</h2>
            <p className="lead">QC's comprehensive event planning course will show you how to work with a wide variety of clients from tech and non-profit to government and fashion! You'll learn how to:</p>
            <ul className="mb-0">
              <li>Plan and organize industry events, milestone parties, holiday parties, and more</li>
              <li>Develop a unique theme, atmosphere, and vision for events with your clients</li>
              <li>Hire and negotiate contracts with popular and niche event vendors</li>
              <li>Discuss, create, and balance any client budget with confidence</li>
              <li>Work as an internal event planner at a company or start a new business</li>
              <li>Build your brand and market your new event planning services</li>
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
            <IEPPImage height="166" className="mb-3" title="International Event Planning Professional certification logo" />
            <h2 className="text-white mb-3">Event Planning Certification</h2>
            <p>Once you graduate from your online event planning course, you'll receive a certification and be able to use the designation of International Event Planning Professional (IEPP™).</p>
            <p className="mb-0">The IEPP certification is approved by the International Live Events Association and cements your credibility as an established industry professional giving you a competitive edge in your local industry!</p>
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
            <h2 className="h3 mb-3">Meet the Professional Planners Behind Your Course</h2>
            <p className="mb-5">QC Event School&apos;s Event Planning course is developed in collaboration with working industry professionals. Experienced event planners review every course lesson to ensure the training is relevant to current industry practices, and every student receives personalized feedback on assignments from a dedicated tutor from QC's team of event experts.</p>
            <div className="row g-5">
              <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                <div className="mb-3">
                  <KimberlyJerkins />
                </div>
                <h3 className="h6 mb-3">Kimberly Jerkins</h3>
                <p className="small mb-0">Kimberly Jerkins is a QC Event School graduate and course tutor who holds QC's International Event and Wedding Planning (IEWP™) certification. She brings more than two decades of experience managing events and trade shows for corporate, retail, and nonprofit clients. With her daughter, Hallye, she runs Perfectly You Events, a mother-daughter business that plans, coordinates, and decorates weddings and special events throughout North Texas.</p>
              </div>
              <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                <div className="mb-3">
                  <AlyssaPerna />
                </div>
                <h3 className="h6 mb-3">Alyssa Perna</h3>
                <p className="small mb-0">Alyssa Perna is the Principal Owner and Planner of Experience Marketing and Events, and a course tutor and content expert with QC Event School. Alyssa oversees event operations spanning multinational corporate conferences, public festivals, non-profit fundraisers, and social events based in Greater Cleveland, Ohio.</p>
              </div>
            </div>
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
              <AccordionFAQ heading="How much will I make as an event planner?" className="mb-3">
                <p>The average event planner salary is around $50,000 to $60,000 per year. Top earners in the industry can make even more depending on their experience, niche, and client base. According to Allied Market Research, the global events industry is booming, valued at over <strong>$736.8 billion</strong> annually. With QC&apos;s training, you can launch your career in 3 to 6 months and start earning a share of this exciting market.</p>
                <p>Many successful event planners increase their income by offering multiple services. After completing QC&apos;s Event & Wedding Planning course, you can expand your business by taking additional courses in <strong>Floral Design</strong>, <strong>Event Decor</strong> or <strong>Corporate Event Planning</strong>.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Do I need a degree to become an event planner?" className="mb-3">
                <p>No! Your Event Planning course will teach you how to become an event planner without a license or an expensive event planning degree. When you graduate, you will receive a certificate designating you an International Event Planning Professional (IEPP™). Your event planner certification will show your colleagues and clients that you have all the skills and knowledge required to plan and transform spaces, and set you apart in the event planning industry.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="How long does it take to become an event planner?" className="mb-3">
                <p>When you take QC&apos;s Event Planning course, you can work at your own pace and according to your own schedule. You can become a certified event planner and start booking clients in 3 to 6 months! If you want to take your time, you have a full year to complete your lessons and assignments and earn your event planning certification.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Is QC an accredited online event school?" className="mb-3">
                <p>Yes! QC Event School is accredited by the Better Business Bureau (BBB), holding the highest possible consumer rating (A+) and a positive 100% consumer ranking. Additionally, QC Event School&apos;s programs are approved by the International Live Events Association (ILEA), recognizing our commitment to high-quality training and industry standards in event education.</p>
                <p>When you enroll in QC Event School, you can be confident that we have been in business since 1984 and have a superb track record with students and customers.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Do I need prior training or experience before taking QC's online courses?" className="mb-3">
                <p>No, you do not need any previous experience in the event industry to succeed in QC's event planning courses! Whatever career path you choose, QC's courses will teach you everything you need to know, from consulting with clients to selecting venues and vendors, in order to become a qualified event and wedding planning professional.</p>
              </AccordionFAQ>
            </div>
          </div>
        </div>
      </div>
    </section>
    <GetStartedSection title="Ready to start your event planning career?" text="Become professionally certified with QC's online event planning training" courseCodes={courseCodes} />
  </>
);

const glanceRows: CourseGlanceRow[] = [
  {
    icon: BiBookContent,
    label: 'Course Format',
    text: 'Online, self-paced',
  },
  {
    icon: BiCheckSquare,
    label: 'Prerequisites',
    text: 'None. Designed for beginners and experienced planners.',
  },
  {
    icon: BiHourglass,
    label: 'Time to Complete',
    text: 'Most students finish in 3 to 6 months studying part time. If you need more time, you have up to 12 months.',
  },
  {
    icon: BiAward,
    label: 'Credential',
    text: 'International Event Planning Professional (IEPP™) certification; ILEA approved.',
  },
  {
    icon: BiHeadphone,
    label: 'Support',
    text: 'Personal tutor feedback on every assignment; teaching assistants available for one-on-one support.',
  },
];

const careerPaths: CareerPath[] = [
  {
    title: 'Plan celebrations for every stage of life',
    text: 'From children\'s birthdays and graduations to anniversaries and retirements, learn the traditions and planning steps for each occasion.',
  },
  {
    title: 'Support clients through meaningful moments',
    text: 'Plan religious rites of passage and cultural celebrations, and handle sensitive events like funerals with care.',
  },
  {
    title: 'Run holiday, themed, and community events',
    text: 'Plan holiday and themed parties, industry gatherings, and charity events that bring people together.',
  },
  {
    title: 'Plan with confidence',
    text: 'Build realistic budgets and timelines, choose venues and caterers, and prepare contingency plans and insurance so every event runs smoothly.',
  },
  {
    title: 'Build a business or join an event team',
    text: 'Launch your own planning business or work as an in-house event planner, with the IEPP™ designation to show your training.',
  },
];

const goodFits = [
  'Want to plan parties, milestones, and community events rather than weddings',
  'Are new to event planning, or already plan events and want a recognized credential',
  'Want to start a party or event planning business, or work as an in-house event planner',
  'Are changing careers and want a structured path into events',
  'Need to study from home, around a job or family, at your own pace',
];

const alternatives: CourseFitAlternative[] = [
  {
    certification: IEWPImage,
    question: 'Want to plan weddings too?',
    suggestion: <>Try <Link href="/online-event-courses/event-and-wedding-planning">Event &amp; Wedding Planning</Link>, which covers weddings and social events in one course</>,
  },
  {
    certification: IWPPImage,
    question: 'Want to plan weddings only?',
    suggestion: <>Try <Link href="/online-event-courses/wedding-planning">Wedding Planning</Link></>,
  },
  {
    certification: ICPPImage,
    question: 'Want to plan conferences, launches, and business events?',
    suggestion: <>Try <Link href="/online-event-courses/corporate-event-planning">Corporate Event Planning</Link></>,
  },
  {
    certification: IEDPImage,
    question: 'Want to focus on design rather than planning?',
    suggestion: <>Try <Link href="/online-event-courses/event-decor">Event Decor</Link> or <Link href="/online-event-courses/floral-design">Floral Design</Link></>,
  },
];

export default EventPlanningPage;
