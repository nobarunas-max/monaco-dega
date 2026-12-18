import {
  DELIVERY_ZONES,
  FLEET_VEHICLES,
  type DeliveryZone,
  type FleetCategory,
  type SupercarVehicle,
} from '../data/fleet';

export interface BookingDraft {
  vehicleId: string;
  paintName: string;
  pickupDate: string;
  returnDate: string;
  deliveryZoneId: string;
  chauffeurService: boolean;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
}

export interface QuoteBreakdown {
  days: number;
  dailyRateEur: number | null;
  baseTotalEur: number;
  discountPercent: number;
  discountEur: number;
  deliveryFeeEur: number;
  chauffeurFeeEur: number;
  totalEur: number;
  depositEur: number;
  isQuoteOnRequest: boolean;
}

export interface ConfirmedReservation extends BookingDraft {
  id: string;
  referenceCode: string;
  createdAtIso: string;
  vehicleName: string;
  deliveryZoneName: string;
  quote: QuoteBreakdown;
}

export type ValidationErrors = Partial<Record<keyof BookingDraft, string>>;

function normalizeCategorySlug(cat: string): string {
  return cat.toLowerCase().trim().replace(/\s+/g, '-');
}

export function filterFleetVehicles(
  vehicles: SupercarVehicle[],
  category: FleetCategory,
  query: string,
  brand: string = 'all',
): SupercarVehicle[] {
  const normalized = query.trim().toLowerCase();
  const normalizedBrand = brand.trim().toLowerCase();

  return vehicles.filter((car) => {
    const matchesCategory =
      category === 'all' ||
      car.category === category ||
      car.categories.some((c) => normalizeCategorySlug(c) === category);
    if (!matchesCategory) return false;

    const matchesBrand =
      normalizedBrand === 'all' ||
      car.brand.toLowerCase() === normalizedBrand;
    if (!matchesBrand) return false;

    if (!normalized) return true;
    return (
      car.name.toLowerCase().includes(normalized) ||
      car.brand.toLowerCase().includes(normalized) ||
      car.trim.toLowerCase().includes(normalized) ||
      car.engine.toLowerCase().includes(normalized) ||
      car.shortDescription.toLowerCase().includes(normalized) ||
      car.categories.some((c) => c.toLowerCase().includes(normalized))
    );
  });
}

export function calculateRentalDays(pickupDate: string, returnDate: string): number {
  if (!pickupDate || !returnDate) return 0;
  const start = new Date(`${pickupDate}T12:00:00Z`);
  const end = new Date(`${returnDate}T12:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diffMs = end.getTime() - start.getTime();
  if (diffMs < 0) return 0;
  const rawDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return Math.max(1, rawDays);
}

export function getMultiDayDiscountPercent(days: number): number {
  if (days >= 7) return 18;
  if (days >= 3) return 10;
  return 0;
}

export function calculateBookingQuote(
  vehicle: SupercarVehicle,
  zone: DeliveryZone,
  days: number,
  chauffeurService: boolean,
): QuoteBreakdown {
  const billableDays = Math.max(1, days);
  const isQuoteOnRequest = vehicle.dailyRateEur === null;
  const effectiveRate = vehicle.dailyRateEur ?? 0;
  const baseTotalEur = effectiveRate * billableDays;
  const discountPercent = isQuoteOnRequest ? 0 : getMultiDayDiscountPercent(billableDays);
  const discountEur = Math.round((baseTotalEur * discountPercent) / 100);
  const deliveryFeeEur = zone.feeEur;
  const chauffeurFeeEur = chauffeurService ? billableDays * 450 : 0;
  const totalEur = baseTotalEur - discountEur + deliveryFeeEur + chauffeurFeeEur;

  return {
    days: billableDays,
    dailyRateEur: vehicle.dailyRateEur,
    baseTotalEur,
    discountPercent,
    discountEur,
    deliveryFeeEur,
    chauffeurFeeEur,
    totalEur,
    depositEur: vehicle.depositEur,
    isQuoteOnRequest,
  };
}

export function validateBookingDraft(draft: BookingDraft): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!draft.vehicleId) {
    errors.vehicleId = 'Please select a vehicle.';
  }
  if (!draft.pickupDate) {
    errors.pickupDate = 'Select a pickup date.';
  }
  if (!draft.returnDate) {
    errors.returnDate = 'Select a return date.';
  }
  if (draft.pickupDate && draft.returnDate) {
    const start = new Date(`${draft.pickupDate}T12:00:00Z`).getTime();
    const end = new Date(`${draft.returnDate}T12:00:00Z`).getTime();
    if (Number.isNaN(start) || Number.isNaN(end) || end < start) {
      errors.returnDate = 'Return date must be on or after pickup date.';
    }
  }
  if (!draft.fullName.trim() || draft.fullName.trim().length < 2) {
    errors.fullName = 'Enter the primary driver full name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(draft.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  const digits = draft.phone.replace(/[^\d+]/g, '');
  if (digits.length < 7) {
    errors.phone = 'Enter a valid WhatsApp or mobile number.';
  }

  return errors;
}

export function formatEur(amount: number | null): string {
  if (amount === null) return 'On Request';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppDispatchUrl(reservation: ConfirmedReservation): string {
  const priceText = reservation.quote.isQuoteOnRequest
    ? 'Quote Upon Request'
    : `From ${formatEur(reservation.quote.totalEur)}`;
  const lines = [
    `Hello DeGa Auto Monaco,`,
    `Inquiry Ref: ${reservation.referenceCode}`,
    `Vehicle: ${reservation.vehicleName} (${reservation.paintName})`,
    `Dates: ${reservation.pickupDate} to ${reservation.returnDate} (${reservation.quote.days} day${reservation.quote.days > 1 ? 's' : ''})`,
    `Location: ${reservation.deliveryZoneName}`,
    `Estimate: ${priceText}`,
    `Driver: ${reservation.fullName} (${reservation.phone})`,
  ];
  return `https://wa.me/33665987484?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function createReservationRecord(draft: BookingDraft): ConfirmedReservation {
  const vehicle =
    FLEET_VEHICLES.find((v) => v.id === draft.vehicleId) ?? FLEET_VEHICLES[0];
  const zone =
    DELIVERY_ZONES.find((z) => z.id === draft.deliveryZoneId) ?? DELIVERY_ZONES[0];
  const days = calculateRentalDays(draft.pickupDate, draft.returnDate);
  const quote = calculateBookingQuote(vehicle, zone, days, draft.chauffeurService);
  const randomDigits = Math.floor(1000 + Math.random() * 9000);

  return {
    ...draft,
    id: `dega-${Date.now()}-${randomDigits}`,
    referenceCode: `DEGA-MC-${randomDigits}`,
    createdAtIso: new Date().toISOString(),
    vehicleName: vehicle.name,
    deliveryZoneName: zone.name,
    quote,
  };
}
