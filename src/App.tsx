import { useEffect, useState } from 'react';
import {
  MapPin,
  MessageCircle,
  Trash2,
  Menu,
  X,
  ExternalLink,
  Shield,
  User,
  Search,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  FLEET_VEHICLES,
  HERO_CAROUSEL_PRIMARY_IDS,
  PAINT_FINISHES,
  type SupercarVehicle,
} from './data/fleet';
import {
  buildWhatsAppDispatchUrl,
  formatEur,
  type ConfirmedReservation,
} from './utils/booking';
import { HeroShowcase } from './components/HeroShowcase';
import { FleetGallery } from './components/FleetGallery';
import { ExperienceExclusiveSection } from './components/ExperienceExclusiveSection';
import { RivieraMapSection } from './components/RivieraMapSection';
import { BookingModal } from './components/BookingModal';
import { ClientPortalModal } from './components/ClientPortalModal';
import { SearchOverlay } from './components/SearchOverlay';
import { VehicleDetailModal } from './components/VehicleDetailModal';

const STORAGE_KEY = 'msr_monaco_reservations_v1';

const NAV_LINKS = [
  { href: '#fleet', label: 'Fleet' },
  { href: '#experience', label: 'Experience' },
  { href: '#exclusive', label: 'Exclusive' },
  { href: '#concierge', label: 'Concierge' },
  { href: '#locations', label: 'Locations' },
  { href: '#about', label: 'About' },
];

