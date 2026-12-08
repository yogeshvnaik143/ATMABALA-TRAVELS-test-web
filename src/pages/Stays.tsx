import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Users,
  X,
} from 'lucide-react';
import { STAY_PROPERTIES, STAY_TRUST_PILLARS, StayCategory, StayProperty } from '../data/stays';
import { ResilientImage } from '../components/ui/ResilientImage';
import {
  buildComboInquiryMessage,
  buildStayInquiryMessage,
  buildWhatsAppUrl,
  validateStayDates,
} from '../utils/businessLogic';

const STAY_CATEGORIES: StayCategory[] = [
  'All Stays',
  'Family Homestays',
  'Beachside Cottages',
  'Temple-Road Lodges',
  'Group Stays',
];

const ROOM_PREFERENCES = [
  'AC Deluxe Room',
  'Family Suite (4–5 Guests)',
  'Beachside Cottage',
  'Budget Temple Lodge',
  'Group Wing (12+ Guests)',
];

const PICKUP_HUBS = [
  'Goa Dabolim Airport (GOI)',
  'Goa Mopa Airport (GOX)',
  'Kumta Railway Station',
  'Gokarna Road Station',
  'Mangalore / Hubballi Airport',
];

const HOW_TO_BOOK = [
  {
    step: '01',
    title: 'Check Dates & Room Type',
    detail: 'Enter your check-in dates, guest count, and preferred proximity to Kudle Beach or Mahabaleshwar Temple.',
  },
  {
    step: '02',
    title: 'Instant Photos & Direct Tariff',
    detail: 'Receive current room availability and zero-brokerage local rates directly from our Gokarna desk.',
  },
  {
    step: '03',
    title: 'Seamless Arrival & Check-in',
    detail: 'Optional airport or station cab pickup coordinates your room keys and early darshan freshen-up.',
  },
];

