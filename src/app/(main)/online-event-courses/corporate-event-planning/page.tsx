import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';
import { BiAward, BiBookContent, BiBriefcase, BiCheckShield, BiCheckSquare, BiHeadphone, BiHourglass, BiLockOpenAlt, BiUserCheck } from 'react-icons/bi';

import CertificationBackgroundImage from './cert-bg.jpg';
import HeroImage from './hero.jpg';
import ModernEventImage from './modern-event.jpg';
import { OutlineSection } from './outline-section';
import WhyQCImage from './why-qc.jpg';
import { AccordionFAQ } from '@/components/accordionFAQ';
import { BackgroundImage } from '@/components/backgroundImage';
import type { CareerPath } from '@/components/careerPathsSection';
import { CareerPathsSection } from '@/components/careerPathsSection';
import ICPPImage from '@/components/certifications/icpp.svg';
import IEDPImage from '@/components/certifications/iedp.svg';
import IEPPImage from '@/components/certifications/iepp.svg';
import IEWPImage from '@/components/certifications/iewp.svg';
import PESImage from '@/components/certifications/pes.svg';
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
import { MarkCheplowitz } from '@/components/tutorImages/markCheplowitz';
import { VirtualCommunitySection } from '@/components/virtualCommunitySection';
import type { CourseCode } from '@/domain/courseCode';
import { getCourseDescription } from '@/domain/courseCode';
import { getServerData } from '@/lib/getServerData';

const courseCode: CourseCode = 'cp';
const courseCodes: CourseCode[] = [ courseCode ];
const testimonialIds: TestimonialId[] = [ 'TE-0013', 'TE-0018', 'TE-0004', 'TE-0007', 'TE-0017', 'TE-0003' ];

export const metadata: Metadata = {
  title: 'Corporate Event Planning Course',
  description: getCourseDescription(courseCode),
  alternates: {
    canonical: '/online-event-courses/corporate-event-planning',
  },
};

