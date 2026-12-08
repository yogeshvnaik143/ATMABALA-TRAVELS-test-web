import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Shield,
  Users,
} from 'lucide-react';
import {
  FLEET_VEHICLES,
  FleetCategory,
  POPULAR_ROUTES,
  RIDER_REVIEWS,
  SIGHTSEEING_PACKAGES,
} from '../data/fleet';
import { BUSINESS_CONFIG } from '../config/business';
import { ResilientImage } from '../components/ui/ResilientImage';
import { SmartDeskStudio } from '../components/ai/SmartDeskStudio';
import {
  buildTravelsQuoteMessage,
  buildWhatsAppUrl,
  recommendVehicle,
} from '../utils/businessLogic';

const TRIP_TYPES = ['Airport Transfer', 'Outstation', 'Local Sightseeing'] as const;
const FLEET_FILTERS: Array<'All Fleet' | FleetCategory> = [
  'All Fleet',
  'Sedan',
  'MUV',
  'Luxury Van',
  'Group Bus',
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Share Route & Headcount',
    detail: 'Pick your airport, railway station, or sightseeing trail and passenger/luggage count above.',
  },
  {
    step: '02',
    title: 'Receive Clear Tariff',
    detail: 'Our Gokarna dispatch desk sends an all-inclusive fare breakdown with driver & vehicle confirmation.',
  },
  {
    step: '03',
    title: 'On-Time Pickup & Pay',
    detail: 'Vetted local driver meets you at the arrival gate or hotel lobby. Transparent billing at trip completion.',
  },
];

