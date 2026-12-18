import { useState } from 'react';
import { ChevronLeft, ChevronRight, Shield, Star, Zap } from 'lucide-react';
import {
  FLEET_VEHICLES,
  HERO_CAROUSEL_PRIMARY_IDS,
  type SupercarVehicle,
} from '../data/fleet';
import { formatEur } from '../utils/booking';

interface HeroShowcaseProps {
  activeVehicle: SupercarVehicle;
  onSelectHeroVehicle: (vehicle: SupercarVehicle) => void;
  onReserveVehicle: (vehicle: SupercarVehicle) => void;
}

const SELECTOR_VEHICLES: SupercarVehicle[] = HERO_CAROUSEL_PRIMARY_IDS.map((id) =>
  FLEET_VEHICLES.find((v) => v.id === id),
).filter((v): v is SupercarVehicle => Boolean(v));

const PAGE_SIZE = 4;

export function HeroShowcase({
  activeVehicle,
  onSelectHeroVehicle,
  onReserveVehicle,
}: HeroShowcaseProps) {
  const [pageIndex, setPageIndex] = useState(0);
  const [sportTelemetryActive, setSportTelemetryActive] = useState(false);

  const totalPages = Math.max(1, Math.ceil(SELECTOR_VEHICLES.length / PAGE_SIZE));
  const visibleFleet = SELECTOR_VEHICLES.slice(
    pageIndex * PAGE_SIZE,
    pageIndex * PAGE_SIZE + PAGE_SIZE,
  );

  // Paired secondary supercar (Lamborghini Revuelto when Ferrari active, SF90 Spider otherwise)
  const secondaryVehicle =
    FLEET_VEHICLES.find((v) =>
      activeVehicle.brand === 'Ferrari'
        ? v.id === 'lamborghini-revuelto'
        : v.id === 'ferrari-sf90-spider',
    ) ?? FLEET_VEHICLES[1];

  const isDefaultCasinoShot = activeVehicle.id === 'ferrari-sf90-spider';
  const heroImage = isDefaultCasinoShot
    ? '/assets/aistudio/image_16a870b3_fb900be3.jpg'
    : activeVehicle.image;

  return (
    <section
      id="home"
      data-testid="hero-showcase"
      className="relative w-full min-h-[360px] sm:min-h-[540px] lg:h-screen lg:min-h-[740px] lg:max-h-[900px] flex flex-col justify-between overflow-hidden bg-[#0B0907] border-b border-[#D4AF37]/25"
    >
      {/* Full-screen Monaco Harbour sunset hypercar backdrop */}
      <div className="absolute inset-0">
        <img
          key={activeVehicle.id}
          src={heroImage}
          alt={`${activeVehicle.name} at ${activeVehicle.locationShot}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-all duration-500"
        />
        {/* Subtle left text-legibility scrim keeping Casino facade & both supercars luminous */}
        <div
          className={`absolute inset-0 pointer-events-none ${
            isDefaultCasinoShot
              ? 'bg-gradient-to-r from-[#0B0907]/72 via-[#0B0907]/22 to-transparent'
              : 'bg-gradient-to-r from-[#0B0907]/85 via-[#0B0907]/40 to-[#0B0907]/10'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0907]/35 via-transparent to-[#0B0907]/60 pointer-events-none" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-3 sm:px-6 pt-[54px] sm:pt-24 lg:pt-28 pb-2.5 sm:pb-5 flex-1 flex flex-col justify-between gap-2 sm:gap-4">
        <div className="grid grid-cols-12 gap-2 sm:gap-6 items-start lg:items-center mt-0.5 sm:my-auto py-0.5 sm:py-1">
          {/* Left Hero Copy + Dual CTAs */}
          <div className="col-span-6 lg:col-span-5 max-w-lg lg:-mt-6">
            <h1
              className="font-display uppercase tracking-[0.02em] leading-[0.96] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]"
              style={{ textWrap: 'balance' }}
            >
              <span className="block text-[15.5px] min-[400px]:text-[17.5px] sm:text-4xl lg:text-[3.15rem] font-semibold bg-gradient-to-r from-[#F5DC93] via-[#DFB753] to-[#C89933] bg-clip-text text-transparent">
                DRIVE THE
              </span>
              <span className="block text-[15px] min-[400px]:text-[17px] sm:text-4xl lg:text-[3.35rem] font-semibold text-[#FFFFFF] mt-0.5 sm:mt-1">
                EXTRAORDINARY
              </span>
            </h1>

            <p className="mt-1 sm:mt-3.5 text-[8.5px] min-[400px]:text-[9.5px] sm:text-sm lg:text-[15px] text-[#F2ECE1] max-w-md leading-snug sm:leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              DeGa Auto — 60+ self-owned hypercars, supercars &amp; luxury SUVs
              delivered across Monaco, the Côte d&apos;Azur &amp; Europe.
            </p>

            {/* Primary Dual CTAs matching reference proportions */}
            <div className="mt-2 sm:mt-5 flex flex-wrap items-center gap-1.5 sm:gap-3">
              <a
                href="#fleet"
                className="inline-flex items-center justify-center px-2 sm:px-5 py-1 sm:py-2.5 rounded-md sm:rounded-lg bg-gradient-to-b from-[#9E3524] via-[#7E2216] to-[#5E160E] hover:brightness-115 border border-[#E06D53]/45 text-[7.5px] min-[400px]:text-[8.5px] sm:text-[11px] lg:text-xs font-semibold uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(145,35,20,0.55)] transition-all whitespace-nowrap"
              >
                Explore the Fleet
              </a>

              <button
                type="button"
                onClick={() => onReserveVehicle(activeVehicle)}
                className="inline-flex items-center justify-center px-2 sm:px-5 py-1 sm:py-2.5 rounded-md sm:rounded-lg bg-[#3A3530]/60 backdrop-blur-md hover:bg-[#3A3530]/85 border border-white/25 text-[7.5px] min-[400px]:text-[8.5px] sm:text-[11px] lg:text-xs font-semibold uppercase tracking-wider text-[#F7F2E7] shadow-lg transition-all whitespace-nowrap cursor-pointer"
              >
                Request Bespoke Booking
              </button>
            </div>
          </div>

          {/* Center/Right Floating Spec Cards positioned cleanly above the supercars */}
          <div className="col-span-6 lg:col-span-7 flex flex-col sm:flex-row items-end sm:items-end lg:items-start justify-start lg:justify-between gap-1.5 sm:gap-3 lg:gap-4 lg:-mt-28">
            {/* Floating Glass Spec Card 1 (Primary Selected Car above Red SF90) */}
            <div
              data-testid="hero-active-callout"
              className="w-full max-w-[192px] sm:max-w-[278px] lg:ml-10 rounded-lg sm:rounded-xl bg-[#19140E]/72 backdrop-blur-md border border-[#E5C158]/45 px-2 sm:px-4 py-1.5 sm:py-3.5 shadow-[0_22px_50px_rgba(0,0,0,0.72)] transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-1.5 sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => onReserveVehicle(activeVehicle)}
                  className="text-left group cursor-pointer min-w-0"
                  aria-label={`Book ${activeVehicle.name}`}
                >
                  <h2 className="font-sans text-[9.5px] sm:text-[13px] lg:text-[14px] font-semibold uppercase tracking-wide text-[#FFFFFF] group-hover:text-[#F5DC93] transition-colors leading-tight">
                    {activeVehicle.name}
                  </h2>
                  <p className="text-[7.5px] sm:text-[10.5px] text-[#E6DDD0] mt-0.5 leading-tight sm:whitespace-nowrap">
                    {activeVehicle.horsepower.toLocaleString('en-US')}{' '}
                    {activeVehicle.powerUnit} | 0–60 in{' '}
                    {activeVehicle.zeroToHundredSec} | {activeVehicle.powertrainShort}
                  </p>
                </button>
                <span
                  aria-hidden="true"
                  className="w-3.5 h-4 sm:w-5 sm:h-6 rounded bg-[#F5C518] text-[#140F09] flex items-center justify-center shrink-0 shadow-sm mt-0.5"
                >
                  <Shield className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-[#140F09]" />
                </span>
              </div>

              <div className="mt-1 sm:mt-2 text-[8px] sm:text-[11px]">
                <span className="text-[#C7BBA6] uppercase tracking-wider text-[7.5px] sm:text-[10px] mr-1 sm:mr-1.5">
                  Daily Rate:
                </span>
                <span className="font-mono-tabular text-[9px] sm:text-xs font-bold text-[#FFFFFF]">
                  {formatEur(activeVehicle.dailyRateEur)}
                </span>
              </div>

              {/* 5 Gold Stars */}
              <div className="mt-0.5 sm:mt-1 flex items-center gap-0.5 sm:gap-1" aria-label="5 out of 5 rating">
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <Star
                    key={starIdx}
                    className="w-2 h-2 sm:w-3 sm:h-3 text-[#E5C158] fill-[#E5C158]"
                  />
                ))}
              </div>

              <div className="mt-1 sm:mt-2.5 flex items-center justify-between gap-1 sm:gap-2">
                {/* Green Charge Indicator Bar (matches reference screenshot) */}
                <div
                  aria-hidden="true"
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-1 sm:px-2 py-0.5 sm:py-1 rounded bg-black/45 border border-emerald-400/25"
                >
                  <span className="inline-flex items-center justify-center w-2 h-2.5 sm:w-2.5 sm:h-3.5 rounded-[2px] border border-emerald-400/80 p-[1px]">
                    <span className="w-full h-full bg-emerald-400 rounded-[1px]" />
                  </span>
                  <span className="w-5 sm:w-9 h-1.5 sm:h-2 rounded-[2px] bg-emerald-950 overflow-hidden flex">
                    <span className="w-2/3 h-full bg-emerald-400" />
                  </span>
                </div>

                {/* Interactive Powertrain / Top-Speed Mode Pill */}
                <button
                  type="button"
                  onClick={() => setSportTelemetryActive((s) => !s)}
                  data-testid="powertrain-mode-toggle"
                  className={`inline-flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2.5 py-0.5 rounded-full border text-[7px] sm:text-[10px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    sportTelemetryActive
                      ? 'bg-[#D4AF37]/25 border-[#E5C158] text-[#F5DC93]'
                      : 'bg-[#18321F]/80 border-emerald-400/45 text-emerald-300 hover:border-emerald-300'
                  }`}
                >
                  <Zap className="w-2 h-2 sm:w-2.5 sm:h-2.5" />
                  <span>
                    {sportTelemetryActive
                      ? `Top Speed: ${activeVehicle.topSpeedKmh} km/h`
                      : activeVehicle.powertrainModeLabel}
                  </span>
                </button>
              </div>
            </div>

            {/* Floating Glass Spec Card 2 (Secondary Car above Black Aventador) */}
            <button
              type="button"
              data-testid="hero-secondary-callout"
              onClick={() => onSelectHeroVehicle(secondaryVehicle)}
              className="block w-full max-w-[176px] sm:max-w-[238px] lg:mt-24 text-left rounded-lg sm:rounded-xl bg-[#1A1510]/65 backdrop-blur-md hover:bg-[#1A1510]/85 border border-white/25 hover:border-[#E5C158]/60 px-2 sm:px-3.5 py-1 sm:py-2.5 shadow-xl transition-all cursor-pointer"
            >
              <div className="text-[8.5px] sm:text-[12px] font-semibold uppercase tracking-wide text-[#FFFFFF] whitespace-nowrap truncate">
                {secondaryVehicle.name}
              </div>
              <p className="text-[7px] sm:text-[10.5px] text-[#E6DDD0] mt-0.5 leading-tight sm:whitespace-nowrap">
                {secondaryVehicle.horsepower} {secondaryVehicle.powerUnit} | 0–60
                in {secondaryVehicle.zeroToHundredSec} |{' '}
                {secondaryVehicle.powertrainShort}
              </p>
            </button>
          </div>
        </div>

        {/* Bottom "CURRENT FLEET SELECTOR" Glassmorphic Carousel Dock */}
        <div
          data-testid="hero-fleet-selector"
          className="w-full max-w-[920px] mx-auto rounded-xl sm:rounded-2xl bg-[#18130E]/72 backdrop-blur-md border border-[#E5C158]/25 px-2 sm:px-4 py-1.5 sm:py-2.5 shadow-[0_24px_64px_rgba(0,0,0,0.75)] mt-auto"
        >
          <div className="relative flex items-center justify-center gap-2 sm:gap-3 mb-1 sm:mb-2 px-1">
            <div className="hidden sm:block h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/40" />
            <span className="text-[8px] sm:text-[11px] font-medium uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#EAE0CE] whitespace-nowrap">
              Current Fleet Selector
            </span>
            <div className="hidden sm:block h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/40" />

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const isCurrentPage = idx === pageIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Fleet selector page ${idx + 1}`}
                    onClick={() => setPageIndex(idx)}
                    className={`h-1 sm:h-1.5 rounded-full transition-all cursor-pointer ${
                      isCurrentPage
                        ? 'w-3.5 sm:w-5 bg-[#E5C158]'
                        : 'w-1 sm:w-1.5 bg-[#70604A] hover:bg-[#D4AF37]'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              aria-label="Previous fleet showcase vehicles"
              onClick={() =>
                setPageIndex((p) => (p - 1 + totalPages) % totalPages)
              }
              className="w-5 h-5 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-[#1A1510]/85 hover:bg-[#2A2218] border border-white/15 flex items-center justify-center text-[#EAE0CE] hover:text-[#E5C158] shrink-0 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>

            <div className="flex-1 grid grid-cols-4 gap-1 sm:gap-2">
              {visibleFleet.map((car) => {
                const isActive = car.id === activeVehicle.id;
                const thumbSrc = car.dockImage ?? car.image;
                return (
                  <button
                    key={car.id}
                    type="button"
                    onClick={() => onSelectHeroVehicle(car)}
                    data-testid={`dock-car-${car.id}`}
                    className={`group rounded-lg sm:rounded-xl p-1 sm:p-1.5 text-center transition-all cursor-pointer border min-w-0 ${
                      isActive
                        ? 'bg-gradient-to-b from-[#2A2116]/90 to-[#16110C]/95 border-[#E5C158]/90 shadow-[0_0_24px_rgba(212,175,55,0.32)]'
                        : 'bg-[#120E0A]/60 hover:bg-[#1E1812]/80 border-white/15 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <div className="aspect-[16/9] lg:aspect-[16/8.5] w-full rounded sm:rounded-lg overflow-hidden bg-[#12100E] mb-0.5 sm:mb-1">
                      <img
                        src={thumbSrc}
                        alt={car.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-center gap-0.5 sm:gap-1 px-0.5">
                      <span
                        className={`text-[6.5px] min-[400px]:text-[7.5px] sm:text-[9.5px] font-semibold uppercase tracking-tight sm:tracking-wider whitespace-nowrap truncate ${
                          isActive ? 'text-[#F5DC93]' : 'text-[#EAE0CE]'
                        }`}
                      >
                        {car.dockLabel}
                        {isActive && (
                          <span className="hidden sm:inline text-[#E5C158] ml-1">
                            [ACTIVE]
                          </span>
                        )}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Next fleet showcase vehicles"
              onClick={() => setPageIndex((p) => (p + 1) % totalPages)}
              className="w-5 h-5 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-[#1A1510]/85 hover:bg-[#2A2218] border border-white/15 flex items-center justify-center text-[#EAE0CE] hover:text-[#E5C158] shrink-0 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
