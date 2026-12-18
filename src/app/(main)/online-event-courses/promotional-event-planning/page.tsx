import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';
import { BiAward, BiBookContent, BiCheckSquare, BiHeadphone, BiHourglass } from 'react-icons/bi';

import CertificationBackgroundImage from './cert-bg.jpg';
import HeroImage from './hero.jpg';
import { OutlineSection } from './outline-section';
import ProductLaunchImage from './product-launch.jpg';
import WhatYoullLearnImage from './what-youll-learn.jpg';
import WhyQCImage from './why-qc.jpg';
import { AccordionFAQ } from '@/components/accordionFAQ';
import { BackgroundImage } from '@/components/backgroundImage';
import type { CareerPath } from '@/components/careerPathsSection';
import { CareerPathsSection } from '@/components/careerPathsSection';
import ICPPImage from '@/components/certifications/icpp.svg';
import IFLPImage from '@/components/certifications/iflp.svg';
import PESImage from '@/components/certifications/pes.svg';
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
import { MarkCheplowitz } from '@/components/tutorImages/markCheplowitz';
import { VirtualCommunitySection } from '@/components/virtualCommunitySection';
import type { CourseCode } from '@/domain/courseCode';
import { getCourseDescription } from '@/domain/courseCode';

const courseCode: CourseCode = 'pe';
const courseCodes: CourseCode[] = [ courseCode ];
const testimonialIds: TestimonialId[] = [ 'TE-0008', 'TE-0013', 'TE-0003', 'TE-0015', 'TE-0006', 'TE-0012' ];

export const metadata: Metadata = {
  title: 'Promotional Event Planning Course',
  description: getCourseDescription(courseCode),
  alternates: {
    canonical: '/online-event-courses/promotional-event-planning',
  },
};

