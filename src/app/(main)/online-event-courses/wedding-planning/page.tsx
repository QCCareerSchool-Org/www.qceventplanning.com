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
import IEDPImage from '@/components/certifications/iedp.svg';
import IEWPImage from '@/components/certifications/iewp.svg';
import IWPPImage from '@/components/certifications/iwpp.svg';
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
import { AynsleyNeufeld } from '@/components/tutorImages/aynsleyNeufeld';
import { KimberlyJerkins } from '@/components/tutorImages/kimberlyJerkins';
import { VirtualCommunitySection } from '@/components/virtualCommunitySection';
import type { CourseCode } from '@/domain/courseCode';
import { getCourseDescription } from '@/domain/courseCode';

const courseCode: CourseCode = 'wp';
const courseCodes: CourseCode[] = [ courseCode ];
const testimonialIds: TestimonialId[] = [ 'TE-0019', 'TE-0017', 'TE-0016', 'TE-0015', 'TE-0013', 'TE-0012' ];

export const metadata: Metadata = {
  title: 'Wedding Planning Course',
  description: getCourseDescription(courseCode),
  alternates: {
    canonical: '/online-event-courses/wedding-planning',
  },
};

const WeddingPlanningPage: FC<PageProps<'/online-event-courses/wedding-planning'>> = () => (
  <>
    <CourseJsonLd courseCode={courseCode} showPrice />
    <GAViewItem courseCodes={courseCodes} />
    <section className="half-padding-top">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <Hero src={HeroImage} priority objectPosition="80% 0">
              <CourseType className="mb-2 mb-xl-4">Foundation Course</CourseType>
              <h1 className="mb-2 mb-xl-4">Wedding Planning Course</h1>
              <div className="row">
                <div className="col-12 col-md-10 col-lg-8 col-xl-6">
                  <p className="h5 mb-2">Become a Certified Wedding Planner</p>
                  <p className="mb-3 mb-xl-5">QC Event School's Wedding Planning course is a self-paced online certification for new and working planners. You'll learn to plan weddings from the engagement to the reception, including cultural and religious ceremonies, then launch your own wedding planning business or join a planning company.</p>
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
      heading={<>Where the Wedding Planning Course <span className="d-xl-block text-nowrap">Can Take You</span></>}
      text="Across three parts, the course covers the full wedding planning process, wedding-day coordination, and running a wedding planning business. Graduate ready to plan weddings for your own clients or join a wedding planning company."
      careerPaths={careerPaths}
      footer={<>Want to plan parties and other events too? <Link href="/online-event-courses/event-and-wedding-planning">Event &amp; Wedding Planning</Link> covers weddings and social events in one course.</>}
    />
    <TestimonialWallSection text="More than 30,000 students and graduates have trained with QC Event School. Find out what they have to say about their courses and starting their careers." courseCodes={courseCodes} testimonialIds={testimonialIds} className="bg-light" schemaCourseId="#course" />
    <section>
      <div className="container">
        <div className="row align-items-center justify-content-center g-s">
          <div className="col-12 col-lg-6">
            <h2 className="mb-3">Here's What You'll Learn</h2>
            <p className="lead">QC's comprehensive wedding planning course will show you how to turn your clients' wildest wedding dreams into reality. You'll learn how to: </p>
            <ul className="mb-0">
              <li>Develop a unique theme, atmosphere, and vision for your clients' weddings</li>
              <li>Source and hire reputable contractors and wedding vendors</li>
              <li>Incorporate various cultural and religious wedding elements</li>
              <li>Discuss, create, and balance any client's wedding budget with confidence</li>
              <li>Build your brand and market your new wedding planning business</li>
              <li>Plan a styled shoot and develop a professional portfolio that helps you land new clients</li>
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
            <IWPPImage height="166" className="mb-3" title="International Wedding Planning Professional certification logo" />
            <h2 className="text-white mb-3">QC's Wedding Planning Certification</h2>
            <p className="mb-3">Once you graduate from your online wedding planning course, you'll receive a certification and be able to use the designation of International Wedding Planning Professional (IWPP™). Your designation demonstrates your credibility as a wedding planner and will help you develop positive relationships with clients and industry professionals.</p>
            <p className="mb-0 small gold">International Wedding Planning Professional (IWPP)</p>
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
            <p className="mb-5">QC Event School&apos;s Wedding Planning course is developed in collaboration with working industry professionals. Experienced wedding planners review every course lesson to ensure the training is relevant to current industry practices, and every student receives personalized feedback on assignments from a dedicated tutor from QC's team of event experts.</p>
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
              <AccordionFAQ heading="How much does a wedding planner make?" className="mb-3">
                <p>According to Career Explorer, the average entry-level wedding planner salary is about $35,000 per year. Your income will increase as you gain experience and add additional services such as Event Decor or Floral Design.</p>
                <p>The global wedding planning industry is estimated to generate USD 899.64 billion annually, according to Grand View Research. You can claim a part of that industry, and most students complete their certification in 3 to 6 months studying part time.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Do I need a degree to become a wedding planner?" className="mb-3">
                <p>No! Your QC course will teach you how to become a wedding planner without a license or an expensive degree. When you graduate, you&apos;ll receive your International Wedding Planning Professional (IWPP™) certification. This industry-recognized credential proves you have the training, skills, and expertise to plan unforgettable weddings and stand out in the competitive wedding industry.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="How long does it take to become a wedding planner?" className="mb-3">
                <p>When you take QC&apos;s Wedding Planning course, you can work at your own pace and according to your own schedule. Most students become certified wedding planners in 3 to 6 months studying part time.</p>
                <p>If you want to take your time, you have a full year to complete your lessons and assignments and earn your wedding planning certification.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Is QC an accredited online event planning school?" className="mb-3">
                <p>Yes! QC Event School is accredited by the Better Business Bureau (BBB), holding the highest possible consumer rating (A+) and a positive 100% consumer ranking.</p>
                <p>There are many online event planning courses to choose from. When you enroll in QC Event School, you can be confident that we have been in business since 1984 and have a superb track record with students and customers. QC Event School is also recognized internationally by a wide variety of associations in the event planning industry.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Do I need prior training or experience before taking QC's online courses?" className="mb-3">
                <p>No, you do not need any previous experience in the wedding planning industry to succeed in QC's Wedding Planning course! You&apos;ll learn everything you need to know, from consulting with clients to selecting venues and vendors, in order to become a qualified wedding planning professional. If you have questions at any stage in your progress, you can reach out to our Student Support team, who are standing by to help you on your journey to becoming a wedding planner.</p>
              </AccordionFAQ>
            </div>
          </div>
        </div>
      </div>
    </section>
    <GetStartedSection title="Ready to Help Your Clients Create Breathtaking Wedding Memories?" text="Become a Professionally Certified Wedding Planner" courseCodes={courseCodes} />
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
    text: 'International Wedding Planning Professional (IWPP™) certification; ILEA approved.',
  },
  {
    icon: BiHeadphone,
    label: 'Support',
    text: 'Personal tutor feedback on every assignment; teaching assistants available for one-on-one support.',
  },
];

