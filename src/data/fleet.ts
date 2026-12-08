export type FleetCategory = 'Sedan' | 'MUV' | 'Luxury Van' | 'Group Bus';

export interface VehicleSpec {
  id: string;
  name: string;
  category: FleetCategory;
  seatsLabel: string;
  maxPassengers: number;
  luggageCapacity: number;
  acSpec: string;
  idealUseCase: string;
  baseRateNote: string;
  highlights: string[];
  featured?: boolean;
}

export interface RouteFareCard {
  id: string;
  corridor: string;
  code: string;
  distanceKm: number;
  driveTime: string;
  category: 'Airport' | 'Railway' | 'Outstation';
  sedanEstimate: string;
  muvEstimate: string;
}

export interface SightseeingPackage {
  id: string;
  title: string;
  duration: string;
  distanceLabel: string;
  stops: string[];
  bestFor: string;
  startingFare: string;
}

export interface RiderReview {
  id: string;
  name: string;
  origin: string;
  route: string;
  rating: string;
  quote: string;
  date: string;
}

export const FLEET_VEHICLES: VehicleSpec[] = [
  {
    id: 'swift-dzire',
    name: 'Maruti Swift Dzire',
    category: 'Sedan',
    seatsLabel: '4+1',
    maxPassengers: 4,
    luggageCapacity: 3,
    acSpec: 'Dual-Zone AC',
    idealUseCase: 'Couples, solo airport transfers, and compact temple-town drops',
    baseRateNote: 'From ₹14/km',
    highlights: ['Clean boot for 2 large + 1 cabin bag', 'Experienced Konkan & Goa highway driver'],
  },
  {
    id: 'toyota-glanza',
    name: 'Toyota Glanza',
    category: 'Sedan',
    seatsLabel: '4+1',
    maxPassengers: 4,
    luggageCapacity: 2,
    acSpec: 'Climate Control AC',
    idealUseCase: 'Agile local Gokarna 5-beach sightseeing and Kumta station pickups',
    baseRateNote: 'From ₹13/km',
    highlights: ['Smooth narrow-lane manoeuvrability', 'High fuel efficiency for day circuits'],
  },
  {
    id: 'maruti-ertiga',
    name: 'Maruti Ertiga',
    category: 'MUV',
    seatsLabel: '6+1',
    maxPassengers: 6,
    luggageCapacity: 4,
    luggageCapacityNote: undefined,
    acSpec: 'Roof-Vented AC',
    idealUseCase: 'Families of 5–6 heading from Dabolim or Mopa Airport with luggage',
    baseRateNote: 'From ₹18/km',
    highlights: ['Foldable 3rd row for extra suitcases', 'Dedicated rear cooling vents'],
  } as VehicleSpec,
  {
    id: 'innova-crysta',
    name: 'Toyota Innova Crysta',
    category: 'MUV',
    seatsLabel: '6+1 / 7+1',
    maxPassengers: 7,
    luggageCapacity: 5,
    acSpec: 'Tri-Zone Captain AC',
    idealUseCase: 'Executive airport transfers, long outstation circuits & senior-citizen comfort',
    baseRateNote: 'From ₹22/km',
    highlights: ['Plush captain seats option', 'Superior Western Ghats suspension'],
    featured: true,
  },
  {
    id: 'force-urbania',
    name: 'Force Urbania Luxury',
    category: 'Luxury Van',
    seatsLabel: '9+1 / 12+1',
    maxPassengers: 12,
    luggageCapacity: 10,
    acSpec: 'Individual Lounge AC',
    idealUseCase: 'Premium group retreats, corporate offsites & multi-family Goa–Gokarna tours',
    baseRateNote: 'From ₹36/km',
    highlights: ['Reclining panoramic captain seats', 'Individual USB ports & silent cabin'],
    featured: true,
  },
  {
    id: 'tempo-traveller',
    name: 'Force Tempo Traveller',
    category: 'Luxury Van',
    seatsLabel: '12+1 / 17+1',
    maxPassengers: 17,
    luggageCapacity: 14,
    acSpec: 'Full Ducted AC',
    idealUseCase: 'Pilgrimage groups, college outings & Yana–Murudeshwar–Jog Falls tours',
    baseRateNote: 'From ₹28/km',
    highlights: ['Dedicated rooftop carrier', 'High-back pushback seating'],
  },
  {
    id: 'ac-minibus',
    name: 'AC / Non-AC Minibus',
    category: 'Group Bus',
    seatsLabel: '21+1',
    maxPassengers: 21,
    luggageCapacity: 20,
    acSpec: 'AC & Non-AC Options',
    idealUseCase: 'Wedding parties, temple yatras & large group stays paired with Atmabala Stays',
    baseRateNote: 'From ₹38/km',
    highlights: ['Large rear luggage bay', 'Experienced ghat-route commercial crew'],
  },
];

