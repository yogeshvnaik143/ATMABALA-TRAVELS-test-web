import { BUSINESS_CONFIG } from '../config/business';

export type StayCategory =
  | 'All Stays'
  | 'Family Homestays'
  | 'Beachside Cottages'
  | 'Temple-Road Lodges'
  | 'Group Stays';

export interface StayProperty {
  id: string;
  name: string;
  category: Exclude<StayCategory, 'All Stays'>;
  roomType: string;
  startingTariff: number;
  tariffUnit: string;
  capacityLabel: string;
  image: string;
  proximityTags: string[];
  amenities: string[];
  summary: string;
  checkInOut: string;
  houseRules: string[];
  minibusComboEligible?: boolean;
}

export const STAY_PROPERTIES: StayProperty[] = [
  {
    id: 'kudle-palm-cottages',
    name: 'Atmabala Palm Grove Beach Cottages',
    category: 'Beachside Cottages',
    roomType: 'AC Wooden & Laterite Cottage',
    startingTariff: 3200,
    tariffUnit: '/ night',
    capacityLabel: '2–3 Guests · King Bed',
    image: BUSINESS_CONFIG.assets.staysCottage,
    proximityTags: ['0.4 km to Kudle Beach', '1.9 km to Mahabaleshwar Temple', '2.1 km to Main Bus Stand'],
    amenities: ['Split AC', 'High-Speed Wi-Fi', 'Private Sit-out Veranda', 'Power Backup', 'Dedicated Parking', 'Attached Hot-Water Bath'],
    summary:
      'Independent coastal laterite and teak cottages set inside a quiet coconut grove with direct footpath access to Kudle Beach and private morning veranda seating.',
    checkInOut: 'Check-in 12:00 PM · Check-out 10:30 AM (Flexible on prior notice)',
    houseRules: [
      'Valid government photo ID required for all adult guests',
      'Family-safe peaceful premises; quiet hours after 10:30 PM',
      'Direct Goa/Kumta cab pickup coordinated from doorstep',
    ],
  },
  {
    id: 'konkan-courtyard-homestay',
    name: 'Atmabala Konkan Heritage Homestay',
    category: 'Family Homestays',
    roomType: 'AC 2-Bedroom Family Suite',
    startingTariff: 2800,
    tariffUnit: '/ night',
    capacityLabel: '4–5 Guests · Family Suite',
    image: BUSINESS_CONFIG.assets.staysHomestay,
    proximityTags: ['0.7 km to Mahabaleshwar Temple', '1.1 km to Gokarna Main Beach', '0.6 km to Main Bus Stand'],
    amenities: ['Split AC', 'Complimentary Wi-Fi', 'Gated Car Parking', 'Inverter Backup', 'Filtered Drinking Water', 'Home-style Breakfast on Request'],
    summary:
      'Traditional Mangalore-tile Konkan residence redesigned with spotless modern bathrooms, shaded veranda swing, and secure gated parking ideal for multi-generational families.',
    checkInOut: 'Check-in 11:30 AM · Check-out 10:00 AM',
    houseRules: [
      'Ideal for families, pilgrims, and senior citizens',
      'Ground-floor step-free rooms available on request',
      'Zero brokerage; direct transparent billing at desk',
    ],
  },
  {
    id: 'temple-road-deluxe',
    name: 'Car Street Executive Deluxe Rooms',
    category: 'Temple-Road Lodges',
    roomType: 'AC & Non-AC Deluxe Room',
    startingTariff: 1650,
    tariffUnit: '/ night',
    capacityLabel: '2–3 Guests · Deluxe Queen',
    image: BUSINESS_CONFIG.assets.staysDeluxe,
    proximityTags: ['0.3 km to Mahabaleshwar Temple', '0.5 km to Kotiteertha', '0.4 km to Main Bus Stand'],
    amenities: ['AC / Non-AC Options', 'Wi-Fi', '24/7 Hot Water', 'Power Backup', 'Two-Wheeler & Car Parking', 'Early Darshan Check-in'],
    summary:
      'Clean, contemporary rooms within a 4-minute walk of Sri Mahabaleshwar Temple and Gokarna Market. Sanitized daily with crisp linens and quiet air-conditioning.',
    checkInOut: 'Check-in 12:00 PM · Check-out 11:00 AM (Early morning arrival slots available)',
    houseRules: [
      'Best suited for early morning temple darshan & solo/couple travellers',
      'Luggage cloakroom available before check-in or after check-out',
      'Instant local auto or cab dispatch from reception',
    ],
  },
  {
    id: 'coastal-group-villa',
    name: 'Atmabala Group Retreat & Minibus Wing',
    category: 'Group Stays',
    roomType: '6-Room Private Block (AC)',
    startingTariff: 11500,
    tariffUnit: '/ night (up to 18 guests)',
    capacityLabel: '12–20 Guests · Paired with Minibus',
    image: BUSINESS_CONFIG.assets.staysHomestay,
    proximityTags: ['1.2 km to Kudle Beach', '1.4 km to Mahabaleshwar Temple', '0.9 km to Main Bus Stand'],
    amenities: ['6 Interconnected AC Rooms', 'Dedicated Bus & Tempo Parking', 'Common Courtyard Dining', 'High-Speed Wi-Fi', '24/7 Power Backup', 'Combo Fleet Discount'],
    summary:
      'Purpose-built private stay block for corporate offsites, pilgrimage yatras, and reunion groups — includes wide driveway parking for Force Urbania, Tempo Traveller, or 21-seater Minibus.',
    checkInOut: 'Check-in 12:00 PM · Check-out 10:30 AM',
    houseRules: [
      'Single consolidated GST-ready invoice for stay + transport combo',
      'Dedicated local coordinator assigned for group itinerary',
      'Custom vegetarian & coastal meal arrangements via trusted local kitchens',
    ],
    minibusComboEligible: true,
  },
];

export const STAY_TRUST_PILLARS = [
  {
    number: '01',
    title: 'Zero-Brokerage Local Rates',
    detail: 'Direct local Gokarna desk tariffs with no hidden aggregator markups or surprise check-in surcharges.',
  },
  {
    number: '02',
    title: 'Verified Family-Safe Premises',
    detail: 'Every homestay, cottage, and lodge is inspected in person by our Gokarna team for linen hygiene, power backup, and water quality.',
  },
  {
    number: '03',
    title: 'Integrated Cab & Airport Pickup',
    detail: 'Sync your check-in with Goa, Mangalore, Hubballi, or Kumta pickups—your driver coordinates room readiness before arrival.',
  },
  {
    number: '04',
    title: 'Flexible Temple-Schedule Check-in',
    detail: 'Arriving on an early Konkan Railway train for darshan? We coordinate freshen-up rooms and secure luggage holding.',
  },
];