export default function Stays() {
  const [checkIn, setCheckIn] = useState('2026-12-22');
  const [checkOut, setCheckOut] = useState('2026-12-24');
  const [guests, setGuests] = useState(3);
  const [roomPreference, setRoomPreference] = useState(ROOM_PREFERENCES[0]);
  const [activeCategory, setActiveCategory] = useState<StayCategory>('All Stays');
  const [selectedStay, setSelectedStay] = useState<StayProperty | null>(null);

  // Stay + Cab Combo state
  const [comboGuests, setComboGuests] = useState(4);
  const [comboHub, setComboHub] = useState(PICKUP_HUBS[0]);

  const dateError = useMemo(() => validateStayDates(checkIn, checkOut), [checkIn, checkOut]);

  const availabilityHref = useMemo(() => {
    return buildWhatsAppUrl(
      buildStayInquiryMessage({
        checkIn,
        checkOut,
        guests,
        roomPreference,
      })
    );
  }, [checkIn, checkOut, guests, roomPreference]);

  const filteredStays = useMemo(
    () =>
      activeCategory === 'All Stays'
        ? STAY_PROPERTIES
        : STAY_PROPERTIES.filter((s) => s.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    if (!selectedStay) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStay(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedStay]);

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8">
      {/* Minimalist Hero + Quick Availability Bar */}
      <section className="space-y-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
            Atmabala Stays Gokarna · Verified Local Hospitality
          </p>
          <h1
            className="mt-2 font-display font-extrabold tracking-tight text-[#0B1220] dark:text-white"
            style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)', lineHeight: 1.1 }}
          >
            Curated Homestays, Beach Cottages &amp; Family Lodges in Gokarna
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Sanitized, family-safe accommodation inspected in person near Kudle Beach and Sri
            Mahabaleshwar Temple — offered at direct zero-brokerage local tariffs.
          </p>
        </div>

        {/* Quick Room Availability Bar */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-white/10 dark:bg-[#0A0E17] sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label
                htmlFor="stay-checkin"
                className="flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                <span>Check-in</span>
              </label>
              <input
                id="stay-checkin"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="tabular-data mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3 text-sm text-[#0B1220] focus:border-[#0D9488] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="stay-checkout"
                className="flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                <span>Check-out</span>
              </label>
              <input
                id="stay-checkout"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="tabular-data mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3 text-sm text-[#0B1220] focus:border-[#0D9488] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="stay-guests"
                className="flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
              >
                <Users className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                <span>Guests</span>
              </label>
              <input
                id="stay-guests"
                type="number"
                min={1}
                max={30}
                value={guests}
                onChange={(e) => setGuests(Math.max(1, Math.min(30, Number(e.target.value) || 1)))}
                className="tabular-data mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3 text-sm text-[#0B1220] focus:border-[#0D9488] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="stay-pref"
                className="flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
              >
                <Building2 className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                <span>Room Preference</span>
              </label>
              <select
                id="stay-pref"
                value={roomPreference}
                onChange={(e) => setRoomPreference(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3 text-sm text-[#0B1220] focus:border-[#0D9488] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
              >
                {ROOM_PREFERENCES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              {dateError ? (
                <button
                  type="button"
                  disabled
                  className="h-11 w-full cursor-not-allowed rounded-xl bg-slate-300 px-4 text-xs font-bold text-slate-600 dark:bg-white/10 dark:text-slate-400"
                >
                  Fix Dates First
                </button>
              ) : (
                <a
                  href={availabilityHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#25D366] px-4 text-xs font-bold text-black transition-transform hover:brightness-105"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Check Availability</span>
                </a>
              )}
            </div>
          </div>

          {dateError && (
            <p role="alert" className="mt-3 text-xs font-medium text-rose-600 dark:text-rose-400">
              {dateError}
            </p>
          )}
        </div>
      </section>

      {/* Stay Categories & Property Cards */}
      <section aria-labelledby="stays-catalog-heading">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
              Verified Properties
            </p>
            <h2
              id="stays-catalog-heading"
              className="mt-1 font-display text-2xl font-bold text-[#0B1220] dark:text-white"
            >
              Browse Stays by Setting
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter stays by category"
            className="flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 dark:border-white/10 dark:bg-[#0A0E17]"
          >
            {STAY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#0D9488] text-white'
                    : 'text-[#475569] hover:text-[#0B1220] dark:text-[#94A3B8] dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredStays.map((stay) => (
            <article
              key={stay.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white dark:border-white/10 dark:bg-[#0A0E17]"
            >
              <ResilientImage
                src={stay.image}
                alt={stay.name}
                aspectClass="aspect-[16/10]"
                fallbackTitle={stay.name}
              />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                    <span>
                      {stay.category} · {stay.capacityLabel}
                    </span>
                    <span className="tabular-data font-bold text-[#0D9488] dark:text-[#14B8A6]">
                      From ₹{stay.startingTariff.toLocaleString('en-IN')} {stay.tariffUnit}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#0B1220] dark:text-white">
                    {stay.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {stay.summary}
                  </p>

                  {/* Tabular Proximity Tags (Unboxed clean metadata) */}
                  <div className="mt-4 space-y-1.5 border-t border-[#E2E8F0] pt-4 text-xs dark:border-white/10">
                    {stay.proximityTags.map((tag) => (
                      <div
                        key={tag}
                        className="tabular-data flex items-center gap-2 text-[#0B1220] dark:text-slate-300"
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" aria-hidden="true" />
                        <span>{tag}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#475569] dark:text-[#94A3B8]">
                    {stay.amenities.slice(0, 5).map((am, idx) => (
                      <React.Fragment key={am}>
                        <span>{am}</span>
                        {idx < Math.min(stay.amenities.length, 5) - 1 && (
                          <span aria-hidden="true">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedStay(stay)}
                    className="inline-flex h-11 flex-1 items-center justify-center whitespace-nowrap rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-4 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#0D9488] dark:border-white/15 dark:bg-black/60 dark:text-white"
                  >
                    View Room Details
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      buildStayInquiryMessage({
                        checkIn,
                        checkOut,
                        guests,
                        roomPreference: stay.roomType,
                        propertyName: stay.name,
                      })
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#25D366] px-4 text-xs font-bold text-black transition-transform hover:brightness-105"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire Room</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Stay + Cab Combo Cross-Sell Banner */}
      <section
        aria-labelledby="combo-heading"
        className="rounded-2xl border border-[#0D9488]/35 bg-white p-6 dark:bg-[#0A0E17] sm:p-8"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
              Unified Gokarna Itinerary Bundle
            </p>
            <h2
              id="combo-heading"
              className="mt-1 font-display text-2xl font-bold text-[#0B1220] dark:text-white"
            >
              Bundle Stay + Airport Pickup + Sightseeing Cab
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              Coordinate your Goa, Mangalore, Hubballi, or Kumta cab directly with your room
              check-in. One local coordinator, consolidated pricing, and zero waiting between
              transitions.
            </p>
            <div className="mt-4">
              <Link
                to="/travels"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6500] hover:underline"
              >
                <Car className="h-4 w-4" aria-hidden="true" />
                <span>Inspect Full Fleet on Atmabala Travels</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] p-5 dark:border-white/10 dark:bg-black/60 lg:col-span-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="combo-guests"
                  className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
                >
                  Total Guests
                </label>
                <input
                  id="combo-guests"
                  type="number"
                  min={1}
                  max={21}
                  value={comboGuests}
                  onChange={(e) =>
                    setComboGuests(Math.max(1, Math.min(21, Number(e.target.value) || 1)))
                  }
                  className="tabular-data mt-1 h-10 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#0B1220] dark:border-white/12 dark:bg-[#0A0E17] dark:text-white"
                />
              </div>
              <div>
                <label
                  htmlFor="combo-hub"
                  className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
                >
                  Pickup Airport / Station
                </label>
                <select
                  id="combo-hub"
                  value={comboHub}
                  onChange={(e) => setComboHub(e.target.value)}
                  className="mt-1 h-10 w-full rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-xs text-[#0B1220] dark:border-white/12 dark:bg-[#0A0E17] dark:text-white"
                >
                  {PICKUP_HUBS.map((hub) => (
                    <option key={hub} value={hub}>
                      {hub}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(buildComboInquiryMessage(comboGuests, comboHub))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-xs font-bold text-black transition-transform hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Request Stay + Cab Combo Quote</span>
            </a>
          </div>
        </div>
      </section>

      {/* Why Stay With Atmabala Trust Grid */}
      <section aria-labelledby="stays-trust-heading">
        <h2
          id="stays-trust-heading"
          className="font-display text-2xl font-bold text-[#0B1220] dark:text-white"
        >
          Why Stay With Atmabala
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAY_TRUST_PILLARS.map((item) => (
            <div
              key={item.number}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17]"
            >
              <span className="tabular-data text-sm font-bold text-[#0D9488] dark:text-[#14B8A6]">
                {item.number}.
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-[#0B1220] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Step Booking Workflow */}
      <section aria-labelledby="stays-steps-heading">
        <h2
          id="stays-steps-heading"
          className="font-display text-2xl font-bold text-[#0B1220] dark:text-white"
        >
          How Room Booking Works
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HOW_TO_BOOK.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17]"
            >
              <span className="tabular-data text-sm font-bold text-[#0D9488] dark:text-[#14B8A6]">
                {item.step}.
              </span>
              <h3 className="mt-2 font-display text-base font-bold text-[#0B1220] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Room Details Modal */}
      {selectedStay && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-stay-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setSelectedStay(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/15 dark:bg-[#0A0E17]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4 dark:border-white/10">
              <div>
                <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
                  {selectedStay.category} · {selectedStay.roomType}
                </p>
                <h3
                  id="modal-stay-title"
                  className="mt-1 font-display text-xl font-bold text-[#0B1220] dark:text-white"
                >
                  {selectedStay.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStay(null)}
                aria-label="Close room details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F6F8FA] text-[#0B1220] dark:border-white/15 dark:bg-black/60 dark:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl">
              <ResilientImage
                src={selectedStay.image}
                alt={selectedStay.name}
                aspectClass="aspect-[16/9]"
                fallbackTitle={selectedStay.name}
              />
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F6F8FA] p-4 dark:bg-black/60">
                <div>
                  <div className="text-xs text-[#475569] dark:text-[#94A3B8]">Starting Local Tariff</div>
                  <div className="tabular-data text-lg font-bold text-[#0B1220] dark:text-white">
                    ₹{selectedStay.startingTariff.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-normal text-[#475569] dark:text-[#94A3B8]">
                      {selectedStay.tariffUnit}
                    </span>
                  </div>
                </div>
                <div className="text-right text-xs text-[#475569] dark:text-[#94A3B8]">
                  <div className="font-semibold text-[#0B1220] dark:text-white">
                    {selectedStay.capacityLabel}
                  </div>
                  <div>{selectedStay.checkInOut}</div>
                </div>
              </div>

              <p className="leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {selectedStay.summary}
              </p>

              <div>
                <h4 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
                  Amenities Included
                </h4>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedStay.amenities.map((am) => (
                    <li
                      key={am}
                      className="flex items-center gap-2 text-xs text-[#0B1220] dark:text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" aria-hidden="true" />
                      <span>{am}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
                  Proximity &amp; House Guidelines
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                  {selectedStay.proximityTags.map((p) => (
                    <li key={p} className="tabular-data">
                      • {p}
                    </li>
                  ))}
                  {selectedStay.houseRules.map((rule) => (
                    <li key={rule}>• {rule}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E2E8F0] pt-4 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedStay(null)}
                  className="h-11 rounded-xl border border-[#E2E8F0] px-5 text-xs font-semibold text-[#0B1220] dark:border-white/15 dark:text-white"
                >
                  Close
                </button>
                <a
                  href={buildWhatsAppUrl(
                    buildStayInquiryMessage({
                      checkIn,
                      checkOut,
                      guests,
                      roomPreference: selectedStay.roomType,
                      propertyName: selectedStay.name,
                    })
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#25D366] px-6 text-xs font-bold text-black"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Confirm Availability on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
