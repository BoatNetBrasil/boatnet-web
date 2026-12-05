import { pt } from './pt'
import type { LegalBundle, LegalDoc } from './types'
import { COMPANY_ADDRESS, COMPANY_NAME, LEGAL_EMAIL } from './types'

const privacy: LegalDoc = {
  slug: 'privacidade',
  title: 'Privacy Policy',
  intro:
    'This policy explains which personal data Boat Net collects, why we collect it, who we share it with, how long we keep it and what rights you have over it.',
  seoTitle: 'Privacy Policy | Boat Net',
  seoDescription: 'How Boat Net collects, uses, shares and protects your personal data under Brazilian data protection law.',
  blocks: [
    { t: 'h2', x: 'Who we are' },
    { t: 'p', x: `${COMPANY_NAME}, located at ${COMPANY_ADDRESS}, Brazil, is the controller of personal data processed in the app and on this website, under the Brazilian General Data Protection Law (Law 13.709/2018, "LGPD").` },
    { t: 'p', x: `For anything related to personal data, write to <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>.` },

    { t: 'h2', x: 'What we collect' },
    { t: 'h3', x: 'Data you provide' },
    { t: 'ul', x: [
      'Name, email and phone number, at sign-up.',
      'Profile photo, if you choose to upload one.',
      'City and region.',
      'Identification documents, when you request partner verification.',
      'Company details, if you register as a partner: legal name, tax ID, segment and contact.',
      'Messages sent through the in-app support chat.',
      'Photos, descriptions and conditions of listings, if you are a partner.'
    ] },
    { t: 'h3', x: 'Data collected automatically' },
    { t: 'ul', x: [
      'Approximate location, only when you authorise it, to show nearby offers.',
      'Device model, operating system version and technical device identifiers.',
      'Access and usage logs.',
      'IP address.'
    ] },
    { t: 'h3', x: 'Payment data' },
    { t: 'note', x: 'Boat Net does not store credit card numbers. Payments are processed by Stripe, which is PCI-DSS certified. We receive only the transaction confirmation, the last digits of the card and the card brand.' },

    { t: 'h2', x: 'Why we process your data' },
    { t: 'table', head: ['Purpose', 'Legal basis'], rows: [
      ['Creating and maintaining your account', 'Performance of a contract'],
      ['Intermediating bookings, purchases and services', 'Performance of a contract'],
      ['Processing payments and transfers', 'Performance of a contract'],
      ['Verifying partner identity', 'Legitimate interest and fraud prevention'],
      ['Providing support', 'Performance of a contract'],
      ['Sending notifications about your orders', 'Performance of a contract'],
      ['Showing offers near you', 'Consent'],
      ['Preventing fraud and misuse', 'Legitimate interest'],
      ['Complying with tax and legal obligations', 'Legal obligation']
    ] },

    { t: 'h2', x: 'Who we share it with' },
    { t: 'ul', x: [
      '<strong>Platform partners</strong> (marinas, operators, shops, service providers): they receive only what is needed to deliver the service you booked — your name, contact details and order information.',
      '<strong>Stripe</strong>: payment processing.',
      '<strong>Amazon Web Services</strong>: infrastructure hosting. Data is stored in the São Paulo region.',
      '<strong>Public authorities</strong>: only under a court order or legal obligation.'
    ] },
    { t: 'note', x: 'Boat Net does not sell personal data and does not share it with third parties for advertising purposes.' },

    { t: 'h2', x: 'How long we keep it' },
    { t: 'table', head: ['Data', 'Period', 'Reason'], rows: [
      ['Account data', 'While the account exists', 'Service delivery'],
      ['Transaction records', '5 years after the transaction', 'Tax law and Consumer Protection Code'],
      ['Verification documents', 'While the badge is active, plus 5 years', 'Fraud prevention and legal defence'],
      ['Access logs', '6 months', 'Brazilian Internet Civil Framework'],
      ['Support messages', '2 years', 'Service history']
    ] },
    { t: 'p', x: 'After your account is closed, data is deleted, except what the law requires us to keep — which is stored under restricted access and used solely for that purpose.' },

    { t: 'h2', x: 'Your rights' },
    { t: 'p', x: 'At any time you may:' },
    { t: 'ul', x: [
      'Confirm that we process your data.',
      'Access the data we hold about you.',
      'Correct incomplete, inaccurate or outdated data.',
      'Request anonymisation, blocking or deletion of unnecessary data or data processed unlawfully.',
      'Request portability of your data.',
      'Know who we share your data with.',
      'Withdraw consent.',
      'Object to processing based on legitimate interest.'
    ] },
    { t: 'p', x: `To exercise any of these rights, write to <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. We respond within 15 days.` },
    { t: 'p', x: 'You can also delete your account directly in the app. See <a href="./excluir-conta">Delete my account</a>.' },

    { t: 'h2', x: 'App permissions' },
    { t: 'h3', x: 'Location' },
    { t: 'p', x: 'We request location access only when you use the map or proximity search. You may decline and keep using the app — you will simply enter your region manually. Permission can be revoked at any time in your device settings.' },
    { t: 'h3', x: 'Photos' },
    { t: 'p', x: 'Used so you can pick profile and listing images from your gallery. We only receive the images you select; we do not read your gallery.' },
    { t: 'h3', x: 'Camera' },
    { t: 'p', x: 'Used only if you choose to scan your card number at checkout instead of typing it.' },
    { t: 'p', x: 'All permissions are optional and can be revoked in your device settings.' },

    { t: 'h2', x: 'Security' },
    { t: 'p', x: 'We use encryption in transit (HTTPS/TLS) and at rest, role-based access control, audit logging of sensitive operations and continuous database backup.' },
    { t: 'p', x: 'No system is immune to incidents. If a security incident occurs with relevant risk to your rights, we will notify you and the Brazilian Data Protection Authority within the legal deadlines.' },

    { t: 'h2', x: 'International transfers' },
    { t: 'p', x: 'Data is stored in Brazil. Some providers, such as Stripe, may process data outside the country to complete a payment. In those cases the transfer relies on the safeguards set out in the LGPD.' },

    { t: 'h2', x: 'Minors' },
    { t: 'p', x: 'Boat Net is intended for people aged 18 or over and does not knowingly collect data from children or adolescents. If we identify such an account, it will be closed and the data deleted.' },

    { t: 'h2', x: 'Changes to this policy' },
    { t: 'p', x: 'We may update this policy. Material changes will be communicated in the app or by email at least 15 days in advance, and the update date at the top of this page will change.' },

    { t: 'h2', x: 'Contact' },
    { t: 'p', x: `Questions, requests or complaints about privacy: <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>.` },
    { t: 'p', x: 'You may also file a complaint with the Brazilian Data Protection Authority (ANPD).' }
  ]
}

