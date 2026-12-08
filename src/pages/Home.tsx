import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Car, Building2, ShieldCheck, MonitorSmartphone, Phone } from 'lucide-react';
import { WelcomeIntro } from '../components/ui/WelcomeIntro';
import { TiltPortalCard } from '../components/ui/TiltPortalCard';
import { ResilientImage } from '../components/ui/ResilientImage';
import { Gokarna3DShowcase } from '../components/three/Gokarna3DShowcase';
import { SmartDeskStudio } from '../components/ai/SmartDeskStudio';
import { BUSINESS_CONFIG } from '../config/business';
import { buildWhatsAppUrl } from '../utils/businessLogic';

const PORTALS = [
  {
    id: 'travels',
    index: '01',
    to: '/travels',
    name: 'Atmabala Travels',
    accent: '#FF6500',
    meta: '24/7 Dispatch · AC Fleet',
    description:
      'Verified sedans, Innova Crysta, Force Urbania & 21-seater minibuses for Goa/Mangalore airport transfers and Uttara Kannada sightseeing.',
    cta: 'Open Travels Desk',
    icon: Car,
    graphic: (
      <svg viewBox="0 0 120 68" className="h-14 w-24 shrink-0" fill="none" aria-hidden="true">
        <rect x="6" y="46" width="108" height="3" rx="1.5" fill="currentColor" fillOpacity="0.18" />
        <path
          d="M18 44H102L96 28L79 18H41L25 29L18 44Z"
          stroke="#FF6500"
          strokeWidth="2.2"
          fill="#FF6500"
          fillOpacity="0.1"
        />
        <path d="M44 22H75L84 31H34L44 22Z" stroke="#F8FAFC" strokeOpacity="0.55" strokeWidth="1.4" />
        <circle cx="34" cy="45" r="7" fill="#0A0E17" stroke="#FF6500" strokeWidth="2.2" />
        <circle cx="86" cy="45" r="7" fill="#0A0E17" stroke="#FF6500" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    id: 'stays',
    index: '02',
    to: '/stays',
    name: 'Atmabala Stays',
    accent: '#0D9488',
    meta: 'Verified Rooms · Near Beaches & Temple',
    description:
      'Sanitized Konkan family homestays, Kudle beachside cottages, temple-road lodges, and group stay wings with zero-brokerage local rates.',
    cta: 'Explore Curated Stays',
    icon: Building2,
    graphic: (
      <svg viewBox="0 0 120 68" className="h-14 w-24 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M18 32L60 12L102 32V56H18V32Z"
          stroke="#14B8A6"
          strokeWidth="2.2"
          fill="#14B8A6"
          fillOpacity="0.1"
        />
        <rect x="49" y="36" width="22" height="20" stroke="#D4AF37" strokeWidth="1.8" />
        <rect x="28" y="36" width="13" height="10" stroke="#F8FAFC" strokeOpacity="0.5" strokeWidth="1.4" />
        <rect x="79" y="36" width="13" height="10" stroke="#F8FAFC" strokeOpacity="0.5" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: 'insurance',
    index: '03',
    to: '/insurance',
    name: 'Welcome Point Insurance',
    accent: '#2563EB',
    meta: 'Instant Renewals · Claim Support',
    description:
      'Transparent advisory for two-wheeler, private car, commercial taxi & minibus fleets, family health floaters, and pure term life cover.',
    cta: 'Compare & Renew Policy',
    icon: ShieldCheck,
    graphic: (
      <svg viewBox="0 0 120 68" className="h-14 w-24 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M60 10L90 21V36C90 48.5 76.8 57.5 60 62C43.2 57.5 30 48.5 30 36V21L60 10Z"
          stroke="#3B82F6"
          strokeWidth="2.2"
          fill="#3B82F6"
          fillOpacity="0.12"
        />
        <path
          d="M48 36L56.5 44.5L73 28"
          stroke="#D4AF37"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'digital',
    index: '04',
    to: '/digital',
    name: 'Welcome Digital Point',
    accent: '#7C3AED',
    meta: 'Govt Seva · Express Processing',
    description:
      'Dedicated Gram One, CSC, Bhoomi RTC/Pahani, PAN, Passport, KPSC/UPSC exam form desk, laser printing, and document pre-verification.',
    cta: 'Browse Digital Services',
    icon: MonitorSmartphone,
    graphic: (
      <svg viewBox="0 0 120 68" className="h-14 w-24 shrink-0" fill="none" aria-hidden="true">
        <rect
          x="22"
          y="12"
          width="76"
          height="42"
          rx="6"
          stroke="#8B5CF6"
          strokeWidth="2.2"
          fill="#8B5CF6"
          fillOpacity="0.1"
        />
        <path d="M44 60H76" stroke="#8B5CF6" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M36 26H68M36 35H84M36 44H58" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

const TRUST_METRICS = [
  { value: '4 Verticals', label: 'Unified under one Gokarna desk' },
  { value: '24 / 7', label: 'Airport cabs & check-in coordination' },
  { value: '0% Brokerage', label: 'Direct transparent local tariffs' },
  { value: '581326', label: 'Main Car Street, Gokarna HQ' },
];

export default function Home() {
  return (
    <>
      <WelcomeIntro />

      <div className="surface-grid-bg">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#FF6500]">
                Gokarna · Kumta · Uttara Kannada, Karnataka
              </p>
              <h1
                className="mt-3 font-display font-extrabold tracking-tight text-[#0B1220] dark:text-[#F8FAFC]"
                style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)', lineHeight: 1.08 }}
              >
                One Trusted Name. Four Essential Services in Gokarna.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                Direct local coordination for airport &amp; sightseeing cabs, curated family stays,
                motor &amp; health insurance renewals, and Gram One / CSC citizen services.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#business-portals"
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl bg-[#FF6500] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#E55A00]"
                >
                  <span>Select a Service Portal</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`tel:${BUSINESS_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-xl border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#0B1220] transition-colors hover:border-slate-300 dark:border-white/15 dark:bg-[#0A0E17] dark:text-white dark:hover:border-white/30"
                >
                  <Phone className="h-4 w-4 text-[#FF6500]" aria-hidden="true" />
                  <span className="tabular-data">{BUSINESS_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-full overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-white/10">
                <ResilientImage
                  src={BUSINESS_CONFIG.assets.heroCoast}
                  alt="Aerial golden hour view of Gokarna coastal highway and Arabian Sea beach"
                  aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                  fallbackTitle="Gokarna Coastal Corridor"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 text-white">
                  <p className="tabular-data text-xs text-slate-200">
                    14.5479° N · 74.3188° E · Uttara Kannada
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold">
                    {BUSINESS_CONFIG.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Unified Trust Metrics Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-white/10 dark:bg-[#0A0E17] lg:grid-cols-4">
            {TRUST_METRICS.map((item) => (
              <div key={item.label} className="space-y-1 px-2">
                <div className="tabular-data text-lg font-bold text-[#0B1220] dark:text-white sm:text-xl">
                  {item.value}
                </div>
                <div className="text-xs text-[#475569] dark:text-[#94A3B8]">{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Core Feature: 4 Interactive 3D Portal Blocks (2x2 Bento Grid) */}
        <section
          id="business-portals"
          aria-labelledby="portals-heading"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#FF6500]">Four Dedicated Verticals</p>
              <h2
                id="portals-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-3xl"
              >
                Choose Your Atmabala Desk
              </h2>
            </div>
            <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
              Each portal loads independently with live calculators, transparent specs, and direct WhatsApp dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PORTALS.map((portal) => {
              const Icon = portal.icon;
              return (
                <TiltPortalCard key={portal.id} accentHex={portal.accent}>
                  <Link
                    to={portal.to}
                    className="group flex h-full flex-col justify-between p-6 sm:p-8 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF6500]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                            <span className="tabular-data font-semibold" style={{ color: portal.accent }}>
                              {portal.index}.
                            </span>
                            <span>{portal.meta}</span>
                          </div>
                          <h3 className="font-display text-xl font-bold text-[#0B1220] dark:text-white sm:text-2xl">
                            {portal.name}
                          </h3>
                        </div>
                        {portal.graphic}
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                        {portal.description}
                      </p>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-[#E2E8F0] pt-4 dark:border-white/10">
                      <span
                        className="inline-flex items-center gap-2 text-sm font-semibold"
                        style={{ color: portal.accent }}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{portal.cta}</span>
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-[#475569] transition-transform duration-150 group-hover:translate-x-1 dark:text-[#94A3B8]"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </TiltPortalCard>
              );
            })}
          </div>
        </section>

        {/* Interactive Three.js 3D Coastal & Fleet Showcase */}
        <section
          aria-labelledby="showcase-3d-heading"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#FF6500]">Interactive 3D Spatial Preview</p>
              <h2
                id="showcase-3d-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0B1220] dark:text-white sm:text-3xl"
              >
                Gokarna Coastal Corridor &amp; Touring Fleet in 3D
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#475569] dark:text-[#94A3B8]">
              Inspect our touring MUV fleet, switch exterior finishes, explore exploded chassis layers, and preview Gokarna’s coastal temple headland.
            </p>
          </div>

          <Gokarna3DShowcase />
        </section>

        {/* Smart Desk & Live Grounded Intelligence */}
        <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
          <SmartDeskStudio defaultTab="search" verticalContext="Atmabala Gokarna Master Hub" />

          {/* Direct Unified Desk Banner */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17] sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0B1220] dark:text-white">
                Need a combined Stay + Airport Cab or urgent Digital Seva?
              </h2>
              <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
                Message our central Gokarna desk once — we coordinate across all four divisions for you.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                'Hello Atmabala Gokarna Central Desk, I need assistance combining multiple services in Gokarna.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-[#25D366] px-6 text-sm font-bold text-black transition-transform hover:brightness-105"
            >
              WhatsApp Central Desk
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
