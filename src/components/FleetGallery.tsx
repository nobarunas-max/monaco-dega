import { useMemo, useState } from 'react';
import {
  Sparkles,
  Search,
  ArrowUpRight,
  Gauge,
  Zap,
  Images,
  Eye,
} from 'lucide-react';
import {
  FLEET_VEHICLES,
  type FleetCategory,
  type SupercarVehicle,
} from '../data/fleet';
import { filterFleetVehicles, formatEur } from '../utils/booking';

interface FleetGalleryProps {
  onPreviewInHero: (vehicle: SupercarVehicle) => void;
  onInspectVehicle: (vehicle: SupercarVehicle) => void;
  onReserveVehicle: (vehicle: SupercarVehicle) => void;
}

const CATEGORY_TABS: { id: FleetCategory; label: string }[] = [
  { id: 'all', label: 'All Fleet' },
  { id: 'hypercar', label: 'Hypercars' },
  { id: 'supercar', label: 'Supercars' },
  { id: 'convertible', label: 'Convertibles' },
  { id: 'grand-tourer', label: 'Grand Tourers' },
  { id: 'suv', label: 'Luxury SUVs' },
  { id: 'sedan', label: 'Sedans' },
];

const ALL_BRANDS: string[] = Array.from(
  new Set(FLEET_VEHICLES.map((v) => v.brand)),
).sort();

const INITIAL_VISIBLE = 12;

