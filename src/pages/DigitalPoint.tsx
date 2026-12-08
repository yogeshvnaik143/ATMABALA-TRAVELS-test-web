import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  MessageCircle,
  Search,
  Send,
  X,
} from 'lucide-react';
import {
  DIGITAL_SERVICES,
  DigitalCategory,
  DigitalServiceItem,
} from '../data/digitalServices';
import { BUSINESS_CONFIG } from '../config/business';
import { ResilientImage } from '../components/ui/ResilientImage';
import { SmartDeskStudio } from '../components/ai/SmartDeskStudio';
import {
  buildDigitalPreSendMessage,
  buildWhatsAppUrl,
  filterDigitalServices,
} from '../utils/businessLogic';

const DIGITAL_CATEGORIES: DigitalCategory[] = [
  'All Services',
  'Gram One & Karnataka Govt',
  'CSC & Central ID',
  'PSC, Exams & Students',
  'Cyber & Express Utility',
];

const QUICK_SEARCH_TERMS = ['PAN', 'Pahani', 'Income Certificate', 'Passport', 'KPSC', 'Print'];

const COUNTER_STEPS = [
  {
    step: '01',
    title: 'Check Required Originals',
    detail: 'Click any service below to open the exact original document checklist before leaving home.',
  },
  {
    step: '02',
    title: 'Pre-Send PDFs on WhatsApp',
    detail: 'Forward marks cards, photos, or print PDFs in advance so our desk pre-verifies details and queues prints.',
  },
  {
    step: '03',
    title: 'Fast OTP Filing & Receipt',
    detail: 'Walk in at Main Car Street Gokarna for final OTP verification, official acknowledgement receipt, and laser prints.',
  },
];

