import React, { useRef, useState } from 'react';
import {
  Zap,
  Globe,
  MapPin,
  Brain,
  ImagePlus,
  Sparkles,
  ExternalLink,
  Upload,
  Loader2,
  AlertCircle,
  Download,
  LocateFixed,
} from 'lucide-react';

export type StudioTab = 'quick' | 'search' | 'maps' | 'advisor' | 'edit' | 'hq';

interface SmartDeskStudioProps {
  defaultTab?: StudioTab;
  verticalContext?: string;
  heading?: string;
  subtitle?: string;
}

interface SourceLink {
  title: string;
  uri: string;
}

interface MapPlaceLink {
  title: string;
  uri: string;
  reviewSnippets: string[];
}

const STUDIO_TABS: Array<{ id: StudioTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'quick', label: 'Quick Desk', icon: Zap },
  { id: 'search', label: 'Live Search', icon: Globe },
  { id: 'maps', label: 'Gokarna Maps', icon: MapPin },
  { id: 'advisor', label: 'Deep Advisor', icon: Brain },
  { id: 'edit', label: 'Image Studio', icon: ImagePlus },
  { id: 'hq', label: 'HD Poster (4K)', icon: Sparkles },
];

const QUICK_PROMPTS: Record<StudioTab, string[]> = {
  quick: [
    'Which vehicle suits 6 adults with 5 suitcases from Goa Airport to Gokarna?',
    'What original documents do I need for a Karnataka Income Certificate at Gram One?',
  ],
  search: [
    'Current Gokarna weather and Arabian Sea beach conditions this week',
    'Latest Karnataka Gruha Lakshmi and Seva Sindhu application requirements',
  ],
  maps: [
    'Best family beaches, Mahabaleshwar Temple & vegetarian dining near Gokarna Car Street',
    'Nearest hospitals, pharmacies and ATMs around Gokarna and Kumta',
  ],
  advisor: [
    'Plan a 3-day Gokarna, Yana Caves, Murudeshwar & Honnavar itinerary for 6 people including elderly parents',
    'Compare Zero-Depreciation commercial taxi insurance vs third-party cover for an Innova Crysta in Karnataka',
  ],
  edit: [
    'Design a clean minimalist Gokarna coastal travel postcard at golden hour with palm trees and temple silhouette',
    'Enhance lighting and create a crisp passport-ready studio portrait backdrop',
  ],
  hq: [
    'Ultra-crisp editorial travel poster of Gokarna Om Beach crescent bay and coconut palms at sunset, architectural photography',
    'Modern coastal Karnataka heritage homestay courtyard with warm terracotta roof tiles at sunrise, high detail',
  ],
};

