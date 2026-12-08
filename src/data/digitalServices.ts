export type DigitalCategory =
  | 'All Services'
  | 'Gram One & Karnataka Govt'
  | 'CSC & Central ID'
  | 'PSC, Exams & Students'
  | 'Cyber & Express Utility';

export interface DigitalServiceItem {
  id: string;
  code: string;
  name: string;
  category: Exclude<DigitalCategory, 'All Services'>;
  keywords: string[];
  summary: string;
  turnaround: string;
  feeNote: string;
  documentsRequired: string[];
  deskTip: string;
}

export const DIGITAL_SERVICES: DigitalServiceItem[] = [
  {
    id: 'caste-income',
    code: 'G1-01',
    name: 'Caste & Income Certificate (Nadakacheri / Seva Sindhu)',
    category: 'Gram One & Karnataka Govt',
    keywords: ['caste', 'income', 'certificate', 'nadakacheri', 'seva sindhu', 'gram one', 'e-attestation'],
    summary: 'Fresh application, renewal, and status tracking for Karnataka Caste, Income, and EWS certificates.',
    turnaround: 'Application filed in 10 mins · Approval 7–21 working days',
    feeNote: 'Official Govt Challan + Nominal Gram One Service Fee',
    documentsRequired: [
      'Applicant & Parent Aadhaar Card (mobile-linked preferred)',
      'Ration Card (BPL / APL) copy',
      'School Transfer Certificate (TC) or Marks Card for Caste verification',
      'Self-declaration form (prepared & printed at our desk)',
      '1 recent passport-size photograph',
    ],
    deskTip: 'Ensure your Aadhaar mobile number is active for instant OTP acknowledgement.',
  },
  {
    id: 'rtc-pahani',
    code: 'G1-02',
    name: 'RTC / Pahani & Bhoomi Land Records',
    category: 'Gram One & Karnataka Govt',
    keywords: ['rtc', 'pahani', 'bhoomi', 'land', 'mutation', 'mr', 'khata', 'agriculture'],
    summary: 'Digitally signed current & historical RTC (Pahani), Mutation Register (MR), and Tippan extracts.',
    turnaround: 'Instant print (5 mins)',
    feeNote: 'Govt RTC Fee + Laser Print',
    documentsRequired: [
      'Village Name, Hobli, Taluk (Kumta / Gokarna) & Survey Number',
      'Hissa Number (if applicable)',
      'Applicant phone number for Bhoomi receipt',
    ],
    deskTip: 'Keep your exact Survey & Hissa number ready on WhatsApp to skip counter wait.',
  },
  {
    id: 'domicile-pension',
    code: 'G1-03',
    name: 'Domicile, Ration Card & Gruha Lakshmi / Pension Seva',
    category: 'Gram One & Karnataka Govt',
    keywords: ['domicile', 'residence', 'ration card', 'gruha lakshmi', 'senior citizen', 'pension', 'sandhya suraksha', 'widow'],
    summary: 'Residence/Domicile certificates, Ration Card e-KYC/member corrections, Gruha Lakshmi, and Senior Citizen pension filing.',
    turnaround: '15 mins desk processing',
    feeNote: 'Standard Karnataka Gram One Tariff',
    documentsRequired: [
      'Aadhaar Card of applicant and household head',
      'Active Bank Passbook (NPCI / DBT seeded)',
      'Ration Card & local electricity bill / residence proof',
      'Age proof (for Senior Citizen / Sandhya Suraksha)',
    ],
    deskTip: 'We verify DBT/NPCI bank seeding status before submitting welfare applications.',
  },
  {
    id: 'pan-card',
    code: 'CSC-01',
    name: 'New PAN Card, Reprint & Name/DOB Correction',
    category: 'CSC & Central ID',
    keywords: ['pan', 'nsdl', 'uti', 'pan card', 'reprint', 'correction', 'aadhaar pan link'],
    summary: 'e-PAN & physical PVC PAN card applications (NSDL / UTIITSL), lost card reprints, and Aadhaar-PAN linking.',
    turnaround: 'e-PAN in 48–72 hrs · Physical card 10–15 days',
    feeNote: 'Official NSDL/UTI Fee + Processing',
    documentsRequired: [
      'Original Aadhaar Card with accurate Date of Birth',
      '2 recent passport-size photographs (white background)',
      'Existing PAN copy (for corrections or reprints)',
      'Active mobile number & email ID for e-PAN delivery',
    ],
    deskTip: 'Name spelling on Aadhaar and PAN must match exactly for instant e-KYC processing.',
  },
  {
    id: 'aadhaar-voter',
    code: 'CSC-02',
    name: 'Aadhaar PVC, Address Update & Voter ID Services',
    category: 'CSC & Central ID',
    keywords: ['aadhaar', 'pvc', 'address update', 'voter id', 'epic', 'election card', 'download'],
    summary: 'Official UIDAI PVC card order, document-based address update submission, smart lamination & Voter ID (NVSP) services.',
    turnaround: '10 mins filing · PVC delivery 7–14 days',
    feeNote: 'UIDAI Official Fee + Service Charge',
    documentsRequired: [
      'Aadhaar Number with registered mobile for OTP',
      'Valid Address Proof (Electricity bill, Bank Passbook, Ration Card, or Gazetted letter)',
      'Passport-size photo for fresh Voter ID Form 6',
    ],
    deskTip: 'Biometric changes require an Aadhaar Seva Kendra visit; all online OTP updates & PVC orders are completed here.',
  },
  {
    id: 'passport-dl',
    code: 'CSC-03',
    name: 'Passport Appointment, Driving Licence & FASTag',
    category: 'CSC & Central ID',
    keywords: ['passport', 'psk', 'tatkal', 'driving licence', 'sarathi', 'parivahan', 'll', 'dl', 'fastag'],
    summary: 'Fresh/Renewal Passport PSK slot booking, Learner/Driving Licence (Sarathi), RC transfer forms & FASTag recharge/KYC.',
    turnaround: '20 mins end-to-end slot booking',
    feeNote: 'Official Portal Fee + Application Support',
    documentsRequired: [
      'Aadhaar Card & PAN Card',
      'SSLC Marks Card (for ECNR Passport eligibility)',
      'Old Passport or existing Driving Licence (for renewals)',
      'Blood group report & passport photos (for Sarathi DL)',
    ],
    deskTip: 'We pre-verify Karwar/Hubballi/Mangaluru PSK appointment availability before fee payment.',
  },
  {
    id: 'psc-exams',
    code: 'EDU-01',
    name: 'KPSC, UPSC, SSC, Banking, Railway & Police Exam Forms',
    category: 'PSC, Exams & Students',
    keywords: ['kpsc', 'upsc', 'ssc', 'banking', 'ibps', 'railway', 'rrb', 'police', 'exam', 'recruitment', 'admit card'],
    summary: 'Error-free competitive recruitment registration, exact-DPI photo/signature/thumb resizing, fee payment & admit card prints.',
    turnaround: '15–20 mins complete submission',
    feeNote: 'Exam Portal Fee + Form Filing Charge',
    documentsRequired: [
      'SSLC, PUC & Degree Marks Cards (all semesters)',
      'Valid Caste / Income / Rural / Kannada Medium / HK certificates (RD numbers)',
      'Recent passport photo & clean black-ink signature on white paper',
      'Active personal email ID & mobile number',
    ],
    deskTip: 'Send your RD certificate numbers and marks cards in advance on WhatsApp to avoid last-day portal traffic.',
  },
  {
    id: 'cet-scholarships',
    code: 'EDU-02',
    name: 'KCET / NEET Counselling, SSP & NSP Scholarships',
    category: 'PSC, Exams & Students',
    keywords: ['cet', 'kcet', 'neet', 'kea', 'counselling', 'scholarship', 'ssp', 'nsp', 'resume', 'cv', 'typing'],
    summary: 'KEA option entry support, Karnataka SSP & National NSP scholarship filing, e-Attestation uploads & professional Resume typing.',
    turnaround: '15–25 mins per application',
    feeNote: 'Student-Friendly Desk Charges',
    documentsRequired: [
      'SATS ID / College Bonafide & Fee Receipt',
      'Student & Parent Aadhaar + Income/Caste RD Number',
      'NPCI-linked Student Bank Passbook',
      'Previous year marks card & hostel certificate (if applicable)',
    ],
    deskTip: 'Students receive priority counter support during scholarship & KEA option-entry deadlines.',
  },
  {
    id: 'print-scan-utility',
    code: 'CYB-01',
    name: 'Laser Print, Bulk Photocopy, Lamination & Tickets',
    category: 'Cyber & Express Utility',
    keywords: ['print', 'colour print', 'xerox', 'photocopy', 'scan', 'lamination', 'spiral binding', 'irctc', 'train', 'bus', 'ksrtc', 'bill', 'electricity', 'hescom'],
    summary: 'Crisp Color & B/W laser prints, high-DPI document scanning, ID/A4 lamination, spiral binding, HESCOM/utility bills & IRCTC/KSRTC tickets.',
    turnaround: 'Instant / Express WhatsApp Pre-Send',
    feeNote: 'Transparent Per-Page & Ticket Desk Rates',
    documentsRequired: [
      'PDF / Image files via WhatsApp, Email, or USB drive',
      'Customer ID / RR Number (for HESCOM electricity or water bills)',
      'Passenger name, age & ID details (for train/bus/flight bookings)',
    ],
    deskTip: 'WhatsApp your PDFs before leaving home — we keep your prints clipped and ready for pickup.',
  },
];
