/**
 * Legal / info copy — lifted VERBATIM from the prototype's `legalPagesRaw`
 * (README §3.13). This is placeholder content written for a sports-streaming
 * service in India; the client will review and customize it later. Kept in its
 * own module so it can be swapped for CMS/backend content without UI changes.
 */

export interface LegalSection {
  h: string;
  body: string[];
  bullets?: string[];
}

export interface LegalPageRaw {
  title: string;
  icon: string;
  intro: string;
  isContact?: boolean;
  sections: LegalSection[];
}

export const legalUpdated = '12 July 2026';

/** Ordered keys → route slugs (/about, /terms, …). */
export const legalOrder = [
  'about',
  'terms',
  'privacy',
  'cookies',
  'refund',
  'disclaimer',
  'contact',
] as const;

export type LegalKey = (typeof legalOrder)[number];

/** Sidebar / footer labels for each doc. */
export const legalNavLabels: Record<LegalKey, string> = {
  about: 'About us',
  terms: 'Terms of Use',
  privacy: 'Privacy Policy',
  cookies: 'Cookie Policy',
  refund: 'Refund & Cancellation',
  disclaimer: 'Disclaimer',
  contact: 'Contact us',
};

export const legalPagesRaw: Record<LegalKey, LegalPageRaw> = {
  about: {
    title: 'About Adiyogi Emperia',
    icon: 'info',
    intro:
      "Adiyogi Emperia is an India-first live sports streaming platform built for fans who don't want to miss a single ball, lap or leap. We bring cricket, kabaddi, kho kho, football, Formula 1, MotoGP and more to every screen — in the languages India actually watches in.",
    sections: [
      {
        h: 'Our mission',
        body: [
          'We believe live sport should be accessible, affordable and beautifully presented for every fan in the country. Adiyogi Emperia exists to make world-class streaming feel local — fast, reliable and priced for India.',
        ],
      },
      {
        h: 'What we offer',
        body: [
          'A single home for the sport you follow, from marquee international series to grassroots and emerging leagues.',
        ],
        bullets: [
          'Live matches with real-time scores, stats and multi-language commentary',
          'On-demand highlights, reels and full-match replays',
          'Personalised watchlists, reminders and match-day notifications',
          'Full HD, ad-light streaming on web, Android, iOS and TV',
        ],
      },
      {
        h: 'The company',
        body: [
          'Adiyogi Emperia Sports Pvt. Ltd. is headquartered in Gurugram, Haryana. Our team spans product, engineering, content operations and rights partnerships, working with leagues and broadcasters across India and abroad.',
        ],
      },
      {
        h: 'Get in touch',
        body: [
          'For partnerships, press or careers, write to us at hello@adiyogiemperia.com. For account or playback help, our support team is the fastest route — visit the Contact page or raise a ticket in Help & support.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    icon: 'file-text',
    intro:
      'These Terms of Use govern your access to and use of the Adiyogi Emperia website, apps and services (the "Platform"). By creating an account or streaming any content, you agree to these terms. Please read them carefully.',
    sections: [
      {
        h: '1. Eligibility & accounts',
        body: [
          'You must be at least 18 years old, or accessing the Platform under the supervision of a parent or legal guardian, to create an account. You are responsible for keeping your login credentials secure and for all activity that occurs under your account.',
        ],
      },
      {
        h: '2. Subscriptions & access',
        body: [
          'Some content is free; premium content requires an active subscription. Your level of access depends on the plan you choose. We may add, remove or reclassify content as free or premium at our discretion, including where broadcast rights change.',
        ],
      },
      {
        h: '3. Acceptable use',
        body: ['You agree to use the Platform only for lawful, personal, non-commercial purposes.'],
        bullets: [
          'Do not copy, record, re-stream, download (except where expressly permitted) or publicly exhibit our content',
          'Do not share your account credentials or resell access',
          'Do not attempt to bypass geographic, security or DRM restrictions',
          'Do not upload unlawful, infringing or harmful material',
        ],
      },
      {
        h: '4. Intellectual property',
        body: [
          'All content on the Platform — including video, audio, graphics, logos and software — is owned by Adiyogi Emperia or its licensors and is protected by applicable intellectual property laws. No rights are granted to you except the limited licence to stream content for personal use.',
        ],
      },
      {
        h: '5. Third-party services',
        body: [
          'Payments are processed by third-party providers such as Razorpay. Your use of those services is subject to their own terms. We are not responsible for the acts or omissions of third-party providers.',
        ],
      },
      {
        h: '6. Suspension & termination',
        body: [
          'We may suspend or terminate your account if you breach these terms, misuse the Platform, or where required by law. You may cancel your subscription at any time as described in our Refund & Cancellation policy.',
        ],
      },
      {
        h: '7. Changes to these terms',
        body: [
          'We may update these terms from time to time. Material changes will be notified within the app or by email. Continued use of the Platform after changes take effect constitutes acceptance.',
        ],
      },
      {
        h: '8. Governing law',
        body: [
          'These terms are governed by the laws of India, and the courts of Gurugram, Haryana shall have exclusive jurisdiction over any disputes.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    icon: 'shield-check',
    intro:
      'This Privacy Policy explains what personal data Adiyogi Emperia collects, how we use it, and the choices you have. We are committed to handling your information responsibly and transparently.',
    sections: [
      {
        h: 'Information we collect',
        body: ['We collect information you provide and information generated as you use the Platform.'],
        bullets: [
          'Account details — name, email, phone number and password',
          'Payment information — processed securely by our payment partners; we do not store full card details',
          'Usage data — what you watch, search and add to your watchlist',
          'Device & technical data — device type, app version, IP address and approximate location',
        ],
      },
      {
        h: 'How we use your data',
        body: [
          'We use your information to provide and personalise the service, process payments, send match reminders and service messages, prevent fraud, and improve our content and features.',
        ],
      },
      {
        h: 'Sharing your information',
        body: [
          'We do not sell your personal data. We share it only with service providers (such as payment, analytics and cloud hosting partners) who process it on our behalf, or where required by law.',
        ],
      },
      {
        h: 'Data retention',
        body: [
          'We keep your data only as long as needed to provide the service and meet legal obligations. You may request deletion of your account and associated data at any time.',
        ],
      },
      {
        h: 'Your rights',
        body: [
          'Subject to applicable law, you may access, correct, export or delete your personal data, and opt out of marketing communications. To exercise these rights, contact our Grievance Officer via the Contact page.',
        ],
      },
      {
        h: 'Security',
        body: [
          'We use encryption, access controls and secure infrastructure to protect your data. No system is perfectly secure, but we work continually to safeguard your information.',
        ],
      },
      {
        h: "Children's privacy",
        body: [
          'The Platform is not directed at children under 18. We do not knowingly collect data from minors without parental consent.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    icon: 'cookie',
    intro:
      'This Cookie Policy explains how Adiyogi Emperia uses cookies and similar technologies to keep the Platform working, remember your preferences and understand how it is used.',
    sections: [
      {
        h: 'What are cookies?',
        body: [
          'Cookies are small text files stored on your device when you visit a website or use an app. They help us recognise you, remember your settings and improve your experience.',
        ],
      },
      {
        h: 'Types of cookies we use',
        body: [],
        bullets: [
          'Essential cookies — required to sign in, stream content and keep the Platform secure',
          'Preference cookies — remember your language, quality and playback settings',
          'Analytics cookies — help us understand what fans watch so we can improve',
          'Advertising cookies — used to limit repetition and measure the relevance of promotions',
        ],
      },
      {
        h: 'Managing cookies',
        body: [
          'You can control or delete cookies through your browser or device settings. Blocking essential cookies may prevent parts of the Platform from working, including sign-in and playback.',
        ],
      },
      {
        h: 'Third-party cookies',
        body: [
          'Some cookies are set by trusted partners, such as analytics and payment providers, whose use of cookies is governed by their own policies.',
        ],
      },
      {
        h: 'Updates',
        body: [
          'We may update this policy as our use of cookies evolves. The latest version will always be available on this page.',
        ],
      },
    ],
  },
  refund: {
    title: 'Refund & Cancellation',
    icon: 'rotate-ccw',
    intro:
      'This policy explains how subscription billing, cancellations and refunds work on Adiyogi Emperia. We aim to be fair and clear so you always know where you stand.',
    sections: [
      {
        h: 'Billing',
        body: [
          'Subscriptions are billed in advance on a monthly or annual basis, depending on the plan you choose. Your subscription renews automatically at the end of each billing cycle unless cancelled.',
        ],
      },
      {
        h: 'Cancelling your subscription',
        body: [
          'You can cancel at any time from Plans & passes or your profile settings. When you cancel, you keep access until the end of the current billing period; you will not be charged again after that.',
        ],
      },
      {
        h: 'Refunds',
        body: [
          'As access to digital content begins immediately, subscription fees are generally non-refundable once a billing cycle has started, except where required by law.',
        ],
        bullets: [
          'Duplicate or accidental charges will be refunded in full',
          'Verified service failures that prevent you from streaming for an extended period may qualify for a pro-rata credit or refund',
          'Free trials incur no charge if cancelled before the trial ends',
        ],
      },
      {
        h: 'How to request a refund',
        body: [
          'Raise a request through Help & support or email billing@adiyogiemperia.com within 7 days of the charge, including your registered email and payment reference. Approved refunds are returned to the original payment method within 5–7 business days.',
        ],
      },
      {
        h: 'Price changes',
        body: [
          'If we change subscription prices, we will notify you in advance. Changes apply from your next billing cycle, and you may cancel before they take effect.',
        ],
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    icon: 'triangle-alert',
    intro:
      'The information and content on Adiyogi Emperia are provided in good faith and for general informational and entertainment purposes. Please read this disclaimer carefully.',
    sections: [
      {
        h: 'Content accuracy',
        body: [
          'Live scores, statistics, schedules and match information are provided as accurately as possible but may be subject to delay or error. We do not warrant that such information is complete, current or error-free, and you should not rely on it as the sole basis for any decision.',
        ],
      },
      {
        h: 'Availability',
        body: [
          'Live streaming depends on broadcast rights, third-party networks and your internet connection. Content availability may vary by region and can change without notice. We do not guarantee uninterrupted or error-free streaming.',
        ],
      },
      {
        h: 'No professional advice',
        body: [
          'Nothing on the Platform constitutes financial, betting, legal or other professional advice. Any reliance you place on such content is strictly at your own risk.',
        ],
      },
      {
        h: 'External links',
        body: [
          'The Platform may contain links to third-party websites or services. We are not responsible for the content, accuracy or practices of those third parties.',
        ],
      },
      {
        h: 'Limitation of liability',
        body: [
          'To the maximum extent permitted by law, Adiyogi Emperia is not liable for any loss or damage arising from your use of, or inability to use, the Platform or the content on it.',
        ],
      },
    ],
  },
  contact: {
    title: 'Contact Us',
    icon: 'mail',
    isContact: true,
    intro:
      'We would love to hear from you. Whether you need help with your account, have feedback, or want to explore a partnership, here is how to reach us.',
    sections: [
      {
        h: 'Support hours',
        body: [
          'Our support team is available 9:00 AM to 11:00 PM IST, seven days a week. Most tickets receive a first response within a few hours.',
        ],
      },
      {
        h: 'Grievance Officer',
        body: [
          'In accordance with applicable law, our Grievance Officer can be reached at grievance@adiyogiemperia.com for complaints regarding content, privacy or platform conduct. We acknowledge complaints within 48 hours and aim to resolve them within 15 days.',
        ],
      },
    ],
  },
};

/** Processed page shape consumed by the Legal page component. */
export interface LegalPage {
  key: LegalKey;
  title: string;
  icon: string;
  intro: string;
  updated: string;
  isContact: boolean;
  sections: { h: string; body: string[]; bullets: string[]; hasBullets: boolean }[];
}

export const legalPages: Record<LegalKey, LegalPage> = legalOrder.reduce((acc, k) => {
  const p = legalPagesRaw[k];
  acc[k] = {
    key: k,
    title: p.title,
    icon: p.icon,
    intro: p.intro,
    updated: legalUpdated,
    isContact: !!p.isContact,
    sections: (p.sections || []).map((s) => ({
      h: s.h,
      body: s.body || [],
      bullets: s.bullets || [],
      hasBullets: !!(s.bullets && s.bullets.length),
    })),
  };
  return acc;
}, {} as Record<LegalKey, LegalPage>);
