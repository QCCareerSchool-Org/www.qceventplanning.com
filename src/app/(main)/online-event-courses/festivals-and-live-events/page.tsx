import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { FC } from 'react';
import { BiAward, BiBookContent, BiCheckSquare, BiHeadphone, BiHourglass } from 'react-icons/bi';

import CertificationBackgroundImage from './cert-bg.jpg';
import ConcertImage from './concert.jpg';
import HeroImage from './hero.jpg';
import { OutlineSection } from './outline-section';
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

const courseCode: CourseCode = 'fl';
const courseCodes: CourseCode[] = [ courseCode ];
const testimonialIds: TestimonialId[] = [ 'TE-0003', 'TE-0016', 'TE-0013', 'TE-0010', 'TE-0015', 'TE-0008' ];

export const metadata: Metadata = {
  title: 'Festivals and Live Events Course',
  description: getCourseDescription(courseCode),
  alternates: {
    canonical: '/online-event-courses/festivals-and-live-events',
  },
};

const EventPlanningPage: FC<PageProps<'/online-event-courses/festivals-and-live-events'>> = () => (
  <>
    <CourseJsonLd courseCode={courseCode} showPrice />
    <GAViewItem courseCodes={courseCodes} />
    <section className="half-padding-top">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12">
            <Hero src={HeroImage} priority objectPosition="100% 0">
              <CourseType className="mb-2 mb-xl-4">Specialty Course</CourseType>
              <h1 className="mb-2 mb-xl-4">Festivals and Live Events Course</h1>
              <div className="row">
                <div className="col-12 col-md-10 col-lg-8 col-xl-6">
                  <p className="h5 mb-2">Become a Certified Festivals &amp; Live Events Planning Professional</p>
                  <p className="mb-3 mb-xl-5">QC Event School's Festivals and Live Events course is a self-paced online specialization for trained and experienced corporate event planners. You'll learn to develop show concepts, work with high-profile talent, and manage permits, sponsorships, and risk, so you can plan concerts, festivals, and other large-scale public events.</p>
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
      heading={<>Where the Festivals and Live Events Course <span className="d-xl-block text-nowrap">Can Take You</span></>}
      text="Across three parts, the course covers the fundamentals of festivals and live events, the live event planning process, and working with partners and vendors. Graduate ready to plan concerts, festivals, sporting events, and other large-scale public events."
      careerPaths={careerPaths}
    />
    <TestimonialWallSection text="More than 30,000 students and graduates have trained with QC Event School. Find out what they have to say about their courses and starting their careers." courseCodes={courseCodes} testimonialIds={testimonialIds} className="bg-light" schemaCourseId="#course" />
    <section>
      <div className="container">
        <div className="row align-items-center justify-content-center g-s">
          <div className="col-12 col-lg-6">
            <h2 className="mb-3">Here's What You'll Learn</h2>
            <p className="lead">QC's Festivals and Live Events specialization course provides students with the most comprehensive training available to succeed in the corporate event industry.</p>
            <ul className="mb-4">
              <li>Use your existing corporate event planning skills to succeed in the live events industry</li>
              <li>Develop a unique theme, atmosphere, and vision for events with your clients</li>
              <li>Plan and execute concert promotion, show production, sports entertainment production, festival planning, and much more</li>
              <li>Work with various types of entertainment, including fireworks and high-profile talent</li>
              <li>Manage risk factors for public and live events</li>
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
            <IFLPImage height="166" className="mb-3" title="Festivals and Live Events certification logo" />
            <h2 className="text-white mb-3">Festivals and Live Events Certification</h2>
            <p>Once you graduate from your online event planning course, you'll receive a certification and be able to use the designation of International Festivals and Live Events Planning Professional (IFLP™). The certification cements your credibility as an established industry professional giving you a competitive edge in your local industry!</p>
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
            <Image src={ConcertImage} alt="" className="img-fluid" sizes="50vw" />
          </div>
          <div className="col-12 col-lg-6">
            <p className="mb-3 fst-italic">An International Team of Instructors</p>
            <h2 className="h3 mb-3">Meet the Professional Planners Behind Your Course</h2>
            <p className="mb-5">QC Event School&apos;s Festivals and Live Events course is developed in collaboration with working industry professionals. Experienced event planners review every course lesson to ensure the training is relevant to current industry practices, and every student receives personalized feedback on assignments from a dedicated tutor from QC&apos;s team of event experts.</p>
            <div className="row g-5">
              <div className="col-12 col-sm-8 col-md-6 col-lg-12 col-xxl-6">
                <div className="mb-3">
                  <MarkCheplowitz />
                </div>
                <h3 className="h6 mb-1">Mark Cheplowitz</h3>
                <p className="small fst-italic mb-3">Content Expert</p>
                <p className="small mb-0">Mark Cheplowitz is an award-winning event planner and President of Wizard of Ahs, a New York City-based event production company. His work has taken him around the world, with career highlights including producing the Super Bowl and the grand opening of the Rock &amp; Roll Hall of Fame. Mark is an on-camera course expert for QC's Festivals and Live Events course.</p>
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
              <AccordionFAQ heading="What types of events will I learn to plan in the Festivals and Live Events course?" className="mb-3">
                <p>In QC&apos;s Festivals and Live Events Planning course, you'll learn how to organize a wide variety of large-scale public and ticketed events. These include:</p>
                <ul>
                  <li>Music festivals and concerts</li>
                  <li>Sporting events and fan experiences</li>
                  <li>Trade shows and consumer expos</li>
                  <li>Charity fundraisers and community events</li>
                </ul>
                <p>You&apos;ll gain the skills to manage complex logistics, crowd control, permits, vendor coordination, health and safety, and marketing strategies&mdash;so you&apos;re fully prepared to plan unforgettable live events.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="How much does a festival and live event planner typically earn?" className="mb-3">
                <p>According to ZipRecruiter, the average festival and large event planner salary is over $60,000 per year. With the global festival and live events industry estimated at over $736.8 billion, the earning potential in this field is significant. With the right training, you can start your career and tap into this booming industry in under 2 months.</p>
                <p>Want to boost your income even further? Taking additional QC Event School courses like Promotional Event Planning or Accelerate Your Business can help you expand your services and increase your client base.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Is QC an accredited online event planning school?" className="mb-3">
                <p>Yes! QC Event School is accredited by the Better Business Bureau (BBB) with an A+ rating and a 100% positive consumer ranking. QC Event School is also recognized by the International Live Events Association (ILEA) for maintaining a high standard of education in the event industry.</p>
                <p>We&apos;ve been delivering professional online training since 1984, with thousands of graduates around the world. QC Event School&apos;s courses are recognized by respected associations in the event planning industry, so you can feel confident in your education and future career.</p>
              </AccordionFAQ>
              <AccordionFAQ heading="Do I need prior training or experience before taking QC's online Festival and Live Event Planning course?" className="mb-3">
                <p>Yes. QC&apos;s Festivals and Live Events Planning course is a specialized, advanced-level program, designed for students who already have foundational knowledge or experience in event planning.</p>
                <p>To succeed in this course, we recommend first completing or pairing it with QC&apos;s Corporate Event Planning course. This will give you the essential skills and context needed to confidently manage large-scale festivals, concerts, trade shows, and public events.</p>
              </AccordionFAQ>
            </div>
          </div>
        </div>
      </div>
    </section>
    <GetStartedSection title="Ready to expand your event planning career?" text="Become professionally certified with QC's festivals and live events training" courseCodes={courseCodes} />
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
    text: 'International Festivals and Live Events Planning Professional (IFLP™) designation and certificate of completion',
  },
  {
    icon: BiHeadphone,
    label: 'Support',
    text: 'Personal tutor feedback on every assignment; teaching assistants available for one-on-one support',
  },
];