export function SmartDeskStudio({
  defaultTab = 'search',
  verticalContext = 'general',
  heading = 'Atmabala Live Intelligence & Digital Studio',
  subtitle = 'Get fast local answers, live Google Search updates, verified Gokarna Maps directions, deep trip or insurance planning, and custom print-ready visuals.',
}: SmartDeskStudioProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>(defaultTab);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultText, setResultText] = useState<string>('');
  const [sources, setSources] = useState<SourceLink[]>([]);
  const [places, setPlaces] = useState<MapPlaceLink[]>([]);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [resultModel, setResultModel] = useState<string>('');

  // Maps geolocation optional state
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<string>('Gokarna Center (14.55°N, 74.32°E)');

  // Image Edit upload state
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const [uploadedMime, setUploadedMime] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // HD Image controls (1K / 2K / 4K)
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '4:3' | '16:9' | '3:4'>('16:9');

  const handleTabSwitch = (tab: StudioTab) => {
    setActiveTab(tab);
    setError(null);
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation unavailable · Using Gokarna Center');
      return;
    }
    setGeoStatus('Detecting coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        setCoords({ latitude: lat, longitude: lng });
        setGeoStatus(`Your GPS (${lat}°N, ${lng}°E)`);
      },
      () => {
        setGeoStatus('Permission declined · Using Gokarna Center');
      },
      { timeout: 6000 }
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      setUploadedPreview(dataUrl);
      const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        setUploadedMime(match[1]);
        setUploadedBase64(match[2]);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent, overridePrompt?: string) => {
    e.preventDefault();
    const text = (overridePrompt ?? input).trim();
    if (!text) {
      setError('Please enter a query or prompt first.');
      return;
    }

    setLoading(true);
    setError(null);
    setResultText('');
    setSources([]);
    setPlaces([]);
    setResultImage(null);
    setResultModel('');

    try {
      let endpoint = '/api/ai/quick-desk';
      let payload: Record<string, unknown> = { prompt: text, vertical: verticalContext };

      if (activeTab === 'search') {
        endpoint = '/api/ai/search';
        payload = { query: text };
      } else if (activeTab === 'maps') {
        endpoint = '/api/ai/maps';
        payload = {
          query: text,
          ...(coords ? { latitude: coords.latitude, longitude: coords.longitude } : {}),
        };
      } else if (activeTab === 'advisor') {
        endpoint = '/api/ai/deep-advisor';
        payload = { prompt: text, topic: verticalContext };
      } else if (activeTab === 'edit') {
        endpoint = '/api/ai/image-edit';
        payload = {
          prompt: text,
          aspectRatio,
          ...(uploadedBase64 && uploadedMime
            ? { imageBase64: uploadedBase64, mimeType: uploadedMime }
            : {}),
        };
      } else if (activeTab === 'hq') {
        endpoint = '/api/ai/image-hq';
        payload = { prompt: text, imageSize, aspectRatio };
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || 'Request could not be completed. Please try again.');
        return;
      }

      setResultModel(data.model || '');
      if (data.text) setResultText(data.text);
      if (data.caption) setResultText(data.caption);
      if (Array.isArray(data.sources)) setSources(data.sources);
      if (Array.isArray(data.places)) setPlaces(data.places);
      if (data.imageUrl) setResultImage(data.imageUrl);
    } catch {
      setError('Network error while contacting the Atmabala smart desk server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-labelledby="smart-desk-heading"
      className="rounded-2xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#0A0E17] sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 dark:border-white/10 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-[#FF6500]">Interactive Gokarna Utility Desk</p>
          <h2
            id="smart-desk-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0B1220] dark:text-white"
          >
            {heading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#475569] dark:text-[#94A3B8]">{subtitle}</p>
        </div>

        <div className="tabular-data text-xs text-[#475569] dark:text-[#94A3B8]">
          {activeTab === 'quick' && 'Mode: Low-Latency Desk'}
          {activeTab === 'search' && 'Mode: Google Search Grounding'}
          {activeTab === 'maps' && 'Mode: Google Maps Grounding'}
          {activeTab === 'advisor' && 'Mode: High-Thinking Deep Advisory'}
          {activeTab === 'edit' && 'Mode: Create & Edit Visuals'}
          {activeTab === 'hq' && `Mode: High-Resolution Studio (${imageSize})`}
        </div>
      </div>

      {/* Segmented Tool Tabs */}
      <div
        role="tablist"
        aria-label="Smart Desk Capabilities"
        className="mt-6 flex flex-wrap gap-1.5 rounded-xl bg-[#F6F8FA] p-1.5 dark:bg-black/70"
      >
        {STUDIO_TABS.map((tab) => {
          const Icon = tab.icon;
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => handleTabSwitch(tab.id)}
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                selected
                  ? 'bg-white text-[#0B1220] shadow-xs dark:bg-[#141B2D] dark:text-white'
                  : 'text-[#475569] hover:text-[#0B1220] dark:text-[#94A3B8] dark:hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mode-Specific Controls */}
      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        {activeTab === 'maps' && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-4 py-2.5 text-xs dark:border-white/10 dark:bg-black/40">
            <span className="tabular-data text-[#475569] dark:text-[#94A3B8]">
              Search Anchor: {geoStatus}
            </span>
            <button
              type="button"
              onClick={handleUseMyLocation}
              className="inline-flex items-center gap-1.5 font-semibold text-[#FF6500] hover:underline"
            >
              <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Use My Current Location</span>
            </button>
          </div>
        )}

        {activeTab === 'edit' && (
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F6F8FA] p-4 dark:border-white/15 dark:bg-black/40">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="hidden"
              id="studio-upload-input"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1220] hover:border-slate-300 dark:border-white/15 dark:bg-[#0A0E17] dark:text-white"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>{uploadedPreview ? 'Change Source Image' : 'Upload Photo to Edit (Optional)'}</span>
            </button>
            {uploadedPreview ? (
              <div className="flex items-center gap-3">
                <img
                  src={uploadedPreview}
                  alt="Uploaded source preview"
                  className="h-12 w-12 rounded-lg object-cover border border-white/10"
                />
                <button
                  type="button"
                  onClick={() => {
                    setUploadedPreview(null);
                    setUploadedBase64(null);
                    setUploadedMime(null);
                  }}
                  className="text-xs font-medium text-rose-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                Leave empty to generate a brand new image from text, or upload a photo to edit it.
              </span>
            )}
          </div>
        )}

        {(activeTab === 'hq' || activeTab === 'edit') && (
          <div className="flex flex-wrap items-center gap-5 text-xs">
            {activeTab === 'hq' && (
              <div className="flex items-center gap-2" role="group" aria-label="Output Resolution">
                <span className="font-medium text-[#475569] dark:text-[#94A3B8]">Resolution:</span>
                {(['1K', '2K', '4K'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setImageSize(sz)}
                    className={`tabular-data rounded-md px-3 py-1.5 font-semibold transition-colors ${
                      imageSize === sz
                        ? 'bg-[#FF6500] text-white'
                        : 'border border-[#E2E8F0] bg-[#F6F8FA] text-[#0B1220] dark:border-white/15 dark:bg-black/50 dark:text-slate-300'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2" role="group" aria-label="Aspect Ratio">
              <span className="font-medium text-[#475569] dark:text-[#94A3B8]">Aspect Ratio:</span>
              {(['16:9', '4:3', '1:1', '3:4'] as const).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => setAspectRatio(ratio)}
                  className={`tabular-data rounded-md px-2.5 py-1.5 font-semibold transition-colors ${
                    aspectRatio === ratio
                      ? 'bg-[#0B1220] text-white dark:bg-white dark:text-black'
                      : 'border border-[#E2E8F0] bg-[#F6F8FA] text-[#0B1220] dark:border-white/15 dark:bg-black/50 dark:text-slate-300'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="smart-desk-input" className="sr-only">
            Enter your query or visual prompt
          </label>
          <input
            id="smart-desk-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              activeTab === 'maps'
                ? 'e.g., Best vegetarian restaurants and temples near Gokarna Main Beach...'
                : activeTab === 'edit' || activeTab === 'hq'
                ? 'Describe the visual or photo edit you want to generate...'
                : 'Ask about Gokarna routes, stays, insurance claims, or Gram One documents...'
            }
            className="h-12 flex-1 rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] px-4 text-sm text-[#0B1220] placeholder:text-[#64748B] focus:border-[#FF6500] focus:outline-none dark:border-white/12 dark:bg-black/70 dark:text-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FF6500] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#E55A00] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Processing</span>
              </>
            ) : (
              <span>
                {activeTab === 'edit'
                  ? 'Generate / Edit Image'
                  : activeTab === 'hq'
                  ? `Generate ${imageSize} Image`
                  : 'Run Desk Query'}
              </span>
            )}
          </button>
        </div>

        {/* Example starter suggestions */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#475569] dark:text-[#94A3B8]">Try:</span>
          {QUICK_PROMPTS[activeTab].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={(ev) => {
                setInput(sample);
                handleSubmit(ev, sample);
              }}
              className="rounded-lg border border-[#E2E8F0] bg-[#F6F8FA] px-3 py-1.5 text-left text-xs text-[#0B1220] transition-colors hover:border-[#FF6500] dark:border-white/10 dark:bg-black/50 dark:text-slate-300 dark:hover:border-[#FF6500]"
            >
              {sample}
            </button>
          ))}
        </div>
      </form>

      {/* Error State */}
      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{error}</p>
        </div>
      )}

      {/* Response Output Area */}
      {(resultText || resultImage || sources.length > 0 || places.length > 0) && (
        <div className="mt-6 space-y-5 rounded-xl border border-[#E2E8F0] bg-[#F6F8FA] p-5 dark:border-white/10 dark:bg-black/60">
          {resultModel && (
            <div className="tabular-data text-[11px] text-[#475569] dark:text-[#94A3B8]">
              Response generated via {resultModel}
            </div>
          )}

          {resultImage && (
            <div className="space-y-3">
              <img
                src={resultImage}
                alt="Generated Atmabala visual studio output"
                className="max-h-[460px] w-auto rounded-xl border border-[#E2E8F0] object-contain dark:border-white/10"
              />
              <a
                href={resultImage}
                download={`atmabala-studio-${Date.now()}.png`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0B1220] hover:border-[#FF6500] dark:border-white/15 dark:bg-[#0A0E17] dark:text-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PNG</span>
              </a>
            </div>
          )}

          {resultText && (
            <div className="whitespace-pre-wrap text-sm leading-relaxed text-[#0B1220] dark:text-[#F8FAFC]">
              {resultText}
            </div>
          )}

          {/* Mandatory Grounded Web Search Sources */}
          {sources.length > 0 && (
            <div className="border-t border-[#E2E8F0] pt-4 dark:border-white/10">
              <h3 className="font-display text-xs font-bold text-[#0B1220] dark:text-white">
                Verified Web Sources
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {sources.map((src, i) => (
                  <li key={`${src.uri}-${i}`}>
                    <a
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#0B1220] hover:border-[#FF6500] dark:border-white/12 dark:bg-[#0A0E17] dark:text-slate-200"
                    >
                      <span>{src.title}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 text-[#FF6500]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Mandatory Grounded Google Maps Places & Review Snippets */}
          {places.length > 0 && (
            <div className="border-t border-[#E2E8F0] pt-4 dark:border-white/10">
              <h3 className="font-display text-xs font-bold text-[#0B1220] dark:text-white">
                Google Maps Verified Locations
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {places.map((place, idx) => (
                  <div
                    key={`${place.uri}-${idx}`}
                    className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 dark:border-white/10 dark:bg-[#0A0E17]"
                  >
                    <a
                      href={place.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF6500] hover:underline"
                    >
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{place.title}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                    {place.reviewSnippets.length > 0 && (
                      <p className="mt-1.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                        “{place.reviewSnippets[0]}”
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
