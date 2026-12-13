import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPerfectDayItinerary,
  calculateBookingPrice,
  calculateNights,
  getPersonalizedRecommendations,
  validateBookingInput,
} from './bookingPricing';

test('calculateNights computes exact multi-night stay durations', () => {
  assert.equal(calculateNights('2026-12-20', '2026-12-23'), 3);
  assert.equal(calculateNights('2026-12-20', '2026-12-20'), 0);
  assert.equal(calculateNights('2026-12-22', '2026-12-20'), -2);
});

test('calculateBookingPrice computes farmhouse stay with rooms, nights, and per-person + flat addons', () => {
  const result = calculateBookingPrice({
    bookingType: 'farmhouse_stay',
    accommodationRate: 2499,
    accommodationUnit: 'night',
    checkIn: '2026-12-20',
    checkOut: '2026-12-22',
    adults: 2,
    children: 0,
    roomsOrTents: 2,
    eventGuests: 0,
    addonIds: ['guided_farm_tour', 'campfire'],
  });

  // Base: 2499 * 2 rooms * 2 nights = 9996
  // Addons: guided_farm_tour (250 * 2 = 500) + campfire (1200) = 1700
  assert.equal(result.nights, 2);
  assert.equal(result.baseAmount, 9996);
  assert.equal(result.addonsAmount, 1700);
  assert.equal(result.totalEstimated, 11696);
});

test('calculateBookingPrice computes lakeside camping per person per night', () => {
  const result = calculateBookingPrice({
    bookingType: 'camping',
    accommodationRate: 1499,
    accommodationUnit: 'person',
    checkIn: '2026-12-20',
    checkOut: '2026-12-22',
    adults: 3,
    children: 2, // 2 children = 1 adult eq -> 4 total eq
    roomsOrTents: 2,
    eventGuests: 0,
    addonIds: ['musical_evening'],
  });

  // Base: 1499 * 4 * 2 = 11992; musical_evening = 1800
  assert.equal(result.baseAmount, 11992);
  assert.equal(result.addonsAmount, 1800);
  assert.equal(result.totalEstimated, 13792);
});

test('validateBookingInput rejects past dates, inverted dates, and invalid guest counts', () => {
  const invalid = validateBookingInput(
    {
      bookingType: 'farmhouse_stay',
      checkIn: '2026-12-10',
      checkOut: '2026-12-09',
      adults: 0,
      children: -1,
      roomsOrTents: 0,
      eventGuests: 0,
      addonIds: [],
    },
    '2026-12-13'
  );

  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.checkIn);
  assert.ok(invalid.errors.checkOut);
  assert.ok(invalid.errors.adults);
  assert.ok(invalid.errors.children);
  assert.ok(invalid.errors.roomsOrTents);
});

test('validateBookingInput accepts valid wedding event booking', () => {
  const valid = validateBookingInput(
    {
      bookingType: 'wedding',
      eventDate: '2027-01-18',
      preferredTime: '17:00',
      eventDurationHours: 6,
      adults: 2,
      children: 0,
      roomsOrTents: 1,
      eventGuests: 120,
      addonIds: ['event_decoration'],
    },
    '2026-12-13'
  );

  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildPerfectDayItinerary adapts schedule to selected interests', () => {
  const schedule = buildPerfectDayItinerary(['agriculture', 'dairy', 'orchard', 'music']);
  assert.equal(schedule[0].time, '8:00 AM');
  assert.ok(schedule.some((s) => s.title.includes('Dairy Farm')));
  assert.ok(schedule.some((s) => s.title.includes('Mango Garden')));
  assert.ok(schedule.some((s) => s.title.includes('Campfire')));
});

test('getPersonalizedRecommendations tailors suggestions based on past bookings', () => {
  const recs = getPersonalizedRecommendations(['farmhouse_stay']);
  assert.equal(recs.length, 3);
  assert.equal(recs[0].bookingType, 'camping');
  assert.ok(recs[0].reason.includes('farmhouse stays'));
});
