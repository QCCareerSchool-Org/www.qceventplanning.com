import type { FC } from 'react';

import styles from './index.module.scss';

interface CareerPath {
  title: string;
  text: string;
}

export const CareerPathsSection: FC = () => (
  <section>
    <div className="container">
      <div className="row justify-content-center text-center mb-5">
        <div className="col-12">
          <h2 className="mb-4">Where the Event &amp; Wedding Planning Course<br />Can Take You</h2>
        </div>
        <div className="col-12 col-lg-10 col-xl-8">
          <p className="lead mb-0">QC's Event &amp; Wedding Planning online certification course covers the full event planning process, from client consultations and budgets to wedding-day coordination, risk management, and starting an event business.</p>
        </div>
      </div>
      <div className="row justify-content-center g-4 g-xl-5">
        {careerPaths.map(item => (
          <div className="col-12 col-md-6 col-lg-4" key={item.title}>
            <div className={`${styles.card} card h-100`}>
              <div className="card-body">
                <h3 className="h6 mb-2">{item.title}</h3>
                <p className="small mb-0">{item.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const careerPaths: CareerPath[] = [
  {
    title: 'Plan weddings and social events',
    text: 'Manage budgets, develop event concepts, select vendors, assess risks and coordinate event-day details for all event types.',
  },
  {
    title: 'Launch your own planning business',
    text: 'Write a business plan, set your rates, market your services and prepare for clients with 15 practical templates, including contracts and invoices.',
  },
  {
    title: 'Qualify for event industry jobs',
    text: 'Wedding and event planning skills and certification make you a versatile hire for planning companies, venues, and hotels.',
  },
  {
    title: 'Graduate fully prepared to book paying clients',
    text: 'Complete realistic client assignments and receive seven rounds of personalized feedback from a working event planner.',
  },
  {
    title: 'Become a planner that clients return to',
    text: 'Build lasting client relationships when you can plan every event from the engagement party to anniversaries and family milestones.',
  },
];
