import { useEffect, useMemo, useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { FLEET_VEHICLES, type SupercarVehicle } from '../data/fleet';
import { filterFleetVehicles, formatEur } from '../utils/booking';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectVehicle: (vehicle: SupercarVehicle) => void;
  onReserveVehicle: (vehicle: SupercarVehicle) => void;
}

export function SearchOverlay({
  isOpen,
  onClose,
  onSelectVehicle,
  onReserveVehicle,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const matches = useMemo(
    () => filterFleetVehicles(FLEET_VEHICLES, 'all', query),
    [query],
  );

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Monaco Exotics Fleet"
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[#14100C]/95 backdrop-blur-md border border-[#D4AF37]/40 p-5 shadow-2xl">
        <div className="flex items-center gap-3 pb-3 border-b border-[#D4AF37]/20">
          <Search className="w-4 h-4 text-[#E5C158] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Bugatti Chiron, SF90, Revuelto, Rolls-Royce, G63..."
            className="flex-1 bg-transparent text-sm text-[#F7F2E7] placeholder:text-[#8A7B65] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close fleet search"
            className="p-1.5 rounded-lg bg-black/40 border border-[#D4AF37]/25 text-[#E8DFCE] hover:text-[#E5C158] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ul className="mt-3 divide-y divide-[#D4AF37]/15 max-h-[55vh] overflow-y-auto">
          {matches.length === 0 ? (
            <li className="py-8 text-center text-xs text-[#C7B9A5]">
              No matching vehicles found in current fleet.
            </li>
          ) : (
            matches.map((car) => (
              <li
                key={car.id}
                className="py-2.5 flex items-center justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectVehicle(car);
                    onClose();
                    document
                      .getElementById('home')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer group"
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-10 rounded-md object-cover border border-[#D4AF37]/25 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#F7F2E7] group-hover:text-[#E5C158] truncate transition-colors">
                      {car.name}
                    </div>
                    <div className="font-mono-tabular text-[11px] text-[#C7B9A5]">
                      {car.horsepower} {car.powerUnit} · {car.powertrainShort} ·{' '}
                      <span className="text-[#E5C158]">
                        {car.dailyRateEur === null
                          ? 'Price on Request'
                          : `From ${formatEur(car.dailyRateEur)}/day`}
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onReserveVehicle(car);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-[11px] font-semibold text-white shrink-0 cursor-pointer hover:brightness-110"
                >
                  <span>Reserve</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
