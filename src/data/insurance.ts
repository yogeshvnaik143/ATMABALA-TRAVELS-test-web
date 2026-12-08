export interface InsuranceSolution {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  coveragePoints: string[];
  popularFor: string;
  turnaround: string;
}

export interface ClaimStep {
  step: string;
  title: string;
  description: string;
}

export interface InsuranceFaqItem {
  id: string;
  question: string;
  documents: string[];
  note: string;
}

export const INSURANCE_SOLUTIONS: InsuranceSolution[] = [
  {
    id: 'motor-commercial',
    code: 'INS-01',
    title: 'Motor & Commercial Fleet Insurance',
    subtitle: 'Two-wheelers, private cars, yellow-board taxis, Tempo Travellers & minibuses.',
    coveragePoints: [
      'Third-Party Liability & Comprehensive Own-Damage covers',
      'Zero-Depreciation, Engine Protect & Roadside Assistance add-ons',
      'Commercial passenger-carrying permits & Goods Carrier renewals',
      'Instant NCB (No Claim Bonus) transfer & lapsed-policy inspection support',
    ],
    popularFor: 'Private owners, Gokarna/Kumta taxi operators & bus fleets',
    turnaround: 'Policy PDF issued in 15–30 mins',
  },
  {
    id: 'health-floater',
    code: 'INS-02',
    title: 'Health & Family Floater Plans',
    subtitle: 'Cashless hospitalisation protection across Uttara Kannada, Mangaluru, Hubballi & Bengaluru.',
    coveragePoints: [
      'Individual, Family Floater & Dedicated Senior Citizen plans',
      'No-room-rent capping & restoration benefit comparisons',
      'Critical illness, maternity & super top-up riders',
      'Annual policy audit and cashless pre-authorisation guidance',
    ],
    popularFor: 'Young families, self-employed professionals & retired parents',
    turnaround: 'Multi-insurer comparison sheet same day',
  },
  {
    id: 'term-life',
    code: 'INS-03',
    title: 'Term & Life Protection',
    subtitle: 'Pure income replacement, child higher-education milestones & guaranteed savings plans.',
    coveragePoints: [
      'High-sum-assured pure Term Life plans with transparent claim ratios',
      'Child education & marriage structured savings plans',
      'Accidental disability & critical illness riders',
      'Nominee verification & long-term policy servicing at our Gokarna desk',
    ],
    popularFor: 'Primary earners & business owners',
    turnaround: 'Structured illustration & KYC assistance',
  },
  {
    id: 'travel-business',
    code: 'INS-04',
    title: 'Travel, Home & Business Cover',
    subtitle: 'Shopkeeper policies, homestay property cover, and international/domestic travel insurance.',
    coveragePoints: [
      'Fire, burglary & coastal monsoon protection for shops and lodges',
      'Schengen, US, Gulf & student international travel medical policies',
      'Public liability & stock protection for local merchants',
      'Fast endorsement updates and renewal alerts',
    ],
    popularFor: 'Shop owners, homestay operators & overseas travellers',
    turnaround: 'Instant digital certificate issuance',
  },
];

export const CLAIM_STEPS: ClaimStep[] = [
  {
    step: '01',
    title: 'Instant Intimation',
    description:
      'Call or WhatsApp our Welcome Point Insurance desk immediately during an accident or planned hospitalisation. We register the claim number and advise next steps.',
  },
  {
    step: '02',
    title: 'Document Verification & Filing',
    description:
      'We inspect RC, driving licence, FIR/photos, or hospital pre-auth forms at our Gokarna centre so zero clerical mistakes delay surveyor approval.',
  },
  {
    step: '03',
    title: 'Cashless / Reimbursement Settlement Follow-up',
    description:
      'Continuous coordination with the insurer surveyor, workshop, or TPA desk until final repair release or direct bank settlement is credited.',
  },
];

export const INSURANCE_CHECKLIST_FAQS: InsuranceFaqItem[] = [
  {
    id: 'faq-motor',
    question: 'What documents are needed for 2-Wheeler, Car, or Commercial Taxi renewal?',
    documents: [
      'Vehicle Registration Certificate (RC Copy — front & back)',
      'Previous year insurance policy copy (if not expired > 90 days)',
      'Owner Aadhaar & PAN card for KYC compliance',
      'For commercial vehicles: Valid Permit & Fitness Certificate copy',
    ],
    note: 'If your policy has already expired, share a 360-degree clear daylight video/photos of the vehicle via WhatsApp for quick inspection approval.',
  },
  {
    id: 'faq-health',
    question: 'What details should I bring for Health or Senior Citizen policy comparison?',
    documents: [
      'Ages and dates of birth of all family members to be covered',
      'PIN code (e.g., 581326 Gokarna) and preferred hospital network',
      'Summary of any pre-existing conditions (BP, Diabetes, Thyroid, surgeries)',
      'Existing policy copy if looking for portability or Super Top-up',
    ],
    note: 'Full honest medical disclosure guarantees hassle-free cashless approval when your family actually needs hospitalisation.',
  },
  {
    id: 'faq-claim',
    question: 'Does Welcome Point assist with claims even if I am travelling outside Gokarna?',
    documents: [
      'Policy copy PDF (we maintain a backup index for our renewal clients)',
      'Clear incident photos or hospital admission slip on WhatsApp',
      'Driving licence copy (for motor claims) or Patient Aadhaar (for health)',
    ],
    note: 'Yes — our desk coordinates remotely with pan-India cashless garages and network hospitals via phone and WhatsApp.',
  },
];
