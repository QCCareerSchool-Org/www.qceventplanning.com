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
import IEDPImage from '@/components/certifications/iedp.svg';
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

const courseCode: CourseCode = 'lw';
const courseCodes: CourseCode[] = [ courseCode ];
const testimonialIds: TestimonialId[] = [ 'TE-0012', 'TE-0014', 'TE-0003', 'TE-0002', 'TE-0001', 'TE-0019' ];

export const metadata: Metadata = {
  title: 'Luxury Wedding & Event Planning Course',
  description: getCourseDescription(courseCode),
  alternates: {
    canonical: '/online-event-courses/luxury-wedding-and-event-planning',
  },
};

const LuxuryWeddingAndEventPlanningPage: FC<PageProps<'/online-event-courses/luxury-wedding-and-event-planning'>> = () => (
  <>
    <CourseJsonLd courseCode={courseCode} showPrice />
    <GAViewItem courseCodes={courseCodes} />
    <section className="half-padding-top">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <Hero src={HeroImage} priority objectPosition="100% 0">
              <CourseType className="mb-2 mb-xl-4">Specialty Course</CourseType>
              <h1 className="mb-2 mb-xl-4">Luxury Wedding &amp; Event Planning Course</h1>
              <div className="row">
                <div className="col-12 col-md-10 col-lg-8 col-xl-6">
                  <p className="h5 mb-2">Become a Certified Luxury Event Planner</p>
                  <p className="mb-3 mb-xl-5">QC Event School's Luxury Wedding &amp; Event Planning course is a self-paced online specialization for trained and experienced planners. You'll learn to attract high-end clients, structure luxury budgets and contracts, and build a network of top vendors, so you can move your business upmarket.</p>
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
      heading={<>Where the Luxury Wedding &amp; Event Planning Course <span className="d-xl-block text-nowrap">Can Take You</span></>}
      text="Across four parts, the course covers what makes an event luxurious, marketing to high-end clients, luxury budgets and contracts, and working with high-end vendors. Graduate ready to win luxury clients and charge for premium planning."
      careerPaths={careerPaths}
    />
    <TestimonialWallSection text="More than 30,000 students and graduates have trained with QC Event School. Find out what they have to say about their courses and starting their careers." courseCodes={courseCodes} testimonialIds={testimonialIds} className="bg-light" schemaCourseId="#course" />
    <section>
      <div className="container">
        <div className="row align-items-center justify-content-center g-s">
          <div className="col-12 col-lg-6">
            <h2 className="mb-3">Here's What You'll Learn</h2>
            <p className="lead">QC's comprehensive Luxury Wedding &amp; Event planning course will show you how to turn your clients' most extravagant dreams into reality. You'll learn how to:</p>
            <ul className="mb-0">
              <li>Develop a unique theme, atmosphere, and vision for your clients' events &amp; weddings</li>
              <li>Create &ldquo;over-the-top&rdquo; events that impress clients and guests alike</li>
              <li>Work with large budgets, and demanding clients, and find out how to build your own network of top suppliers and vendors</li>
              <li>Manage large-scale event &amp; wedding budgets with ease</li>
              <li>Build your luxury brand and market your services to high-end clients</li>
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
            <LWESImage height="166" className="mb-3" title="Luxury Wedding and Event Specialist certification logo" />
            <h2 className="text-white mb-3">QC's Luxury Wedding &amp; Event Planning Certification</h2>
            <p className="mb-3">When you graduate from the Luxury Wedding and Event Planning course, you'll receive a certificate of completion and the professional designation of Luxury Wedding and Event Specialist. This certificate will assure your credibility in the industry to future clients and employers.</p>
            <p className="mb-0 small gold">Luxury Wedding and Event Specialist (LWES™)</p>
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
            <p className="mb-5">QC Event School&apos;s Luxury Wedding &amp; Event Planning course is developed in collaboration with working industry professionals. Experienced event and wedding planners review every course lesson to ensure the training is relevant to current industry practices, and every student receives personalized feedback on assignments from a dedicated tutor from QC's team of event experts.</p>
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
              <AccordionFAQ heading="How much does a luxury wedding and event planner typically earn?" className="mb-3">
                <p>According to the Bureau of Labor Statistics, the average luxury wedding and event planner salary is over $99,000 per year, depending on your experience, clientele, and location. Many high-end planners who work with celebrity or destination clients can earn even more. The North American luxury wedding and event industry is estimated to be worth $29.7 billion. With the right training and business foundation, you can begin booking luxury clients in under 3 months.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="How long does it take to become a luxury wedding and event planner?" className="mb-3">
                <p>When you take QC&apos;s Luxury Wedding &amp; Event Planning course, you can work at your own pace and according to your own schedule. You can become a certified luxury wedding and event planner in under 3 months!</p>
                <p>If you want to take your time, you have a full year to complete your lessons and assignments and earn your Luxury Wedding and Event Planning certification.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Do I need prior experience to take this course?" className="mb-3">
                <p>Yes. The Luxury Wedding and Event Planning course is an advanced-level specialization. You&apos;ll need previous training or professional experience in event or wedding planning to succeed. If you&apos;re just starting out, we recommend completing the Event & Wedding Planning course first to build your foundational skills.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Is QC an accredited online event planning school?" className="mb-3">
                <p>Yes! QC Event School is accredited by the Better Business Bureau (BBB), holding the highest possible consumer rating (A+) and a positive 100% consumer ranking. QC Event School is also recognized by the International Live Events Association (ILEA) for maintaining a high standard of education in the event industry.</p>
                <p>There are many online event planning courses to choose from. When you enroll in QC Event School, you can be confident that we have been in business since 1984 and have a superb track record with students and customers. QC Event School is also recognized internationally by a wide variety of associations in the event planning industry.</p>
              </AccordionFAQ>
            </div>
          </div>
        </div>
      </div>
    </section>
    <GetStartedSection title="Ready to Help Your Clients Create Incredible Memories?" text="Specialize as a Luxury Wedding & Event Planner" courseCodes={courseCodes} />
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
    text: 'Most students finish in under 3 months studying part time. If you need more time, you have up to 12 months.',
  },
  {
    icon: BiAward,
    label: 'Credential',
    text: 'Luxury Wedding and Event Specialist (LWES™) designation and certificate of completion',
  },
  {
    icon: BiHeadphone,
    label: 'Support',
    text: 'Personal tutor feedback on every assignment; teaching assistants available for one-on-one support',
  },
];

