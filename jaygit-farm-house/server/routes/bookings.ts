import crypto from 'crypto';
import { Router } from 'express';
import {
  BookingTypeId,
  calculateBookingPrice,
  getBookingTypeConfig,
  validateBookingInput,
} from '../../shared/bookingPricing';
import { db } from '../db';
import { rateLimit, requireAuth, sanitizeText } from '../middleware/security';

export const bookingsRouter = Router();

function generateReferenceCode(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = crypto.randomInt(1000, 9999);
  return `JYT-${datePart}-${randomPart}`;
}

function serializeBooking(row: Record<string, unknown>) {
  let addons: string[] = [];
  try {
    addons = JSON.parse(String(row.addons_json || '[]'));
  } catch {
    addons = [];
  }
  return {
    id: row.id,
    referenceCode: row.reference_code,
    userId: row.user_id,
    bookingType: row.booking_type,
    bookingLabel: row.booking_label,
    accommodationName: row.accommodation_name,
    checkIn: row.check_in,
    checkOut: row.check_out,
    eventDate: row.event_date,
    preferredTime: row.preferred_time,
    eventDurationHours: row.event_duration_hours,
    adults: row.adults,
    children: row.children,
    roomsOrTents: row.rooms_or_tents,
    eventGuests: row.event_guests,
    addons,
    specialRequests: row.special_requests,
    estimatedPrice: row.estimated_price,
    status: row.status,
    isDemoRequest: Boolean(row.is_demo_request),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// Get current customer's own bookings strictly scoped by user_id
bookingsRouter.get('/', requireAuth, (req, res) => {
  const rows = db
    .prepare('SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC, id DESC')
    .all(req.user!.id) as Record<string, unknown>[];

  res.json({ bookings: rows.map(serializeBooking) });
});

// Create a new demo booking request with server-side validation and pricing
bookingsRouter.post('/', requireAuth, rateLimit(60_000, 20), (req, res) => {
  const body = req.body ?? {};
  const bookingType = sanitizeText(body.bookingType, 40) as BookingTypeId;
  const accommodationSlug = sanitizeText(body.accommodationSlug, 80);
  const checkIn = sanitizeText(body.checkIn, 20) || undefined;
  const checkOut = sanitizeText(body.checkOut, 20) || undefined;
  const eventDate = sanitizeText(body.eventDate, 20) || undefined;
  const preferredTime = sanitizeText(body.preferredTime, 20) || '10:00';
  const eventDurationHours = Number.isFinite(Number(body.eventDurationHours))
    ? Math.max(2, Math.min(24, Math.round(Number(body.eventDurationHours))))
    : 4;
  const adults = Math.round(Number(body.adults ?? 2));
  const children = Math.round(Number(body.children ?? 0));
  const roomsOrTents = Math.round(Number(body.roomsOrTents ?? 1));
  const eventGuests = Math.round(Number(body.eventGuests ?? 0));
  const addonIds = Array.isArray(body.addonIds)
    ? body.addonIds.filter((x: unknown): x is string => typeof x === 'string').slice(0, 15)
    : [];
  const specialRequests = sanitizeText(body.specialRequests, 600);

  let accommodationRate: number | undefined;
  let accommodationUnit: 'night' | 'person' | undefined;
  let accommodationName = sanitizeText(body.accommodationName, 120);

  if (accommodationSlug) {
    const accRow = db
      .prepare('SELECT name, sample_price, price_unit FROM accommodations WHERE slug = ? AND is_available = 1')
      .get(accommodationSlug) as
      | { name: string; sample_price: number; price_unit: 'night' | 'person' }
      | undefined;
    if (accRow) {
      accommodationName = accRow.name;
      accommodationRate = accRow.sample_price;
      accommodationUnit = accRow.price_unit;
    }
  }

  const pricingInput = {
    bookingType,
    accommodationRate,
    accommodationUnit,
    checkIn,
    checkOut,
    eventDate,
    preferredTime,
    eventDurationHours,
    adults,
    children,
    roomsOrTents,
    eventGuests,
    addonIds,
  };

  const validation = validateBookingInput(pricingInput);
  if (!validation.valid) {
    res.status(400).json({ error: 'Please review the highlighted booking fields.', fieldErrors: validation.errors });
    return;
  }

  const typeConfig = getBookingTypeConfig(bookingType);
  const price = calculateBookingPrice(pricingInput);
  const referenceCode = generateReferenceCode();

  const info = db
    .prepare(
      `INSERT INTO bookings (
        reference_code, user_id, booking_type, booking_label, accommodation_name,
        check_in, check_out, event_date, preferred_time, event_duration_hours,
        adults, children, rooms_or_tents, event_guests, addons_json, special_requests,
        estimated_price, status, is_demo_request
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', 1)`
    )
    .run(
      referenceCode,
      req.user!.id,
      bookingType,
      typeConfig.label,
      accommodationName || typeConfig.label,
      checkIn ?? null,
      checkOut ?? null,
      eventDate ?? null,
      preferredTime ?? null,
      eventDurationHours,
      adults,
      children,
      roomsOrTents,
      eventGuests,
      JSON.stringify(price.addonItems.map((a) => a.id)),
      specialRequests,
      price.totalEstimated
    );

  const created = db
    .prepare('SELECT * FROM bookings WHERE id = ?')
    .get(Number(info.lastInsertRowid)) as Record<string, unknown>;

  res.status(201).json({
    booking: serializeBooking(created),
    breakdown: price,
  });
});

// Request cancellation of customer's own booking
bookingsRouter.patch('/:id/cancel', requireAuth, (req, res) => {
  const bookingId = Number(req.params.id);
  if (!Number.isInteger(bookingId) || bookingId <= 0) {
    res.status(400).json({ error: 'Invalid booking ID.' });
    return;
  }

  const row = db
    .prepare('SELECT id, user_id, status FROM bookings WHERE id = ?')
    .get(bookingId) as { id: number; user_id: number; status: string } | undefined;

  if (!row || row.user_id !== req.user!.id) {
    res.status(404).json({ error: 'Booking not found.' });
    return;
  }

  if (row.status === 'Cancelled' || row.status === 'Completed') {
    res.status(400).json({ error: `This booking is already ${row.status.toLowerCase()}.` });
    return;
  }

  db.prepare(
    "UPDATE bookings SET status = 'Cancelled', updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?"
  ).run(bookingId, req.user!.id);

  const updated = db.prepare('SELECT * FROM bookings WHERE id = ?').get(bookingId) as Record<string, unknown>;
  res.json({ booking: serializeBooking(updated) });
});