export default function DigitalPoint() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<DigitalCategory>('All Services');
  const [activeChecklistService, setActiveChecklistService] = useState<DigitalServiceItem | null>(
    null
  );

  const filteredServices = useMemo(
    () => filterDigitalServices(DIGITAL_SERVICES, searchQuery, activeCategory),
    [searchQuery, activeCategory]
  );

  useEffect(() => {
    if (!activeChecklistService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveChecklistService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeChecklistService]);

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8">
      {/* Hero + Instant Service Search Bar */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center space-y-5 lg:col-span-7">
          <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
            Welcome Digital Point · Gram One · CSC · Cyber Utility Desk
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-[#0B1220] dark:text-white"
            style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)', lineHeight: 1.1 }}
          >
            Karnataka Citizen Seva, Exam Forms &amp; Express Documentation Hub
          </h1>
          <p className="text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Accurate filing for Seva Sindhu, Bhoomi RTC/Pahani, PAN, Passport, KPSC/SSC
            recruitments, SSP scholarships, IRCTC/KSRTC bookings, and commercial laser printing.
          </p>

          {/* Live Client-Side Search Bar */}
          <div className="space-y-3 pt-1">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7C3AED] dark:text-[#8B5CF6]"
                aria-hidden="true"
              />
              <label htmlFor="digital-service-search" className="sr-only">
                Search digital and government services
              </label>
              <input
                id="digital-service-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search services: "PAN", "Pahani", "Income Certificate", "Passport", "KPSC", "Print"...'
                className="h-12 w-full rounded-xl border border-[#E2E8F0] bg-white pl-11 pr-4 text-sm text-[#0B1220] placeholder:text-[#64748B] focus:border-[#7C3AED] focus:outline-none dark:border-white/15 dark:bg-[#0A0E17] dark:text-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#475569] dark:text-[#94A3B8]">Quick lookup:</span>
              {QUICK_SEARCH_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setSearchQuery(term);
                    setActiveCategory('All Services');
                  }}
                  className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#0B1220] transition-colors hover:border-[#7C3AED] dark:border-white/12 dark:bg-[#0A0E17] dark:text-slate-300"
                >
                  {term}
                </button>
              ))}
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-[#7C3AED] hover:underline dark:text-[#8B5CF6]"
                >
                  Clear search
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-white/10">
            <ResilientImage
              src={BUSINESS_CONFIG.assets.digitalHub}
              alt="Welcome Digital Point documentation and citizen service workstation in Gokarna"
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full"
              fallbackTitle="Welcome Digital Point Counter"
            />
          </div>
        </div>
      </section>

      {/* Categorized Service Directory */}
      <section aria-labelledby="directory-heading">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
              Service Directory
            </p>
            <h2
              id="directory-heading"
              className="mt-1 font-display text-2xl font-bold text-[#0B1220] dark:text-white"
            >
              All Citizen, Student &amp; Cyber Services
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter digital services by category"
            className="flex flex-wrap gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 dark:border-white/10 dark:bg-[#0A0E17]"
          >
            {DIGITAL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#7C3AED] text-white'
                    : 'text-[#475569] hover:text-[#0B1220] dark:text-[#94A3B8] dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center dark:border-white/10 dark:bg-[#0A0E17]">
            <p className="font-display text-base font-bold text-[#0B1220] dark:text-white">
              No matching service found for “{searchQuery}”
            </p>
            <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
              Clear your search filter or message our Gokarna Digital Point desk directly on
              WhatsApp for custom online applications.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All Services');
                }}
                className="h-10 rounded-lg border border-[#E2E8F0] px-4 text-xs font-semibold text-[#0B1220] dark:border-white/15 dark:text-white"
              >
                Reset Filters
              </button>
              <a
                href={buildWhatsAppUrl(buildDigitalPreSendMessage(searchQuery))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#25D366] px-4 text-xs font-bold text-black"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask Digital Desk</span>
              </a>
            </div>
          </div>
        ) : (
          <div
            data-testid="digital-services-grid"
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredServices.map((srv) => (
              <article
                key={srv.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                    <span className="tabular-data font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
                      {srv.code}
                    </span>
                    <span className="truncate">{srv.category}</span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold text-[#0B1220] dark:text-white sm:text-lg">
                    {srv.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {srv.summary}
                  </p>

                  <div className="mt-4 space-y-1 border-t border-[#E2E8F0] pt-3 text-xs text-[#475569] dark:border-white/10 dark:text-[#94A3B8]">
                    <div>Turnaround: {srv.turnaround}</div>
                    <div>Tariff: {srv.feeNote}</div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveChecklistService(srv)}
                    className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#7C3AED]/40 bg-[#7C3AED]/10 px-3 text-xs font-semibold text-[#7C3AED] transition-colors hover:bg-[#7C3AED] hover:text-white dark:text-[#A78BFA] dark:hover:text-white"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Documents Needed</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(buildDigitalPreSendMessage(srv.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Pre-send documents on WhatsApp for ${srv.name}`}
                    className="inline-flex h-10 items-center justify-center rounded-xl bg-[#25D366] px-3.5 text-xs font-bold text-black"
                  >
                    Pre-Send
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Express WhatsApp Pre-Send (Skip the Queue) CTA */}
      <section
        aria-labelledby="presend-heading"
        className="rounded-2xl border border-[#7C3AED]/35 bg-white p-6 dark:bg-[#0A0E17] sm:p-8"
      >
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
              Skip the Counter Queue
            </p>
            <h2
              id="presend-heading"
              className="mt-1 font-display text-2xl font-bold text-[#0B1220] dark:text-white"
            >
              Express WhatsApp Pre-Send for Prints &amp; Form Verification
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              Send your PDF files, exam marks cards, or RTC survey numbers on WhatsApp before
              visiting. We verify requirements and prepare your printouts so your counter visit
              takes under 5 minutes.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-[#0B1220] dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#7C3AED] dark:text-[#8B5CF6]" aria-hidden="true" />
                <span className="tabular-data">{BUSINESS_CONFIG.hours.insuranceAndDigital}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#7C3AED] dark:text-[#8B5CF6]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.address.line1}, Gokarna</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4">
            <a
              href={buildWhatsAppUrl(buildDigitalPreSendMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-bold text-black transition-transform hover:brightness-105"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Files on WhatsApp</span>
            </a>
            <a
              href={BUSINESS_CONFIG.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[#E2E8F0] px-5 text-xs font-semibold text-[#0B1220] hover:border-[#7C3AED] dark:border-white/15 dark:text-white"
            >
              Get Directions to Centre
            </a>
          </div>
        </div>
      </section>

      {/* 3-Step Counter Workflow */}
      <section aria-labelledby="digital-steps-heading">
        <h2
          id="digital-steps-heading"
          className="font-display text-2xl font-bold text-[#0B1220] dark:text-white"
        >
          How Express Processing Works
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {COUNTER_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17]"
            >
              <span className="tabular-data text-sm font-bold text-[#7C3AED] dark:text-[#8B5CF6]">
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

      {/* Welcome Digital Point Visual & Image Studio (Nano Banana 2.1 + Pro 4K) */}
      <SmartDeskStudio
        defaultTab="edit"
        verticalContext="Welcome Digital Point Gokarna"
        heading="Digital Point Visual & Print Poster Studio"
        subtitle="Create or edit print-ready posters, invitations, signage concepts, and 1K / 2K / 4K visuals, or ask fast Gram One & CSC prep questions."
      />

      {/* Interactive "What Documents Should I Bring?" Drawer */}
      {activeChecklistService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checklist-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-black/70"
          onClick={() => setActiveChecklistService(null)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[#E2E8F0] bg-white p-6 dark:border-white/15 dark:bg-[#0A0E17]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4 dark:border-white/10">
                <div>
                  <p className="tabular-data text-xs font-semibold text-[#7C3AED] dark:text-[#8B5CF6]">
                    {activeChecklistService.code} · Document Checklist
                  </p>
                  <h3
                    id="checklist-drawer-title"
                    className="mt-1 font-display text-lg font-bold text-[#0B1220] dark:text-white"
                  >
                    {activeChecklistService.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveChecklistService(null)}
                  aria-label="Close document checklist"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F6F8FA] text-[#0B1220] dark:border-white/15 dark:bg-black/60 dark:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5">
                <h4 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
                  What Documents Should I Bring?
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#0B1220] dark:text-slate-200">
                  {activeChecklistService.documentsRequired.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED] dark:text-[#8B5CF6]"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-2 rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] p-4 text-xs dark:border-white/10 dark:bg-black/60">
                <div className="font-semibold text-[#0B1220] dark:text-white">
                  Turnaround &amp; Fees
                </div>
                <p className="text-[#475569] dark:text-[#94A3B8]">
                  {activeChecklistService.turnaround}
                </p>
                <p className="text-[#475569] dark:text-[#94A3B8]">
                  {activeChecklistService.feeNote}
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-[#7C3AED]/25 bg-[#7C3AED]/5 p-4 text-xs text-[#0B1220] dark:text-slate-200">
                <span className="font-semibold text-[#7C3AED] dark:text-[#A78BFA]">
                  Desk Tip:{' '}
                </span>
                {activeChecklistService.deskTip}
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#E2E8F0] pt-4 dark:border-white/10">
              <a
                href={buildWhatsAppUrl(buildDigitalPreSendMessage(activeChecklistService.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-xs font-bold text-black"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Pre-Send Documents on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setActiveChecklistService(null)}
                className="h-10 w-full rounded-xl border border-[#E2E8F0] text-xs font-semibold text-[#0B1220] dark:border-white/15 dark:text-white"
              >
                Close Checklist
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
