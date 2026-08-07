export const BUILDER_INDUSTRIES = [
  'Retail',
  'Restaurant',
  'Wholesale',
  'Services',
  'Healthcare',
  'Other',
];

export const INDUSTRY_PRESETS = {
  Retail: {
    revenueLabel: "Today's Revenue",
    revenueValue: 'N48,500',
    transactionsLabel: 'Transactions',
    transactionsValue: '23',
    topItemLabel: 'Top Item',
    topItemValue: 'Phone Case',
    cartItems: [
      { name: 'Coca-Cola 50cl', qty: 2, price: 'N600' },
      { name: 'Phone Charging', qty: 1, price: 'N200' },
    ],
    checkoutValue: 'N800',
  },
  Restaurant: {
    revenueLabel: "Today's Revenue",
    revenueValue: 'N62,400',
    transactionsLabel: 'Orders',
    transactionsValue: '41',
    topItemLabel: 'Top Dish',
    topItemValue: 'Jollof Rice',
    cartItems: [
      { name: 'Jollof Rice', qty: 2, price: 'N2,400' },
      { name: 'Soft Drink', qty: 2, price: 'N1,000' },
    ],
    checkoutValue: 'N3,400',
  },
  Wholesale: {
    revenueLabel: "Today's Revenue",
    revenueValue: 'N185,000',
    transactionsLabel: 'Invoices',
    transactionsValue: '9',
    topItemLabel: 'Top SKU',
    topItemValue: 'Security Camera',
    cartItems: [
      { name: 'CCTV Camera Pack', qty: 1, price: 'N75,000' },
      { name: 'Network Cable Roll', qty: 2, price: 'N32,000' },
    ],
    checkoutValue: 'N107,000',
  },
  Services: {
    revenueLabel: "Today's Revenue",
    revenueValue: 'N39,000',
    transactionsLabel: 'Bookings',
    transactionsValue: '14',
    topItemLabel: 'Top Service',
    topItemValue: 'Home Repair',
    cartItems: [
      { name: 'Home Repair', qty: 1, price: 'N18,000' },
      { name: 'Follow-up Visit', qty: 1, price: 'N7,000' },
    ],
    checkoutValue: 'N25,000',
  },
  Healthcare: {
    revenueLabel: "Today's Revenue",
    revenueValue: 'N71,200',
    transactionsLabel: 'Patients',
    transactionsValue: '27',
    topItemLabel: 'Top Item',
    topItemValue: 'Blood Pressure Drug',
    cartItems: [
      { name: 'Consultation', qty: 1, price: 'N5,000' },
      { name: 'Medication', qty: 2, price: 'N3,200' },
    ],
    checkoutValue: 'N8,200',
  },
  Other: {
    revenueLabel: "Today's Revenue",
    revenueValue: 'N45,300',
    transactionsLabel: 'Transactions',
    transactionsValue: '19',
    topItemLabel: 'Top Item',
    topItemValue: 'Popular Product',
    cartItems: [
      { name: 'Main Product', qty: 2, price: 'N4,000' },
      { name: 'Add-on Service', qty: 1, price: 'N1,200' },
    ],
    checkoutValue: 'N5,200',
  },
};

export function getIndustryPreset(industry) {
  return INDUSTRY_PRESETS[industry] || INDUSTRY_PRESETS.Other;
}
