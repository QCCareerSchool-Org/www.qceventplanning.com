import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';
import { BiAward, BiBookContent, BiCheckShield, BiCheckSquare, BiFoodMenu, BiHeadphone, BiHourglass, BiLockOpenAlt, BiUserCheck } from 'react-icons/bi';

import CertificationBackgroundImage from './cert-bg.jpg';
import HeroImage from './hero.jpg';
import { OutlineSection } from './outline-section';
import PlaceSettingImage from './place-setting.jpg';
import WhyQCImage from './why-qc.jpg';
import { AccordionFAQ } from '@/components/accordionFAQ';
import { AislePlannerSection } from '@/components/aislePlannerSection';
import { BackgroundImage } from '@/components/backgroundImage';
import type { CareerPath } from '@/components/careerPathsSection';
import { CareerPathsSection } from '@/components/careerPathsSection';
import ICPPImage from '@/components/certifications/icpp.svg';
import IEDPImage from '@/components/certifications/iedp.svg';
import IEWPImage from '@/components/certifications/iewp.svg';
import IWPPImage from '@/components/certifications/iwpp.svg';
import LWESImage from '@/components/certifications/lwes.svg';
import { CostFAQ } from '@/components/costFAQ';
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
import type { TuitionInclusion } from '@/components/tuitionIncludesSection';
import { TuitionIncludesSection } from '@/components/tuitionIncludesSection';
import { AlyssaPerna } from '@/components/tutorImages/alyssaPerna';
import { AynsleyNeufeld } from '@/components/tutorImages/aynsleyNeufeld';
import { VirtualCommunitySection } from '@/components/virtualCommunitySection';
import type { CourseCode } from '@/domain/courseCode';
import { getCourseDescription } from '@/domain/courseCode';
import { getServerData } from '@/lib/getServerData';

const courseCode: CourseCode = 'ep';
const courseCodes: CourseCode[] = [ courseCode ];
const testimonialIds: TestimonialId[] = [ 'TE-0006', 'TE-0003', 'TE-0004', 'TE-0005', 'TE-0002', 'TE-0017' ];

export const metadata: Metadata = {
  title: 'Online Event & Wedding Planning Course | IEWP™ Certification',
  description: getCourseDescription(courseCode),
  alternates: {
    canonical: '/online-event-courses/event-and-wedding-planning',
  },
};

