import type { FC } from 'react';

interface Props {
  countryCode: string;
}

export const ChristmasSection2025: FC<Props> = () => (
  <section style={{ backgroundColor: '#d00' }}>
    <div className="container text-center">
      <div className="row justify-content-center mt-2">
        <div className="col-12 col-md-10 col-lg-8 col-xl-7 text-white">
          <h2 className="mb-3">Start the Year Strong with 2 FREE Courses</h2>
          <a className="btn btn-dark btn-lg" href="https://enroll.qceventplanning.com">Enroll Now</a>
        </div>
      </div>
    </div>
  </section>
);
