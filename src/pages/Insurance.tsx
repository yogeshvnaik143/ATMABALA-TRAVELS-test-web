import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import {
  CLAIM_STEPS,
  INSURANCE_CHECKLIST_FAQS,
  INSURANCE_SOLUTIONS,
} from '../data/insurance';
import { TiltPortalCard } from '../components/ui/TiltPortalCard';
import { SmartDeskStudio } from '../components/ai/SmartDeskStudio';
import {
  buildInsuranceQuoteMessage,
  buildWhatsAppUrl,
  validateInsuranceInquiry,
} from '../utils/businessLogic';

const POLICY_TYPES = [
  '2-Wheeler',
  'Private Car',
  'Commercial Taxi & Bus',
  'Health & Family Floater',
  'Term Life',
  'Shop & Travel Cover',
];

export default function Insurance() {
  const [policyType, setPolicyType] = useState(POLICY_TYPES[1]);
  const [identifier, setIdentifier] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);
  const [generatedPreview, setGeneratedPreview] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(INSURANCE_CHECKLIST_FAQS[0].id);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateInsuranceInquiry({
      policyType,
      identifier,
      expiryDate,
      ownerName,
      phone,
    });
    if (validationError) {
      setFormError(validationError);
      setGeneratedUrl(null);
      setGeneratedPreview(null);
      return;
    }

    setFormError(null);
    const msg = buildInsuranceQuoteMessage({
      policyType,
      identifier,
      expiryDate,
      ownerName,
      phone,
    });
    setGeneratedPreview(msg);
    setGeneratedUrl(buildWhatsAppUrl(msg));
  };

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-10 sm:px-6 lg:px-8">
      {/* Split Hero & Instant Policy Quote / Renewal Form */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
          <p className="text-xs font-semibold text-[#2563EB] dark:text-[#3B82F6]">
            Welcome Point Insurance · Gokarna Advisory Desk
          </p>
          <h1
            className="font-display font-extrabold tracking-tight text-[#0B1220] dark:text-white"
            style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.25rem)', lineHeight: 1.1 }}
          >
            Motor, Commercial Fleet, Health &amp; Term Insurance With Local Claim Backing
          </h1>
          <p className="text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Skip opaque call centres. Compare transparent multi-insurer quotes, renew private or
            yellow-board commercial vehicles in minutes, and rely on face-to-face claim filing
            support right in Gokarna.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 dark:border-white/10 dark:bg-[#0A0E17]">
              <div className="tabular-data text-lg font-bold text-[#2563EB] dark:text-[#3B82F6]">
                15–30m
              </div>
              <div className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                Motor renewal PDF
              </div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 dark:border-white/10 dark:bg-[#0A0E17]">
              <div className="tabular-data text-lg font-bold text-[#2563EB] dark:text-[#3B82F6]">
                NCB Safe
              </div>
              <div className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                Zero-dep &amp; renewal checks
              </div>
            </div>
            <div className="col-span-2 rounded-xl border border-[#E2E8F0] bg-white p-4 dark:border-white/10 dark:bg-[#0A0E17] sm:col-span-1">
              <div className="tabular-data text-lg font-bold text-[#2563EB] dark:text-[#3B82F6]">
                End-to-End
              </div>
              <div className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                Surveyor &amp; TPA follow-up
              </div>
            </div>
          </div>
        </div>

        {/* Fast Policy Quote / Renewal Form */}
        <form
          onSubmit={handleQuoteSubmit}
          noValidate
          className="rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17] lg:col-span-6"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#0B1220] dark:text-white">
              Renew or Compare Policy
            </h2>
            <span className="tabular-data text-xs text-[#2563EB] dark:text-[#3B82F6]">
              Instant Quote Desk
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="ins-policy-type"
                className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
              >
                Policy Category
              </label>
              <select
                id="ins-policy-type"
                value={policyType}
                onChange={(e) => setPolicyType(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
              >
                {POLICY_TYPES.map((pt) => (
                  <option key={pt} value={pt}>
                    {pt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="ins-identifier"
                className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
              >
                Vehicle No. or Age Bracket *
              </label>
              <input
                id="ins-identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="e.g., KA-47-M-4821 or Family 34 & 31"
                className="tabular-data mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3.5 text-sm text-[#0B1220] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="ins-expiry"
                className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
              >
                Current Policy Expiry Date
              </label>
              <input
                id="ins-expiry"
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="tabular-data mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3.5 text-sm text-[#0B1220] focus:border-[#2563EB] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="ins-name"
                className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
              >
                Full Name (Optional)
              </label>
              <input
                id="ins-name"
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3.5 text-sm text-[#0B1220] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="ins-phone"
                className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]"
              >
                Mobile Number (Optional)
              </label>
              <input
                id="ins-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile"
                className="tabular-data mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-3.5 text-sm text-[#0B1220] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
              />
            </div>
          </div>

          {formError && (
            <p role="alert" className="mt-4 text-xs font-medium text-rose-600 dark:text-rose-400">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="mt-5 h-12 w-full rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Prepare Structured Policy Quote
          </button>

          {generatedUrl && generatedPreview && (
            <div
              data-testid="insurance-quote-ready"
              className="mt-4 space-y-3 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 p-4"
            >
              <p className="text-xs font-semibold text-[#0B1220] dark:text-white">
                Quote Summary Ready for Welcome Point Insurance Desk
              </p>
              <pre className="whitespace-pre-wrap font-mono text-[11px] text-[#475569] dark:text-slate-300">
                {generatedPreview}
              </pre>
              <a
                href={generatedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 text-xs font-bold text-black"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send to Insurance Desk on WhatsApp</span>
              </a>
            </div>
          )}
        </form>
      </section>

      {/* Core Insurance Solutions Grid (Interactive 3D Accent Cards) */}
      <section aria-labelledby="solutions-heading">
        <div className="mb-6">
          <p className="text-xs font-semibold text-[#2563EB] dark:text-[#3B82F6]">
            Protection Portfolio
          </p>
          <h2
            id="solutions-heading"
            className="mt-1 font-display text-2xl font-bold text-[#0B1220] dark:text-white"
          >
            Core Insurance Solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {INSURANCE_SOLUTIONS.map((sol) => (
            <TiltPortalCard key={sol.id} accentHex="#2563EB">
              <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#475569] dark:text-[#94A3B8]">
                    <span className="tabular-data font-semibold text-[#2563EB] dark:text-[#3B82F6]">
                      {sol.code}
                    </span>
                    <span>{sol.turnaround}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0B1220] dark:text-white">
                    {sol.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] dark:text-[#94A3B8]">{sol.subtitle}</p>

                  <ul className="mt-5 space-y-2 text-sm text-[#0B1220] dark:text-slate-200">
                    {sol.coveragePoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#3B82F6]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4 dark:border-white/10">
                  <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                    Best for: {sol.popularFor}
                  </span>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Welcome Point Insurance Gokarna, please share options for ${sol.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline dark:text-[#3B82F6]"
                  >
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Request Comparison</span>
                  </a>
                </div>
              </div>
            </TiltPortalCard>
          ))}
        </div>
      </section>

      {/* 3-Step Zero-Stress Claim Assistance Workflow */}
      <section aria-labelledby="claims-heading">
        <div className="mb-6">
          <p className="text-xs font-semibold text-[#2563EB] dark:text-[#3B82F6]">
            Local Claim Desk Support
          </p>
          <h2
            id="claims-heading"
            className="mt-1 font-display text-2xl font-bold text-[#0B1220] dark:text-white"
          >
            3-Step Zero-Stress Claim Assistance
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CLAIM_STEPS.map((cs) => (
            <div
              key={cs.step}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17]"
            >
              <span className="tabular-data text-sm font-bold text-[#2563EB] dark:text-[#3B82F6]">
                {cs.step}.
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-[#0B1220] dark:text-white">
                {cs.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {cs.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Policy Renewal Document Checklist & Expandable FAQ */}
      <section aria-labelledby="checklist-faq-heading">
        <div className="mb-6">
          <p className="text-xs font-semibold text-[#2563EB] dark:text-[#3B82F6]">
            Before You Renew
          </p>
          <h2
            id="checklist-faq-heading"
            className="mt-1 font-display text-2xl font-bold text-[#0B1220] dark:text-white"
          >
            Renewal Checklist &amp; Common Questions
          </h2>
        </div>

        <div className="space-y-3">
          {INSURANCE_CHECKLIST_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white dark:border-white/10 dark:bg-[#0A0E17]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-sm font-bold text-[#0B1220] dark:text-white sm:text-base"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#475569] transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#E2E8F0] px-6 py-5 text-sm dark:border-white/10">
                    <ul className="space-y-2 text-[#0B1220] dark:text-slate-200">
                      {faq.documents.map((doc) => (
                        <li key={doc} className="flex items-start gap-2.5">
                          <FileCheck2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#3B82F6]"
                            aria-hidden="true"
                          />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-xs text-[#475569] dark:text-[#94A3B8]">{faq.note}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* High-Thinking Policy Comparison Advisor */}
      <SmartDeskStudio
        defaultTab="advisor"
        verticalContext="Welcome Point Insurance Gokarna"
        heading="Deep Insurance Policy & Coverage Advisor"
        subtitle="Ask complex coverage comparisons — commercial fleet zero-depreciation riders, family health deductibles, or NCB rules."
      />
    </div>
  );
}
