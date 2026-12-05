import type { LegalBundle, LegalDoc } from './types'
import { COMPANY_ADDRESS, COMPANY_CNPJ, COMPANY_NAME, LEGAL_EMAIL } from './types'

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
    { t: 'p', x: `<strong>Company registration:</strong> CNPJ ${COMPANY_CNPJ}. <strong>Privacy channel (data protection officer):</strong> <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>, subject “Privacy”. As a small-sized processing agent (ANPD Resolution 2/2022), we keep this channel to serve data subjects.` },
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
    { t: 'ul', x: [`CPF (Brazilian tax ID), at payment, to identify the payer and prevent fraud.`, `Reports and blocks you submit.`] },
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
  title: `Terms of Use`,
  intro: `By using the Boat Net app or website you agree to these Terms. They explain what the platform does, how requests, payments and cancellations work, and what each party is responsible for.`,
  seoTitle: `Terms of Use | Boat Net`,
  seoDescription: `Boat Net terms of use: intermediation, requests, payment, commission, cancellation, boat sales and responsibilities.`,
  blocks: [
    { t: 'h2', x: `1. Who we are` },
    { t: 'p', x: `Boat Net is operated by ${COMPANY_NAME}, CNPJ ${COMPANY_CNPJ}, headquartered at ${COMPANY_ADDRESS}, Brazil. By creating an account or using the app and this website, you confirm that you have read and accept these Terms and the <a href="./privacidade">Privacy Policy</a>.` },
    { t: 'h2', x: `2. What Boat Net is` },
    { t: 'p', x: `Boat Net is an <strong>intermediation platform</strong> that connects people with partners in the nautical market: marinas, tour operators, boat rental companies, marine service providers and sellers of boats. The categories are: boat rental, tours and tourism, marine services, marina berths, and buying and selling.` },
    { t: 'note', x: `Boat Net does not own the boats, does not provide the advertised services and is not a party to boat purchase agreements. Each service is performed by the partner identified in the listing and in the order.` },
    { t: 'h2', x: `3. Who can use it` },
    { t: 'ul', x: [
      `People aged 18 or over with full legal capacity.`,
      `Partners who receive payments through the app must have an active Brazilian company registration (CNPJ or MEI), submit the documents requested for verification and accept the <a href="./parceiros">Partner Terms</a>.`
    ] },
    { t: 'h2', x: `4. Your account` },
    { t: 'p', x: `You are responsible for the information you provide and for keeping your login secure. Let us know through Support if you suspect misuse. We may suspend or close accounts with false information, fraud or breach of these Terms.` },
    { t: 'h2', x: `5. How an order works (rental, tour, service and berth)` },
    { t: 'ol', x: [
      `You choose the offer, the date and the start time. All times are <strong>Brasília time</strong>.`,
      `The order is <strong>“Waiting for partner”</strong>. The partner may accept or decline it (for example, due to unavailability or bad weather). If declined, nothing is charged.`,
      `Once accepted, you see the <strong>Pay</strong> button. Before paying, the app shows a summary: service, partner, date, total amount and cancellation policy.`,
      `Payment is charged <strong>immediately</strong> and the order becomes <strong>“Confirmed”</strong>.`,
      `After the service, the partner marks the order as <strong>“Completed”</strong>.`
    ] },
    { t: 'p', x: `Items not included in the order price (for example, a skipper, extra fuel or food and drinks on board) are stated in the listing or the order and agreed directly with the partner in the order chat. If an order is not paid by the service date, it expires and nothing is charged.` },
    { t: 'h2', x: `6. Price and payment` },
    { t: 'ul', x: [
      `The price is set by the partner and calculated by our server. <strong>The amount you see before paying is the amount charged.</strong>`,
      `<strong>You do not pay any service fee to Boat Net.</strong>`,
      `Payments are processed by <strong>Stripe</strong>, a payment institution. Boat Net does not store your card number. The charge appears on your statement as <strong>BOAT NET</strong>.`,
      `At the moment, payments in the app are made by credit card.`
    ] },
    { t: 'h2', x: `7. How Boat Net is paid` },
    { t: 'p', x: `Boat Net is paid by its partners: <strong>10%</strong> of the value of rental, tour, tourism, service and marina berth orders; and <strong>1%</strong> of the sale price for boat sales closed from a contact made through the platform, paid by the seller outside the app. Customers and buyers pay no commission.` },
    { t: 'h2', x: `8. Cancellation and refunds` },
    { t: 'h3', x: `Cancellation by the customer after payment` },
    { t: 'table', head: [`When you cancel`, `Refund`], rows: [
      [`Within 7 days after payment, provided the service has not yet taken place (right of withdrawal, art. 49 of the Brazilian Consumer Protection Code)`, `<strong>100%</strong>`],
      [`7 days or more before the service date`, `<strong>100%</strong>`],
      [`Between 7 days and 48 hours before`, `<strong>50%</strong>`],
      [`Less than 48 hours before, or no-show`, `<strong>No refund</strong>`]
    ] },
    { t: 'p', x: `<strong>Cancellation by the partner, due to bad weather, by order of the Brazilian Navy or by Boat Net:</strong> 100% refund.` },
    { t: 'ul', x: [
      `Before payment, you can cancel the request at any time at no cost.`,
      `The app shows how much you will get back before you confirm the cancellation.`,
      `Refunds are made automatically to the card used for payment. The time it takes to appear on your statement depends on your bank.`
    ] },
    { t: 'h2', x: `9. Buying and selling boats` },
    { t: 'p', x: `On sale listings you send a <strong>purchase request</strong>. There is no payment in the app. Negotiation, viewing, survey, documentation (such as registration with the Brazilian Harbour Master) and payment are handled directly between buyer and seller.` },
    { t: 'note', x: `Boat Net does not guarantee the condition, documentation or ownership of the boat. We recommend a professional survey and checking the documents before any payment.` },
    { t: 'h2', x: `10. Verified partners` },
    { t: 'p', x: `The verified badge means we reviewed the partner's documents and they were in order at the time of review. It is not a guarantee of quality or that the service will meet your expectations.` },
    { t: 'h2', x: `11. Safety and responsibilities` },
    { t: 'h3', x: `The partner` },
    { t: 'ul', x: [
      `Performs the service as advertised.`,
      `Keeps the boat and its documents up to date, a licensed skipper, safety equipment and insurance where required.`,
      `Complies with the rules of the Maritime Authority.`
    ] },
    { t: 'h3', x: `You` },
    { t: 'ul', x: [
      `Follow the safety instructions of the partner and crew, respect the maximum capacity and wear a life jacket when instructed.`,
      `Arrive at the agreed time and place and use the platform in good faith.`
    ] },
    { t: 'h3', x: `Boat Net` },
    { t: 'p', x: `Verifies partners' documents before releasing payouts, provides protected payment, support and mediation in the app, and is liable within the limits of the Brazilian Consumer Protection Code.` },
    { t: 'h2', x: `12. Content, reports and blocking` },
    { t: 'p', x: `Whoever publishes listings, photos and messages is responsible for that content. False, illegal, offensive or misleading content may be removed and the account suspended. You can <strong>report</strong> listings and messages and <strong>block</strong> users directly in the app; we review reports and take action.` },
    { t: 'h2', x: `13. What is not allowed` },
    { t: 'p', x: `Using the app for fraud; publishing false information; arranging payment outside the platform for orders started in the app; harassing or offending others; scraping data; breaking the law or infringing the rights of others.` },
    { t: 'h2', x: `14. Support and complaints` },
    { t: 'p', x: `Support is provided in the app's <strong>Support chat</strong> (Profile → Support) and by email at <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. We reply within 5 days. See the <a href="./suporte">Support</a> page.` },
    { t: 'h2', x: `15. Closing your account` },
    { t: 'p', x: `You can request account deletion at any time in <strong>Profile → Privacy → Request account deletion</strong> (“Solicitar exclusão da conta”), after completing or cancelling any ongoing orders. See <a href="./excluir-conta">Delete my account</a>.` },
    { t: 'h2', x: `16. Availability` },
    { t: 'p', x: `We work to keep the platform available, but it may be unavailable due to maintenance, technical failures or events beyond our control.` },
    { t: 'h2', x: `17. Changes` },
    { t: 'p', x: `We may update these Terms. Material changes will be announced in the app at least 15 days in advance.` },
    { t: 'h2', x: `18. Governing law and jurisdiction` },
    { t: 'p', x: `These Terms are governed by Brazilian law. The courts of São Paulo/SP are chosen, without prejudice to the consumer's right to file a claim in their own place of residence.` },
    { t: 'h2', x: `19. Contact` },
    { t: 'p', x: `${COMPANY_NAME} · CNPJ ${COMPANY_CNPJ}<br>${COMPANY_ADDRESS}<br><a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

const partnerTerms: LegalDoc = {
  slug: 'parceiros',
  title: `Partner Terms`,
  intro: `Conditions for marinas, tour operators, rental companies, marine service providers and sellers who offer their services through Boat Net. Acceptance takes place in the app, during partner registration.`,
  seoTitle: `Partner Terms | Boat Net`,
  seoDescription: `Rules for Boat Net partners: requirements, listings, 10% and 1% commission, payouts, cancellations, invoices and responsibilities.`,
  blocks: [
    { t: 'h2', x: `1. Parties and purpose` },
    { t: 'p', x: `These Terms are entered into between ${COMPANY_NAME}, CNPJ ${COMPANY_CNPJ} (“Boat Net”) and the partner identified in the registration (“Partner”). The purpose is <strong>paid intermediation</strong>: Boat Net promotes the Partner's offers, receives orders and payments from customers and passes the amounts on to the Partner. The Partner performs the service and is responsible for it. These Terms complement the <a href="./termos">Terms of Use</a>.` },
    { t: 'h2', x: `2. Partner requirements` },
    { t: 'ul', x: [
      `Active CNPJ or MEI with a compatible activity.`,
      `Boats registered with the Harbour Master, documents up to date, a licensed skipper, safety equipment and insurance where required.`,
      `Registration with Cadastur (Brazilian Ministry of Tourism) where the activity requires it (tours and tourism).`,
      `A bank account or Pix key held by the Partner itself to receive payouts.`,
      `Keep all of the above valid during the partnership and inform Boat Net of any change.`
    ] },
    { t: 'h2', x: `3. Listings, prices and availability` },
    { t: 'ul', x: [
      `The Partner sets prices, conditions and listing information and guarantees they are true. Items not included in the price must be described.`,
      `The Partner must accept or decline each request promptly and decline when not available.`,
      `Boat Net may review, pause or remove listings and suspend accounts in case of false information, upheld reports, repeated complaints or breach of these Terms.`
    ] },
    { t: 'h2', x: `4. Commission` },
    { t: 'ul', x: [
      `<strong>10%</strong> of the value of each rental, tour, tourism, service or berth order paid through the app. The payment processing fee is included in this 10%.`,
      `<strong>1%</strong> of the sale price of a boat sold to a buyer introduced by Boat Net, paid by the seller outside the app (Pix or bank slip, against a Boat Net invoice) within 5 business days after the purchase agreement is signed. The commission is due even if the deal is closed directly between the parties within 12 months after Boat Net introduced the buyer (arts. 725 and 727 of the Brazilian Civil Code). The Partner must record “Deal closed” or “Not closed” in the app.`
    ] },
    { t: 'h2', x: `5. Payouts` },
    { t: 'ul', x: [
      `The order value, minus the commission, becomes available for payout <strong>7 days after</strong> the order is marked as Completed, provided there is no open refund or dispute. Until then it appears in the dashboard as “To receive”.`,
      `The payout is made within <strong>30 days</strong> after the service is completed, by transfer to the Partner's account.`,
      `In a late cancellation by the customer (50% refund or no refund), the retained amount is paid to the Partner, minus the commission, under the same rules.`
    ] },
    { t: 'h2', x: `6. Cancellations by the Partner` },
    { t: 'ul', x: [
      `If the Partner cancels a paid order for its own reasons (unavailability, a problem with the boat, withdrawal), the customer receives 100% and the payment processing fee for that transaction may be deducted from future payouts.`,
      `Cancellation due to bad weather or by order of the Maritime Authority does not result in any deduction.`,
      `Repeated cancellations may lead to account suspension.`
    ] },
    { t: 'h2', x: `7. Invoices and taxes` },
    { t: 'p', x: `The Partner issues the service invoice to the customer for the full order value. Boat Net issues an invoice only for its commission. Each party is responsible for its own taxes.` },
    { t: 'h2', x: `8. Liability and right of recourse` },
    { t: 'p', x: `The Partner is responsible for performing the service, for safety on board and for any damage caused to customers or third parties. If Boat Net is ordered to pay or has to compensate anyone because of a failure by the Partner, the Partner will reimburse Boat Net, which may deduct the amount from future payouts.` },
    { t: 'h2', x: `9. Conduct` },
    { t: 'p', x: `It is forbidden to arrange payment outside the app for orders started in the app, ask customers for card details, publish false content or third-party content without permission, discriminate against customers or break safety rules.` },
    { t: 'h2', x: `10. Personal data` },
    { t: 'p', x: `The Partner uses customers' data (name, contact and order details) only to fulfil the order, does not share it with third parties and does not use it for marketing without the customer's consent.` },
    { t: 'h2', x: `11. Term and termination` },
    { t: 'p', x: `Indefinite term. Either party may end the partnership through the app or by email, keeping the obligations for orders already confirmed and any commissions due.` },
    { t: 'h2', x: `12. Changes and jurisdiction` },
    { t: 'p', x: `Boat Net may update these Terms with 15 days' notice. The courts of São Paulo/SP are chosen.` },
    { t: 'h2', x: `13. Contact` },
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
      'Tap <strong>Privacy</strong>.',
      'Tap <strong>Request account deletion</strong> (“Solicitar exclusão da conta”).',
      'Confirm the request.'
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
      '<strong>Partners:</strong> amounts still “To receive” continue to be paid out under the Partner Terms.',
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
    updatedDate: '5 December 2026',
    prevailNotice:
      'Boat Net operates in Brazil. This is a translation provided for convenience; in the event of any discrepancy, the Portuguese version prevails.',
    rights: 'All rights reserved.'
  },
  docs: { privacidade: privacy, termos: terms, suporte: support, 'excluir-conta': deleteAccount, parceiros: partnerTerms }
}
