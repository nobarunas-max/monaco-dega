import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { X, CheckCircle2, MessageCircle, Calendar, ShieldCheck } from 'lucide-react';
import {
  DELIVERY_ZONES,
  FLEET_VEHICLES,
  PAINT_FINISHES,
} from '../data/fleet';
import {
  buildWhatsAppDispatchUrl,
  calculateBookingQuote,
  calculateRentalDays,
  createReservationRecord,
  formatEur,
  validateBookingDraft,
  type BookingDraft,
  type ConfirmedReservation,
  type ValidationErrors,
} from '../utils/booking';

interface BookingModalProps {
  isOpen: boolean;
  initialVehicleId: string;
  initialPaintName: string;
  initialZoneId: string;
  onClose: () => void;
  onConfirmReservation: (record: ConfirmedReservation) => void;
}

function getDefaultDates(): { pickup: string; returnDate: string } {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 2);
  const end = new Date();
  end.setDate(end.getDate() + 5);
  return {
    pickup: tomorrow.toISOString().slice(0, 10),
    returnDate: end.toISOString().slice(0, 10),
  };
}

export function BookingModal({
  isOpen,
  initialVehicleId,
  initialPaintName,
  initialZoneId,
  onClose,
  onConfirmReservation,
}: BookingModalProps) {
  const defaultDates = useMemo(() => getDefaultDates(), []);

  const [draft, setDraft] = useState<BookingDraft>({
    vehicleId: initialVehicleId,
    paintName: initialPaintName,
    pickupDate: defaultDates.pickup,
    returnDate: defaultDates.returnDate,
    deliveryZoneId: initialZoneId,
    chauffeurService: false,
    fullName: '',
    email: '',
    phone: '',
    notes: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] =
    useState<ConfirmedReservation | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setDraft((prev) => ({
      ...prev,
      vehicleId: initialVehicleId,
      paintName: initialPaintName,
      deliveryZoneId: initialZoneId,
    }));
    setErrors({});
    setSubmittedRecord(null);
  }, [isOpen, initialVehicleId, initialPaintName, initialZoneId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const selectedVehicle =
    FLEET_VEHICLES.find((v) => v.id === draft.vehicleId) ?? FLEET_VEHICLES[0];
  const selectedZone =
    DELIVERY_ZONES.find((z) => z.id === draft.deliveryZoneId) ?? DELIVERY_ZONES[0];

  const rentalDays = calculateRentalDays(draft.pickupDate, draft.returnDate);
  const liveQuote = calculateBookingQuote(
    selectedVehicle,
    selectedZone,
    rentalDays || 1,
    draft.chauffeurService,
  );

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateBookingDraft(draft);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    const record = createReservationRecord(draft);
    onConfirmReservation(record);
    setSubmittedRecord(record);
    setErrors({});
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060403]/88"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#14100C] border border-[#D4AF37]/35 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D4AF37]/20">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#E6C16E] font-semibold">
              24/7 Monaco Concierge Desk
            </p>
            <h2
              id="booking-dialog-title"
              className="font-display text-3xl font-semibold text-[#F7F2E7] mt-1"
            >
              {submittedRecord ? 'Reservation Request Logged' : 'Request Bespoke Booking'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation dialog"
            className="p-2 rounded-lg bg-[#221B13] border border-[#D4AF37]/25 text-[#E8DFCE] hover:text-[#F5DC93] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedRecord ? (
          <div data-testid="booking-confirmation" className="mt-6 space-y-5">
            <div className="rounded-lg bg-[#1A1510] border border-[#E6C16E]/45 p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#E8C678] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#F7F2E7]">
                  Reference {submittedRecord.referenceCode} Confirmed
                </p>
                <p className="text-xs text-[#C7B9A5] mt-1">
                  Your allocation request for the {submittedRecord.vehicleName} has
                  been saved. Dispatch via WhatsApp below for immediate key
                  confirmation.
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-[#0E0B08] border border-[#D4AF37]/20 p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[#A89A84] block">Vehicle &amp; Spec</span>
                <span className="text-[#F5DC93] font-medium block mt-1">
                  {submittedRecord.vehicleName} · {submittedRecord.paintName}
                </span>
              </div>
              <div>
                <span className="text-[#A89A84] block">Dates</span>
                <span className="font-mono-tabular text-[#F7F2E7] block mt-1">
                  {submittedRecord.pickupDate} → {submittedRecord.returnDate} (
                  {submittedRecord.quote.days} days)
                </span>
              </div>
              <div>
                <span className="text-[#A89A84] block">Delivery Hub</span>
                <span className="text-[#E0D4C0] block mt-1">
                  {submittedRecord.deliveryZoneName}
                </span>
              </div>
              <div>
                <span className="text-[#A89A84] block">Estimated Total</span>
                <span className="font-mono-tabular text-[#E8C678] font-semibold block mt-1">
                  {formatEur(submittedRecord.quote.totalEur)}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={buildWhatsAppDispatchUrl(submittedRecord)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-gradient-to-r from-[#A6121A] to-[#7D0B12] hover:brightness-110 text-white text-sm font-semibold transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send via WhatsApp (+33 6 65 98 74 84)</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="py-3 px-5 rounded-lg bg-[#221B13] border border-[#D4AF37]/25 hover:bg-[#2F251B] text-[#F7F2E7] text-sm font-medium transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            {/* Vehicle & Finish Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-vehicle"
                  className="block text-xs font-medium text-[#DFC58C] mb-1.5"
                >
                  Select Supercar
                </label>
                <select
                  id="booking-vehicle"
                  value={draft.vehicleId}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, vehicleId: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 rounded-lg bg-[#0E0B08] border border-[#D4AF37]/25 text-sm text-[#F7F2E7] focus:outline-none focus:border-[#E6C16E]"
                >
                  {FLEET_VEHICLES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} (
                      {v.dailyRateEur === null
                        ? 'On Request'
                        : `From ${formatEur(v.dailyRateEur)}/day`}
                      )
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-paint"
                  className="block text-xs font-medium text-[#DFC58C] mb-1.5"
                >
                  Preferred Finish
                </label>
                <select
                  id="booking-paint"
                  value={draft.paintName}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, paintName: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 rounded-lg bg-[#0E0B08] border border-[#D4AF37]/25 text-sm text-[#F7F2E7] focus:outline-none focus:border-[#E6C16E]"
                >
                  {PAINT_FINISHES.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Dates & Delivery Zone */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="booking-pickup"
                  className="block text-xs font-medium text-[#DFC58C] mb-1.5"
                >
                  Pickup Date
                </label>
                <input
                  id="booking-pickup"
                  type="date"
                  value={draft.pickupDate}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, pickupDate: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 rounded-lg bg-[#0E0B08] border border-[#D4AF37]/25 text-sm text-[#F7F2E7] focus:outline-none focus:border-[#E6C16E]"
                />
                {errors.pickupDate && (
                  <p className="text-xs text-rose-400 mt-1">{errors.pickupDate}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-return"
                  className="block text-xs font-medium text-[#DFC58C] mb-1.5"
                >
                  Return Date
                </label>
                <input
                  id="booking-return"
                  type="date"
                  value={draft.returnDate}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, returnDate: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 rounded-lg bg-[#0E0B08] border border-[#D4AF37]/25 text-sm text-[#F7F2E7] focus:outline-none focus:border-[#E6C16E]"
                />
                {errors.returnDate && (
                  <p className="text-xs text-rose-400 mt-1">{errors.returnDate}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-zone"
                  className="block text-xs font-medium text-[#DFC58C] mb-1.5"
                >
                  Delivery Hub
                </label>
                <select
                  id="booking-zone"
                  value={draft.deliveryZoneId}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, deliveryZoneId: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 rounded-lg bg-[#0E0B08] border border-[#D4AF37]/25 text-sm text-[#F7F2E7] focus:outline-none focus:border-[#E6C16E]"
                >
                  {DELIVERY_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.region} ({z.feeEur === 0 ? 'Free' : formatEur(z.feeEur)})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Chauffeur Checkbox */}
            <label className="flex items-center gap-3 p-3 rounded-lg bg-[#0E0B08] border border-[#D4AF37]/20 cursor-pointer">
              <input
                type="checkbox"
                checked={draft.chauffeurService}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, chauffeurService: e.target.checked }))
                }
                className="w-4 h-4 accent-[#A6121A]"
              />
              <span className="text-xs sm:text-sm text-[#E0D4C0]">
                Include dedicated Riviera multilingual chauffeur (+€450 / day)
              </span>
            </label>

            {/* Driver Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-medium text-[#DFC58C] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={draft.fullName}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, fullName: e.target.value }))
                  }
                  placeholder="Alexandre Laurent"
                  className="w-full px-3 py-2.5 rounded-lg bg-[#0E0B08] border border-[#D4AF37]/25 text-sm text-[#F7F2E7] placeholder:text-[#786A57] focus:outline-none focus:border-[#E6C16E]"
                />
                {errors.fullName && (
                  <p data-testid="error-fullName" className="text-xs text-rose-400 mt-1">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-xs font-medium text-[#DFC58C] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="booking-email"
                  type="email"
                  value={draft.email}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, email: e.target.value }))
                  }
                  placeholder="name@domain.com"
                  className="w-full px-3 py-2.5 rounded-lg bg-[#0E0B08] border border-[#D4AF37]/25 text-sm text-[#F7F2E7] placeholder:text-[#786A57] focus:outline-none focus:border-[#E6C16E]"
                />
                {errors.email && (
                  <p data-testid="error-email" className="text-xs text-rose-400 mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-medium text-[#DFC58C] mb-1.5"
                >
                  WhatsApp / Phone
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={draft.phone}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, phone: e.target.value }))
                  }
                  placeholder="+33 6 00 00 00 00"
                  className="w-full px-3 py-2.5 rounded-lg bg-[#0E0B08] border border-[#D4AF37]/25 text-sm text-[#F7F2E7] placeholder:text-[#786A57] focus:outline-none focus:border-[#E6C16E]"
                />
                {errors.phone && (
                  <p data-testid="error-phone" className="text-xs text-rose-400 mt-1">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Live Quote Summary */}
            <div className="rounded-lg bg-[#0E0B08] border border-[#D4AF37]/25 p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between text-[#C7B9A5]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E6C16E]" />
                  {liveQuote.days} day{liveQuote.days > 1 ? 's' : ''} ×{' '}
                  {formatEur(liveQuote.dailyRateEur)}
                </span>
                <span className="font-mono-tabular">
                  {formatEur(liveQuote.baseTotalEur)}
                </span>
              </div>
              {liveQuote.discountEur > 0 && (
                <div className="flex items-center justify-between text-[#F5DC93] font-medium">
                  <span>Multi-Day Privilege ({liveQuote.discountPercent}% off)</span>
                  <span className="font-mono-tabular">
                    -{formatEur(liveQuote.discountEur)}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between text-[#C7B9A5]">
                <span>Delivery ({selectedZone.region})</span>
                <span className="font-mono-tabular text-[#E6C16E]">
                  {liveQuote.deliveryFeeEur === 0
                    ? 'Complimentary'
                    : formatEur(liveQuote.deliveryFeeEur)}
                </span>
              </div>
              {liveQuote.chauffeurFeeEur > 0 && (
                <div className="flex items-center justify-between text-[#C7B9A5]">
                  <span>Chauffeur Service</span>
                  <span className="font-mono-tabular">
                    {formatEur(liveQuote.chauffeurFeeEur)}
                  </span>
                </div>
              )}
              <div className="pt-2 border-t border-[#D4AF37]/20 flex items-center justify-between text-sm font-semibold text-[#F7F2E7]">
                <span>Estimated Rental Total</span>
                <span data-testid="live-quote-total" className="font-mono-tabular text-[#E8C678]">
                  {liveQuote.isQuoteOnRequest
                    ? 'Quote Upon Request'
                    : formatEur(liveQuote.totalEur)}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#A89A84] pt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#E6C16E]" />
                <span>
                  30%–50% prepayment secures allocation · Card pre-auth deposit (
                  {formatEur(liveQuote.depositEur)}) · Comprehensive insurance
                  included
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg bg-[#221B13] border border-[#D4AF37]/25 hover:bg-[#2F251B] text-xs sm:text-sm font-medium text-[#E8DFCE] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#A6121A] to-[#7D0B12] hover:brightness-110 border border-[#F28482]/25 text-xs sm:text-sm font-semibold text-white transition-all cursor-pointer shadow-md"
              >
                Confirm Allocation Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