const CorporateEventPlanningPage: FC<PageProps<'/online-event-courses/corporate-event-planning'>> = async () => {
  const { countryCode } = await getServerData();
  return (
    <>
      <CourseJsonLd courseCode={courseCode} />
      <GAViewItem courseCodes={courseCodes} />
      <section className="half-padding-top">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12">
              <Hero src={HeroImage} priority objectPosition="100% 0">
                <CourseType className="mb-2 mb-xl-4">Foundation Course</CourseType>
                <h1 className="mb-2 mb-xl-4">Corporate Event Planning Course</h1>
                <div className="row">
                  <div className="col-12 col-md-10 col-lg-8 col-xl-6">
                    <p className="h5 mb-2">Become a Certified Corporate Event Planner</p>
                    <p className="mb-3 mb-xl-5">QC Event School's Corporate Event Planning course is a self-paced online certification for new and working planners. Learn to plan conferences, product launches, trade shows, and other business events, then start your own corporate planning business or join an event team.</p>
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
        heading={<>Where the Corporate Event Planning Course <span className="d-xl-block">Can Take You</span></>}
        text="From developing event concepts that support a client's brand to measuring results against client goals, QC's Corporate Event Planning online certification course prepares you to plan any corporate event from start to finish. Graduate ready to launch your own business, pursue a role at an event agency, or join a company's event team."
        careerPaths={careerPaths}
      />
      <TestimonialWallSection text="More than 30,000 students and graduates have trained with QC Event School. Find out what they have to say about their courses and starting their careers." courseCodes={courseCodes} testimonialIds={testimonialIds} className="bg-light" schemaCourseId="#course" />
      <section className="text-white">
        <BackgroundImage src={CertificationBackgroundImage} />
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-lg-8 col-xxl-6 text-center">
              <ICPPImage height="166" className="mb-3" title="International Corporate Event Planning Professional certification logo" />
              <h2 className="text-white mb-3">Corporate Event Planning Certification</h2>
              <p className="mb-3">When you complete the course, you'll earn the International Corporate Event Planning Professional (ICPP™) designation, approved by the International Live Events Association (ILEA).</p>
              <p className="mb-0">Add it to your resume, LinkedIn profile, proposals, and website to show employers and corporate clients you've completed professional training in event strategy, vendor management, budgeting, risk management, and event marketing. Your ICPP is a lifetime credential with no renewal fees.</p>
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
              <Image src={ModernEventImage} alt="" className="img-fluid" sizes="50vw" />
            </div>
            <div className="col-12 col-lg-6">
              <p className="mb-3 fst-italic">An International Team of Instructors</p>
              <h2 className="h3 mb-3">Meet Your New Corporate Event Planning Instructors</h2>
              <p className="mb-5">QC is proud to work with leaders of the global event planning industry to develop our courses. Our international team of instructors bring diverse experience and skills to aspiring event planners around the globe.</p>
              <div className="row g-5">
                <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                  <div className="mb-3">
                    <MarkCheplowitz />
                  </div>
                  <h3 className="h6 mb-1">Mark Cheplowitz</h3>
                  <p className="small fst-italic mb-3">Content Expert</p>
                  <p className="small mb-0">Mark Cheplowitz is an award-winning event planner and President of NYC-based Wizard of Ahs. Mark's event production work has taken him all over the world. Career highlights include planning the Super Bowl and the grand opening of the Rock and Roll Hall of Fame.</p>
                </div>
                <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                  <div className="mb-3">
                    <AlyssaPerna />
                  </div>
                  <h3 className="h6 mb-1">Alyssa Perna</h3>
                  <p className="small fst-italic mb-3">Tutor</p>
                  <p className="small mb-0">Alyssa Perna, Principal of Experience Marketing and Events, brings over a decade of diverse event operations experience, including multinational conferences, festivals, fundraisers, and various social events.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <VirtualCommunitySection />
      <PaymentPlanSection courseCodes={courseCodes} hideBenefits />
      <TuitionIncludesSection inclusions={inclusions} />
      <GoogleReviewSection courseCode={courseCode} className="bg-light" schemaCourseId="#course" />
      <section>
        <div itemScope itemType="https://schema.org/FAQPage">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 col-lg-10">
                <h2 className="mb-5 text-center">Frequently Asked Questions</h2>
                <AccordionFAQ heading="How much does a corporate event planner typically earn?" className="mb-3">
                  <p>According to Salary.com, the average salary for a corporate event planner in North America is approximately $76,850 per year, with top earners making even more depending on experience and specialization. The North American corporate events industry is valued at over $325 billion USD&mdash;and you can build your career in this booming field in less than a year!</p>
                  <p>You can boost your income further by adding complementary training. Courses such as Promotional Event Planning or Accelerate Your Business can expand your services and help grow your client base. Our Student Support Team is here to guide you in planning the best path for your success.</p>
                </AccordionFAQ>
                <AccordionFAQ heading="Do I need a degree to become a corporate event planner?" className="mb-3">
                  <p>No degree or license is required! QC&apos;s online Corporate Event Planning course equips you with all the skills and strategies you need&mdash;without the high cost of a traditional education. Upon graduation, you&apos;ll receive the International Corporate Event Planning Professional (ICPP™) certification.</p>
                  <p>This professional designation tells clients and employers that you&apos;re trained, qualified, and ready to deliver impressive corporate events&mdash;whether they&apos;re conferences, product launches, fundraisers, or executive retreats.</p>
                </AccordionFAQ>
                <AccordionFAQ heading="How long does it take to become a corporate event planner?" className="mb-3">
                  <p>QC Event School&apos;s online Corporate Event Planning course is flexible and self-paced, so you can learn on your schedule. Most students complete the program and earn their certification in 3 to 6 months studying part time.</p>
                  <p>Need more time? No problem&mdash;you&apos;ll have a full year to finish your course and assignments.</p>
                </AccordionFAQ>
                <AccordionFAQ heading="Is QC an accredited online event planning school?" className="mb-3">
                  <p>QC's certification programs are approved by the International Live Events Association (ILEA). Separately, QC Career School, QC Event School's parent organization, is a BBB Accredited Business and has held an A+ rating since 2004. BBB accreditation reflects how a business treats its customers.</p>
                  <p>QC's courses are professional certification programs, not degree programs, so they don't require the same academic accreditation as colleges and universities. Certification programs are a typical path for career training in event planning.</p>
                </AccordionFAQ>
                <AccordionFAQ heading="Do I need prior training or experience before taking QC's online courses?" className="mb-3">
                  <p>No, you don&apos;t need any prior training to succeed at QC Event School. Our Corporate Event Planning course starts with the fundamentals and builds your skills in planning, logistics, client communication, budgeting, venue coordination, and more.</p>
                  <p>Whether you're entering the field for the first time or adding corporate events to your existing planning services, this course is designed to help you thrive.</p>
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
      <GetStartedSection title="Ready to Become a Corporate Event Planner?" text="Earn your ICPP™ Certification Online, at Your Own Pace." courseCodes={courseCodes} />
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
    text: 'International Corporate Event Planning Professional (ICPP™); ILEA approved.',
  },
  {
    icon: BiHeadphone,
    label: 'Support',
    text: 'Personal tutor feedback on every assignment; teaching assistants available for one-on-one support.',
  },
];

