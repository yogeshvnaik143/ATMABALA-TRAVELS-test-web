import { BUSINESS_CONFIG } from '../config/business';
import { FLEET_VEHICLES, VehicleSpec } from '../data/fleet';
import { DigitalCategory, DigitalServiceItem } from '../data/digitalServices';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function recommendVehicle(passengers: number, luggage: number): VehicleSpec {
  const safePax = Math.max(1, Math.min(21, Math.round(passengers || 1)));
  const safeBags = Math.max(0, Math.min(20, Math.round(luggage || 0)));

  const match = FLEET_VEHICLES.find(
    (v) => v.maxPassengers >= safePax && v.luggageCapacity >= safeBags
  );
  return match ?? FLEET_VEHICLES[FLEET_VEHICLES.length - 1];
}

export interface TravelsQuoteInput {
  tripType: 'Airport Transfer' | 'Outstation' | 'Local Sightseeing';
  pickup: string;
  drop: string;
  date: string;
  passengers: number;
  luggage: number;
  vehicleName?: string;
}

export function buildTravelsQuoteMessage(input: TravelsQuoteInput): string {
  const vehicle = input.vehicleName || recommendVehicle(input.passengers, input.luggage).name;
  return [
    'Hello Atmabala Travels Gokarna,',
    `Trip Type: ${input.tripType}`,
    `Pickup: ${input.pickup || 'Gokarna'}`,
    `Drop / Route: ${input.drop || 'To be confirmed'}`,
    `Travel Date: ${input.date || 'Flexible'}`,
    `Passengers: ${input.passengers} | Luggage: ${input.luggage} bags`,
    `Preferred Vehicle: ${vehicle}`,
    'Please share the transparent fare quote and driver availability.',
  ].join('\n');
}

export interface StayInquiryInput {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomPreference: string;
  propertyName?: string;
}

export function validateStayDates(checkIn: string, checkOut: string): string | null {
  if (!checkIn || !checkOut) return null;
  if (new Date(checkOut) <= new Date(checkIn)) {
    return 'Check-out date must be after the check-in date.';
  }
  return null;
}

export function buildStayInquiryMessage(input: StayInquiryInput): string {
  return [
    'Hello Atmabala Stays Gokarna,',
    input.propertyName ? `Property: ${input.propertyName}` : `Room Preference: ${input.roomPreference}`,
    `Check-in: ${input.checkIn || 'Flexible'} | Check-out: ${input.checkOut || 'Flexible'}`,
    `Guests: ${input.guests}`,
    'Please confirm live room availability and direct local tariff.',
  ].join('\n');
}

export function buildComboInquiryMessage(guests: number, pickupHub: string): string {
  return [
    'Hello Atmabala Gokarna (Stay + Cab Combo Desk),',
    `Guests: ${guests}`,
    `Airport / Station Pickup: ${pickupHub}`,
    'Requesting a combined quote for Verified Gokarna Stay + Pickup Cab + Local Sightseeing.',
  ].join('\n');
}

export interface InsuranceQuoteInput {
  policyType: string;
  identifier: string;
  expiryDate: string;
  ownerName: string;
  phone: string;
}

export function validateInsuranceInquiry(input: InsuranceQuoteInput): string | null {
  if (!input.policyType.trim()) {
    return 'Please select a policy category.';
  }
  if (!input.identifier.trim()) {
    return 'Please enter your vehicle number or age/family bracket.';
  }
  if (input.phone.trim() && !/^[0-9+\-\s]{10,15}$/.test(input.phone.trim())) {
    return 'Please enter a valid 10-digit Indian mobile number.';
  }
  return null;
}

export function buildInsuranceQuoteMessage(input: InsuranceQuoteInput): string {
  return [
    'Hello Welcome Point Insurance (Atmabala Gokarna),',
    `Policy Type: ${input.policyType}`,
    `Vehicle No. / Age Bracket: ${input.identifier.trim()}`,
    `Current Expiry Date: ${input.expiryDate || 'New Policy / Not Specified'}`,
    input.ownerName.trim() ? `Name: ${input.ownerName.trim()}` : null,
    input.phone.trim() ? `Callback Phone: ${input.phone.trim()}` : null,
    'Please share comparison quotes and renewal documentation details.',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildDigitalPreSendMessage(serviceName?: string): string {
  return [
    'Hello Welcome Digital Point (Atmabala Gokarna),',
    serviceName
      ? `Service Required: ${serviceName}`
      : 'Service Required: Express Document Print / Gram One / CSC Pre-Verification',
    'I would like to share my PDF/document details in advance before visiting the Gokarna centre.',
  ].join('\n');
}

export function filterDigitalServices(
  services: DigitalServiceItem[],
  query: string,
  category: DigitalCategory
): DigitalServiceItem[] {
  const normalized = query.trim().toLowerCase();
  return services.filter((item) => {
    const matchesCategory = category === 'All Services' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalized) return true;
    const haystack = [
      item.name,
      item.code,
      item.category,
      item.summary,
      ...item.keywords,
      ...item.documentsRequired,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function getContextualWhatsAppMessage(pathname: string): string {
  if (pathname.startsWith('/travels')) {
    return 'Hello Atmabala Travels Gokarna, I need a cab quote for Gokarna pickup/sightseeing.';
  }
  if (pathname.startsWith('/stays') || pathname.startsWith('/rooms')) {
    return 'Hello Atmabala Stays Gokarna, please share room availability and direct rates.';
  }
  if (pathname.startsWith('/insurance')) {
    return 'Hello Welcome Point Insurance Gokarna, I would like a policy renewal or comparison quote.';
  }
  if (pathname.startsWith('/digital')) {
    return 'Hello Welcome Digital Point Gokarna, I need assistance with Gram One / CSC / printing services.';
  }
  return 'Hello Atmabala Gokarna Desk, I would like to enquire about your Travels, Stays, Insurance, or Digital Point services.';
}