export default function App() {
  const defaultHeroVehicle =
    FLEET_VEHICLES.find((v) => v.id === HERO_CAROUSEL_PRIMARY_IDS[0]) ??
    FLEET_VEHICLES[0];

  const [heroVehicle, setHeroVehicle] =
    useState<SupercarVehicle>(defaultHeroVehicle);
  const [selectedPaintId, setSelectedPaintId] = useState<string>(
    defaultHeroVehicle.defaultPaintId,
  );
  const [selectedZoneId, setSelectedZoneId] = useState<string>('monaco-casino');

  const [bookingOpen, setBookingOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inspectedVehicle, setInspectedVehicle] =
    useState<SupercarVehicle | null>(null);
  const [bookingVehicleId, setBookingVehicleId] = useState<string>(
    defaultHeroVehicle.id,
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [reservations, setReservations] = useState<ConfirmedReservation[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota errors
    }
  }, [reservations]);

  const activePaint =
    PAINT_FINISHES.find((p) => p.id === selectedPaintId) ?? PAINT_FINISHES[0];

  const handleSelectHeroVehicle = (vehicle: SupercarVehicle) => {
    setHeroVehicle(vehicle);
    setSelectedPaintId(vehicle.defaultPaintId);
    setBookingVehicleId(vehicle.id);
  };

  const handlePreviewInHero = (vehicle: SupercarVehicle) => {
    setHeroVehicle(vehicle);
    setSelectedPaintId(vehicle.defaultPaintId);
    setBookingVehicleId(vehicle.id);
    const el = document.getElementById('home');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReserveVehicle = (vehicle: SupercarVehicle) => {
    setHeroVehicle(vehicle);
    setBookingVehicleId(vehicle.id);
    setSelectedPaintId(vehicle.defaultPaintId);
    setBookingOpen(true);
  };

  const handleBookWithZone = (zoneId: string) => {
    setSelectedZoneId(zoneId);
    setBookingOpen(true);
  };

  const handleConfirmReservation = (record: ConfirmedReservation) => {
    setReservations((prev) => [record, ...prev]);
  };

  const handleDeleteReservation = (id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0B0907] text-[#F7F2E7]">
      {/* Floating Obsidian-Gold Glass Navigation Bar */}
      <header className="fixed top-2 sm:top-3.5 inset-x-0 z-40 px-2.5 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto max-w-[1360px] mx-auto h-[44px] sm:h-[60px] rounded-xl bg-[#18130E]/68 backdrop-blur-md border border-[#E5C158]/25 px-2.5 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
          {/* Left: Shield Emblem + MONACO EXOTICS Stacked Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-1.5 sm:gap-2.5 whitespace-nowrap shrink-0 group min-w-0"
          >
            <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-md sm:rounded-lg bg-[#231B11]/85 border border-[#E5C158]/55 flex items-center justify-center shadow-inner shrink-0">
              <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-[#E5C158]" />
            </span>
            <span className="leading-none">
              <span className="font-display block text-xs sm:text-[17px] font-semibold tracking-[0.12em] sm:tracking-[0.14em] uppercase bg-gradient-to-r from-[#F5DC93] via-[#E5C158] to-[#D4AF37] bg-clip-text text-transparent">
                Monaco
              </span>
              <span className="block text-[7.5px] sm:text-[9.5px] tracking-[0.26em] sm:tracking-[0.3em] uppercase text-[#F7F2E7] font-medium mt-0.5">
                Exotics
              </span>
            </span>
          </a>

          {/* Center: Single-Line Luxury Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-[11px] font-medium uppercase tracking-[0.15em] text-[#EAE2D3]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#E5C158] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Action Controls: BOOK NOW + User Profile + Live Search */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="px-2.5 sm:px-4 py-1 sm:py-2 rounded-md sm:rounded-lg bg-gradient-to-b from-[#F5DC93] via-[#DFB753] to-[#B78B28] hover:brightness-110 text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-[#140F09] border border-[#FCE6A6]/65 shadow-[0_6px_18px_rgba(212,175,55,0.28)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Now
            </button>

            <button
              type="button"
              onClick={() => setPortalOpen(true)}
              aria-label="Open VIP Client Portal"
              className="p-1 sm:p-1.5 text-[#EAE2D3] hover:text-[#E5C158] transition-colors cursor-pointer shrink-0"
            >
              <User className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[1.6]" />
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search vehicle fleet"
              className="p-1 sm:p-1.5 text-[#EAE2D3] hover:text-[#E5C158] transition-colors cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[1.6]" />
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((m) => !m)}
              className="lg:hidden p-1 sm:p-1.5 rounded-md sm:rounded-lg bg-black/40 border border-amber-500/30 text-[#E5C158] cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="pointer-events-auto lg:hidden max-w-[1360px] mx-auto mt-2 rounded-xl bg-black/90 backdrop-blur-md border border-amber-500/30 px-5 py-4 grid grid-cols-2 gap-3 text-xs uppercase tracking-[0.16em] font-medium text-[#E8DFCE] shadow-2xl"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#E5C158]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* 1. Golden-Hour Casino de Monte-Carlo Hero + Floating Spec Cards + Current Fleet Selector */}
        <HeroShowcase
          activeVehicle={heroVehicle}
          onSelectHeroVehicle={handleSelectHeroVehicle}
          onReserveVehicle={handleReserveVehicle}
        />

        {/* 2. Curated Fleet Showcase */}
        <FleetGallery
          onPreviewInHero={handlePreviewInHero}
          onInspectVehicle={setInspectedVehicle}
          onReserveVehicle={handleReserveVehicle}
        />

        {/* 3. Experience, Exclusive Club & Provenance */}
        <ExperienceExclusiveSection onOpenBooking={() => setBookingOpen(true)} />

        {/* 4. Monaco Locations & Riviera Delivery Map */}
        <RivieraMapSection
          selectedZoneId={selectedZoneId}
          onSelectZone={setSelectedZoneId}
          onBookWithZone={handleBookWithZone}
        />

        {/* 5. 24/7 Concierge & Saved Allocation Requests */}
        <section
          id="concierge"
          className="py-20 px-6 max-w-[1320px] mx-auto scroll-mt-[84px]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#E5C158] font-semibold">
                24h/24 · 7j/7 Private Desk
              </p>
              <h2
                className="font-display text-4xl font-semibold text-[#F7F2E7] mt-1.5"
                style={{ textWrap: 'balance' }}
              >
                Direct Riviera Concierge
              </h2>
              <p className="text-sm text-[#C7B9A5] leading-relaxed mt-3">
                Speak directly with our Monte-Carlo fleet directors via WhatsApp
                or request an instant vehicle allocation. Full European coverage
                and hotel valet coordination included.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#B91C1C] to-[#991B1B] hover:brightness-110 border border-red-300/25 text-white text-sm font-semibold transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp {BUSINESS_INFO.whatsappDisplay}</span>
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.monacoAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-black/50 backdrop-blur-md border border-[#D4AF37]/30 hover:border-[#E5C158]/60 text-[#F7F2E7] text-sm font-medium transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#E5C158]" />
                  <span>Monaco Office Map</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#E5C158]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl bg-black/45 backdrop-blur-md border border-[#D4AF37]/30 p-6 shadow-xl shadow-black/40">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D4AF37]/20">
                <h3 className="text-base font-semibold text-[#F7F2E7]">
                  Your Saved Reservation Requests
                </h3>
                <span
                  data-testid="saved-reservations-count"
                  className="font-mono-tabular text-xs text-[#E5C158] font-medium"
                >
                  {reservations.length} saved
                </span>
              </div>

              {reservations.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm text-[#C7B9A5]">
                    No reservation requests logged yet.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingOpen(true)}
                    className="mt-4 px-5 py-2.5 rounded-lg bg-gradient-to-b from-[#F2D587] via-[#D4AF37] to-[#A67C23] hover:brightness-105 text-xs font-bold uppercase tracking-wider text-[#120D08] transition-all cursor-pointer"
                  >
                    Create Allocation Request
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#D4AF37]/15 mt-2">
                  {reservations.map((item) => (
                    <li
                      key={item.id}
                      data-testid={`saved-reservation-${item.referenceCode}`}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#E5C158] font-mono-tabular">
                          <span>{item.referenceCode}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#E0D4C0]">{item.fullName}</span>
                        </div>
                        <p className="text-sm font-semibold text-[#F7F2E7] mt-1">
                          {item.vehicleName} — {item.paintName}
                        </p>
                        <p className="text-xs text-[#B8AA96] mt-0.5 font-mono-tabular">
                          {item.pickupDate} → {item.returnDate} · {item.deliveryZoneName}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono-tabular text-sm font-semibold text-[#E5C158]">
                          {formatEur(item.quote.totalEur)}
                        </span>
                        <a
                          href={buildWhatsAppDispatchUrl(item)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Send ${item.referenceCode} on WhatsApp`}
                          className="p-2 rounded-lg bg-[#221B13] border border-[#D4AF37]/25 hover:border-[#E5C158] text-[#E5C158] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDeleteReservation(item.id)}
                          aria-label={`Delete ${item.referenceCode}`}
                          className="p-2 rounded-lg bg-[#221B13] border border-[#D4AF37]/25 hover:bg-[#7F1D1D] text-[#C7B9A5] hover:text-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#D4AF37]/20 py-10 px-6 bg-[#080605]">
        <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A89A84]">
          <div>
            <span className="text-[#E5C158] font-semibold">
              {BUSINESS_INFO.brandShort}
            </span>
            <span className="mx-2 text-[#D4AF37]" aria-hidden="true">·</span>
            <span className="text-[#D4C7B4]">Monaco · Cannes · Nice · Saint-Tropez</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.monacoAddress)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5DC93] transition-colors"
            >
              Monaco Office Map
            </a>
            <a
              href={BUSINESS_INFO.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5DC93] transition-colors"
            >
              degaauto.com
            </a>
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="hover:text-[#F5DC93] transition-colors"
            >
              {BUSINESS_INFO.email}
            </a>
          </div>
        </div>
      </footer>

      <BookingModal
        isOpen={bookingOpen}
        initialVehicleId={bookingVehicleId}
        initialPaintName={activePaint.name}
        initialZoneId={selectedZoneId}
        onClose={() => setBookingOpen(false)}
        onConfirmReservation={handleConfirmReservation}
      />

      <ClientPortalModal
        isOpen={portalOpen}
        reservations={reservations}
        onClose={() => setPortalOpen(false)}
        onOpenBooking={() => setBookingOpen(true)}
      />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectVehicle={handleSelectHeroVehicle}
        onReserveVehicle={handleReserveVehicle}
      />

      <VehicleDetailModal
        vehicle={inspectedVehicle}
        onClose={() => setInspectedVehicle(null)}
        onPreviewInHero={handlePreviewInHero}
        onReserveVehicle={handleReserveVehicle}
      />
    </div>
  );
}