const careerPaths: CareerPath[] = [
  {
    title: 'Plan events that meet business goals',
    text: 'Turn a company\'s objectives and brand into an event concept, from product launches and trade shows to conferences and team-building events.',
  },
  {
    title: 'Launch your own corporate planning business',
    text: 'Build a digital marketing plan, network with vendors, and position your services to win corporate clients.',
  },
  {
    title: 'Manage venues, vendors, and technology',
    text: 'Negotiate with venues to stay on budget, write Requests for Proposal (RFPs) that attract top vendors, plan room layouts, and add live streaming or webinars.',
  },
  {
    title: 'Promote events and prove their value',
    text: 'Market events through web, SEO, and content channels, then measure each event\'s success against the client\'s goals.',
  },
  {
    title: 'Work with clients in any industry',
    text: 'Plan internal, public, non-profit, and government events for any industry, and learn from case studies with event producer Mark Cheplowitz.',
  },
  {
    title: 'Get hired in corporate events',
    text: 'Graduate with a tailored resume, a portfolio, a complete event plan, and your ICPP™ designation for roles at agencies, venues, and in-house event teams.',
  },
];

export default CorporateEventPlanningPage;

const goodFits = [
  'Want to plan conferences, product launches, trade shows, and other business events',
  'Hope to join an event agency, a venue, or a company\'s in-house events team',
  'Want to start a planning business that serves corporate and non-profit clients',
  'Already plan meetings or events at work and want formal training and a recognized credential',
  'Are changing careers and want a structured path into events, studying at your own pace',
];

const alternatives: CourseFitAlternative[] = [
  {
    certification: IEWPImage,
    question: 'Want to plan weddings and social events?',
    suggestion: <>Try <Link href="/online-event-courses/event-and-wedding-planning">Event &amp; Wedding Planning</Link></>,
  },
  {
    certification: IEPPImage,
    question: 'Want to focus on parties, milestones, and community events?',
    suggestion: <>Try <Link href="/online-event-courses/event-planning">Event Planning</Link></>,
  },
  {
    certification: IEDPImage,
    question: 'Want to design an event\'s look and feel?',
    suggestion: <>Try <Link href="/online-event-courses/event-decor">Event Decor</Link></>,
  },
  {
    certification: PESImage,
    question: 'Already have corporate training and want to specialize?',
    suggestion: <>Try <Link href="/online-event-courses/promotional-event-planning">Promotional Event Planning</Link> or <Link href="/online-event-courses/festivals-and-live-events">Festivals &amp; Live Events</Link></>,
  },
];

const inclusions: TuitionInclusion[] = [
  {
    icon: BiAward,
    title: 'ILEA-Approved Certification',
    text: 'Earn the ICPP™ designation upon graduation from QC Event School\'s Corporate Event Planning course. Use your credential on your website, LinkedIn profile, and client proposals. This credential is yours for life, with no renewal fees.',
  },
  {
    icon: BiCheckShield,
    title: '14-Day Money-Back Guarantee',
    text: 'Try the course with confidence. If you decide within 14 days of enrolling that the program isn\'t right for you, you can receive a full refund.',
  },
  {
    icon: BiLockOpenAlt,
    title: 'Lifetime Course Access',
    text: 'Keep lifetime access to your course materials after graduation. Revisit lessons, refresh your knowledge, and review key corporate event planning techniques whenever you need them.',
  },
  {
    icon: BiUserCheck,
    title: 'One-on-One Tutor Feedback',
    text: 'Receive six personalized audio feedback sessions from an experienced event planner and business owner. Get professional guidance on your assignments and practical advice to help prepare for your corporate event planning career.',
  },
  {
    icon: BiHeadphone,
    title: 'Personalized Student Support',
    text: 'Get help with your studies through QC Event School\'s student support team. Reach out by phone, email, or live chat whenever you need guidance or assistance.',
  },
  {
    icon: BiBriefcase,
    title: 'Business and Career Training',
    text: 'Learn to launch and market a corporate event planning business, build a digital marketing plan, and network with vendors and clients. Graduate with a resume, a portfolio, and a complete event plan to show clients and employers.',
  },
];
