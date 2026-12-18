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
import { AislePlannerSection } from '@/components/aislePlannerSection';
import { BackgroundImage } from '@/components/backgroundImage';
import type { CareerPath } from '@/components/careerPathsSection';
import { CareerPathsSection } from '@/components/careerPathsSection';
import DWSImage from '@/components/certifications/dws.svg';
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
import { PaymentPlanSection } from '@/components/paymentPlanSection';
import type { TestimonialId } from '@/components/testimonial/data';
import { TestimonialWallSection } from '@/components/testimonialWallSection';
import { AnitaDiPaolo } from '@/components/tutorImages/anitaDiPaolo';
import { KimberlyJerkins } from '@/components/tutorImages/kimberlyJerkins';
import { VirtualCommunitySection } from '@/components/virtualCommunitySection';
import type { CourseCode } from '@/domain/courseCode';
import { getCourseDescription } from '@/domain/courseCode';

const courseCode: CourseCode = 'dw';
const courseCodes: CourseCode[] = [ courseCode ];
const testimonialIds: TestimonialId[] = [ 'TE-0003', 'TE-0014', 'TE-0019', 'TE-0017', 'TE-0016', 'TE-0001' ];

export const metadata: Metadata = {
  title: 'Destination Wedding Planning Course',
  description: getCourseDescription(courseCode),
  alternates: {
    canonical: '/online-event-courses/destination-wedding-planning',
  },
};

const DestinationWeddingPlanningPage: FC<PageProps<'/online-event-courses/destination-wedding-planning'>> = () => (
  <>
    <CourseJsonLd courseCode={courseCode} showPrice />
    <GAViewItem courseCodes={courseCodes} />
    <section className="half-padding-top">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <Hero src={HeroImage} priority objectPosition="100% 0">
              <CourseType className="mb-2 mb-xl-4">Specialty Course</CourseType>
              <h1 className="mb-2 mb-xl-4">Destination Wedding Planning Course</h1>
              <div className="row">
                <div className="col-12 col-md-10 col-lg-8 col-xl-6">
                  <p className="h5 mb-2">Become a Certified Destination Wedding Planner</p>
                  <p className="mb-3 mb-xl-5">QC Event School's Destination Wedding Planning course is a self-paced online specialization for trained and experienced planners. You'll learn to help couples choose a destination, plan and budget from a distance, and work with vendors, travel agents, and translators abroad, so you can add destination weddings to your services.</p>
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
      heading={<>Where the Destination Wedding Planning Course <span className="d-xl-block text-nowrap">Can Take You</span></>}
      text="Across four parts, the course covers choosing and researching destinations, the destination planning process, long-distance communication, and running a destination wedding business. Graduate ready to plan weddings anywhere in the world."
      careerPaths={careerPaths}
    />
    <TestimonialWallSection text="More than 30,000 students and graduates have trained with QC Event School. Find out what they have to say about their courses and starting their careers." courseCodes={courseCodes} testimonialIds={testimonialIds} className="bg-light" schemaCourseId="#course" />
    <section>
      <div className="container">
        <div className="row align-items-center justify-content-center g-s">
          <div className="col-12 col-lg-6">
            <h2 className="mb-3">Here's What You'll Learn</h2>
            <p className="lead">QC's comprehensive destination wedding planning course will show you how to turn your clients' wildest wedding dreams into reality. You'll learn how to:</p>
            <ul className="mb-0">
              <li>Coordinate weddings all over the world: from tropical beaches to receptions in faraway castles</li>
              <li>Help your clients choose the destination of their dreams, facilitate travel arrangements, and pull together a theme, décor and menu items that perfectly suit the location</li>
              <li>Organize wedding details and effectively communicate with vendors long distance</li>
              <li>Use translators, travel agents, and other vendors that play a large role in creating the perfect wedding</li>
              <li>Network with wedding planners in other countries and market yourself as an expert in planning destination weddings</li>
              <li>Build your brand and market your new luxury wedding planning services</li>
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
            <DWSImage height="166" className="mb-3" title="Destination Wedding Specialist certification logo" />
            <h2 className="text-white mb-3">QC's Destination Wedding Planning Certification</h2>
            <p className="mb-3">Once you graduate from this course, you'll receive a certificate of completion and the professional designation of Destination Wedding Specialist. Your certificate will reassure clients and employers that you can successfully meet their expectations during the process of planning any destination wedding.</p>
            <p className="mb-0 small gold">Destination Wedding Specialist (DWS™)</p>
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
            <p className="mb-5">QC Event School&apos;s Destination Wedding Planning course is developed in collaboration with working industry professionals. Experienced wedding planners review every course lesson to ensure the training is relevant to current industry practices, and every student receives personalized feedback on assignments from a dedicated tutor from QC's team of event experts.</p>
            <div className="row g-5">
              <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                <div className="mb-3">
                  <AnitaDiPaolo />
                </div>
                <h3 className="h6 mb-3">Anita DiPaolo</h3>
                <p className="small mb-0">Anita DiPaolo is a certified event and wedding planner and course tutor at QC Event School. She specializes in creating proposals within budget and coordinating themed events from the first spark of inspiration. Anita is also the founder of Grazie Gifts, a wedding favor and bomboniere company based in Ottawa, Ontario.</p>
              </div>
              <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                <div className="mb-3">
                  <KimberlyJerkins />
                </div>
                <h3 className="h6 mb-3">Kimberly Jerkins</h3>
                <p className="small mb-0">Kimberly Jerkins is a QC Event School graduate and course tutor who holds QC's International Event and Wedding Planning (IEWP™) certification. She brings more than two decades of experience managing events and trade shows for corporate, retail, and nonprofit clients. With her daughter, Hallye, she runs Perfectly You Events, a mother-daughter business that plans, coordinates, and decorates weddings and special events throughout North Texas.</p>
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
              <AccordionFAQ heading="How much does a destination wedding planner typically earn?" className="mb-3">
                <p>According to ZipRecruiter, the average destination wedding planner salary is around $45,958 per year. The destination wedding planning industry is estimated to generate $47.69 billion annually. With the right training, you can begin booking clients and claim a part of that industry in under two months!</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Do I need prior experience to take this course?" className="mb-3">
                <p>Yes. The Destination Wedding Planning course is an advanced-level specialization. You&apos;ll need previous training or professional experience in event or wedding planning to succeed. If you&apos;re just starting out, we recommend completing the Event & Wedding Planning course first to build your foundational skills.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="How long does it take to become a destination wedding planner?" className="mb-3">
                <p>When you take QC&apos;s Destination Wedding Planning course, you can work at your own pace and according to your own schedule. You can become a certified destination wedding planner and start booking clients in under two months!</p>
                <p>If you want to take your time, you have a full year to complete your lessons and assignments and earn your destination wedding planner certification.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Is QC an accredited online wedding planning school?" className="mb-3">
                <p>Yes! QC Event School is accredited by the Better Business Bureau (BBB), holding the highest possible consumer rating (A+) and a positive 100% consumer ranking. QC Event School is also recognized by the International Live Events Association (ILEA) for maintaining a high standard of education in the event industry.</p>
                <p>There are many online event planning courses to choose from. When you enroll in QC Event School, you can be confident that we have been in business since 1984 and have a superb track record with students and customers. QC Event School is also recognized internationally by a wide variety of associations in the event planning industry.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Can I start my own business after graduating?" className="mb-3">
                <p>Yes! In the optional business unit of QC Event School&apos;s Destination Wedding Planning course, you&apos;ll learn how to start a destination wedding planning business, write your business plan, market your services and work successfully with clients, overseas venues and vendors.</p>
              </AccordionFAQ>
            </div>
          </div>
        </div>
      </div>
    </section>
    <GetStartedSection title="Ready to Help Your Clients Create Breathtaking Memories?" text="Specialize as a Destination Wedding Planner" courseCodes={courseCodes} />
  </>
);