const careerPaths: CareerPath[] = [
  {
    title: 'Plan a wedding from start to finish',
    text: 'Build the wedding timeline, set budget priorities with each couple, and guide guest lists, stationery, and attire.',
  },
  {
    title: 'Coordinate a flawless wedding day',
    text: 'Run civil and religious ceremonies and coordinate the reception with vendors, entertainers, and wedding staff.',
  },
  {
    title: 'Bring traditions together',
    text: 'Learn how weddings are celebrated across religions and cultures, so you can plan personal ceremonies for couples from any background.',
  },
  {
    title: 'Plan the celebrations around the wedding',
    text: 'Organize engagement parties, showers, and rehearsal dinners, so couples book you for every event leading up to the big day.',
  },
  {
    title: 'Launch your wedding planning business',
    text: 'Market your services, build a vendor network, manage projects efficiently, and plan a styled shoot for a portfolio that wins clients.',
  },
];

const goodFits = [
  'Want to plan weddings, not other types of events',
  'Are new to wedding planning, or already plan weddings and want a recognized credential',
  'Want to start a wedding planning business or join a planning company or venue',
  'Are changing careers and want a structured path into the wedding industry',
  'Need to study from home, around a job or family, at your own pace',
];

const alternatives: CourseFitAlternative[] = [
  {
    certification: IEWPImage,
    question: 'Want to plan parties and other social events too?',
    suggestion: <>Try <Link href="/online-event-courses/event-and-wedding-planning">Event &amp; Wedding Planning</Link>, which covers weddings and social events in one course</>,
  },
  {
    certification: IEDPImage,
    question: 'Want to style weddings rather than plan them?',
    suggestion: <>Try <Link href="/online-event-courses/event-decor">Event Decor</Link> or <Link href="/online-event-courses/floral-design">Floral Design</Link></>,
  },
  {
    certification: LWESImage,
    question: 'Already have wedding planning training and want to specialize?',
    suggestion: <>Try <Link href="/online-event-courses/luxury-wedding-and-event-planning">Luxury Wedding &amp; Event Planning</Link> or <Link href="/online-event-courses/destination-wedding-planning">Destination Wedding Planning</Link></>,
  },
];

export default WeddingPlanningPage;
