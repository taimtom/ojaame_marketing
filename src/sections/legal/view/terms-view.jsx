'use client';

import { LegalPage } from '../legal-page';

// ----------------------------------------------------------------------

const CONTACT_EMAIL = 'ojaale.store@gmail.com';

const SECTIONS = [
  {
    title: '1. Introduction',
    content: `Welcome to Ojaa Me ("we", "our", or "us"). These Terms and Conditions govern your use of the Ojaa Me shop management platform available at ojaa.me and app.ojaa.me (the "Service").

By creating an account or using the Service, you agree to these Terms. If you do not agree, please do not use the Service.`,
  },
  {
    title: '2. Eligibility',
    content: `You must be at least 18 years old and have the legal authority to enter into a binding agreement to use Ojaa Me. If you are using the Service on behalf of a business, you represent that you have authority to bind that business to these Terms.`,
  },
  {
    title: '3. Account Registration',
    content: `To use Ojaa Me, you must create an account with accurate and complete information. You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account.

Notify us immediately at ${CONTACT_EMAIL} if you suspect unauthorized access to your account.`,
  },
  {
    title: '4. Use of the Service',
    content: `Ojaa Me provides tools for managing sales, inventory, invoices, credit customers, and business analytics. You agree to use the Service only for lawful business purposes and in compliance with applicable laws.

You may not:
• Reverse engineer, copy, or resell the Service without permission
• Upload malicious code or attempt to disrupt the platform
• Use the Service to store or process illegal content
• Share your account credentials with unauthorized users`,
  },
  {
    title: '5. Subscription and Payments',
    content: `Some features of Ojaa Me require a paid subscription. Pricing is displayed on our website and may change with reasonable notice. Subscriptions renew automatically unless cancelled before the renewal date.

Refunds are handled on a case-by-case basis. Contact us at ${CONTACT_EMAIL} for billing inquiries.`,
  },
  {
    title: '6. Your Data',
    content: `You retain ownership of the business data you enter into Ojaa Me (products, sales records, customer information, etc.). We process your data to provide the Service as described in our Privacy Policy.

You are responsible for ensuring you have the right to collect and store any customer or employee data you upload to the platform.`,
  },
  {
    title: '7. Intellectual Property',
    content: `Ojaa Me, including its software, design, branding, and documentation, is owned by us and protected by intellectual property laws. These Terms do not grant you any rights to our trademarks or proprietary technology beyond the limited license to use the Service.`,
  },
  {
    title: '8. Service Availability',
    content: `We strive to keep Ojaa Me available and reliable, but we do not guarantee uninterrupted access. We may perform maintenance, updates, or modifications that temporarily affect availability. We will make reasonable efforts to notify you of planned downtime.`,
  },
  {
    title: '9. Limitation of Liability',
    content: `To the fullest extent permitted by law, Ojaa Me is provided "as is" without warranties of any kind. We are not liable for indirect, incidental, or consequential damages arising from your use of the Service, including loss of data, revenue, or business opportunities.

Our total liability for any claim related to the Service is limited to the amount you paid us in the twelve (12) months preceding the claim.`,
  },
  {
    title: '10. Termination',
    content: `You may cancel your account at any time. We may suspend or terminate your access if you violate these Terms or if required by law. Upon termination, your right to use the Service ends, though provisions that should survive (such as liability limits) will remain in effect.`,
  },
  {
    title: '11. Changes to These Terms',
    content: `We may update these Terms from time to time. We will post the revised version on ojaa.me and update the "Last updated" date. Continued use of the Service after changes take effect constitutes acceptance of the updated Terms.`,
  },
  {
    title: '12. Contact Us',
    content: `If you have questions about these Terms and Conditions, contact us at:

Email: ${CONTACT_EMAIL}
Website: https://ojaa.me`,
  },
];

// ----------------------------------------------------------------------

export function TermsView() {
  return <LegalPage title="Terms and Conditions" lastUpdated="June 11, 2026" sections={SECTIONS} />;
}
