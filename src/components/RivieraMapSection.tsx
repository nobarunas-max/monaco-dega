import { useState } from 'react';
import {
  MapPin,
  Clock,
  Navigation,
  Phone,
  Mail,
  ExternalLink,
  Plane,
  Compass,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  DELIVERY_ZONES,
  EUROPEAN_DESTINATIONS,
  type DeliveryZone,
  type EuropeanDestination,
} from '../data/fleet';
import { formatEur } from '../utils/booking';

interface RivieraMapSectionProps {
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
  onBookWithZone: (zoneId: string) => void;
}

export function RivieraMapSection({
  selectedZoneId,
  onSelectZone,
  onBookWithZone,
}: RivieraMapSectionProps) {
  const [selectedDestSlug, setSelectedDestSlug] = useState<string>('monaco');

  const activeZone: DeliveryZone =
    DELIVERY_ZONES.find((z) => z.id === selectedZoneId) ?? DELIVERY_ZONES[0];

  const activeDestination: EuropeanDestination =
    EUROPEAN_DESTINATIONS.find((d) => d.slug === selectedDestSlug) ??
    EUROPEAN_DESTINATIONS[0];

  return (
    <section
      id="locations"
      className="py-16 sm:py-20 px-4 sm:px-6 max-w-[1320px] mx-auto border-b border-[#D4AF37]/15 scroll-mt-[84px]"
    >
      <div id="riviera-map" className="scroll-mt-[84px]" />
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#E6C16E] font-semibold">
            12 European Hubs · Monaco &amp; Côte d&apos;Azur Headquarters
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl font-semibold text-[#F7F2E7] mt-1.5"
            style={{ textWrap: 'balance' }}
          >
            Monaco Headquarters &amp; European Delivery
          </h2>
          <p className="text-sm sm:text-base text-[#C7B9A5] mt-2 max-w-2xl">
            From Monaco, Nice Airport (NCE), Cannes &amp; Saint-Tropez to
            Paris, Courchevel, Megève, Val d&apos;Isère, Milan, Munich,
            Portofino &amp; Sardinia—with bespoke European delivery on request.
          </p>
        </div>

        <a
          href={BUSINESS_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-b from-[#F2D587] via-[#CFA147] to-[#A37623] text-[#140F09] hover:brightness-105 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 self-start lg:self-auto shadow-md"
        >
          <Phone className="w-4 h-4 text-[#8F0E15]" />
          <span>WhatsApp {BUSINESS_INFO.whatsappDisplay}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* Interactive French Riviera Coastline Map */}
        <div className="lg:col-span-7 rounded-xl bg-[#15110C] border border-[#D4AF37]/25 p-5 sm:p-6 flex flex-col justify-between shadow-xl shadow-black/40">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D4AF37]/15">
            <div className="flex items-center gap-2 text-xs text-[#E6C16E] font-medium">
              <Navigation className="w-3.5 h-3.5 text-[#E6C16E]" />
              <span>French Riviera Coastal Dispatch Map</span>
            </div>
            <span className="font-mono-tabular text-xs text-[#C7B9A5]">
              {BUSINESS_INFO.coordinatesLabel}
            </span>
          </div>

          <div className="relative my-5 aspect-[16/10] w-full rounded-lg bg-[#0E0B08] border border-[#D4AF37]/25 overflow-hidden">
            {/* Warm Golden-Slate Riviera Terrain & Deep Sea SVG */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="w-full h-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="medSea" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#142B36" />
                  <stop offset="55%" stopColor="#0D1D26" />
                  <stop offset="100%" stopColor="#081218" />
                </linearGradient>
                <linearGradient id="rivieraLand" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2A2116" />
                  <stop offset="60%" stopColor="#1E1710" />
                  <stop offset="100%" stopColor="#140F0A" />
                </linearGradient>
                <linearGradient id="cornicheRoute" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#C99B3B" />
                  <stop offset="50%" stopColor="#F5DC93" />
                  <stop offset="100%" stopColor="#B8141E" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="100" height="100" fill="url(#medSea)" />

              <path
                d="M 0,100 L 12,92 C 21,82 27,76 34,64 C 44,50 56,43 65,36 C 75,28 86,26 100,23 L 100,32 C 88,35 76,37 66,46 C 56,54 45,60 36,74 C 28,85 20,90 12,100 Z"
                fill="rgba(230, 193, 110, 0.12)"
              />

              <g stroke="rgba(212, 175, 55, 0.11)" strokeWidth="0.25">
                <line x1="0" y1="25" x2="100" y2="25" />
                <line x1="0" y1="50" x2="100" y2="50" />
                <line x1="0" y1="75" x2="100" y2="75" />
                <line x1="25" y1="0" x2="25" y2="100" />
                <line x1="50" y1="0" x2="50" y2="100" />
                <line x1="75" y1="0" x2="75" y2="100" />
              </g>

              <path
                d="M 0,0 L 100,0 L 100,22 C 92,24 85,22 79,28 C 73,33 68,31 61,39 C 54,45 48,44 41,54 C 34,63 29,62 24,74 C 19,82 14,84 8,92 L 0,100 Z"
                fill="url(#rivieraLand)"
                stroke="#E6C16E"
                strokeOpacity="0.65"
                strokeWidth="0.55"
              />

              <path
                d="M 16,76 Q 28,60 39,52 T 58,38 T 76,26"
                fill="none"
                stroke="url(#cornicheRoute)"
                strokeWidth="0.85"
                strokeDasharray="2.1 1.1"
              />

              <text
                x="42"
                y="86"
                fill="rgba(230, 193, 110, 0.45)"
                fontSize="2.2"
                letterSpacing="0.5"
              >
                CÔTE D&apos;AZUR · MEDITERRANEAN SEA
              </text>
            </svg>

            {/* Interactive Zone Markers */}
            {DELIVERY_ZONES.map((zone) => {
              const isSelected = zone.id === activeZone.id;
              const hubDot =
                zone.id === 'monaco-casino'
                  ? 'bg-[#B8141E]'
                  : zone.id === 'nice-airport'
                    ? 'bg-[#E6C16E]'
                    : zone.id === 'cannes-croisette'
                      ? 'bg-[#F5DC93]'
                      : 'bg-[#D97706]';

              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => onSelectZone(zone.id)}
                  aria-label={`Select delivery zone ${zone.region}`}
                  style={{
                    left: `${zone.coordinates.x}%`,
                    top: `${zone.coordinates.y}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold transition-transform cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#A6121A] to-[#7D0B12] border-[#F5DC93] text-white scale-105 z-10 shadow-lg'
                      : 'bg-[#17130E] border-[#D4AF37]/35 text-[#F7F2E7] hover:border-[#E6C16E]'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${isSelected ? 'bg-[#F5DC93]' : hubDot}`}
                  />
                  <span>{zone.region}</span>
                </button>
              );
            })}
          </div>

          {/* Zone Selector Buttons Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {DELIVERY_ZONES.map((zone) => {
              const isSelected = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => onSelectZone(zone.id)}
                  className={`px-3 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#261E14] border-[#E6C16E] text-[#F7F2E7]'
                      : 'bg-[#100D0A] border-[#D4AF37]/18 text-[#C7B9A5] hover:text-white hover:border-[#D4AF37]/45'
                  }`}
                >
                  <div className="text-xs font-semibold truncate">{zone.region}</div>
                  <div className="font-mono-tabular text-[11px] text-[#E6C16E] mt-0.5">
                    {zone.feeEur === 0 ? 'Complimentary' : formatEur(zone.feeEur)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Zone Details + DeGa Auto Office Card */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div
            data-testid="active-zone-panel"
            className="rounded-xl bg-[#15110C] border border-[#D4AF37]/25 p-6 flex-1 flex flex-col justify-between gap-5 shadow-xl shadow-black/40"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#E6C16E] font-semibold">
                <span>Selected Riviera Zone</span>
                <span className="font-mono-tabular text-[#F5DC93]">
                  ETA {activeZone.deliveryTime}
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#F7F2E7] mt-1.5">
                {activeZone.name}
              </h3>
              <p className="text-sm text-[#C7B9A5] leading-relaxed mt-2">
                {activeZone.description}
              </p>

              <div className="mt-5 pt-4 border-t border-[#D4AF37]/15 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#A89A84] block">Primary Drop-Off</span>
                  <span className="text-[#F7F2E7] font-medium block mt-1">
                    {activeZone.landmark}
                  </span>
                </div>
                <div>
                  <span className="text-[#A89A84] block">Delivery Fee</span>
                  <span className="font-mono-tabular text-[#E8C678] font-semibold block mt-1">
                    {activeZone.feeEur === 0
                      ? 'Complimentary (€0)'
                      : formatEur(activeZone.feeEur)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onBookWithZone(activeZone.id)}
              className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-r from-[#A6121A] to-[#7D0B12] hover:brightness-110 border border-[#F28482]/25 text-white text-sm font-semibold transition-all cursor-pointer shadow-md"
            >
              Book Delivery to {activeZone.region}
            </button>
          </div>

          {/* Official DeGa Auto Business Profile Card */}
          <div className="rounded-xl bg-gradient-to-br from-[#19140E] to-[#110D09] border border-[#D4AF37]/25 p-6 shadow-xl shadow-black/40">
            <div className="flex items-center gap-4 pb-4 border-b border-[#D4AF37]/18">
              <div className="w-14 h-14 rounded-xl bg-[#0B0907] flex items-center justify-center shrink-0 border border-[#E6C16E]/45 p-1.5">
                <img
                  src={BUSINESS_INFO.logoUrl}
                  alt="DeGa Auto Monaco logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-[#F7F2E7]">
                  {BUSINESS_INFO.brandFull}
                </h3>
                <p className="text-xs text-[#DFC58C] mt-0.5 leading-snug">
                  {BUSINESS_INFO.monacoAddress}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[#C7B9A5] shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[#E6C16E]" />
                  <span>France Office</span>
                </span>
                <span className="text-[#E0D4C0] text-right">
                  {BUSINESS_INFO.franceAddress}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[#C7B9A5]">
                  <Clock className="w-3.5 h-3.5 text-[#E6C16E]" />
                  <span>Hours</span>
                </span>
                <span className="text-[#F5DC93] font-medium">
                  Mon–Sun · 8:00–22:00 CET
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[#C7B9A5]">
                  <Phone className="w-3.5 h-3.5 text-[#E6C16E]" />
                  <span>Phone / WhatsApp</span>
                </span>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tabular text-[#F7F2E7] hover:text-[#F5DC93] transition-colors"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[#C7B9A5]">
                  <Mail className="w-3.5 h-3.5 text-[#E6C16E]" />
                  <span>Direct Email</span>
                </span>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="text-[#F7F2E7] hover:text-[#F5DC93] transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All 12 European Destinations Explorer */}
      <div className="mt-10 rounded-2xl bg-[#14100C]/90 border border-[#D4AF37]/25 p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#E6C16E] font-semibold">
              Pan-European Delivery Network
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F2E7] mt-1">
              All 12 DeGa Auto Destinations
            </h3>
          </div>
          <span className="text-xs text-[#C7B9A5]">
            Select any destination for airport pickup &amp; route highlights
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {EUROPEAN_DESTINATIONS.map((dest) => {
            const active = dest.slug === activeDestination.slug;
            return (
              <button
                key={dest.slug}
                type="button"
                onClick={() => setSelectedDestSlug(dest.slug)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-gradient-to-r from-[#A6121A] to-[#7D0B12] border-[#F5DC93]/60 text-white shadow'
                    : 'bg-[#1A1510] border-[#D4AF37]/20 text-[#DED2BE] hover:border-[#E5C158]/60 hover:text-white'
                }`}
              >
                {dest.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-xl bg-[#0E0B08] border border-[#D4AF37]/20 p-5 sm:p-6">
          <div className="lg:col-span-5 space-y-3">
            <h4 className="font-display text-2xl font-semibold text-[#F5DC93]">
              {activeDestination.name}
            </h4>
            <p className="text-sm text-[#E0D4C0] leading-relaxed">
              {activeDestination.shortDescription}
            </p>
            <div className="pt-2 text-xs text-[#C7B9A5] leading-relaxed flex items-start gap-2">
              <Plane className="w-4 h-4 text-[#E5C158] shrink-0 mt-0.5" />
              <span>{activeDestination.pickupInfo}</span>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs uppercase tracking-wider text-[#E6C16E] font-semibold">
              Signature Landmarks &amp; Delivery Stops
            </p>
            <ul className="space-y-1.5 text-xs text-[#D6C9B4]">
              {activeDestination.landmarks.map((lm) => (
                <li key={lm} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E5C158] shrink-0" />
                  <span>{lm}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2">
            <p className="text-xs uppercase tracking-wider text-[#E6C16E] font-semibold inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>Driving Highlights</span>
            </p>
            <ul className="space-y-1.5 text-xs text-[#C7B9A5]">
              {activeDestination.drivingHighlights.map((dh) => (
                <li key={dh}>· {dh}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
