import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';
import { BiAward, BiBookContent, BiCheckSquare, BiHeadphone, BiHourglass, BiLayer } from 'react-icons/bi';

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
import type { TestimonialId } from '@/components/testimonial/data';
import { TestimonialWallSection } from '@/components/testimonialWallSection';
import { AynsleyNeufeld } from '@/components/tutorImages/aynsleyNeufeld';
import { KimberlyJerkins } from '@/components/tutorImages/kimberlyJerkins';
import { VirtualCommunitySection } from '@/components/virtualCommunitySection';
import type { CourseCode } from '@/domain/courseCode';
import { getCourseDescription } from '@/domain/courseCode';

const courseCode: CourseCode = 'ed';
const courseCodes: CourseCode[] = [ courseCode ];
const testimonialIds: TestimonialId[] = [ 'TE-0019', 'TE-0008', 'TE-0002', 'TE-0011', 'TE-0004', 'TE-0014' ];

export const metadata: Metadata = {
  title: 'Event Decor Course',
  description: getCourseDescription(courseCode),
  alternates: {
    canonical: '/online-event-courses/event-decor',
  },
};

const EventDecorPage: FC<PageProps<'/online-event-courses/event-decor'>> = () => (
  <>
    <CourseJsonLd courseCode={courseCode} showPrice />
    <GAViewItem courseCodes={courseCodes} />
    <section className="half-padding-top">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <Hero src={HeroImage} priority objectPosition="100% 0">
              <CourseType className="mb-2 mb-xl-4">Foundation Course</CourseType>
              <h1 className="mb-2 mb-xl-4">Event Decor Course</h1>
              <div className="row">
                <div className="col-12 col-md-10 col-lg-8 col-xl-6">
                  <p className="h5 mb-2">Become a Certified Event Decorator</p>
                  <p className="mb-3 mb-xl-5">QC Event School's Event Decor course is a self-paced online certification for creative beginners and event professionals. You'll learn to design an event's look and mood, from themes and color schemes to lighting, tablescapes, and florals, then start your own decor business or add decor to your planning services.</p>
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
      heading={<>Where the Event Decor Course <span className="d-xl-block text-nowrap">Can Take You</span></>}
      text="In QC Event School's Event Decor course, you'll learn client consultations and design concepts, the components of event decor, and building a decor business. Graduate ready to start your own decor business, work with planners and decor companies, or add styling to your event services."
      careerPaths={careerPaths}
    />
    <TestimonialWallSection text="More than 30,000 students and graduates have trained with QC Event School. Find out what they have to say about their courses and starting their careers." courseCodes={courseCodes} testimonialIds={testimonialIds} className="bg-light" schemaCourseId="#course" />
    <section>
      <div className="container">
        <div className="row align-items-center justify-content-center g-s">
          <div className="col-12 col-lg-6">
            <h2 className="mb-3">Here's What You'll Learn</h2>
            <p className="lead">QC's comprehensive event decor course will show you how to turn your clients' wildest dreams into reality. You'll learn how to:</p>
            <ul className="mb-0">
              <li>Use color matching, popular themes, and the latest event design trends to create a cohesive and modern design for any event</li>
              <li>Work with your clients to choose a theme that speaks to them while keeping true to the goal of the event</li>
              <li>Orchestrate all elements of the event to create a beautiful and cohesive presentation that any client will be happy to pay for</li>
              <li>Start your own event decor business, build your own event design brand and run your decorating business effectively</li>
              <li>Incorporate event decor services into your existing event and wedding planning business</li>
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
            <IEDPImage height="166" className="mb-3" title="International Event Decorating Professional certification logo" />
            <h2 className="text-white mb-3">QC's Event Decor Certification</h2>
            <p className="mb-3">When you graduate from the Event Decor course, you'll receive a professional certificate and the designation of International Event Decorating Professional (IEDP™). This certification provides you with credibility in the event and wedding industry, and will help you gain both clients and employment.</p>
            <p className="mb-0 small gold">International Event Decorating Professional (IEDP)</p>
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
            <p className="mb-5">QC Event School&apos;s Event Decor course is developed in collaboration with working industry professionals. Experienced event planners and decorators review every course lesson to ensure the training is relevant to current industry practices, and every student receives personalized feedback on assignments from a dedicated tutor from QC's team of event experts.</p>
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
              <AccordionFAQ heading="What will I learn in QC's Event Decor course?" className="mb-3">
                <p>Event decor services are a great way to add value to your services and reach a broader audience of clients in need of design services. With QC's Event Decor course, you'll learn all the components that make an event unique, including florals, lighting, layout and fabric. You'll gain all the skills you need to design stunning, cohesive events. You'll also <strong>develop your client consultation skills</strong> and explore the <strong>business side of event decorating</strong>, including how to price your services and build a brand. Graduates earn the <strong>International Event Decorating Professional (IEDP™) certification</strong>—an industry-recognized credential that showcases your training and credibility.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="How much does an event decorator earn?" className="mb-3">
                <p>An <strong>event decorator's salary</strong> varies based on experience, location, and the services you offer. According to ZipRecruiter, on average, event decorators earn between <strong>$32,459 and $42,500 per year</strong>, with opportunities to charge more for consultations and full-service packages as your reputation grows. Many successful event decorators work as freelancers, with event planning companies or run their own event decor businesses.</p>
                <p>Our <Link href="/contact-us">student support team</Link> will be happy to tell you about the QC Event & Wedding Planning course and how it can accelerate your event decorating career after graduation!</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Do I need a degree to become an event decorator?" className="mb-3">
                <p>A license, degree, or certification is NOT required to work as an event decorator. With QC's Event Decor course, you'll earn an industry-recognized certification as an International Event Decorating Professional (IEDP).  This designation gives you a competitive edge by proving your qualifications and building client trust, so that you can stand out in this lucrative industry. The IEDP certification shows clients that you have the skills and knowledge required to decorate beautiful and memorable events.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="How long does it take to become an event decorator?" className="mb-3">
                <p>You can become a certified event decorator in just a <strong>few short months</strong>! QC's <strong>self-paced online course</strong> allows you to study on your schedule. Most students complete the course in <strong>3 to 6 months</strong>, but you'll have <strong>up to 12 months</strong> to finish your assignments.</p>
                <p>You can start booking <strong>event decorator jobs</strong> as soon as you're certified.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Can I start my own event decor business after graduating?" className="mb-3">
                <p>Yes! The Event Decor course includes an <strong>optional business training</strong> unit that teaches you how to start and grow your own <strong>event decorating business</strong>. You'll learn how to register your own business, write a business plan, market your services and work successfully with any client or vendor. By graduation, you'll have the confidence and tools to launch your career or business.</p>
              </AccordionFAQ>
            </div>
          </div>
        </div>
      </div>
    </section>
    <GetStartedSection title="Ready to Help Your Clients Create Breathtaking Memories?" text="Become a Professionally Certified Event Decorator" courseCodes={courseCodes} />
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
    text: 'International Event Decorating Professional (IEDP™) certification; ILEA approved.',
  },
  {
    icon: BiHeadphone,
    label: 'Support',
    text: 'Personal tutor feedback on every assignment; teaching assistants available for one-on-one support.',
  },
];