const EventAndWeddingPlanningPage: FC<PageProps<'/online-event-courses/event-and-wedding-planning'>> = async () => {
  const { countryCode } = await getServerData();

  return (
    <>
      <CourseJsonLd courseCode={courseCode} showPrice />
      <GAViewItem courseCodes={courseCodes} />
      <section className="half-padding-top">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12">
              <Hero src={HeroImage} priority objectPosition="80% 0">
                <CourseType className="mb-2 mb-xl-4">Foundation Course</CourseType>
                <h1 className="mb-2 mb-xl-4">Event &amp; Wedding Planning</h1>
                <div className="row">
                  <div className="col-12 col-md-10 col-lg-8 col-xl-6">
                    <p className="h5 mb-2">Become a Certified Event &amp; Wedding Planner</p>
                    <p className="mb-3 mb-xl-5">QC Event School's Event & Wedding Planning course is a self-paced online certification for beginners and experienced planners. Learn to plan weddings, parties, and special events with dedicated training and templates to launch your own business.</p>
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
        heading={<>Where the Event &amp; Wedding Planning Course <span className="d-xl-block">Can Take You</span></>}
        text="QC's Event & Wedding Planning online certification course covers the full event planning process, from client consultations and budgets to wedding-day coordination, risk management, and starting an event business."
        careerPaths={careerPaths}
      />
      <TestimonialWallSection text="More than 30,000 students and graduates have trained with QC Event School. Find out what graduates of the Event & Wedding Planning course say about starting their careers." courseCodes={courseCodes} testimonialIds={testimonialIds} className="bg-light" schemaCourseId="#course" />
      <section className="text-white">
        <BackgroundImage src={CertificationBackgroundImage} />
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-lg-8 col-xxl-6 text-center">
              <IEWPImage height="166" className="mb-3" title="International Event and Wedding Planning Professional certification logo" />
              <h2 className="text-white mb-3">Event &amp; Wedding Planning Certification</h2>
              <p className="mb-3">When you complete the course, you'll earn the International Event and Wedding Planning Professional (IEWP™). The IEWP certification is approved by the International Live Events Association (ILEA), a global association for event professionals.</p>
              <p className="mb-3">You can use the IEWP designation on your website, business cards, proposals and LinkedIn profile. It shows clients you've completed professional training in planning, vendor management, budgeting, risk management and running a planning business.</p>
            </div>
          </div>
        </div>
      </section>
      <OutlineSection countryCode={countryCode} />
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
              <p className="mb-5">QC Event School&apos;s Event &amp; Wedding Planning course is developed in collaboration with working industry professionals. Experienced event and wedding planners review every course lesson to ensure the training is relevant to current industry practices, and every student receives personalized feedback on assignments from a dedicated tutor from QC's team of event experts.</p>
              <div className="row g-5">
                <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                  <div className="mb-3">
                    <AynsleyNeufeld />
                  </div>
                  <h3 className="h6 mb-3">Aynsley Neufeld</h3>
                  <p className="small mb-0">Aynsley Neufeld is a multi-certified event planner and course tutor at QC Event School. She is the founder and lead planner of Weddings by Aynsley, an event coordination firm operating in Manitoba, Canada. Since earning her professional credentials from QC in 2021, Aynsley has specialized in full-service wedding planning, event logistics, and vendor management.</p>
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
      <PaymentPlanSection courseCodes={courseCodes} hideBenefits />
      <TuitionIncludesSection inclusions={inclusions} />
      <AislePlannerSection />
      <GoogleReviewSection courseCode={courseCode} schemaCourseId="#course" />
      <section className="bg-light">
        <div itemScope itemType="https://schema.org/FAQPage">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 col-lg-10">
                <h2 className="mb-5 text-center">Frequently Asked Questions</h2>
                <AccordionFAQ heading="How much does an event planner typically earn?" className="mb-3">
                  <p>The average event planner salary is around $50,000 to $60,000 per year. Top earners in the industry can make even more depending on their experience, niche, and client base. According to Allied Market Research, the global events industry is booming, valued at over <strong>$736.8 billion</strong> annually. With QC&apos;s training, you can launch your career in 3 to 6 months and start earning a share of this exciting market.</p>
                  <p>Many successful event planners increase their income by offering multiple services. After completing QC&apos;s Event & Wedding Planning course, you can expand your business by taking additional courses in <strong>Floral Design</strong>, <strong>Event Decor</strong> or <strong>Luxury Wedding Planning</strong>.</p>
                </AccordionFAQ>
                <AccordionFAQ heading="Do I need a degree to become an event planner?" className="mb-3">
                  <p>No! QC&apos;s Event & Wedding Planning course will teach you how to become an event and wedding planner without an expensive event planning degree. When you graduate, you will receive a certificate designating you as an Event and Wedding Planning Professional (IEWP™). Your event and wedding planner certification will show clients that you have all the skills and knowledge you need to plan spectacular events, and set you apart in the event planning industry.</p>
                </AccordionFAQ>
                <AccordionFAQ heading="How long does it take to become an event planner?" className="mb-3">
                  <p>When you take QC&apos;s Event & Wedding Planning course, you can work at your own pace and according to your own schedule. You can become a certified event and wedding planner and start booking clients in 3 to 6 months! If you want to take your time, you have a full year to complete your lessons and assignments and earn your event planning certification.</p>
                </AccordionFAQ>
                <AccordionFAQ heading="Is QC an accredited online event school?" className="mb-3">
                  <p>QC's courses are professional certification programs, not degree programs, so they don&apos;t require the same academic accreditation as colleges and universities. QC's certification programs are approved by the International Live Events Association (ILEA).</p>
                  <p>When you enroll in QC Event School, you can be confident that we have been in business since 1984. Additionally, QC Career School, QC Event School's parent organization, is a BBB Accredited Business and has held an A+ rating since 2004. BBB accreditation reflects how a business treats its customers.</p>
                </AccordionFAQ>
                <AccordionFAQ heading="Do I need prior training or experience before taking QC's online courses?" className="mb-3">
                  <p>Not at all! QC's online event planning courses are designed for event planners of all levels, from beginners to seasoned pros. Whether you&apos;re starting from scratch or changing careers, you&apos;ll learn everything you need to become a professional event and wedding planner&mdash;from client consultations and budgeting to sourcing venues, vendors, and managing timelines.</p>
                </AccordionFAQ>
                <CostFAQ courseCodes={courseCodes} className="mb-3" />
                <AccordionFAQ heading="What if the course isn't right for me?" className="mb-3">
                  <p>QC Event School offers a 14-day money-back guarantee. If you're not satisfied within 14 days of enrolling, you'll receive a full refund. See your enrollment agreement for details.</p>
                </AccordionFAQ>
              </div>
            </div>
          </div>
        </div>
      </section>
      <GetStartedSection title="Ready to Start Your Event & Wedding Planning Career?" text="Earn your IEWP™ Certification Online, at Your Own Pace." courseCodes={courseCodes} />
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
    text: 'International Event and Wedding Planning (IEWP™) certification; ILEA approved.',
  },
  {
    icon: BiHeadphone,
    label: 'Support',
    text: 'Personal tutor feedback on every assignment; teaching assistants available for one-on-one support.',
  },
];

