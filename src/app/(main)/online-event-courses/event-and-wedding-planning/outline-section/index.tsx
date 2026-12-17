/**
 * Make sure to update @/domain/courseCode.ts if the subjects change.
 */
'use client';

import Link from 'next/link';
import type { FC } from 'react';

import styles from './index.module.scss';
import Part1Image from './part-1.jpg';
import Part2Image from './part-2.jpg';
import Part3Image from './part-3.jpg';
import Part4Image from './part-4.jpg';
import Part5Image from './part-5.jpg';
import Part6Image from './part-6.jpg';
import Part7Image from './part-7.jpg';
import { ChatLink } from '@/components/chatLink';
import { CourseOutline } from '@/components/courseOutline';
import { EmailLink } from '@/components/emailLink';
import { TelephoneLink } from '@/components/telephoneLink';

interface Props {
  countryCode: string;
}

export const OutlineSection: FC<Props> = ({ countryCode }) => (
  <section id="outline" className={`${styles.outline} bg-light`}>
    <div className="container">
      <div className="row justify-content-center g-5">
        <div className="col-12 col-xl-10 text-center">
          <h2 className="mb-3">
            <span className="d-block">Here's What You'll Learn</span>
            {' '}
            <span className="d-block">Course Outline</span>
          </h2>
          <p className="lead mb-0">The QC Event &amp; Wedding Planning course includes seven training units, each featuring interactive digital lessons that teach essential event planning skills. At the end of each unit, you'll complete a practical, scenario-based assignment, such as creating a client budget or event timeline. Your personal tutor will grade each assignment and provide personalized audio feedback to help you improve your skills.</p>
        </div>
        <div className="col-12 col-xl-10">
          <CourseOutline title="The Fundamentals of Event and Wedding Planning" src={Part1Image} className="mb-3">
            <ul className="small">
              <li>Dive into event and wedding planning and explore the ways in which you can create unique event concepts to wow your clients with events they'll remember forever</li>
              <li>Learn all about the event planning timeline so that you'll be ready to organize and prioritize important tasks</li>
              <li>Discover how you can work with clients to build a realistic event budget and study strategies to keep your costs on track</li>
              <li>Learn how to use the different components of an event from decor to the menu to make an event concept come to life</li>
            </ul>
          </CourseOutline>
          <CourseOutline title="Event Venues and Vendors" src={Part2Image} className="mb-3">
            <ul className="small">
              <li>Discover how to select ideal venues based on your clients' needs, budget and your event concept</li>
              <li>Study the pros and cons of different seating arrangements so that you'll be ready to create a plan that accommodates all your client's guests&mdash;and looks great at the same time!</li>
              <li>Learn how to interview caterers and plan a delicious menu with your event concept as well as dietary restrictions in mind</li>
            </ul>
          </CourseOutline>
          <CourseOutline title="The Planning Process" src={Part3Image} className="mb-3">
            <ul className="small">
              <li>Learn how the planning process varies between different types of events including children's birthday parties, themed parties, holiday celebrations and religious rites</li>
              <li>Discover creative ways to celebrate milestone occasions that your clients will never forget</li>
              <li>Find out how you can assist clients during difficult times such as planning a funeral, as well as during happy moments including celebrations for religious rites</li>
              <li>Study the planning processes for industry and special events, as well as for charities and community partners to ensure you're well versed in all types of event planning</li>
            </ul>
          </CourseOutline>
          <CourseOutline title="Risk Management and Contingency Planning" src={Part4Image} className="mb-3">
            <ul className="small">
              <li>Practice identifying potential challenges you might face when planning and executing an event, and learn how to develop strategies to help you overcome them</li>
              <li>Learn to develop effective contingency plans to ensure your events run smoothly even if something doesn't go as planned</li>
              <li>Explore the types of insurance you may need to protect yourself and your clients from potential risks</li>
            </ul>
          </CourseOutline>
          <CourseOutline title="The Ins and Outs of Wedding Planning" src={Part5Image} className="mb-3">
            <ul className="small">
              <li>Learn about the wedding timeline and study the process of planning your clients' dream wedding step-by-step</li>
              <li>Discover how you can work within your clients' wedding budget by prioritizing the elements that matter most to each couple</li>
              <li>Learn how to plan pre-wedding parties, from the bridal shower to the rehearsal dinner</li>
              <li>Explore how you can help your clients create an appropriate guest list and choose wedding stationery to begin their planning</li>
              <li>Study wedding attire and aesthetics so you can guide every client and wedding party through their outfit choices</li>
            </ul>
          </CourseOutline>
          <CourseOutline title="Wedding Day Coordination" src={Part6Image} className="mb-3">
            <ul className="small">
              <li>Discover what's involved in both civil and religious wedding ceremonies, and learn how you can personalize the ceremony to suit your clients perfectly</li>
              <li>Learn how to execute a seamless reception by coordinating with vendors, entertainers and other wedding staff</li>
              <li>Study how weddings are celebrated across a variety of religions and cultures to discover tips to bring traditions together from multiple backgrounds</li>
            </ul>
          </CourseOutline>
          <CourseOutline title="Running Your Event Planning Business" src={Part7Image}>
            <ul className="small">
              <li>Study the essential components of launching a thriving event planning business</li>
              <li>Learn how to market and promote your event and wedding planning services to your target audience</li>
              <li>Explore strategies to network with vendors and maintain professional relationships with clients</li>
              <li>Learn effective project management strategies to keep your business running efficiently</li>
              <li>Plan a styled shoot and build a professional portfolio you can show prospective clients</li>
            </ul>
          </CourseOutline>
        </div>
        <div className="col-12 col-md-10 col-lg-8 col-xl-7 col-xxl-6 text-center">
          <h3 className="h5 mb-3">Have Questions About the Course?</h3>
          <p className="lead mb-3">Talk to QC's dedicated student support team. Reach out by <ChatLink className="text-reset">live chat</ChatLink>, email at <EmailLink className="text-reset" />, or phone at <TelephoneLink countryCode={countryCode} className="text-reset text-nowrap" />. <strong>Your success is our priority!</strong></p>
          <Link href="/contact-us" className="btn btn-outline-grey">Contact Us</Link>
        </div>
      </div>
    </div>
  </section>
);
