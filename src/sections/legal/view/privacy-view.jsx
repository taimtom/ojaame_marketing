'use client';

import { LegalPage } from '../legal-page';

// ----------------------------------------------------------------------

const CONTACT_EMAIL = 'ojaale.store@gmail.com';

const SECTIONS = [
  {
    title: '1. Introduction',
    content: `Ojaa Me ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and share information when you use our shop management platform at ojaa.me and app.ojaa.me (the "Service").

By using Ojaa Me, you agree to the practices described in this policy.`,
  },
  {
    title: '2. Information We Collect',
    content: `We collect the following types of information:

Account Information: Name, email address, phone number, business name, and password when you register.

Business Data: Products, inventory, sales records, invoices, customer details, and other data you enter into the platform.

Usage Data: Log data such as IP address, browser type, device information, pages visited, and features used.

Payment Information: Billing details processed through our payment providers. We do not store full credit card numbers on our servers.

Communications: Messages you send to our support team.`,
  },
  {
    title: '3. How We Use Your Information',
    content: `We use your information to:
• Provide, maintain, and improve the Ojaa Me platform
• Process transactions and manage your subscription
• Send service-related notifications and support responses
• Analyze usage to improve features and performance
• Detect and prevent fraud, abuse, or security issues
• Comply with legal obligations`,
  },
  {
    title: '4. Data Storage and Security',
    content: `Your data is stored on secure servers with encryption in transit and at rest where applicable. We implement industry-standard security measures including access controls, monitoring, and regular backups.

While we take reasonable steps to protect your information, no method of transmission or storage is 100% secure. You are responsible for keeping your account credentials safe.`,
  },
  {
    title: '5. Sharing Your Information',
    content: `We do not sell your personal information. We may share data with:

Service Providers: Third parties that help us operate the platform (hosting, payment processing, email delivery), bound by confidentiality agreements.

Legal Requirements: When required by law, court order, or to protect our rights and safety.

Business Transfers: In connection with a merger, acquisition, or sale of assets, with notice to affected users.

We may share aggregated, anonymized data that cannot identify you for analytics and research purposes.`,
  },
  {
    title: '6. Your Rights',
    content: `Depending on your location, you may have the right to:
• Access the personal data we hold about you
• Correct inaccurate information
• Request deletion of your data
• Export your business data
• Withdraw consent where processing is based on consent
• Object to certain processing activities

To exercise these rights, contact us at ${CONTACT_EMAIL}. We will respond within a reasonable timeframe.`,
  },
  {
    title: '7. Cookies and Tracking',
    content: `We use cookies and similar technologies to keep you signed in, remember your preferences, and understand how the Service is used. You can control cookies through your browser settings, though disabling them may affect functionality.`,
  },
  {
    title: '8. Third-Party Services',
    content: `Ojaa Me may integrate with third-party services (payment gateways, analytics tools, etc.). These services have their own privacy policies, and we encourage you to review them. We are not responsible for the practices of third-party services.`,
  },
  {
    title: '9. Data Retention',
    content: `We retain your account and business data for as long as your account is active. If you delete your account, we will remove or anonymize your personal data within a reasonable period, except where retention is required by law or for legitimate business purposes (such as resolving disputes).`,
  },
  {
    title: '10. Children\'s Privacy',
    content: `Ojaa Me is a business platform not intended for individuals under 18. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, contact us and we will delete it.`,
  },
  {
    title: '11. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. We will post the revised version on ojaa.me and update the "Last updated" date. Significant changes will be communicated via email or in-app notification where appropriate.`,
  },
  {
    title: '12. Contact Us',
    content: `If you have questions or concerns about this Privacy Policy or how we handle your data, contact us at:

Email: ${CONTACT_EMAIL}
Website: https://ojaa.me`,
  },
];

// ----------------------------------------------------------------------

export function PrivacyView() {
  return <LegalPage title="Privacy Policy" lastUpdated="June 11, 2026" sections={SECTIONS} />;
}