export function FleetGallery({
  onPreviewInHero,
  onInspectVehicle,
  onReserveVehicle,
}: FleetGalleryProps) {
  const [category, setCategory] = useState<FleetCategory>('all');
  const [brand, setBrand] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filteredVehicles = useMemo(
    () => filterFleetVehicles(FLEET_VEHICLES, category, searchQuery, brand),
    [category, searchQuery, brand],
  );

  const displayedVehicles = useMemo(() => {
    if (showAll || category !== 'all' || brand !== 'all' || searchQuery.trim()) {
      return filteredVehicles;
    }
    return filteredVehicles.slice(0, INITIAL_VISIBLE);
  }, [filteredVehicles, showAll, category, brand, searchQuery]);

  const hasMore = displayedVehicles.length < filteredVehicles.length;

  return (
    <section
      id="fleet"
      className="py-16 sm:py-20 px-4 sm:px-6 max-w-[1320px] mx-auto border-b border-[#D4AF37]/15 scroll-mt-[84px]"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#E6C16E] font-semibold">
            DeGa Auto Self-Owned Collection · {FLEET_VEHICLES.length} Vehicles
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl font-semibold text-[#F7F2E7] mt-1.5"
            style={{ textWrap: 'balance' }}
          >
            The Complete Monaco &amp; Riviera Fleet
          </h2>
          <p className="text-sm sm:text-base text-[#C7B9A5] mt-2 max-w-2xl">
            Every car is directly owned and maintained by DeGa Auto—ready for
            delivery to your hotel, villa, yacht, or airport terminal across
            Monaco, the Côte d&apos;Azur, Paris, the Alps, Milan &amp; Munich.
          </p>
        </div>

        {/* Brand Selector & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div>
            <label htmlFor="fleet-brand-filter" className="sr-only">
              Filter by marque
            </label>
            <select
              id="fleet-brand-filter"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full sm:w-48 px-3 py-2 rounded-lg bg-[#16120D] border border-[#D4AF37]/25 text-sm text-[#F7F2E7] focus:outline-none focus:border-[#E6C16E]/70"
            >
              <option value="all">All Marques ({ALL_BRANDS.length})</option>
              {ALL_BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <label htmlFor="fleet-search" className="sr-only">
              Search vehicle model
            </label>
            <Search className="w-4 h-4 text-[#E6C16E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="fleet-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Chiron, Revuelto, V12..."
              className="w-full sm:w-60 pl-9 pr-3 py-2 rounded-lg bg-[#16120D] border border-[#D4AF37]/25 text-sm text-[#F7F2E7] placeholder:text-[#8E816E] focus:outline-none focus:border-[#E6C16E]/70"
            />
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter fleet by vehicle category"
        className="flex items-center gap-1.5 p-1.5 bg-[#16120D] border border-[#D4AF37]/25 rounded-xl overflow-x-auto mb-6"
      >
        {CATEGORY_TABS.map((tab) => {
          const active = category === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setCategory(tab.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-gradient-to-r from-[#A6121A] to-[#7D0B12] text-white shadow-sm'
                  : 'text-[#CFC3B1] hover:text-[#F5DC93]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C7B9A5] mb-6">
        <span
          data-testid="fleet-count"
          className="tabular-nums font-medium text-[#E6C16E]"
        >
          Showing {displayedVehicles.length} of {filteredVehicles.length} matching
          vehicles ({FLEET_VEHICLES.length} total in fleet)
        </span>
        <span className="text-[#C7B9A5]">
          150 km/day included · Comprehensive insurance included
        </span>
      </div>

      {/* Empty State */}
      {filteredVehicles.length === 0 ? (
        <div className="rounded-xl bg-[#15110C] border border-[#D4AF37]/25 py-14 px-6 text-center">
          <p className="font-display text-2xl text-[#F7F2E7]">
            No vehicles match your filter
          </p>
          <p className="text-sm text-[#C7B9A5] mt-1.5">
            Reset the filters or message our concierge on WhatsApp (+33 6 65 98
            74 84) for bespoke requests.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setBrand('all');
              setSearchQuery('');
            }}
            className="mt-5 px-5 py-2.5 rounded-lg bg-gradient-to-b from-[#F2D587] via-[#CFA147] to-[#A37623] text-[#140F09] text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all cursor-pointer"
          >
            Show All {FLEET_VEHICLES.length} Vehicles
          </button>
        </div>
      ) : (
        <>
          {/* 3-Column Uniform Fleet Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {displayedVehicles.map((car) => {
              const topAccent =
                car.category === 'hypercar' || car.brand === 'Ferrari'
                  ? 'from-[#A6121A] via-[#D94F38] to-[#E6C16E]'
                  : car.brand === 'Lamborghini' || car.brand === 'McLaren'
                    ? 'from-[#E6C16E] via-[#C99B3B] to-[#A6121A]'
                    : 'from-[#F5DC93] via-[#CFA147] to-[#7C5A1E]';

              return (
                <article
                  key={car.id}
                  data-testid={`fleet-card-${car.id}`}
                  className="group rounded-xl bg-[#15110C] border border-[#D4AF37]/20 hover:border-[#E6C16E]/55 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 shadow-xl shadow-black/40"
                >
                  <div className={`h-[2px] w-full bg-gradient-to-r ${topAccent}`} />

                  {/* Imagery (Uniform 4:3 — click opens full gallery & details) */}
                  <button
                    type="button"
                    onClick={() => onInspectVehicle(car)}
                    aria-label={`View ${car.name} photos and full specifications`}
                    className="relative aspect-[4/3] w-full bg-[#1E1812] overflow-hidden text-left cursor-pointer"
                  >
                    <img
                      src={car.image}
                      alt={`${car.name} — ${car.brand} rental`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#15110C] via-[#15110C]/45 to-transparent pointer-events-none" />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/65 backdrop-blur-sm border border-[#D4AF37]/35 font-mono-tabular text-[11px] text-[#F5DC93]">
                      <Images className="w-3 h-3 text-[#E5C158]" />
                      <span>{car.galleryUrls.length} photos</span>
                    </span>
                  </button>

                  {/* Card Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#C7B9A5]">
                        <span className="text-[#E6C16E] font-medium">
                          {car.brand}
                        </span>
                        <span className="truncate text-[#DFD3C1]">
                          {car.categories.join(' · ')}
                        </span>
                      </div>

                      <div className="flex items-baseline justify-between gap-3 mt-1.5">
                        <h3 className="text-lg font-semibold text-[#F7F2E7] leading-snug">
                          {car.name}
                        </h3>
                        <div className="text-right shrink-0">
                          <span className="font-mono-tabular text-base font-semibold text-[#E8C678]">
                            {car.dailyRateEur === null
                              ? 'On Request'
                              : `From ${formatEur(car.dailyRateEur)}`}
                          </span>
                          {car.dailyRateEur !== null && (
                            <span className="text-xs text-[#A89A84]"> / day</span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-[#B8AA96] mt-1.5 line-clamp-2 leading-relaxed">
                        {car.shortDescription}
                      </p>

                      {/* Spec Strip */}
                      <div className="mt-4 pt-3.5 border-t border-[#D4AF37]/15 grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <span className="text-[#A89A84] block">Power</span>
                          <span className="font-mono-tabular text-[#F7F2E7] inline-flex items-center gap-1 mt-0.5 font-medium">
                            <Zap className="w-3 h-3 text-[#E6C16E]" />
                            {car.horsepower} {car.powerUnit}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#A89A84] block">0–60 mph</span>
                          <span className="font-mono-tabular text-[#F7F2E7] inline-flex items-center gap-1 mt-0.5 font-medium">
                            <Gauge className="w-3 h-3 text-[#E6C16E]" />
                            {car.zeroToHundredSec}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#A89A84] block">Top Speed</span>
                          <span className="font-mono-tabular text-[#F5DC93] block mt-0.5 font-medium">
                            {car.topSpeedLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-3 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onInspectVehicle(car)}
                        aria-label={`View gallery and specs for ${car.name}`}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-lg bg-[#221B13] hover:bg-[#2F251B] border border-[#D4AF37]/30 text-xs font-medium text-[#F5DC93] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#E6C16E]" />
                        <span>Photos</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onPreviewInHero(car)}
                        aria-label={`Preview ${car.name} on hero stage`}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-lg bg-[#1A1510] hover:bg-[#282017] border border-white/15 text-xs font-medium text-[#E0D4C0] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#E6C16E]" />
                        <span>Stage</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onReserveVehicle(car)}
                        aria-label={`Request quote for ${car.name}`}
                        className="inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-lg bg-gradient-to-r from-[#A6121A] to-[#7D0B12] hover:brightness-110 border border-[#F28482]/25 text-xs font-semibold text-white transition-all whitespace-nowrap cursor-pointer"
                      >
                        <span>Quote</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {hasMore && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-b from-[#F5DC93] via-[#DFB753] to-[#B78B28] hover:brightness-110 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#140F09] shadow-lg transition-all cursor-pointer"
              >
                <span>View All {filteredVehicles.length} Vehicles</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}

      {/* Editorial DeGa Auto Fleet Strip */}
      <div className="mt-14 rounded-xl bg-gradient-to-br from-[#19140E] via-[#130F0B] to-[#1D1311] border border-[#D4AF37]/25 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xl shadow-black/45">
        <div className="lg:col-span-7 relative min-h-[260px]">
          <img
            src="https://media.base44.com/images/public/6a3277b7bacd6c60903cf036/9e795e86e_power-rent_xelugzssbpfregd44zbz.jpg"
            alt="Bugatti Chiron in the DeGa Auto Monaco & European collection"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#E6C16E] font-semibold">
              DeGa Auto · 15+ Years Family Heritage
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#F7F2E7] mt-2">
              Self-Owned Fleet, Never Brokered
            </h3>
            <p className="text-sm text-[#C7B9A5] leading-relaxed mt-3">
              From Bugatti Chiron and Lamborghini Revuelto hypercars to
              winter-spec Rolls-Royce Cullinan and G63 SUVs in Courchevel,
              every vehicle is owned, maintained, and delivered directly by our
              Monaco &amp; Colomars team.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#D4AF37]/20">
            <div>
              <div className="font-mono-tabular text-xl font-semibold text-[#E8C678]">
                60+
              </div>
              <div className="text-xs text-[#A89A84] mt-0.5">Owned Cars</div>
            </div>
            <div>
              <div className="font-mono-tabular text-xl font-semibold text-[#F5DC93]">
                15+ Yrs
              </div>
              <div className="text-xs text-[#A89A84] mt-0.5">Experience</div>
            </div>
            <div>
              <div className="font-mono-tabular text-xl font-semibold text-[#E8C678]">
                12 Hubs
              </div>
              <div className="text-xs text-[#A89A84] mt-0.5">Across Europe</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