const EventPlanningPage: FC<PageProps<'/online-event-courses/promotional-event-planning'>> = () => (
  <>
    <CourseJsonLd courseCode={courseCode} showPrice />
    <GAViewItem courseCodes={courseCodes} />
    <section className="half-padding-top">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <Hero src={HeroImage} priority objectPosition="100% 0">
              <CourseType className="mb-2 mb-xl-4">Specialty Course</CourseType>
              <h1 className="mb-2 mb-xl-4">Promotional Event Planning Course</h1>
              <div className="row">
                <div className="col-12 col-md-10 col-lg-8 col-xl-6">
                  <p className="h5 mb-2">Become a Promotional Events Specialist</p>
                  <p className="mb-3 mb-xl-5">QC Event School's Promotional Event Planning course is a self-paced online specialization for corporate event planners. You'll learn to plan product launches, brand activations, and pop-up experiences that help companies build awareness and reach new customers.</p>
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
      heading={<>Where the Promotional Event Planning Course <span className="d-xl-block text-nowrap">Can Take You</span></>}
      text="Across three parts, the course covers promotional event types and experiential marketing, event marketing and execution, and trends and technology, with case studies from high-profile events. Graduate ready to plan promotional events for brands, agencies, or your own clients."
      careerPaths={careerPaths}
    />
    <TestimonialWallSection text="More than 30,000 students and graduates have trained with QC Event School. Find out what they have to say about their courses and starting their careers." courseCodes={courseCodes} testimonialIds={testimonialIds} className="bg-light" schemaCourseId="#course" />
    <section>
      <div className="container">
        <div className="row align-items-center justify-content-center g-s">
          <div className="col-12 col-lg-6">
            <h2 className="mb-3">Here's What You'll Learn</h2>
            <p className="lead">QC's advanced specialization course in promotional event planning will show you how to bring your career to the next level:</p>
            <ul className="mb-4">
              <li>Specialize in planning exciting events that help corporate clients promote new products and services and build brand awareness</li>
              <li>Develop a unique theme, atmosphere, and vision for events with your clients</li>
              <li>Use professional software and find inspiration from current trends in the promotional event field</li>
              <li>Work as an internal event planner at a company or start a new business</li>
              <li>Maximize the reach of your promotional events, from impromptu marketing campaigns to pop-up shops, and much more</li>
            </ul>
            <p className="mb-0 fst-italic" style={{ paddingLeft: '2rem', borderLeft: '2px solid #506172' }}><strong>Please note:</strong> This specialization course assumes a degree of knowledge in the corporate event planning industry. Students should have previous training in <Link href="/online-event-courses/corporate-event-planning">corporate event planning</Link>, or relevant work experience before enrolling in this course.</p>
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
            <PESImage height="166" className="mb-3" title="Promotional Events Specialist certification logo" />
            <h2 className="text-white mb-3">Promotional Events Specialist</h2>
            <p>Once you graduate from your online event planning course, you'll receive a certification and be able to use the designation of Promotional Events Specialist.</p>
            <p>The certification cements your credibility as an established industry professional giving you a competitive edge in your local industry!</p>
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
            <Image src={ProductLaunchImage} alt="" className="img-fluid" sizes="50vw" />
          </div>
          <div className="col-12 col-lg-6">
            <p className="mb-3 fst-italic">An International Team of Instructors</p>
            <h2 className="h3 mb-3">Meet the Professional Planners Behind Your Course</h2>
            <p className="mb-5">QC Event School&apos;s Promotional Event Planning course is developed in collaboration with working industry professionals. Experienced event planners review every course lesson to ensure the training is relevant to current industry practices, and every student receives personalized feedback on assignments from a dedicated tutor from QC&apos;s team of event experts.</p>
            <div className="row g-5">
              <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                <div className="mb-3">
                  <MarkCheplowitz />
                </div>
                <h3 className="h6 mb-1">Mark Cheplowitz</h3>
                <p className="small fst-italic mb-3">Content Expert</p>
                <p className="small mb-0">Mark Cheplowitz is an award-winning event planner and President of Wizard of Ahs, a New York City-based event production company. His work has taken him around the world, with career highlights including producing the Super Bowl and the grand opening of the Rock &amp; Roll Hall of Fame.</p>
              </div>
              <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                <div className="mb-3">
                  <AlyssaPerna />
                </div>
                <h3 className="h6 mb-1">Alyssa Perna</h3>
                <p className="small fst-italic mb-3">Tutor</p>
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
              <AccordionFAQ heading="What does a promotional event planner do?" className="mb-3">
                <p>A promotional event planner specializes in organizing events that market or promote a product, service, brand, or organization. These events are designed to boost visibility, attract new customers, and drive sales. As a promotional event planner, you may coordinate:</p>
                <ul>
                  <li>Product launches</li>
                  <li>Store openings and brand activations</li>
                  <li>Press and media events</li>
                  <li>Corporate sponsorship events</li>
                  <li>Trade show exhibits and promotional booths</li>
                  <li>Pop-up experiences and influencer events</li>
                </ul>
                <p>You&apos;ll be responsible for planning the event concept, managing logistics, coordinating vendors and brand reps, and ensuring the experience aligns with the client&apos;s marketing goals. Your work helps create memorable brand impressions that generate real business results.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="How much does a promotional event planner typically earn?" className="mb-3">
                <p>According to the Bureau of Labor Statistics, the average promotional event planner salary is over $62,280 per year. The global corporate event industry is estimated to be worth over $325 billion. With the right training, you can start building your career and claim your share of the industry in under 2 months!</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Do I need a degree to become a promotional event planner?" className="mb-3">
                <p>No degree or license is required! QC&apos;s Promotional Event Planning course teaches you how to manage brand activations, product launches, and high-impact promotional events&mdash;without the cost of a college degree.</p>
                <p>To enroll, you&apos;ll need either prior training or relevant experience in corporate event planning, as this advanced course builds on foundational event planning skills.</p>
                <p>Upon graduation, you&apos;ll earn the Promotional Events Specialist (PES™) certificate&mdash;an industry-recognized credential that shows clients and employers you have the expertise to plan exciting, results-driven promotional events and stand out from the competition.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="How long does it take to become a promotional event planner?" className="mb-3">
                <p>QC&apos;s online Promotional Event Planning course is completely self-paced, so you can learn on your own schedule. Many students complete the course and earn their certification in under 2 months!</p>
                <p>Prefer to move more slowly? You&apos;ll have a full year to complete your assignments and graduate with confidence.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Is QC an accredited online event planning school?" className="mb-3">
                <p>Yes! QC Event School is accredited by the Better Business Bureau (BBB), holding the highest possible A+ rating and a 100% positive consumer ranking. QC Event School is also recognized by the International Live Events Association (ILEA) for maintaining a high standard of education in the event industry.</p>
                <p>With more than 40 years of experience in distance education, QC is trusted by students around the world. Our event planning programs are recognized by several respected industry associations, making QC a reliable choice for building your career in event management.</p>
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
    text: 'Online, self-paced specialty course with video case studies',
  },
  {
    icon: BiCheckSquare,
    label: 'Prerequisites',
    text: 'QC\'s Corporate Event Planning course, or other corporate event planning training or experience',
  },
  {
    icon: BiHourglass,
    label: 'Time to Complete',
    text: 'Many students finish in under 2 months studying part time. If you need more time, you have up to 12 months.',
  },
  {
    icon: BiAward,
    label: 'Credential',
    text: 'Promotional Events Specialist (PES™) designation and certificate',
  },
  {
    icon: BiHeadphone,
    label: 'Support',
    text: 'Personal tutor feedback on every assignment; teaching assistants available for one-on-one support',
  },
];

const careerPaths: CareerPath[] = [
  {
    title: 'Plan events that sell',
    text: 'Design product launches, store openings, brand activations, and pop-ups around a client\'s marketing goals.',
  },
  {
    title: 'Use experiential marketing',
    text: 'Create hands-on brand experiences that build awareness and give guests something to share.',
  },
  {
    title: 'Execute flawlessly on event day',
    text: 'Manage promotional events from concept to day-of execution, then measure success against the goals you set.',
  },
  {
    title: 'Bring in new technology',
    text: 'Integrate current trends and technology to make events memorable at any scale.',
  },
  {
    title: 'Learn from landmark events',
    text: 'Study in-depth case studies on the grand opening of the Rock and Roll Hall of Fame and Maserati\'s "One of 100" event.',
  },
];

const goodFits = [
  'Have completed Corporate Event Planning or already plan corporate events',
  'Want to work for an agency or brand planning launches and activations',
  'Want to add promotional events to your corporate planning business',
  'Need to study from home, around a job or family, at your own pace',
];

const alternatives: CourseFitAlternative[] = [
  {
    certification: ICPPImage,
    question: 'Are new to corporate events?',
    suggestion: <>Start with <Link href="/online-event-courses/corporate-event-planning">Corporate Event Planning</Link></>,
  },
  {
    certification: IFLPImage,
    question: 'Want to plan festivals and concerts?',
    suggestion: <>Try <Link href="/online-event-courses/festivals-and-live-events">Festivals &amp; Live Events</Link></>,
  },
];

export default EventPlanningPage;