const careerPaths: CareerPath[] = [
  {
    title: 'Attract luxury clients',
    text: 'Build a luxury brand and choose the marketing channels that reach high-end couples and hosts.',
  },
  {
    title: 'Qualify and contract high-end clients',
    text: 'Run consultations, decide which clients are the right fit, and draft contracts that set clear expectations.',
  },
  {
    title: 'Structure luxury budgets and pricing',
    text: 'Build budgets for high-end weddings and events, choose a pricing model, and charge for your expertise.',
  },
  {
    title: 'Deliver personalized luxury experiences',
    text: 'Design events tailored to each client, from the first concept to a step-by-step timeline.',
  },
  {
    title: 'Work with top vendors and set trends',
    text: 'Find and vet high-end vendors, build lasting partnerships, and stay ahead of luxury trends.',
  },
];

const goodFits = [
  'Have completed a QC foundation course or already work as a planner',
  'Want to move your business upmarket and charge premium fees',
  'Want to plan high-budget weddings and events for discerning clients',
  'Need to study from home, around clients and family, at your own pace',
];

const alternatives: CourseFitAlternative[] = [
  {
    certification: IEWPImage,
    question: 'Are new to event planning?',
    suggestion: <>Start with <Link href="/online-event-courses/event-and-wedding-planning">Event &amp; Wedding Planning</Link> or <Link href="/online-event-courses/wedding-planning">Wedding Planning</Link></>,
  },
  {
    certification: DWSImage,
    question: 'Want to plan weddings abroad?',
    suggestion: <>Try <Link href="/online-event-courses/destination-wedding-planning">Destination Wedding Planning</Link></>,
  },
  {
    certification: IEDPImage,
    question: 'Want to design an event\'s full look?',
    suggestion: <>Try <Link href="/online-event-courses/event-decor">Event Decor</Link></>,
  },
];

export default LuxuryWeddingAndEventPlanningPage;
