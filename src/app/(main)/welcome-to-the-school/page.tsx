import type { Metadata } from 'next';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import type { FC } from 'react';

import AlexSignatureImage from './alex-myers.png';
import { Processing } from './processing';
import { EmailLink } from '@/components/emailLink';
import { EnrollmentDetails } from '@/components/enrollmentDetails';
import { SetCookie } from '@/components/setCookie';
import { TelephoneLink } from '@/components/telephoneLink';
import type { UserValues } from '@/domain/userValues';
import { addActiveCampaignStudent } from '@/lib/activeCampaign/addStudent';
import { addToIDevAffiliate } from '@/lib/addToIDevAffiliate';
import { fbPostPurchase } from '@/lib/facebookConversionAPI';
import { fetchEnrollment } from '@/lib/fetchEnrollment';
import { getParam } from '@/lib/getParam';
import { getServerData } from '@/lib/getServerData';
import { createJwt } from '@/lib/jwt';
import { pinterestPostPurchase } from '@/lib/pinterestConversionAPI';
import { sendEnrollmentEmail } from '@/lib/sendEnrollmentEmail';
import { toE164 } from '@/lib/toE164';

export const maxDuration = 60; // Timeout set to 60 seconds

export const metadata: Metadata = {
  title: 'Thank You for Enrolling with QC Event School!',
  alternates: { canonical: '/welcome-to-the-school' },
  robots: { index: false },
};

const WelcomeToTheSchoolPage: FC<PageProps<'/welcome-to-the-school'>> = async props => {
  const { date, clientIp, fbc, fbp, epik, userAgent } = await getServerData(props.searchParams);
  const searchParams = await props.searchParams;
  const enrollmentIdParam = getParam(searchParams.enrollmentId);
  const codeParam = getParam(searchParams.code);

  if (typeof enrollmentIdParam === 'undefined' || typeof codeParam === 'undefined') {
    redirect('/');
  }

  const enrollmentId = parseInt(enrollmentIdParam, 10);
  if (isNaN(enrollmentId)) {
    redirect('/');
  }

  const enrollmentResult = await fetchEnrollment(enrollmentId, codeParam);

  if (!enrollmentResult.success) {
    redirect('/');
  }

  if (!enrollmentResult.value.success) {
    redirect('/');
  }

  const enrollment = {
    ...enrollmentResult.value,
    // normalize to E.164 when possible, keeping the original value otherwise
    telephoneNumber: toE164(enrollmentResult.value.telephoneNumber, enrollmentResult.value.countryCode) ?? enrollmentResult.value.telephoneNumber,
  };

  let jwt: string | null = null;

  if (!enrollment.emailed) {
    // send email
    const sendEmailResult = await sendEnrollmentEmail(enrollmentId, codeParam);
    if (!sendEmailResult.success) {
      console.error(sendEmailResult.error);
    }

    // iDevAffiliate
    try {
      await addToIDevAffiliate(enrollment, clientIp);
    } catch (err) {
      console.error(err);
    }

    if (enrollment.transactionTime === null || new Date(date).getTime() - enrollment.transactionTime.getTime() < 7 * 24 * 60 * 60 * 1000) {
      const source = 'https://www.qceventplanning.com/welcome-to-the-school';

      // Facebook
      try {
        await fbPostPurchase(enrollment, source, clientIp, userAgent, fbc, fbp);
      } catch (err) {
        console.error(err);
      }

      // Pinterest
      try {
        await pinterestPostPurchase(enrollment, source, clientIp, userAgent, epik);
      } catch (err) {
        console.error(err);
      }
    }

    // ActiveCampaign
    const addActiveCampaignResult = await addActiveCampaignStudent(enrollment);
    if (!addActiveCampaignResult.success) {
      console.error(addActiveCampaignResult.error);
    }

    // the enrollment supplies every user value, so nothing is kept from the existing cookie
    const newUserValues: UserValues = {
      emailAddress: enrollment.emailAddress,
      firstName: enrollment.firstName,
      lastName: enrollment.lastName,
      telephoneNumber: enrollment.telephoneNumber,
      city: enrollment.city,
      countryCode: enrollment.countryCode,
    };
    if (enrollment.provinceCode) {
      newUserValues.provinceCode = enrollment.provinceCode;
    }
    jwt = await createJwt(newUserValues);
  }

  return (
    <>
      {jwt && <SetCookie name="user" value={jwt} domain="qceventplanning.com" />}
      <section>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-10">
              <h1 className="mb-3">Thank You for Enrolling with QC Event School!</h1>
              <p>Your enrollment has been received and will be processed quickly. You will receive an email within the next business day containing login information to your online student center. If you don't see an email from us, please check your spam folder.</p>
              <p>If you have any questions regarding the course, or if you want to discuss your goals, our friendly and knowledgeable student support advisors are available 7 days a week by email at <EmailLink /> or by phone at <span style={{ whiteSpace: 'nowrap' }}><TelephoneLink countryCode={enrollment.countryCode} /></span>. We would be delighted to speak with you and assist you in any way we can. We hope your learning experience with us will be enjoyable, interesting, and valuable.</p>
              <p>Remember, we want to develop a personal relationship with you and be readily available for you whenever you need us.</p>
              <p><strong>Best of luck with your studies!</strong></p>
              <p>Sincerely,</p>
              <Image
                src={AlexSignatureImage}
                alt="Alex Myers"
                style={{ maxWidth: '100%', height: 'auto', marginBottom: '0.5rem' }}
              /><br /><div style={{ marginTop: -14 }}>Director<br /><strong>QC Career School</strong></div>
            </div>
          </div>
        </div>
      </section>
      <EnrollmentDetails enrollment={enrollment} />
      <Processing enrollment={enrollment} />
    </>
  );
};

export default WelcomeToTheSchoolPage;
