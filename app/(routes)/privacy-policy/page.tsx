/**
 * Next.js Core.
 */
import type { Metadata } from "next"
/**
 * Environment.
 */
import { SITE_BASE_URL } from "@/lib/constants/environment"
/**
 * Components.
 */
import Heading1 from "@/lib/components/typography/Heading1"
import Heading2 from "@/lib/components/typography/Heading2"
import { List, ListItem } from "@/lib/components/typography/List"
import Paragraph from "@/lib/components/typography/Paragraph"
/**
 * Page metadata.
 */
export const metadata: Metadata = {
  title: "Privacy Policy | Cute little beastie",
  description: "This privacy policy outlines how we collect, use, and protect your information.",
  keywords: "cute little beastie, privacy policy",
  alternates: {
    canonical: `${SITE_BASE_URL}/privacy-policy`,
  },
}
/**
 * Privacy Policy Page.
 */
export default function PrivacyPolicy() {
  return (
    <main className="bg-theme-gradient-blue-darker">
      <div className="container mx-auto space-y-5 px-4 py-8">
        <Heading1 className="text-left">Privacy Policy</Heading1>

        <Paragraph>Last updated: 6.28.2025</Paragraph>

        <Paragraph>
          At Cute Little Beastie (https://www.cutelittlebeastie.com), your privacy is very important
          to us, especially when it comes to protecting children. This privacy policy outlines what
          information we collect, how we use it, and your rights.
        </Paragraph>

        <Heading2>I. Who are we?</Heading2>

        <Paragraph>
          Plain and simple — we create fun and safe content for children, in various forms such as
          videos, images, and interactive stories. We use the power of artificial intelligence to
          design original characters and bring them to life through engaging animations and
          storytelling. Our content is also available on our official YouTube channel, where we
          regularly publish and host our videos.
        </Paragraph>

        <Paragraph>
          All of our material is designed to be age-appropriate, non-violent, and suitable for a
          general audience. We are committed to providing a safe online space where kids can learn,
          laugh, and explore imaginative worlds — with no need to log in, create accounts, or share
          any personal information.
        </Paragraph>

        <Paragraph>
          This document is very important, as it explains why we may need to collect certain
          personal data in order to provide our services. Below, you will learn about your rights
          regarding the personal data we process, as well as the actions you can take to better
          understand and control how your data is handled in the online environment.
        </Paragraph>

        <Heading2>II. Your Right to Privacy and Data Protection</Heading2>

        <Paragraph>
          We respect your right to privacy and are committed to protecting any personal information
          you choose to share with us.
        </Paragraph>

        <Paragraph>
          All data we collect is processed in accordance with applicable data protection laws,
          including the General Data Protection Regulation (GDPR) and other relevant local privacy
          regulations. Our goal is to provide full transparency about how and why certain
          information is used, and to give you complete control over how your data is handled.
        </Paragraph>

        <Heading2>III. What Personal Data We Process</Heading2>

        <Paragraph>
          Our platform does not collect any Personally Identifiable Information (PII) such as names,
          physical addresses, phone numbers, or email addresses. We do not provide account creation
          options, and we do not request any personal information through forms or registrations.
        </Paragraph>

        <Paragraph>
          However, certain non-personal and anonymized data may be automatically collected to help
          us understand how our website is used and to improve user experience. This may include:
        </Paragraph>

        <List>
          <ListItem>Device and browser type</ListItem>

          <ListItem>Browser language</ListItem>

          <ListItem>Approximate location (e.g. country or city)</ListItem>

          <ListItem>Pages visited</ListItem>
        </List>

        <Paragraph>
          Such data is collected through tools like Google Analytics, and is processed in anonymized
          form only, with no ability to identify individual users.
        </Paragraph>

        <Heading2>IV. Why We Collect Personal Data</Heading2>

        <Paragraph>
          At this time, we do not collect any personally identifiable information (PII). We only use
          Google Analytics to analyze website traffic and improve our content and performance. The
          data collected is fully anonymized and cannot be used to identify individual users.
        </Paragraph>

        <Paragraph>
          The purpose of collecting this technical data is to better understand how our website is
          being used — which pages are most visited, what devices are used to access the site, how
          long users stay, and so on. This information is used solely for internal purposes to
          enhance the quality of our content and user experience.
        </Paragraph>

        <Paragraph>
          In the future, it is possible that the scope and purpose of data collection may change
          (e.g., if we introduce contact forms, user registration, or additional analytics or
          advertising tools). If that happens, this document will be updated accordingly.
        </Paragraph>

        <div className="border-theme-text-primary border-l-4 py-3 pl-4">
          <Paragraph>
            We encourage users to check this page periodically, as we do not collect contact
            information and are unable to notify users directly of any changes.
          </Paragraph>
        </div>

        <Heading2>V. Cookies</Heading2>

        <Paragraph>
          Our website uses only non-essential cookies required by Google Analytics and our Consent
          Management Platform (CMP). These cookies are placed only if you provide consent via our
          cookie banner.
        </Paragraph>

        <Paragraph>
          Google Analytics is only loaded if the user has given proper consent, specifically when
          the statistics flag is set to true. Our implementation listens to the consent status
          provided by our CMP (Consent Management Platform), and only after this signal is received
          do we dynamically load Google Analytics. This may happen either because the relevant data
          protection laws do not apply based on the user&apos;s location, or because the user has
          explicitly granted consent.
        </Paragraph>

        <Paragraph>
          Additionally, the CMP itself sets a strictly necessary cookie even before any consent is
          given. This cookie is essential for remembering whether consent has already been provided,
          so that the banner is not shown repeatedly. It is used solely for that technical purpose
          and does not track or identify users in any way.
        </Paragraph>

        <Paragraph>
          We do not use cookies for advertising, behavioral tracking, or content personalization. If
          you notice any third-party cookies that are not listed or expected, please contact us to
          report the issue.
        </Paragraph>

        <Heading2>VI. Third Parties</Heading2>

        <Paragraph>
          We currently do not share any personal data with third parties, except for the limited use
          of tools like Google Analytics, and only with your explicit consent provided through our
          cookie banner.
        </Paragraph>

        <Paragraph>
          We do not use any additional analytics or advertising platforms, and we do not share
          information with partners, advertisers, or third-party services.
        </Paragraph>

        <Paragraph>
          We use YouTube videos embedded on our website. YouTube may display ads before or during
          the videos that are non-personalized and compliant with applicable privacy laws, including
          COPPA and GDPR. We do not control these ads and do not collect any data through them.
        </Paragraph>

        <Paragraph>
          If you notice any third-party cookies or external requests being triggered without your
          consent (e.g. through embedded YouTube videos), please notify us — as we do not actively
          monitor or control such behavior.
        </Paragraph>

        <Heading2>VII. How Long We Retain Your Data</Heading2>

        <Paragraph>
          Data collected through Google Analytics is retained for a maximum of 2 months, according
          to our analytics settings and privacy best practices.
        </Paragraph>

        <Paragraph>
          In Google Analytics, we only see aggregated information such as the country of origin of
          visitors, and no personally identifiable information (PII). We do not have access to any
          data that could identify individuals, nor do we collect such data directly.
        </Paragraph>

        <Heading2>VIII. Your Rights</Heading2>

        <Paragraph>
          If you are a parent or guardian and believe that we have collected personal data about
          your child without your consent, please contact us immediately at
          cutelittlebeaste-inbox.v49rd@passmail.net. We take such concerns seriously and will
          promptly take action to delete any such data from our systems.
        </Paragraph>

        <Heading2>IX. Are Your Personal Data Safe?</Heading2>

        <Paragraph>
          Your privacy and the security of your personal data are our top priorities. We implement
          various technical and organizational measures to protect the data we collect and process.
          Data collected via Google Analytics is anonymized and stored on secure servers operated by
          Google, which complies with all relevant data protection laws.
        </Paragraph>

        <Paragraph>
          While we strive to protect your information, no system can be completely secure. If you
          have any questions or concerns regarding data security, please do not hesitate to contact
          us.
        </Paragraph>

        <Heading2>X. Right to Object</Heading2>

        <Paragraph>
          If you believe that your personal data is being processed improperly or unlawfully, you
          have the right to file a complaint.
        </Paragraph>

        <Paragraph>
          We take all such complaints seriously and will respond in accordance with applicable laws
          and our internal procedures.
        </Paragraph>

        <Paragraph>
          Please contact us at cutelittlebeaste-inbox.v49rd@passmail.net so that we can address the
          issue and take necessary actions to protect your rights.
        </Paragraph>

        <Heading2>XI. Right to Amend</Heading2>

        <Paragraph>
          This privacy policy document may be updated or amended from time to time to reflect
          changes in our practices, applicable laws, or technology. We encourage you to review this
          page periodically to stay informed about any updates.
        </Paragraph>

        <Paragraph>
          By continuing to use our website after any changes, you accept the updated privacy policy.
        </Paragraph>

        <Heading2>XII Contact Us</Heading2>

        <Paragraph>
          If you have any questions about this policy, please feel free to contact us at:
          cutelittlebeaste-inbox.v49rd@passmail.net
        </Paragraph>
      </div>
    </main>
  )
}
