import type { FC } from 'react';
import type { IconType } from 'react-icons';
import { BiAward, BiCheckShield, BiFoodMenu, BiHeadphone, BiLockOpenAlt, BiUserCheck } from 'react-icons/bi';

interface Inclusion {
  icon: IconType;
  title: string;
  text: string;
}

export const TuitionIncludesSection: FC = () => (
  <section>
    <div className="container">
      <h2 className="text-center mb-5">What's Included in Your Tuition?</h2>
      <div className="row justify-content-center g-5">
        {inclusions.map(item => (
          <div className="col-12 col-sm-10 col-md-6 col-lg-4 text-center" key={item.title}>
            <item.icon aria-hidden="true" size={32} className="opacity-50 mb-3" />
            <h3 className="h5 mb-3">{item.title}</h3>
            <p className="mb-0">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const inclusions: Inclusion[] = [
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
