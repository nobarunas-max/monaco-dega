import { useEffect, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Zap,
  Gauge,
  Users,
  Cog,
  Route,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import type { SupercarVehicle } from '../data/fleet';
import { formatEur } from '../utils/booking';

interface VehicleDetailModalProps {
  vehicle: SupercarVehicle | null;
  onClose: () => void;
  onPreviewInHero: (vehicle: SupercarVehicle) => void;
  onReserveVehicle: (vehicle: SupercarVehicle) => void;
}

export function VehicleDetailModal({
  vehicle,
  onClose,
  onPreviewInHero,
  onReserveVehicle,
}: VehicleDetailModalProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [vehicle?.id]);

  useEffect(() => {
    if (!vehicle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((i) => (i + 1) % vehicle.galleryUrls.length);
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex(
          (i) => (i - 1 + vehicle.galleryUrls.length) % vehicle.galleryUrls.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  const photos =
    vehicle.galleryUrls.length > 0 ? vehicle.galleryUrls : [vehicle.image];
  const currentPhoto = photos[activePhotoIndex] ?? photos[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#060403]/90 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#14100C] border border-[#D4AF37]/35 shadow-2xl">
        {/* Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#14100C]/95 backdrop-blur-md border-b border-[#D4AF37]/20">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#E5C158] uppercase tracking-[0.16em] font-semibold">
              <span>{vehicle.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{vehicle.categories.join(' · ')}</span>
            </div>
            <h2
              id="vehicle-detail-title"
              className="font-display text-xl sm:text-3xl font-semibold text-[#F7F2E7] truncate mt-0.5"
            >
              {vehicle.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close vehicle gallery and details"
            className="p-2 rounded-lg bg-[#221B13] border border-[#D4AF37]/30 text-[#E8DFCE] hover:text-[#F5DC93] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Left: Interactive Multi-Photo Gallery */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0B0907] border border-[#D4AF37]/25">
              <img
                src={currentPhoto}
                alt={`${vehicle.name} photo ${activePhotoIndex + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous vehicle photo"
                    onClick={() =>
                      setActivePhotoIndex(
                        (i) => (i - 1 + photos.length) % photos.length,
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 border border-[#E5C158]/40 text-[#F7F2E7] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next vehicle photo"
                    onClick={() =>
                      setActivePhotoIndex((i) => (i + 1) % photos.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 border border-[#E5C158]/40 text-[#F7F2E7] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/70 border border-[#D4AF37]/30 font-mono-tabular text-xs text-[#F5DC93]">
                    {activePhotoIndex + 1} / {photos.length}
                  </span>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {photos.length > 1 && (
              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
                {photos.map((url, idx) => {
                  const active = idx === activePhotoIndex;
                  return (
                    <button
                      key={`${url}-${idx}`}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                        active
                          ? 'border-[#E5C158] ring-1 ring-[#E5C158]'
                          : 'border-[#D4AF37]/20 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={url}
                        alt={`${vehicle.name} thumbnail ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover object-center"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Editorial Overview */}
            <div className="rounded-xl bg-[#0E0B08] border border-[#D4AF37]/20 p-4 sm:p-5">
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#E5C158] font-semibold mb-2">
                Vehicle Overview · DeGa Auto Fleet
              </h3>
              <p className="text-xs sm:text-sm text-[#D6C9B4] leading-relaxed">
                {vehicle.longDescription || vehicle.shortDescription}
              </p>
            </div>
          </div>

          {/* Right: Pricing, Full Specs & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="space-y-5">
              {/* Rate Card */}
              <div className="rounded-xl bg-gradient-to-br from-[#1C1610] to-[#110D09] border border-[#E5C158]/35 p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#C7B9A5] block">
                      Daily Rate
                    </span>
                    <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F5DC93] mt-1">
                      {vehicle.dailyRateEur === null
                        ? 'Price on Request'
                        : `From ${formatEur(vehicle.dailyRateEur)}`}
                      {vehicle.dailyRateEur !== null && (
                        <span className="text-xs font-normal text-[#A89A84] ml-1">
                          / day
                        </span>
                      )}
                    </div>
                    {vehicle.dailyRateToEur && vehicle.dailyRateEur !== null && (
                      <p className="text-[11px] text-[#B8AA96] mt-1 font-mono-tabular">
                        Seasonal range: {formatEur(vehicle.dailyRateEur)} –{' '}
                        {formatEur(vehicle.dailyRateToEur)} / day
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-[#D4AF37]/20 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D6C9B4]">
                  <span className="inline-flex items-center gap-1.5">
                    <Route className="w-3.5 h-3.5 text-[#E5C158]" />
                    <span>{vehicle.includedKmPerDay} km/day included</span>
                  </span>
                  <span className="font-mono-tabular text-[#E5C158]">
                    €{vehicle.extraKmPriceEur} / extra km
                  </span>
                </div>
              </div>

              {/* Technical Specifications Grid */}
              <div className="rounded-xl bg-[#0E0B08] border border-[#D4AF37]/20 p-5 space-y-3.5">
                <h3 className="text-xs uppercase tracking-[0.18em] text-[#E5C158] font-semibold">
                  Technical Specifications
                </h3>
                <div className="grid grid-cols-2 gap-3.5 text-xs">
                  <div>
                    <span className="text-[#A89A84] block">Horsepower</span>
                    <span className="font-mono-tabular text-[#F7F2E7] font-semibold inline-flex items-center gap-1 mt-0.5">
                      <Zap className="w-3.5 h-3.5 text-[#E5C158]" />
                      {vehicle.horsepower} {vehicle.powerUnit}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#A89A84] block">0–60 mph</span>
                    <span className="font-mono-tabular text-[#F7F2E7] font-semibold inline-flex items-center gap-1 mt-0.5">
                      <Gauge className="w-3.5 h-3.5 text-[#E5C158]" />
                      {vehicle.zeroToHundredSec}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#A89A84] block">Top Speed</span>
                    <span className="font-mono-tabular text-[#F5DC93] font-semibold block mt-0.5">
                      {vehicle.topSpeedLabel} ({vehicle.topSpeedKmh} km/h)
                    </span>
                  </div>
                  <div>
                    <span className="text-[#A89A84] block">Seating</span>
                    <span className="font-mono-tabular text-[#F7F2E7] font-semibold inline-flex items-center gap-1 mt-0.5">
                      <Users className="w-3.5 h-3.5 text-[#E5C158]" />
                      {vehicle.seats} Seats
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[#A89A84] block">Engine / Powertrain</span>
                    <span className="text-[#F7F2E7] font-medium block mt-0.5">
                      {vehicle.engine}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[#A89A84] block">Transmission</span>
                    <span className="text-[#F7F2E7] font-medium inline-flex items-center gap-1.5 mt-0.5">
                      <Cog className="w-3.5 h-3.5 text-[#E5C158]" />
                      {vehicle.transmission}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-[#1A1510] border border-[#D4AF37]/20 p-3.5 flex items-start gap-2.5 text-xs text-[#C7B9A5]">
                <ShieldCheck className="w-4 h-4 text-[#E5C158] shrink-0 mt-0.5" />
                <span>
                  Comprehensive insurance included. Direct delivery to hotels,
                  villas, yachts &amp; private aviation terminals across Monaco,
                  Côte d&apos;Azur, Paris, Alps, Milan &amp; Munich.
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onPreviewInHero(vehicle);
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#221B13] hover:bg-[#2F251B] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider text-[#F5DC93] transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#E5C158]" />
                <span>Preview Stage</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReserveVehicle(vehicle);
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-[#A6121A] to-[#7D0B12] hover:brightness-110 border border-[#F28482]/25 text-xs font-semibold uppercase tracking-wider text-white transition-all cursor-pointer"
              >
                <span>Request Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