const terms: LegalDoc = {
  slug: 'termos',
  title: 'Terms of Use',
  intro:
    'By using the Boat Net app or website, you agree to these Terms. They explain what the platform does, what each party is responsible for, and how orders, payments and cancellations work.',
  seoTitle: 'Terms of Use | Boat Net',
  seoDescription: 'Boat Net platform terms: intermediation, orders, payments, cancellation and responsibilities.',
  blocks: [
    { t: 'h2', x: '1. What Boat Net is' },
    { t: 'p', x: `Boat Net is an <strong>intermediation platform</strong> operated by ${COMPANY_NAME}. We connect people interested in boats, tours, nautical services and marina berths with partners who offer those products and services.` },
    { t: 'note', x: 'Boat Net does not own boats, does not operate tours and does not perform nautical services. The partner delivers the service. Boat Net provides the digital environment, the verification process, the payment method and support.' },

    { t: 'h2', x: '2. Who can use it' },
    { t: 'p', x: 'You must be 18 or older with full legal capacity. Partners need an active company registration or professional licence compatible with the activity offered, plus the licences required by Brazilian maritime law.' },

    { t: 'h2', x: '3. Your account' },
    { t: 'p', x: 'You are responsible for keeping your credentials secure and for all activity carried out under your account. Provide accurate information and keep it up to date.' },
    { t: 'p', x: 'We may suspend or close accounts with false information, signs of fraudulent use or breach of these Terms.' },

    { t: 'h2', x: '4. Verified partners' },
    { t: 'p', x: 'The verified partner badge means we reviewed the documents submitted by the partner and that they were in order at the time of review.' },
    { t: 'note', x: 'Verification confirms identity and documentary compliance. It is not a guarantee of quality, availability or suitability of the service to your expectations.' },

    { t: 'h2', x: '5. How an order works' },
    { t: 'ol', x: [
      'You choose an offer and place an order.',
      'The partner accepts or declines.',
      'Once accepted, payment is processed.',
      'The service is delivered under the conditions shown in the offer.',
      'Once delivered, the order is closed.'
    ] },
    { t: 'p', x: 'The specific conditions of each offer — date, time, duration, what is included, number of people, meeting point and cancellation rules — are set by the partner and shown before you confirm.' },

    { t: 'h2', x: '6. Payments' },
    { t: 'p', x: 'Payments are processed by <strong>Stripe</strong>. Boat Net does not store full card details.' },
    { t: 'p', x: 'By confirming an order you authorise the charge of the total amount shown. In some flows the amount is authorised when the order is placed and captured only when the partner confirms delivery.' },
    { t: 'p', x: 'Accepted payment methods are shown in the app and may vary by service type.' },

    { t: 'h2', x: '7. How Boat Net is paid' },
    { t: 'p', x: 'Boat Net charges an <strong>intermediation fee</strong> on transactions made through the platform. The percentage varies by service type, offer category and the terms agreed with each partner.' },
    { t: 'note', x: 'The exact amount you pay is always shown itemised before you confirm an order. You are never charged an amount you have not seen and confirmed in advance.' },
    { t: 'p', x: 'For partners, the applicable commercial terms — percentages, transfer schedules and any fixed fees — are set out in the partnership agreement signed with Boat Net.' },

    { t: 'h2', x: '8. Cancellation and refunds' },
    { t: 'p', x: 'Cancellation rules for each offer are set by the partner and shown before booking. Read them before confirming.' },
    { t: 'h3', x: 'Right of withdrawal' },
    { t: 'p', x: 'Under article 49 of the Brazilian Consumer Protection Code, you may withdraw from a booking within 7 calendar days of purchase, provided the service has not yet been delivered.' },
    { t: 'h3', x: 'Refunds' },
    { t: 'p', x: 'Approved refunds are processed to the original payment method. The time to credit depends on your card issuer and is outside Boat Net’s control.' },
    { t: 'h3', x: 'No-show' },
    { t: 'p', x: 'If either party fails to attend at the agreed time and place, the conditions shown in the offer at the time of booking apply.' },
    { t: 'h3', x: 'Cancellation by the partner' },
    { t: 'p', x: 'If a partner cancels a service you have already paid for, you are entitled to a full refund, without prejudice to other rights granted by law.' },

    { t: 'h2', x: '9. Disputes' },
    { t: 'p', x: 'If something does not go as agreed, open a support conversation from the order itself in the app. Boat Net will mediate between you and the partner, with access to the full history.' },
    { t: 'p', x: 'Mediation by Boat Net does not remove your right to turn to consumer protection bodies or the courts.' },

    { t: 'h2', x: '10. Responsibilities' },
    { t: 'h3', x: 'Boat Net' },
    { t: 'ul', x: [
      'Keeping the platform available and functional.',
      'Processing payments securely.',
      'Reviewing documents submitted by partners.',
      'Providing support and mediating disputes.',
      'Handling your data as described in the Privacy Policy.'
    ] },
    { t: 'h3', x: 'The partner' },
    { t: 'ul', x: [
      'Delivering the service as advertised.',
      'Keeping documents, licences and insurance required by maritime law up to date.',
      'Ensuring adequate safety and maintenance of boats and equipment.',
      'Complying with maritime authority rules.',
      'Providing truthful information in listings.'
    ] },
    { t: 'h3', x: 'You' },
    { t: 'ul', x: [
      'Providing truthful information.',
      'Attending at the agreed time and place.',
      'Following the safety instructions of the partner and crew.',
      'Using the platform in good faith and in accordance with the law.'
    ] },
    { t: 'p', x: 'Boat Net is not liable for damages arising from the delivery of the service by the partner, except in the cases of liability set out by law, in particular the Consumer Protection Code, and without prejudice to dispute mediation.' },

    { t: 'h2', x: '11. Published content' },
    { t: 'p', x: 'Partners are responsible for the content of their listings. By publishing, the partner declares they hold the rights to the images and information and authorises Boat Net to display them on the platform and in platform promotional material.' },
    { t: 'p', x: 'We may remove, without prior notice, content that is illegal, misleading, offensive, infringes third-party rights or breaches these Terms.' },

    { t: 'h2', x: '12. Misuse' },
    { t: 'p', x: 'It is prohibited to use the platform to: circumvent the payment process, book outside the platform services discovered through it, publish false information, discriminate, harass other users, scrape data automatically, or attempt to compromise system security.' },

    { t: 'h2', x: '13. Support' },
    { t: 'p', x: 'Boat Net support happens <strong>inside the app</strong>, in our own chat, which preserves the context and history of your journey. See the <a href="./suporte">Support</a> page.' },

    { t: 'h2', x: '14. Closing your account' },
    { t: 'p', x: 'You may close your account at any time in the app. Orders in progress must be completed or cancelled first. See <a href="./excluir-conta">Delete my account</a>.' },
    { t: 'p', x: 'We may close accounts that breach these Terms, with prior notice whenever possible.' },

    { t: 'h2', x: '15. Availability' },
    { t: 'p', x: 'We work to keep the platform available, but it may be unavailable due to maintenance, technical failures or events beyond our control. We do not guarantee uninterrupted availability.' },

    { t: 'h2', x: '16. Changes to these Terms' },
    { t: 'p', x: 'We may change these Terms. Material changes will be communicated at least 15 days in advance in the app or by email. Continued use after that period means acceptance of the new version.' },

    { t: 'h2', x: '17. Governing law and jurisdiction' },
    { t: 'p', x: 'These Terms are governed by Brazilian law. The courts of São Paulo/SP are elected to settle disputes, without prejudice to the consumer’s right to sue in their own place of residence.' },

    { t: 'h2', x: '18. Contact' },
    { t: 'p', x: `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

const support: LegalDoc = {
  slug: 'suporte',
  title: 'Support',
  intro: 'Boat Net support happens inside the app, where we have the history of your order and account. That makes help faster and more accurate.',
  seoTitle: 'Support | Boat Net',
  seoDescription: 'How to reach Boat Net: in-app support, contact email and answers to common questions.',
  blocks: [
    { t: 'h2', x: 'In the app' },
    { t: 'p', x: '<strong>General support:</strong> Profile → Support → New conversation.' },
    { t: 'p', x: '<strong>About a specific order:</strong> open the order and tap Support. The conversation arrives already linked to that order, with full context.' },

    { t: 'h2', x: 'By email' },
    { t: 'p', x: `If you cannot access the app, write to <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. We reply within 2 business days.` },

    { t: 'h2', x: 'Privacy and personal data' },
    { t: 'p', x: `Requests about your data — access, correction, deletion, portability — should be sent to <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. We respond within 15 days, as required by Brazilian data protection law.` },

    { t: 'h2', x: 'Partnerships' },
    { t: 'p', x: 'If you run a marina, operate tours, sell boats or provide nautical services, use the partnership form on the home page. The website form is exclusively for new partnerships — it is not a customer service channel.' },

    { t: 'h2', x: 'Frequently asked questions' },
    { t: 'h3', x: 'I cannot sign in to my account.' },
    { t: 'p', x: 'Use "Forgot my password" on the login screen. If the email does not arrive within a few minutes, check your spam folder. If the problem persists, write to the address above with your registered email.' },
    { t: 'h3', x: 'My payment was declined.' },
    { t: 'p', x: 'Check the card details, the available limit and whether your bank blocked the transaction for security. If it keeps failing, contact us in the app chat.' },
    { t: 'h3', x: 'I want to cancel an order.' },
    { t: 'p', x: 'Open the order in the app and choose cancel. The conditions depend on the policy shown in the offer at the time of booking.' },
    { t: 'h3', x: 'The service was not as advertised.' },
    { t: 'p', x: 'Open a support conversation from the order itself. We will mediate with the partner, with access to the history.' },
    { t: 'h3', x: 'I have not received my refund.' },
    { t: 'p', x: 'Approved refunds return to the original payment method. The time depends on your card issuer and usually takes between 5 and 30 days. After that, contact us.' },
    { t: 'h3', x: 'I want to delete my account.' },
    { t: 'p', x: 'See <a href="./excluir-conta">Delete my account</a>.' },

    { t: 'h2', x: 'Address' },
    { t: 'p', x: `${COMPANY_NAME}<br>${COMPANY_ADDRESS}<br>Brazil` }
  ]
}

const deleteAccount: LegalDoc = {
  slug: 'excluir-conta',
  title: 'Delete my account',
  intro: 'You can delete your Boat Net account at any time, directly in the app, without contacting us.',
  seoTitle: 'How to delete your account | Boat Net',
  seoDescription: 'Step by step to delete your Boat Net account, what is erased, what the law requires us to keep and for how long.',
  blocks: [
    { t: 'h2', x: 'In the app' },
    { t: 'ol', x: [
      'Open the Boat Net app.',
      'Tap <strong>Profile</strong>.',
      'Tap <strong>Settings</strong>.',
      'Tap <strong>Delete account</strong>.',
      'Confirm the deletion.'
    ] },
    { t: 'p', x: 'The request is recorded immediately and processed within 30 days.' },

    { t: 'h2', x: 'If you no longer have access to the app' },
    { t: 'p', x: `Write to <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a> from your registered email address requesting account deletion.` },
    { t: 'p', x: 'We may ask for additional information to confirm your identity before proceeding. This protects you against deletion requests made by third parties. We respond within 15 days.' },

    { t: 'h2', x: 'What is erased' },
    { t: 'ul', x: [
      'Account details: name, email, phone and city.',
      'Profile photo.',
      'Preferences and settings.',
      'Favourites list.',
      'Verification documents.',
      'Support conversation history.',
      'Published listings, if you are a partner.'
    ] },

    { t: 'h2', x: 'What we must keep, and why' },
    { t: 'p', x: 'Some data cannot be erased immediately because the law requires us to retain it:' },
    { t: 'table', head: ['Data', 'Period', 'Legal basis'], rows: [
      ['Transaction records and invoices', '5 years', 'Tax law and Consumer Protection Code'],
      ['Application access logs', '6 months', 'Brazilian Internet Civil Framework (Law 12.965/2014)'],
      ['Data related to an ongoing dispute', 'Until resolved', 'Exercise of rights in legal proceedings']
    ] },
    { t: 'p', x: 'This data is held under restricted access, used solely to meet the legal obligation, and deleted once the period ends.' },

    { t: 'h2', x: 'Before you delete' },
    { t: 'ul', x: [
      '<strong>Orders in progress</strong> must be completed or cancelled first.',
      '<strong>Pending refunds</strong> should be settled first, or you may have difficulty receiving them.',
      '<strong>Wallet balance</strong>, if any, should be withdrawn first.',
      '<strong>Deletion is permanent.</strong> The account cannot be recovered afterwards. To return, you will need to create a new account.'
    ] },

    { t: 'h2', x: 'Just want to stop notifications?' },
    { t: 'p', x: 'You do not need to delete your account. In Profile → Notifications you can turn off each type of alert separately.' },

    { t: 'h2', x: 'Questions' },
    { t: 'p', x: `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

export const en: LegalBundle = {
  chrome: {
    heading: 'Legal',
    items: {
      privacidade: 'Privacy Policy',
      termos: 'Terms of Use',
      suporte: 'Support',
      'excluir-conta': 'Delete my account',
      parceiros: 'Partner Terms'
    },
    back: 'Back to home',
    updatedLabel: 'Last updated',
    updatedDate: '2 August 2026',
    prevailNotice:
      'Boat Net operates in Brazil. This is a translation provided for convenience; in the event of any discrepancy, the Portuguese version prevails.',
    rights: 'All rights reserved.'
  },
  docs: { privacidade: privacy, termos: terms, suporte: support, 'excluir-conta': deleteAccount, parceiros: pt.docs.parceiros }
}
