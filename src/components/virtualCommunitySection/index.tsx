import Image from 'next/image';
import type { FC } from 'react';

import DesktopImage from './desktop.jpg';
import MobileImage from './mobile.jpg';

interface Props {
  className?: string;
}

export const VirtualCommunitySection: FC<Props> = ({ className }) => (
  <section className={`pb-0 ${className}`}>
    <div className="container text-center">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <h2 className="mb-3">Access an Exclusive Virtual Community Where Creativity Thrives</h2>
          <p className="mb-0">As a QC Event School student, you'll gain access to QC's Virtual Community, an online space with more than 1,600 students and graduates. You can ask questions about assignments, share your work for feedback, and connect with planners at every stage of their careers. You'll also get access to 12 free, expert-led webinars featuring working event planners who share practical advice on topics such as pricing your services, building vendor relationships, and booking your first clients. Lifetime access to the Virtual Community is included in your tuition.</p>
          <p className="fw-bold">Join us in shaping the future of the event industry.</p>
        </div>
      </div>
      <div className="d-none d-sm-block"><Image src={DesktopImage} alt="" style={{ width: '100%', height: 'auto' }} /></div>
    </div>
    <div className="d-sm-none"><Image src={MobileImage} alt="" style={{ width: '100%', height: 'auto' }} /></div>
  </section>
);