export default function Travels() {
  const [tripType, setTripType] = useState<(typeof TRIP_TYPES)[number]>('Airport Transfer');
  const [pickup, setPickup] = useState('Goa Dabolim Airport (GOI)');
  const [drop, setDrop] = useState('Gokarna Kudle Beach / Town');
  const [date, setDate] = useState('2026-12-20');
  const [passengers, setPassengers] = useState(4);
  const [luggage, setLuggage] = useState(3);
  const [fleetFilter, setFleetFilter] = useState<'All Fleet' | FleetCategory>('All Fleet');

  const recommended = useMemo(
    () => recommendVehicle(passengers, luggage),
    [passengers, luggage]
  );

  const quoteHref = useMemo(() => {
    const msg = buildTravelsQuoteMessage({
      tripType,
      pickup,
      drop,
      date,
      passengers,
      luggage,
      vehicleName: recommended.name,
    });
    return buildWhatsAppUrl(msg);
  }, [tripType, pickup, drop, date, passengers, luggage, recommended.name]);

  const filteredFleet = useMemo(
    () =>
      fleetFilter === 'All Fleet'
        ? FLEET_VEHICLES
        : FLEET_VEHICLES.filter((v) => v.category === fleetFilter),
    [fleetFilter]
  );

  const handleTripTypeChange = (nextType: (typeof TRIP_TYPES)[number]) => {
    setTripType(nextType);
    if (nextType === 'Airport Transfer') {
      setPickup('Goa Dabolim Airport (GOI)');
      setDrop('Gokarna Town / Beach');
    } else if (nextType === 'Outstation') {
      setPickup('Gokarna');
      setDrop('Murudeshwar & Honnavar');
    } else {
      setPickup('Gokarna Hotel / Temple');
      setDrop('5-Beach Trail & Mirjan Fort');
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8">
      {/* Split Hero & Instant Smart Quote Calculator */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold text-[#FF6500]">
              Atmabala Travels Gokarna · 24/7 Dispatch
            </p>
            <h1
              className="mt-2 font-display font-extrabold tracking-tight text-[#0B1220] dark:text-white"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)', lineHeight: 1.1 }}
            >
              Verified Cabs, Airport Transfers &amp; Group Fleet in Gokarna
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              Punctual pickups from Goa (GOI / GOX), Mangalore, Hubballi, and Kumta Railway Station
              with clean AC vehicles, vetted Konkan drivers, and zero hidden charges.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-white/10">
            <ResilientImage
              src={BUSINESS_CONFIG.assets.travelsMuv}
              alt="Pearl white touring MUV parked on Gokarna coastal road at golden hour"
              aspectClass="aspect-[16/10]"
              fallbackTitle="Atmabala Touring Fleet"
            />
          </div>
        </div>

        {/* Interactive Trip Quote & Vehicle Matcher Widget */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17] lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#0B1220] dark:text-white">
                Instant Trip Quote &amp; Vehicle Matcher
              </h2>
              <span className="tabular-data text-xs text-[#FF6500]">1-Tap WhatsApp</span>
            </div>

            {/* Trip Type Segmented Control */}
            <div
              role="tablist"
              aria-label="Trip Type"
              className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-[#F6F8FA] p-1 dark:bg-black/70"
            >
              {TRIP_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tripType === t}
                  onClick={() => handleTripTypeChange(t)}
                  className={`whitespace-nowrap rounded-lg px-2 py-2 text-xs font-semibold transition-colors ${
                    tripType === t
                      ? 'bg-[#FF6500] text-white'
                      : 'text-[#475569] hover:text-[#0B1220] dark:text-[#94A3B8] dark:hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="travels-pickup"
                  className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
                >
                  Pickup Point
                </label>
                <input
                  id="travels-pickup"
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3.5 text-sm text-[#0B1220] focus:border-[#FF6500] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="travels-drop"
                  className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
                >
                  Drop / Route
                </label>
                <input
                  id="travels-drop"
                  type="text"
                  value={drop}
                  onChange={(e) => setDrop(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3.5 text-sm text-[#0B1220] focus:border-[#FF6500] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="travels-date"
                  className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
                >
                  Travel Date
                </label>
                <input
                  id="travels-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="tabular-data mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3.5 text-sm text-[#0B1220] focus:border-[#FF6500] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="travels-passengers"
                    className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
                  >
                    Passengers
                  </label>
                  <input
                    id="travels-passengers"
                    type="number"
                    min={1}
                    max={21}
                    value={passengers}
                    onChange={(e) => setPassengers(Math.max(1, Math.min(21, Number(e.target.value) || 1)))}
                    className="tabular-data mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3 text-sm text-[#0B1220] focus:border-[#FF6500] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="travels-luggage"
                    className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
                  >
                    Suitcases
                  </label>
                  <input
                    id="travels-luggage"
                    type="number"
                    min={0}
                    max={20}
                    value={luggage}
                    onChange={(e) => setLuggage(Math.max(0, Math.min(20, Number(e.target.value) || 0)))}
                    className="tabular-data mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3 text-sm text-[#0B1220] focus:border-[#FF6500] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Auto-Recommended Vehicle Strip */}
            <div
              data-testid="recommended-vehicle-box"
              className="mt-5 rounded-xl border border-[#FF6500]/30 bg-[#FF6500]/5 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-[#FF6500]">Recommended Match</p>
                  <p className="mt-0.5 font-display text-base font-bold text-[#0B1220] dark:text-white">
                    {recommended.name}
                  </p>
                </div>
                <div className="tabular-data text-right text-xs text-[#475569] dark:text-[#94A3B8]">
                  <div>{recommended.seatsLabel} Seats · {recommended.luggageCapacity} Bags</div>
                  <div className="font-semibold text-[#0B1220] dark:text-white">
                    {recommended.baseRateNote}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-bold text-black transition-transform hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Structured Quote on WhatsApp</span>
            </a>
            <p className="mt-2 text-center text-xs text-[#475569] dark:text-[#94A3B8]">
              Average dispatch response under 5 minutes · Toll &amp; state tax stated clearly upfront.
            </p>
          </div>
        </div>
      </section>

      {/* Tabular Airport & Popular Route Fare Cards */}
      <section aria-labelledby="routes-heading">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold text-[#FF6500]">Fixed-Corridor Reference</p>
            <h2
              id="routes-heading"
              className="mt-1 font-display text-2xl font-bold text-[#0B1220] dark:text-white"
            >
              Airport, Railway &amp; Outstation Corridors
            </h2>
          </div>
          <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
            Distances measured from Gokarna Main Car Street · Tap any corridor for live fare confirmation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_ROUTES.map((route) => {
            const routeWa = buildWhatsAppUrl(
              `Hello Atmabala Travels Gokarna, please confirm latest one-way & round-trip fare for ${route.corridor} (${route.code}, ${route.distanceKm} km).`
            );
            return (
              <div
                key={route.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-white/10 dark:bg-[#0A0E17]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#475569] dark:text-[#94A3B8]">
                    <span>{route.category}</span>
                    <span className="tabular-data font-semibold text-[#FF6500]">{route.code}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#0B1220] dark:text-white">
                    {route.corridor}
                  </h3>
                  <div className="tabular-data mt-3 flex items-center gap-3 text-xs text-[#475569] dark:text-[#94A3B8]">
                    <span className="inline-flex items-center gap-1">
                      <Navigation className="h-3.5 w-3.5 text-[#FF6500]" aria-hidden="true" />
                      {route.distanceKm} km
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {route.driveTime}
                    </span>
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-[#E2E8F0] pt-3 text-xs dark:border-white/10">
                    <div className="flex justify-between">
                      <span className="text-[#475569] dark:text-[#94A3B8]">Sedan Guide</span>
                      <span className="tabular-data font-semibold text-[#0B1220] dark:text-white">
                        {route.sedanEstimate}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#475569] dark:text-[#94A3B8]">MUV / Innova</span>
                      <span className="tabular-data font-semibold text-[#0B1220] dark:text-white">
                        {route.muvEstimate}
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href={routeWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F6F8FA] text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#FF6500] hover:text-[#FF6500] dark:border-white/12 dark:bg-black/60 dark:text-white"
                >
                  Get Fare
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Unified Fleet Showcase */}
      <section aria-labelledby="fleet-heading">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold text-[#FF6500]">Unified Fleet Lineup</p>
            <h2
              id="fleet-heading"
              className="mt-1 font-display text-2xl font-bold text-[#0B1220] dark:text-white"
            >
              7 Verified Vehicle Classes
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter fleet by vehicle class"
            className="flex flex-wrap gap-1 rounded-xl bg-white p-1 border border-[#E2E8F0] dark:border-white/10 dark:bg-[#0A0E17]"
          >
            {FLEET_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={fleetFilter === cat}
                onClick={() => setFleetFilter(cat)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  fleetFilter === cat
                    ? 'bg-[#FF6500] text-white'
                    : 'text-[#475569] hover:text-[#0B1220] dark:text-[#94A3B8] dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredFleet.map((vehicle) => {
            const bookWa = buildWhatsAppUrl(
              `Hello Atmabala Travels Gokarna, I would like to book the ${vehicle.name} (${vehicle.seatsLabel} seats). Please share availability and tariff.`
            );
            return (
              <article
                key={vehicle.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#475569] dark:text-[#94A3B8]">
                    <span>{vehicle.category} · {vehicle.acSpec}</span>
                    <span className="tabular-data font-semibold text-[#FF6500]">
                      {vehicle.baseRateNote}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-[#0B1220] dark:text-white">
                    {vehicle.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">
                    {vehicle.idealUseCase}
                  </p>

                  <div className="tabular-data mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#F6F8FA] p-3 text-xs dark:bg-black/60">
                    <div className="flex items-center gap-2 text-[#0B1220] dark:text-slate-200">
                      <Users className="h-4 w-4 text-[#FF6500]" aria-hidden="true" />
                      <span>{vehicle.seatsLabel} Seats</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#0B1220] dark:text-slate-200">
                      <Briefcase className="h-4 w-4 text-[#FF6500]" aria-hidden="true" />
                      <span>{vehicle.luggageCapacity} Suitcases</span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                    {vehicle.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6500]" aria-hidden="true" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={bookWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-xs font-bold text-black transition-transform hover:brightness-105"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book {vehicle.name}</span>
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* Curated Sightseeing Packages */}
      <section aria-labelledby="sightseeing-heading">
        <div className="mb-6">
          <p className="text-xs font-semibold text-[#FF6500]">Uttara Kannada Day Circuits</p>
          <h2
            id="sightseeing-heading"
            className="mt-1 font-display text-2xl font-bold text-[#0B1220] dark:text-white"
          >
            Curated Gokarna Sightseeing Packages
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SIGHTSEEING_PACKAGES.map((pkg) => {
            const pkgWa = buildWhatsAppUrl(
              `Hello Atmabala Travels Gokarna, I want to book the "${pkg.title}" sightseeing package (${pkg.duration}). Please share sedan & Innova pricing.`
            );
            return (
              <div
                key={pkg.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                    <span>{pkg.duration} · {pkg.distanceLabel}</span>
                    <span className="tabular-data font-bold text-[#0B1220] dark:text-white">
                      Starts {pkg.startingFare}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0B1220] dark:text-white">
                    {pkg.title}
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm text-[#475569] dark:text-[#94A3B8]">
                    {pkg.stops.map((stop) => (
                      <li key={stop} className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6500]" aria-hidden="true" />
                        <span>{stop}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 dark:border-white/10">
                  <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                    Ideal for: {pkg.bestFor}
                  </span>
                  <a
                    href={pkgWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap text-xs font-bold text-[#FF6500] hover:underline"
                  >
                    Enquire Package →
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3-Step How to Book */}
      <section aria-labelledby="travels-steps-heading">
        <h2
          id="travels-steps-heading"
          className="font-display text-2xl font-bold text-[#0B1220] dark:text-white"
        >
          How Booking Works
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17]"
            >
              <span className="tabular-data text-sm font-bold text-[#FF6500]">{item.step}.</span>
              <h3 className="mt-2 font-display text-base font-bold text-[#0B1220] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Rider Reviews & Service Guarantee */}
      <section aria-labelledby="reviews-heading">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold text-[#FF6500]">Verified Local Reliability</p>
            <h2
              id="reviews-heading"
              className="mt-1 font-display text-2xl font-bold text-[#0B1220] dark:text-white"
            >
              Recent Rider Feedback
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
            <Shield className="h-4 w-4 text-[#FF6500]" aria-hidden="true" />
            <span>Transparent Billing · Vetted Local Drivers · 24/7 Support</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {RIDER_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#475569] dark:text-[#94A3B8]">
                  <span>{rev.date}</span>
                  <span className="tabular-data font-semibold text-[#FF6500]">{rev.rating}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#0B1220] dark:text-slate-200">
                  “{rev.quote}”
                </p>
              </div>
              <div className="mt-5 border-t border-[#E2E8F0] pt-3 dark:border-white/10">
                <div className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
                  {rev.name} · {rev.origin}
                </div>
                <div className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8]">{rev.route}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Google Maps Grounded Route & Beach Explorer */}
      <SmartDeskStudio
        defaultTab="maps"
        verticalContext="Atmabala Travels Gokarna"
        heading="Live Gokarna Maps & Route Explorer"
        subtitle="Check distances, beaches, temple darshan routes, or plan a multi-day Uttara Kannada road circuit using live Google Maps data."
      />
    </div>
  );
}