const careerPaths: CareerPath[] = [
  {
    title: 'Plan weddings and social events',
    text: 'Manage budgets, develop event concepts, select vendors, assess risks and coordinate event-day details for all event types.',
  },
  {
    title: 'Launch your own planning business',
    text: 'Write a business plan, set your rates, market your services and prepare for clients with 15 practical templates, including contracts and invoices.',
  },
  {
    title: 'Qualify for event industry jobs',
    text: 'Wedding and event planning skills and certification make you a versatile hire for planning companies, venues, and hotels.',
  },
  {
    title: 'Graduate fully prepared to book paying clients',
    text: 'Complete realistic client assignments and receive seven rounds of personalized feedback from a working event planner.',
  },
  {
    title: 'Become a planner that clients return to',
    text: 'Build lasting client relationships when you can plan every event from the engagement party to anniversaries and family milestones.',
  },
];

export default EventAndWeddingPlanningPage;

const goodFits = [
  'Want to plan both weddings and social events for your own clients',
  'Are new to event planning, or already plan events and want to formalize your skills and gain a recognized credential',
  'Are changing careers and want a structured path into events',
  'Plan to start your own planning business',
  'Need to study from home, around a job or family, at your own pace',
];

const alternatives: CourseFitAlternative[] = [
  {
    certification: IWPPImage,
    question: 'Want to plan weddings only?',
    suggestion: <>Try the <Link href="/online-event-courses/wedding-planning">Wedding Planning Course</Link></>,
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
  {
    certification: LWESImage,
    question: 'Already have foundation training and want to specialize?',
    suggestion: <>Try <Link href="/online-event-courses/luxury-wedding-and-event-planning">Luxury Wedding &amp; Event Planning</Link> or <Link href="/online-event-courses/destination-wedding-planning">Destination Wedding Planning</Link></>,
  },
];

const inclusions: TuitionInclusion[] = [
  {
    icon: BiAward,
    title: 'ILEA-Approved Certification',
    text: 'Earn the IEWP™ designation upon graduation from QC Event School\'s Event & Wedding Planning course. Use your credential on your website, LinkedIn profile, and client proposals. This credential is yours for life, with no renewal fees.',
  },
  {
    icon: BiCheckShield,
    title: '14-Day Money-Back Guarantee',
    text: 'Try the course with confidence. If you decide within 14 days of enrolling that the program isn\'t right for you, you can receive a full refund.',
  },
  {
    icon: BiLockOpenAlt,
    title: 'Lifetime Course Access',
    text: 'Keep lifetime access to your course materials after graduation. Revisit lessons, refresh your knowledge, and review key event planning techniques whenever you need them.',
  },
  {
    icon: BiUserCheck,
    title: 'One-on-One Tutor Feedback',
    text: 'Receive seven personalized audio feedback sessions from an experienced event planner and business owner. Get professional guidance on your assignments and practical advice to help prepare for your event planning career.',
  },
  {
    icon: BiHeadphone,
    title: 'Personalized Student Support',
    text: 'Get help with your studies through QC Event School\'s student support team. Reach out by phone, email, or live chat whenever you need guidance or assistance.',
  },
  {
    icon: BiFoodMenu,
    title: 'Business Training and Templates',
    text: 'Learn to manage projects, work with clients and vendors, and run your business professionally. Access practical resources, including client contracts, invoice templates, budget planners, email templates, and onboarding guides.',
  },
];