export const POPULAR_ROUTES: RouteFareCard[] = [
  {
    id: 'goi',
    corridor: 'Goa Dabolim Airport',
    code: 'GOI',
    distanceKm: 142,
    driveTime: '3h 20m',
    category: 'Airport',
    sedanEstimate: '₹3,600',
    muvEstimate: '₹4,800',
  },
  {
    id: 'gox',
    corridor: 'Goa Mopa Airport',
    code: 'GOX',
    distanceKm: 185,
    driveTime: '4h 15m',
    category: 'Airport',
    sedanEstimate: '₹4,600',
    muvEstimate: '₹6,200',
  },
  {
    id: 'ixe',
    corridor: 'Mangalore Airport',
    code: 'IXE',
    distanceKm: 235,
    driveTime: '4h 45m',
    category: 'Airport',
    sedanEstimate: '₹5,400',
    muvEstimate: '₹7,100',
  },
  {
    id: 'hbx',
    corridor: 'Hubballi Airport',
    code: 'HBX',
    distanceKm: 152,
    driveTime: '3h 30m',
    category: 'Airport',
    sedanEstimate: '₹3,900',
    muvEstimate: '₹5,100',
  },
  {
    id: 'kumta-rly',
    corridor: 'Kumta Railway Station',
    code: 'KT',
    distanceKm: 32,
    driveTime: '0h 50m',
    category: 'Railway',
    sedanEstimate: '₹1,050',
    muvEstimate: '₹1,450',
  },
  {
    id: 'murudeshwar',
    corridor: 'Murudeshwar Temple & Coast',
    code: 'MRDW',
    distanceKm: 78,
    driveTime: '1h 45m',
    category: 'Outstation',
    sedanEstimate: '₹2,600',
    muvEstimate: '₹3,400',
  },
  {
    id: 'honnavar',
    corridor: 'Honnavar Backwaters',
    code: 'HNA',
    distanceKm: 52,
    driveTime: '1h 15m',
    category: 'Outstation',
    sedanEstimate: '₹2,100',
    muvEstimate: '₹2,800',
  },
  {
    id: 'dandeli',
    corridor: 'Dandeli Wildlife Corridor',
    code: 'DND',
    distanceKm: 126,
    driveTime: '3h 15m',
    category: 'Outstation',
    sedanEstimate: '₹3,800',
    muvEstimate: '₹5,000',
  },
];

export const SIGHTSEEING_PACKAGES: SightseeingPackage[] = [
  {
    id: 'gokarna-5-beach',
    title: 'Gokarna Temple & 5-Beach Trail',
    duration: '8 Hours · Full Day',
    distanceLabel: '65 km local loop',
    stops: [
      'Sri Mahabaleshwar Temple & Kotiteertha',
      'Maha Ganapati Temple',
      'Kudle Beach & Om Beach Viewpoint',
      'Mirjan Fort Heritage Stop',
    ],
    bestFor: 'First-time visitors & families',
    startingFare: '₹2,200',
  },
  {
    id: 'murudeshwar-honnavar',
    title: 'Murudeshwar – Honnavar – Apsarakonda',
    duration: '10 Hours · Coastal Circuit',
    distanceLabel: '185 km round trip',
    stops: [
      'Honnavar Mangrove Boardwalk & Boating',
      'Eco Beach Kasarkod & Apsarakonda Falls',
      'Murudeshwar Temple Gopuram & Statue',
      'Sunset Coastal Drive back to Gokarna',
    ],
    bestFor: 'Scenic coastal photography & temples',
    startingFare: '₹3,400',
  },
  {
    id: 'yana-vibhooti',
    title: 'Yana Caves & Vibhooti Falls',
    duration: '7 Hours · Sahyadri Forest Trail',
    distanceLabel: '115 km round trip',
    stops: [
      'Vibhooti Falls Natural Forest Pool',
      'Yana Bhairaveshwara & Mohini Shikhara',
      'Sirsi / Kumta Spice Garden Pitstop',
    ],
    bestFor: 'Nature lovers & gentle trekkers',
    startingFare: '₹2,900',
  },
  {
    id: 'jog-falls-circuit',
    title: 'Jog Falls & Sharavathi Day Circuit',
    duration: '12 Hours · Western Ghats',
    distanceLabel: '230 km round trip',
    stops: [
      'Honnavar Hanging Bridge',
      'Jog Falls Main Viewpoint & Steps',
      'Idagunji Mahaganapathi Temple',
    ],
    bestFor: 'Monsoon & post-monsoon day trips',
    startingFare: '₹4,400',
  },
];

export const RIDER_REVIEWS: RiderReview[] = [
  {
    id: 'rev-1',
    name: 'Raghavendra Kulkarni',
    origin: 'Bengaluru',
    route: 'Goa Dabolim (GOI) → Gokarna + Yana Day Trip',
    rating: '5.0 / 5',
    quote:
      'Our flight landed at 11:40 PM and our Innova Crysta driver was already waiting at the arrival gate with clear billing. Zero hidden toll surprises.',
    date: 'October 2026',
  },
  {
    id: 'rev-2',
    name: 'Dr. Meenakshi Deshpande',
    origin: 'Pune',
    route: 'Kumta Station Pickup + 3-Day Family Circuit',
    rating: '4.9 / 5',
    quote:
      'Travelled with elderly parents for Mahabaleshwar Temple darshan. The Ertiga was spotless, AC worked continuously, and the driver knew exact temple timings.',
    date: 'November 2026',
  },
  {
    id: 'rev-3',
    name: 'Siddharth Rao',
    origin: 'Hyderabad',
    route: 'Force Urbania 12-Seater Group Retreat',
    rating: '5.0 / 5',
    quote:
      'Booked both our Urbania van and family cottages through Atmabala. Single WhatsApp desk handled airport pickups, Murudeshwar trip, and checkout smoothly.',
    date: 'September 2026',
  },
];
