import test from 'node:test';
import assert from 'node:assert/strict';
import { DELIVERY_ZONES, FLEET_VEHICLES } from '../data/fleet';
import {
  calculateBookingQuote,
  calculateRentalDays,
  filterFleetVehicles,
  getMultiDayDiscountPercent,
  validateBookingDraft,
} from './booking';

test('filterFleetVehicles filters by category, brand, and search query', () => {
  const hypercars = filterFleetVehicles(FLEET_VEHICLES, 'hypercar', '');
  assert.ok(hypercars.length >= 3);
  assert.ok(hypercars.some((c) => c.id === 'bugatti-chiron'));

  const ferraris = filterFleetVehicles(FLEET_VEHICLES, 'all', '', 'Ferrari');
  assert.ok(ferraris.length >= 5);
  assert.ok(ferraris.every((c) => c.brand === 'Ferrari'));

  const sf90 = filterFleetVehicles(FLEET_VEHICLES, 'all', 'sf90');
  assert.ok(sf90.some((c) => c.id === 'ferrari-sf90-spider'));
});

test('calculateRentalDays enforces minimum 1 day and rejects inverted dates', () => {
  assert.equal(calculateRentalDays('2026-05-24', '2026-05-24'), 1);
  assert.equal(calculateRentalDays('2026-05-24', '2026-05-27'), 3);
  assert.equal(calculateRentalDays('2026-05-28', '2026-05-24'), 0);
});

test('calculateBookingQuote applies multi-day discount, delivery fee, and chauffeur fee', () => {
  const sf90 = FLEET_VEHICLES.find((v) => v.id === 'ferrari-sf90-spider')!;
  const cannes = DELIVERY_ZONES.find((z) => z.id === 'cannes-croisette')!;

  assert.equal(getMultiDayDiscountPercent(2), 0);
  assert.equal(getMultiDayDiscountPercent(3), 10);
  assert.equal(getMultiDayDiscountPercent(7), 18);

  const quote = calculateBookingQuote(sf90, cannes, 4, true);
  // 4 * 2650 = 10600; 10% discount = 1060; delivery = 220; chauffeur = 4 * 450 = 1800
  assert.equal(quote.baseTotalEur, 10600);
  assert.equal(quote.discountEur, 1060);
  assert.equal(quote.deliveryFeeEur, 220);
  assert.equal(quote.chauffeurFeeEur, 1800);
  assert.equal(quote.totalEur, 10600 - 1060 + 220 + 1800);
});

test('validateBookingDraft rejects missing fields and invalid dates', () => {
  const invalidErrors = validateBookingDraft({
    vehicleId: 'ferrari-sf90-spider',
    paintName: 'Factory Spec (As Photographed)',
    pickupDate: '2026-06-10',
    returnDate: '2026-06-08',
    deliveryZoneId: 'monaco-casino',
    chauffeurService: false,
    fullName: '',
    email: 'invalid-email',
    phone: '123',
    notes: '',
  });

  assert.ok(invalidErrors.returnDate);
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.phone);

  const validErrors = validateBookingDraft({
    vehicleId: 'ferrari-sf90-spider',
    paintName: 'Factory Spec (As Photographed)',
    pickupDate: '2026-06-10',
    returnDate: '2026-06-13',
    deliveryZoneId: 'monaco-casino',
    chauffeurService: false,
    fullName: 'Julian Vance',
    email: 'julian@riviera.mc',
    phone: '+33 6 12 34 56 78',
    notes: '',
  });

  assert.deepEqual(validErrors, {});
});
