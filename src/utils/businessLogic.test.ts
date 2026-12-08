import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDigitalPreSendMessage,
  buildInsuranceQuoteMessage,
  buildStayInquiryMessage,
  buildTravelsQuoteMessage,
  buildWhatsAppUrl,
  filterDigitalServices,
  getContextualWhatsAppMessage,
  recommendVehicle,
  validateInsuranceInquiry,
  validateStayDates,
} from './businessLogic';
import { DIGITAL_SERVICES } from '../data/digitalServices';

test('recommendVehicle matches passenger and luggage capacities accurately', () => {
  assert.equal(recommendVehicle(2, 2).id, 'swift-dzire');
  assert.equal(recommendVehicle(5, 4).id, 'maruti-ertiga');
  assert.equal(recommendVehicle(7, 5).id, 'innova-crysta');
  assert.equal(recommendVehicle(11, 8).id, 'force-urbania');
  assert.equal(recommendVehicle(15, 12).id, 'tempo-traveller');
  assert.equal(recommendVehicle(20, 18).id, 'ac-minibus');
});

test('recommendVehicle scales up when luggage exceeds sedan boot', () => {
  assert.equal(recommendVehicle(3, 4).id, 'maruti-ertiga');
  assert.equal(recommendVehicle(4, 5).id, 'innova-crysta');
});

test('buildTravelsQuoteMessage and buildWhatsAppUrl format clean encoded links', () => {
  const msg = buildTravelsQuoteMessage({
    tripType: 'Airport Transfer',
    pickup: 'Goa Dabolim Airport (GOI)',
    drop: 'Gokarna Kudle Beach',
    date: '2026-12-20',
    passengers: 6,
    luggage: 5,
  });
  assert.match(msg, /Airport Transfer/);
  assert.match(msg, /Toyota Innova Crysta/);
  const url = buildWhatsAppUrl(msg);
  assert.ok(url.startsWith('https://wa.me/919480142510?text='));
  assert.ok(url.includes(encodeURIComponent('Toyota Innova Crysta')));
});

test('validateStayDates catches invalid date ranges and passes valid ranges', () => {
  assert.equal(validateStayDates('2026-12-20', '2026-12-22'), null);
  assert.ok(validateStayDates('2026-12-22', '2026-12-20'));
  assert.ok(validateStayDates('2026-12-20', '2026-12-20'));
});

test('validateInsuranceInquiry enforces required identifier and valid phone', () => {
  assert.ok(
    validateInsuranceInquiry({
      policyType: 'Private Car',
      identifier: '',
      expiryDate: '2026-12-30',
      ownerName: 'Vinayak',
      phone: '9480142510',
    })
  );
  assert.ok(
    validateInsuranceInquiry({
      policyType: 'Private Car',
      identifier: 'KA-30-M-4412',
      expiryDate: '2026-12-30',
      ownerName: 'Vinayak',
      phone: '12345',
    })
  );
  assert.equal(
    validateInsuranceInquiry({
      policyType: 'Commercial Taxi & Bus',
      identifier: 'KA-47-A-8821',
      expiryDate: '2026-12-30',
      ownerName: 'Vinayak',
      phone: '+91 9480142510',
    }),
    null
  );
});

test('filterDigitalServices searches across keywords, names, and categories', () => {
  const panResults = filterDigitalServices(DIGITAL_SERVICES, 'PAN', 'All Services');
  assert.ok(panResults.some((s) => s.id === 'pan-card'));

  const pahaniResults = filterDigitalServices(DIGITAL_SERVICES, 'pahani', 'Gram One & Karnataka Govt');
  assert.equal(pahaniResults.length, 1);
  assert.equal(pahaniResults[0].id, 'rtc-pahani');

  const kpscResults = filterDigitalServices(DIGITAL_SERVICES, 'KPSC', 'All Services');
  assert.equal(kpscResults[0].id, 'psc-exams');

  const noMatch = filterDigitalServices(DIGITAL_SERVICES, 'xyznonexistent', 'All Services');
  assert.equal(noMatch.length, 0);
});

test('contextual WhatsApp helper adapts to each route', () => {
  assert.match(getContextualWhatsAppMessage('/travels'), /Atmabala Travels/);
  assert.match(getContextualWhatsAppMessage('/stays'), /Atmabala Stays/);
  assert.match(getContextualWhatsAppMessage('/insurance'), /Welcome Point Insurance/);
  assert.match(getContextualWhatsAppMessage('/digital'), /Welcome Digital Point/);
  assert.match(getContextualWhatsAppMessage('/'), /Atmabala Gokarna Desk/);
  assert.match(
    buildStayInquiryMessage({
      checkIn: '2026-12-24',
      checkOut: '2026-12-26',
      guests: 4,
      roomPreference: 'AC Deluxe',
    }),
    /AC Deluxe/
  );
  assert.match(
    buildInsuranceQuoteMessage({
      policyType: '2-Wheeler',
      identifier: 'KA-47-J-2104',
      expiryDate: '2027-01-10',
      ownerName: 'Prashant',
      phone: '9480142510',
    }),
    /KA-47-J-2104/
  );
  assert.match(buildDigitalPreSendMessage('New PAN Card'), /New PAN Card/);
});
