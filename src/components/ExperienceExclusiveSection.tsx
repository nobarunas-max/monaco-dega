import { useState } from 'react';
import {
  Award,
  Compass,
  Crown,
  ShieldCheck,
  ArrowUpRight,
  Plane,
  FileCheck2,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/fleet';

interface ExperienceExclusiveSectionProps {
  onOpenBooking: () => void;
}

const EXPERIENCE_TIERS = [
  {
    id: 'experience',
    eyebrow: 'How DeGa Auto Works · 4-Step Delivery',
    title: 'Curated Self-Drive & Airport Tarmac Delivery',
    description:
      'Choose your vehicle from our 60+ self-owned fleet, submit your dates & address for an immediate quote, and receive your car impeccably prepared at your hotel, villa, yacht, or airport terminal—with zero rental desk queues and live flight tracking.',
    highlights: [
      { label: 'Owned Fleet', value: '60+ Cars', detail: 'Self-owned & maintained' },
      { label: 'Airport Delivery', value: 'Flight-Tracked', detail: 'NCE, LBG, GVA, MUC, LIN' },
      { label: 'Insurance', value: 'EU Full', detail: 'Comprehensive cover included' },
    ],
    image:
      'https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/3d7c2bead_IMG_8570.jpg',
    alt: 'Ferrari SF90 Spider in Monaco — DeGa Auto fleet',
  },
  {
    id: 'exclusive',
    eyebrow: 'VIP Privileges & Alpine Winter Fleet',
    title: 'Exclusive Hypercars, Yachts & Alpine Transfers',
    description:
      'From Bugatti Chiron and Lamborghini Revuelto allocations on the Côte d’Azur to winter-equipped Rolls-Royce Cullinan, Range Rover Autobiography & Mercedes-AMG G63 deliveries to Courchevel, Megève, and Val d’Isère chalets.',
    highlights: [
      { label: 'Mileage', value: '150 km/day', detail: 'Flexible extra km packs' },
      { label: 'Booking Hold', value: '30–50%', detail: 'Secures exact vehicle' },
      { label: 'Heritage', value: '15+ Years', detail: 'Family-run European service' },
    ],
    image:
      'https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/24a2d0d5c_IMG_8580.jpeg',
    alt: 'Lamborghini Revuelto in Monaco — DeGa Auto exclusive fleet',
  },
];

const RENTAL_CONDITIONS = [
  {
    label: 'Driving Licence',
    detail:
      'Valid driving licence held for at least 5 years. International driving permits accepted.',
  },
  {
    label: 'Minimum Age',
    detail:
      'Typically 25 to 27 years old depending on the vehicle category (individual exceptions considered).',
  },
  {
    label: 'Documents & Prepayment',
    detail:
      'Send photos of your driving licence and passport/ID. A 30%–50% prepayment secures your car.',
  },
  {
    label: 'Deposit & Insurance',
    detail:
      'Security deposit held via credit card pre-authorisation on delivery. Comprehensive insurance included.',
  },
];

export function ExperienceExclusiveSection({
  onOpenBooking,
}: ExperienceExclusiveSectionProps) {
  const [activeTab, setActiveTab] = useState<'experience' | 'exclusive'>('experience');
  const activePanel =
    EXPERIENCE_TIERS.find((t) => t.id === activeTab) ?? EXPERIENCE_TIERS[0];

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 px-4 sm:px-6 max-w-[1320px] mx-auto border-b border-[#D4AF37]/20 scroll-mt-[84px]"
    >
      {/* Anchor target for #exclusive */}
      <div id="exclusive" className="scroll-mt-[84px]" />

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#E5C158] font-semibold">
            DeGa Auto · Bespoke European Hospitality
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl font-semibold text-[#F7F2E7] mt-1.5"
            style={{ textWrap: 'balance' }}
          >
            Concierge Delivery &amp; Exclusive Club
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Select DeGa Auto service overview"
          className="flex items-center gap-1.5 p-1 rounded-xl bg-black/50 backdrop-blur-md border border-amber-500/30 self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'experience'}
            onClick={() => setActiveTab('experience')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'experience'
                ? 'bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white shadow'
                : 'text-[#DED2BE] hover:text-[#E5C158]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Services &amp; Airports</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'exclusive'}
            onClick={() => setActiveTab('exclusive')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'exclusive'
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#B08427] text-[#120D08] shadow'
                : 'text-[#DED2BE] hover:text-[#E5C158]'
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            <span>Exclusive &amp; Alps</span>
          </button>
        </div>
      </div>

      {/* Interactive Showcase Card */}
      <div className="rounded-2xl bg-[#14100C]/90 backdrop-blur-md border border-[#D4AF37]/30 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-2xl">
        <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px]">
          <img
            src={activePanel.image}
            alt={activePanel.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14100C] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#14100C]/65 pointer-events-none" />
        </div>

        <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#E5C158] font-semibold">
              {activePanel.eyebrow}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F2E7] mt-2">
              {activePanel.title}
            </h3>
            <p className="text-sm text-[#C7B9A5] leading-relaxed mt-3">
              {activePanel.description}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#D4AF37]/20">
            {activePanel.highlights.map((h) => (
              <div key={h.label}>
                <div className="font-mono-tabular text-sm sm:text-lg font-semibold text-[#E5C158]">
                  {h.value}
                </div>
                <div className="text-[11px] text-[#DED2BE] font-medium mt-0.5">
                  {h.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#C7B9A5]">
              <Plane className="w-4 h-4 text-[#E5C158]" />
              <span>Private Aviation &amp; Hotel Valet</span>
            </span>
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#B91C1C] to-[#991B1B] hover:brightness-110 text-xs font-semibold uppercase tracking-wider text-white transition-all cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Rental Terms Strip */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {RENTAL_CONDITIONS.map((item) => (
          <div
            key={item.label}
            className="rounded-xl bg-[#14100C]/80 border border-[#D4AF37]/20 p-5"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
              <FileCheck2 className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </div>
            <p className="text-xs text-[#C7B9A5] mt-2 leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* About DeGa Auto & Leadership Strip */}
      <div
        id="about"
        className="mt-8 rounded-2xl bg-black/45 border border-[#D4AF37]/25 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center scroll-mt-[84px]"
      >
        <div className="lg:col-span-6 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5C158]">
            <Award className="w-4 h-4" />
            <span>A Family Business Built on Trust · 15+ Years</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F7F2E7]">
            About DeGa Auto
          </h3>
          <p className="text-sm text-[#DED2BE] leading-relaxed">
            DeGa Auto is a family-run luxury car rental company with over 15
            years of experience and a self-owned fleet of 60+ vehicles. From
            Monaco and the French Riviera to Paris, Courchevel, Milan, and
            Munich, every vehicle is delivered directly by our dedicated team.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#C7B9A5]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#E5C158]" />
              Monaco IBC &amp; Colomars Offices
            </span>
            <span>·</span>
            <span>Multilingual Concierge (EN / FR / DE / IT / RU)</span>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
          {BUSINESS_INFO.leadership.map((leader) => (
            <div
              key={leader.name}
              className="rounded-xl bg-[#15110C] border border-[#D4AF37]/25 p-4 text-center"
            >
              <div className="mx-auto w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border border-[#E5C158]/35 mb-3">
                <img
                  src={leader.image}
                  alt={`${leader.name}, ${leader.role} at DeGa Auto`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#E5C158] font-semibold">
                {leader.role}
              </p>
              <h4 className="font-display text-base sm:text-lg font-semibold text-[#F7F2E7] mt-1">
                {leader.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
