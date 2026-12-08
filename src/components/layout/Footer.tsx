import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { buildWhatsAppUrl } from '../../utils/businessLogic';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E8F0] bg-white text-[#475569] dark:border-white/10 dark:bg-[#05080F] dark:text-[#94A3B8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top Operating Summary Row */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-8 dark:border-white/10 md:flex-row md:items-center">
          <div>
            <div className="font-display text-xl font-extrabold tracking-tight text-[#0B1220] dark:text-white">
              {BUSINESS_CONFIG.brandName}
            </div>
            <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
              {BUSINESS_CONFIG.tagline}
            </p>
          </div>

          <div className="flex items-center gap-2.5 text-xs font-medium text-[#0B1220] dark:text-[#F8FAFC]">
            <Clock className="h-4 w-4 shrink-0 text-[#FF6500]" aria-hidden="true" />
            <span className="tabular-data">{BUSINESS_CONFIG.hours.summaryBadge}</span>
          </div>
        </div>

        {/* 4-Column Enterprise Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Business Verticals */}
          <div>
            <h2 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
              Business Verticals
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/travels"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF6500]"
                >
                  <span>Atmabala Travels &amp; Cabs</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/stays"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#14B8A6]"
                >
                  <span>Atmabala Stays &amp; Homestays</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/insurance"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#3B82F6]"
                >
                  <span>Welcome Point Insurance</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/digital"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8B5CF6]"
                >
                  <span>Welcome Digital Point (Gram One / CSC)</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Service Corridors */}
          <div>
            <h2 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
              Uttara Kannada Coverage
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {BUSINESS_CONFIG.serviceAreas.slice(0, 6).map((area) => (
                <li key={area} className="text-[#475569] dark:text-[#94A3B8]">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Unified Local Desk */}
          <div>
            <h2 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
              Gokarna Central Desk
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6500]" aria-hidden="true" />
                <div>
                  <p className="text-[#0B1220] dark:text-[#F8FAFC]">{BUSINESS_CONFIG.address.line1}</p>
                  <p>{BUSINESS_CONFIG.address.line2}</p>
                  <p>{BUSINESS_CONFIG.address.district}</p>
                </div>
              </div>
              <a
                href={BUSINESS_CONFIG.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6500] hover:underline"
              >
                <span>Open Directions on Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 4: Direct Contact */}
          <div>
            <h2 className="font-display text-sm font-bold text-[#0B1220] dark:text-white">
              Direct Bookings &amp; Support
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={`tel:${BUSINESS_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 text-[#0B1220] transition-colors hover:text-[#FF6500] dark:text-[#F8FAFC]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#FF6500]" aria-hidden="true" />
                <span className="tabular-data font-medium">{BUSINESS_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${BUSINESS_CONFIG.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#0B1220] dark:hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#475569] dark:text-[#94A3B8]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.email}</span>
              </a>
              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl('Hello Atmabala Gokarna Desk, please assist with my enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-[#25D366] px-4 py-2 text-xs font-bold text-black transition-transform hover:brightness-105"
                >
                  Connect on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#475569] dark:border-white/10 dark:text-[#94A3B8] sm:flex-row sm:items-center">
          <p>
            © {year} {BUSINESS_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="tabular-data">atmabalagokarna.com</span>
            <span aria-hidden="true">·</span>
            <span>Gokarna, Uttara Kannada, Karnataka</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
