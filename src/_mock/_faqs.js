import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

export const FAQ_CATEGORIES = [
  {
    id: 'account',
    label: 'Your account',
    icon: `${CONFIG.site.basePath}/assets/icons/faqs/ic-account.svg`,
  },
  {
    id: 'billing',
    label: 'Billing & plans',
    icon: `${CONFIG.site.basePath}/assets/icons/faqs/ic-payment.svg`,
  },
  {
    id: 'sales',
    label: 'Sales & checkout',
    icon: `${CONFIG.site.basePath}/assets/icons/faqs/ic-delivery.svg`,
  },
  {
    id: 'inventory',
    label: 'Inventory & products',
    icon: `${CONFIG.site.basePath}/assets/icons/faqs/ic-package.svg`,
  },
  {
    id: 'invoices',
    label: 'Invoices & credit',
    icon: `${CONFIG.site.basePath}/assets/icons/faqs/ic-refund.svg`,
  },
  {
    id: 'support',
    label: 'Security & support',
    icon: `${CONFIG.site.basePath}/assets/icons/faqs/ic-assurances.svg`,
  },
];

export const _faqs = [
  {
    id: 'faq-1',
    category: 'account',
    heading: 'What is Ojaa Me?',
    detail:
      'Ojaa Me is an all-in-one shop management app built for African businesses. It helps you record sales, manage inventory, create invoices, track credit customers, and view business reports — from a phone, tablet, or computer.',
  },
  {
    id: 'faq-2',
    category: 'account',
    heading: 'Who is Ojaa Me for?',
    detail:
      'Ojaa Me is designed for retailers, provision stores, boutiques, pharmacies, service businesses, and any shop that needs to track sales and stock. Whether you run a single stall or multiple locations, Ojaa Me scales with you.',
  },
  {
    id: 'faq-3',
    category: 'account',
    heading: 'How do I get started?',
    detail:
      'Click Get Started on our website to create your business account. You can add products, invite staff, and start recording sales within minutes. No special hardware is required — your phone or laptop is enough.',
  },
  {
    id: 'faq-4',
    category: 'account',
    heading: 'Can my staff use Ojaa Me too?',
    detail:
      'Yes. You can add staff members with their own login and control what each person can access. Extra staff seats are billed per month depending on your plan.',
  },
  {
    id: 'faq-5',
    category: 'billing',
    heading: 'How much does Ojaa Me cost?',
    detail:
      'We offer Basic (from ₦3,000/month), Standard (from ₦10,000/month), and Enterprise (custom pricing) plans. Each plan includes one store and one staff seat; additional stores and seats are billed separately. See our Pricing page for full details.',
  },
  {
    id: 'faq-6',
    category: 'billing',
    heading: 'How do I pay for my subscription?',
    detail:
      'Subscriptions are paid online through our secure checkout (Paystack). You can pay with debit card, bank transfer, or other methods supported at checkout. Billing is monthly.',
  },
  {
    id: 'faq-7',
    category: 'billing',
    heading: 'Can I upgrade, downgrade, or cancel my plan?',
    detail:
      'Yes. You can change your plan from your account settings at any time. If you cancel, you keep access until the end of your current billing period. Contact support if you need help moving between plans.',
  },
  {
    id: 'faq-8',
    category: 'sales',
    heading: 'How do I record a sale?',
    detail:
      'Open the Quick Sale screen, search or tap products to add them to the cart, choose a payment method (cash, transfer, card, or credit), and complete the sale. Stock updates automatically and you can print or share a receipt.',
  },
  {
    id: 'faq-9',
    category: 'sales',
    heading: 'Can I track cash and bank transfers together?',
    detail:
      'Yes. Every sale records the payment type, so your end-of-day report shows how much came in via cash, transfer, card, or credit — all in one place.',
  },
  {
    id: 'faq-10',
    category: 'inventory',
    heading: 'How does inventory tracking work?',
    detail:
      'When you add products with stock quantities, each sale reduces stock automatically. You can adjust stock manually, view movement history, and see which items are running low.',
  },
  {
    id: 'faq-11',
    category: 'inventory',
    heading: 'Can I manage more than one store?',
    detail:
      'Yes. Your first store is included in your plan. Additional stores can be added for ₦3,000/month each, and you can switch between locations from your dashboard.',
  },
  {
    id: 'faq-12',
    category: 'invoices',
    heading: 'Can I create invoices and receipts?',
    detail:
      'Yes. Ojaa Me lets you generate professional invoices and receipts for customers. You can track paid, pending, and overdue invoices and send them directly from the app.',
  },
  {
    id: 'faq-13',
    category: 'invoices',
    heading: 'How do I track customers who buy on credit?',
    detail:
      'Record a sale as credit to add the amount to the customer’s balance. When they pay later, log the repayment and Ojaa Me updates their outstanding balance automatically.',
  },
  {
    id: 'faq-14',
    category: 'support',
    heading: 'Is my business data secure?',
    detail:
      'Yes. Your data is encrypted in transit and stored securely on our servers with regular backups. Only you and staff you authorize can access your business account.',
  },
  {
    id: 'faq-15',
    category: 'support',
    heading: 'What devices can I use Ojaa Me on?',
    detail:
      'Ojaa Me works in your web browser on desktop, tablet, and mobile. Use whatever device you already have at the counter — no dedicated POS terminal required.',
  },
  {
    id: 'faq-16',
    category: 'support',
    heading: 'How do I get help if I’m stuck?',
    detail:
      'Use the contact form on this page or visit our Contact page to reach our support team. You can also email ojaale.store@gmail.com and we’ll get back to you as soon as possible.',
  },
];
