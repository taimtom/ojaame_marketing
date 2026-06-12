'use client';

import { LegalContent } from './legal-content';

// ----------------------------------------------------------------------

const CONTACT_EMAIL = 'ojaale.store@gmail.com';

export function TermsView() {
  return (
    <LegalContent title="Terms and Conditions" lastUpdated="June 11, 2026">
      <Typography component="p">
        These Terms and Conditions (&quot;Terms&quot;) govern your access to and use of the Ojaa Me
        website at ojaa.me, our web application at app.ojaa.me, and related services (collectively,
        the &quot;Service&quot;) operated by Ojaa Me (&quot;we&quot;, &quot;us&quot;, or
        &quot;our&quot;). By creating an account or using the Service, you agree to these Terms.
      </Typography>

      <Typography component="h3">1. Eligibility</Typography>
      <Typography component="p">
        You must be at least 18 years old and have the authority to enter into these Terms on
        behalf of yourself or the business you represent. You are responsible for ensuring that your
        use of the Service complies with applicable laws in your jurisdiction.
      </Typography>

      <Typography component="h3">2. Accounts</Typography>
      <Typography component="p">
        You are responsible for maintaining the confidentiality of your account credentials and for
        all activity that occurs under your account. You agree to provide accurate information when
        registering and to keep your account details up to date. Notify us immediately at{' '}
        <Box component="a" href={`mailto:${CONTACT_EMAIL}`} sx={{ color: 'primary.main' }}>
          {CONTACT_EMAIL}
        </Box>{' '}
        if you suspect unauthorized access to your account.
      </Typography>

      <Typography component="h3">3. Use of the Service</Typography>
      <Typography component="p">
        Ojaa Me provides shop management tools including sales, inventory, invoicing, customer
        credit tracking, and analytics. You may use the Service only for lawful business purposes
        and in accordance with these Terms. You agree not to:
      </Typography>
      <Box component="ul">
        <li>Reverse engineer, copy, or resell the Service without our written consent</li>
        <li>Upload malicious code or attempt to disrupt the Service</li>
        <li>Use the Service to process unlawful transactions or store illegal content</li>
        <li>Access another user&apos;s account or data without authorization</li>
      </Box>

      <Typography component="h3">4. Subscriptions and Payments</Typography>
      <Typography component="p">
        Some features require a paid subscription. Pricing, billing cycles, and plan limits are
        displayed on our website and may change with reasonable notice. Fees are non-refundable
        except where required by law or explicitly stated in your plan. Failure to pay may result
        in suspension or termination of your account.
      </Typography>

      <Typography component="h3">5. Your Data</Typography>
      <Typography component="p">
        You retain ownership of the business data you enter into the Service, including sales
        records, inventory, customer information, and invoices. You grant us a limited license to
        host, process, and display your data solely to provide and improve the Service. Our handling
        of personal data is described in our Privacy Policy.
      </Typography>

      <Typography component="h3">6. Intellectual Property</Typography>
      <Typography component="p">
        The Service, including its software, design, branding, and documentation, is owned by Ojaa Me
        and protected by intellectual property laws. These Terms do not grant you any rights to our
        trademarks, logos, or proprietary materials except as needed to use the Service as intended.
      </Typography>

      <Typography component="h3">7. Availability and Support</Typography>
      <Typography component="p">
        We strive to keep the Service available and reliable but do not guarantee uninterrupted
        access. Scheduled maintenance, third-party outages, or events beyond our control may cause
        temporary downtime. Support is provided via email at{' '}
        <Box component="a" href={`mailto:${CONTACT_EMAIL}`} sx={{ color: 'primary.main' }}>
          {CONTACT_EMAIL}
        </Box>
        .
      </Typography>

      <Typography component="h3">8. Limitation of Liability</Typography>
      <Typography component="p">
        To the fullest extent permitted by law, Ojaa Me shall not be liable for any indirect,
        incidental, special, or consequential damages arising from your use of the Service,
        including loss of profits, data, or business opportunities. Our total liability for any
        claim related to the Service shall not exceed the amount you paid us in the twelve months
        preceding the claim.
      </Typography>

      <Typography component="h3">9. Termination</Typography>
      <Typography component="p">
        You may cancel your account at any time. We may suspend or terminate access if you violate
        these Terms, fail to pay applicable fees, or if continued provision of the Service becomes
        impractical. Upon termination, your right to use the Service ends, though provisions that
        by nature should survive will remain in effect.
      </Typography>

      <Typography component="h3">10. Changes to These Terms</Typography>
      <Typography component="p">
        We may update these Terms from time to time. Material changes will be posted on this page
        with an updated date. Continued use of the Service after changes take effect constitutes
        acceptance of the revised Terms.
      </Typography>

      <Typography component="h3">11. Contact</Typography>
      <Typography component="p">
        Questions about these Terms may be sent to{' '}
        <Box component="a" href={`mailto:${CONTACT_EMAIL}`} sx={{ color: 'primary.main' }}>
          {CONTACT_EMAIL}
        </Box>
        .
      </Typography>
    </LegalContent>
  );
}