const glanceRows: CourseGlanceRow[] = [
  {
    icon: BiBookContent,
    label: 'Course Format',
    text: 'Online, self-paced specialty course',
  },
  {
    icon: BiCheckSquare,
    label: 'Prerequisites',
    text: 'A QC foundation course, or other event planning training or experience',
  },
  {
    icon: BiHourglass,
    label: 'Time to Complete',
    text: 'Many students finish in under 2 months studying part time. If you need more time, you have up to 12 months.',
  },
  {
    icon: BiAward,
    label: 'Credential',
    text: 'Destination Wedding Specialist (DWS™) designation and certificate of completion',
  },
  {
    icon: BiHeadphone,
    label: 'Support',
    text: 'Personal tutor feedback on every assignment; teaching assistants available for one-on-one support',
  },
];

const careerPaths: CareerPath[] = [
  {
    title: 'Help couples choose the right destination',
    text: 'Research locations and guide couples through options that fit their vision, guest list, and budget.',
  },
  {
    title: 'Plan and budget from a distance',
    text: 'Calculate estimates and retainer fees, assess budgets, and build a theme that suits the location.',
  },
  {
    title: 'Manage vendors across borders',
    text: 'Work with local vendors, travel agents, and translators, and set clear timelines with clients and suppliers despite distance and language barriers.',
  },
  {
    title: 'Prepare for the unexpected',
    text: 'Build contingency plans for travel delays, weather, and other challenges unique to weddings abroad.',
  },
  {
    title: 'Grow a destination wedding business',
    text: 'Choose a pricing model, network with planners in other countries, and market your services on social media.',
  },
];

const goodFits = [
  'Have completed a QC foundation course or already work as a wedding planner',
  'Want to add destination weddings to your services',
  'Love travel and want to plan weddings in other countries',
  'Need to study from home, around clients and family, at your own pace',
];

const alternatives: CourseFitAlternative[] = [
  {
    certification: IEWPImage,
    question: 'Are new to wedding planning?',
    suggestion: <>Start with <Link href="/online-event-courses/event-and-wedding-planning">Event &amp; Wedding Planning</Link> or <Link href="/online-event-courses/wedding-planning">Wedding Planning</Link></>,
  },
  {
    certification: LWESImage,
    question: 'Want to plan high-budget weddings close to home?',
    suggestion: <>Try <Link href="/online-event-courses/luxury-wedding-and-event-planning">Luxury Wedding &amp; Event Planning</Link></>,
  },
];

export default DestinationWeddingPlanningPage;