const careerPaths: CareerPath[] = [
  {
    title: 'Develop show concepts that wow crowds',
    text: 'Create and execute show concepts for concerts, festivals, and sporting events, and set goals that surpass your clients\' expectations.',
  },
  {
    title: 'Work with high-profile talent',
    text: 'Book and manage headliners, entertainers, and athletes for concerts, entertainment events, and sports productions.',
  },
  {
    title: 'Run safe, smooth event operations',
    text: 'Plan staffing, traffic flow, and risk management for large crowds, and add showstopping moments like fireworks displays.',
  },
  {
    title: 'Secure permits, grants, and sponsorships',
    text: 'Complete permit applications, write grant and sponsorship applications, and bid for and manage government partnerships.',
  },
  {
    title: 'Promote events and plan internationally',
    text: 'Market concerts and festivals, choose the best sites and vendors, and learn the unique steps of planning live events abroad.',
  },
];

const goodFits = [
  'Have completed QC\'s Corporate Event Planning course or already plan corporate events',
  'Want to plan concerts, festivals, sporting events, and other large public events',
  'Want to work with high-profile talent, sponsors, and government partners',
  'Need to study from home, around clients and family, at your own pace',
];

const alternatives: CourseFitAlternative[] = [
  {
    certification: ICPPImage,
    question: 'Are new to event planning?',
    suggestion: <>Start with <Link href="/online-event-courses/corporate-event-planning">Corporate Event Planning</Link></>,
  },
  {
    certification: PESImage,
    question: 'Want to plan events that promote brands and products?',
    suggestion: <>Try <Link href="/online-event-courses/promotional-event-planning">Promotional Event Planning</Link></>,
  },
];

export default EventPlanningPage;