const careerPaths: CareerPath[] = [
  {
    title: 'Turn a client\'s vision into a design',
    text: 'Run client consultations, choose a theme that fits the event\'s purpose, and build a cohesive concept with color schemes and design elements.',
  },
  {
    title: 'Set the mood with lighting and tablescapes',
    text: 'Match centerpieces to table styles, use lighting to create atmosphere, and plan practical layouts that look stunning.',
  },
  {
    title: 'Work with florists and decor vendors',
    text: 'Learn which flowers work together and what they cost, partner with florists, and source rental decor and equipment.',
  },
  {
    title: 'Start your own decor business',
    text: 'Choose your services, set your prices, and build a design brand that attracts your ideal clients.',
  },
  {
    title: 'Add decor to your planning services',
    text: 'Offer full event styling alongside planning, so clients can hire you for both.',
  },
];

const goodFits = [
  'Love design and want to create an event\'s look, mood, and atmosphere',
  'Plan events and want to add decor and styling to your services',
  'Want to start a decor or event styling business, or work with planners and decor rental companies',
  'Are new to event design, or already decorate events and want a recognized credential',
  'Need to study from home, around a job or family, at your own pace',
];

const alternatives: CourseFitAlternative[] = [
  {
    certification: IFDPImage,
    question: 'Want to specialize in flowers and arrangements?',
    suggestion: <>Try <Link href="/online-event-courses/floral-design">Floral Design</Link></>,
  },
  {
    certification: IEWPImage,
    question: 'Want to plan events, not just design them?',
    suggestion: <>Try <Link href="/online-event-courses/event-and-wedding-planning">Event &amp; Wedding Planning</Link></>,
  },
  {
    icon: BiLayer,
    question: 'Want to offer planning and decor for every type of event?',
    suggestion: <>Explore the <Link href="/online-event-courses/all-access-program">All-Access Program</Link></>,
  },
];

export default EventDecorPage;
