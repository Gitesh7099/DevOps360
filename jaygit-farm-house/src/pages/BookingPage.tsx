import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Info,
  Printer,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ADDON_EXPERIENCES,
  BOOKING_TYPES,
  BookingTypeId,
  calculateBookingPrice,
  getBookingTypeConfig,
  validateBookingInput,
} from '../../shared/bookingPricing';
import { apiFetch, useApp, UserProfile } from '../context/AppContext';

function addDaysIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

interface ConfirmedBooking {
  id: number;
  referenceCode: string;
  bookingLabel: string;
  accommodationName: string;
  checkIn?: string;
  checkOut?: string;
  eventDate?: string;
  preferredTime?: string;
  adults: number;
  children: number;
  roomsOrTents: number;
  eventGuests: number;
  estimatedPrice: number;
  status: string;
  specialRequests: string;
}

const STEP_LABELS = ['Booking Type', 'Dates', 'Guests', 'Experiences', 'Summary', 'Confirmed'];

export function BookingPage() {
  const { user, setUser, catalog } = useApp();
  const [searchParams] = useSearchParams();

  const initialType = (searchParams.get('type') as BookingTypeId | null) || 'farmhouse_stay';
  const validInitialType = BOOKING_TYPES.some((t) => t.id === initialType) ? initialType : 'farmhouse_stay';
  const initialAccSlug = searchParams.get('acc') || '';

  const [step, setStep] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);
  const [bookingType, setBookingType] = useState<BookingTypeId>(validInitialType);
  const [accommodationSlug, setAccommodationSlug] = useState(initialAccSlug);
  const [checkIn, setCheckIn] = useState(addDaysIso(7));
  const [checkOut, setCheckOut] = useState(addDaysIso(9));
  const [eventDate, setEventDate] = useState(addDaysIso(14));
  const [preferredTime, setPreferredTime] = useState('10:00');
  const [eventDurationHours, setEventDurationHours] = useState(5);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomsOrTents, setRoomsOrTents] = useState(1);
  const [eventGuests, setEventGuests] = useState(60);
  const [addonIds, setAddonIds] = useState<string[]>(['guided_farm_tour', 'breakfast']);
  const [specialRequests, setSpecialRequests] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  const typeConfig = getBookingTypeConfig(bookingType);
  const isOvernight = typeConfig.mode === 'stay' || typeConfig.mode === 'camping';

  const matchingAccommodations = catalog.accommodations.filter((a) =>
    typeConfig.mode === 'camping' ? a.price_unit === 'person' : a.price_unit === 'night'
  );

  const selectedAcc = catalog.accommodations.find((a) => a.slug === accommodationSlug);

  const pricingInput = useMemo(
    () => ({
      bookingType,
      accommodationRate: isOvernight ? selectedAcc?.sample_price : undefined,
      accommodationUnit: isOvernight ? selectedAcc?.price_unit : undefined,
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
    }),
    [
      bookingType,
      isOvernight,
      selectedAcc,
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
    ]
  );

  const breakdown = useMemo(() => calculateBookingPrice(pricingInput), [pricingInput]);

  const toggleAddon = (id: string) => {
    setAddonIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const goToNext = () => {
    setFieldErrors({});
    setSubmitError('');
    if (step === 2 || step === 3) {
      const check = validateBookingInput(pricingInput);
      if (!check.valid) {
        if (step === 2 && (check.errors.checkIn || check.errors.checkOut || check.errors.eventDate)) {
          setFieldErrors(check.errors);
          return;
        }
        if (step === 3 && (check.errors.adults || check.errors.children || check.errors.roomsOrTents || check.errors.eventGuests)) {
          setFieldErrors(check.errors);
          return;
        }
      }
    }
    setStep((prev) => Math.min(5, prev + 1));
  };

  const quickDemoLoginAndSubmit = async () => {
    setSubmitting(true);
    setSubmitError('');
    try {
      const authData = await apiFetch<{ user: UserProfile }>('/api/auth/demo-login', { method: 'POST' });
      setUser(authData.user);
      await submitBookingNow();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to start demo session.');
      setSubmitting(false);
    }
  };

  const submitBookingNow = async () => {
    setSubmitting(true);
    setSubmitError('');
    setFieldErrors({});
    try {
      const check = validateBookingInput(pricingInput);
      if (!check.valid) {
        setFieldErrors(check.errors);
        setSubmitError('Please review your dates and guest counts before submitting.');
        setSubmitting(false);
        return;
      }

      const data = await apiFetch<{ booking: ConfirmedBooking }>('/api/bookings', {
        method: 'POST',
        body: JSON.stringify({
          bookingType,
          accommodationSlug: isOvernight ? selectedAcc?.slug : '',
          accommodationName: isOvernight ? selectedAcc?.name : typeConfig.label,
          checkIn: isOvernight ? checkIn : undefined,
          checkOut: isOvernight ? checkOut : undefined,
          eventDate: !isOvernight ? eventDate : undefined,
          preferredTime: !isOvernight ? preferredTime : undefined,
          eventDurationHours,
          adults,
          children,
          roomsOrTents,
          eventGuests,
          addonIds,
          specialRequests,
        }),
      });
      setConfirmed(data.booking);
      setStep(6);
    } catch (err) {
      const apiErr = err as Error & { fieldErrors?: Record<string, string> };
      if (apiErr.fieldErrors) setFieldErrors(apiErr.fieldErrors);
      setSubmitError(apiErr.message || 'Unable to save demo booking request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#789461] dark:text-[#D4AF67]">
          JAYGIT Demo Reservation System
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
          Book Your Countryside Experience
        </h1>
        <p className="mt-2 text-sm text-[#252B25]/75 dark:text-[#F4EDE0]/75">
          Every reservation submitted here is saved as a demonstration booking request with simulated availability and zero payment collection.
        </p>
      </div>

      {/* Animated Multi-Step Progress Bar */}
      <nav aria-label="Booking steps" className="mb-10">
        <ol className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {STEP_LABELS.map((label, idx) => {
            const num = idx + 1;
            const completed = step > num;
            const current = step === num;
            return (
              <li
                key={label}
                className={`p-3 rounded-xl border text-xs transition-all ${
                  current
                    ? 'bg-[#183D2B] text-[#F7F2E8] border-[#183D2B] dark:bg-[#D4AF67] dark:text-[#183D2B] dark:border-[#D4AF67] font-semibold'
                    : completed
                      ? 'bg-[#EFE8DA] dark:bg-[#1C3A2B] border-[#789461]/40 text-[#183D2B] dark:text-[#D4AF67]'
                      : 'bg-[#FFFFFF] dark:bg-[#183124] border-[#183D2B]/10 dark:border-[#F7F2E8]/10 text-[#252B25]/60 dark:text-[#F4EDE0]/60'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-mono-num">
                    {completed ? <Check className="w-3.5 h-3.5 inline" /> : `0${num}`}
                  </span>
                  <span className="truncate">{label}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Wizard Card */}
        <div className="lg:col-span-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#183124] border border-[#183D2B]/12 dark:border-[#F7F2E8]/12 p-6 sm:p-8">
          {/* STEP 1: Select Booking Type */}
          {step === 1 && (
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                Step 1: Select Booking Type
              </h2>
              <p className="mt-1 text-sm text-[#252B25]/70 dark:text-[#F4EDE0]/70">
                Choose the stay, camping experience, celebration, or educational tour you would like to request.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {BOOKING_TYPES.map((type) => {
                  const selected = bookingType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setBookingType(type.id);
                        setAccommodationSlug('');
                      }}
                      className={`p-4 rounded-xl text-left border transition-all ${
                        selected
                          ? 'bg-[#183D2B] text-[#F7F2E8] border-[#183D2B] dark:bg-[#D4AF67] dark:text-[#183D2B] dark:border-[#D4AF67]'
                          : 'bg-[#F7F2E8]/55 dark:bg-[#14291E] border-[#183D2B]/12 dark:border-[#F7F2E8]/12 hover:border-[#789461]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-xl font-semibold">{type.label}</span>
                        <span className="font-mono-num text-xs opacity-80">
                          ₹{type.baseRate.toLocaleString('en-IN')}/{type.rateUnit}
                        </span>
                      </div>
                      <p className={`mt-1 text-xs leading-relaxed ${selected ? 'opacity-90' : 'opacity-70'}`}>
                        {type.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {isOvernight && matchingAccommodations.length > 0 && (
                <div className="mt-7 pt-6 border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10">
                  <label htmlFor="acc-select" className="block text-xs font-semibold uppercase tracking-wider text-[#789461] dark:text-[#D4AF67] mb-2">
                    Preferred Sample Category (Optional)
                  </label>
                  <select
                    id="acc-select"
                    value={accommodationSlug}
                    onChange={(e) => setAccommodationSlug(e.target.value)}
                    className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-[#FFFFFF] dark:bg-[#14291E]"
                  >
                    <option value="">Standard {typeConfig.label} (Sample ₹{typeConfig.baseRate.toLocaleString('en-IN')}/{typeConfig.rateUnit})</option>
                    {matchingAccommodations.map((acc) => (
                      <option key={acc.slug} value={acc.slug}>
                        {acc.name} — Sample ₹{acc.sample_price.toLocaleString('en-IN')}/{acc.price_unit} ({acc.capacity_label})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: Select Dates */}
          {step === 2 && (
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                Step 2: Select Preferred Dates
              </h2>
              <p className="mt-1 text-sm text-[#252B25]/70 dark:text-[#F4EDE0]/70">
                Simulated availability calendar for {typeConfig.label}.
              </p>

              {isOvernight ? (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="check-in" className="block text-xs font-semibold mb-1.5">
                      Check-In Date *
                    </label>
                    <input
                      id="check-in"
                      type="date"
                      value={checkIn}
                      min={addDaysIso(0)}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                    />
                    {fieldErrors.checkIn && <p className="mt-1 text-xs text-red-600">{fieldErrors.checkIn}</p>}
                  </div>
                  <div>
                    <label htmlFor="check-out" className="block text-xs font-semibold mb-1.5">
                      Check-Out Date *
                    </label>
                    <input
                      id="check-out"
                      type="date"
                      value={checkOut}
                      min={checkIn}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                    />
                    {fieldErrors.checkOut && <p className="mt-1 text-xs text-red-600">{fieldErrors.checkOut}</p>}
                  </div>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="event-date" className="block text-xs font-semibold mb-1.5">
                      Visit / Event Date *
                    </label>
                    <input
                      id="event-date"
                      type="date"
                      value={eventDate}
                      min={addDaysIso(0)}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                    />
                    {fieldErrors.eventDate && <p className="mt-1 text-xs text-red-600">{fieldErrors.eventDate}</p>}
                  </div>
                  <div>
                    <label htmlFor="pref-time" className="block text-xs font-semibold mb-1.5">
                      Preferred Start Time
                    </label>
                    <input
                      id="pref-time"
                      type="time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                    />
                  </div>
                  <div>
                    <label htmlFor="duration-hrs" className="block text-xs font-semibold mb-1.5">
                      Duration (Hours)
                    </label>
                    <input
                      id="duration-hrs"
                      type="number"
                      min={2}
                      max={16}
                      value={eventDurationHours}
                      onChange={(e) => setEventDurationHours(Number(e.target.value))}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Guest Information */}
          {step === 3 && (
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                Step 3: Guest Information
              </h2>
              <p className="mt-1 text-sm text-[#252B25]/70 dark:text-[#F4EDE0]/70">
                Tell us how many visitors will be joining your countryside visit.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="adults-count" className="block text-xs font-semibold mb-1.5">
                    Number of Adults *
                  </label>
                  <input
                    id="adults-count"
                    type="number"
                    min={1}
                    max={200}
                    value={adults}
                    onChange={(e) => setAdults(Math.max(1, Number(e.target.value)))}
                    className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                  />
                  {fieldErrors.adults && <p className="mt-1 text-xs text-red-600">{fieldErrors.adults}</p>}
                </div>

                <div>
                  <label htmlFor="children-count" className="block text-xs font-semibold mb-1.5">
                    Number of Children
                  </label>
                  <input
                    id="children-count"
                    type="number"
                    min={0}
                    max={200}
                    value={children}
                    onChange={(e) => setChildren(Math.max(0, Number(e.target.value)))}
                    className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                  />
                  {fieldErrors.children && <p className="mt-1 text-xs text-red-600">{fieldErrors.children}</p>}
                </div>

                {isOvernight && (
                  <div>
                    <label htmlFor="rooms-tents" className="block text-xs font-semibold mb-1.5">
                      {typeConfig.mode === 'camping' ? 'Number of Tents *' : 'Number of Rooms / Cottages *'}
                    </label>
                    <input
                      id="rooms-tents"
                      type="number"
                      min={1}
                      max={20}
                      value={roomsOrTents}
                      onChange={(e) => setRoomsOrTents(Math.max(1, Number(e.target.value)))}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                    />
                    {fieldErrors.roomsOrTents && <p className="mt-1 text-xs text-red-600">{fieldErrors.roomsOrTents}</p>}
                  </div>
                )}

                {typeConfig.mode === 'event' && (
                  <div>
                    <label htmlFor="event-guests" className="block text-xs font-semibold mb-1.5">
                      Estimated Total Event Guests *
                    </label>
                    <input
                      id="event-guests"
                      type="number"
                      min={10}
                      max={500}
                      value={eventGuests}
                      onChange={(e) => setEventGuests(Math.max(10, Number(e.target.value)))}
                      className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                    />
                    {fieldErrors.eventGuests && <p className="mt-1 text-xs text-red-600">{fieldErrors.eventGuests}</p>}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 4: Additional Experiences */}
          {step === 4 && (
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                Step 4: Select Additional Experiences
              </h2>
              <p className="mt-1 text-sm text-[#252B25]/70 dark:text-[#F4EDE0]/70">
                Enhance your visit with guided agricultural tours, farm-to-table meals, and acoustic evenings.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ADDON_EXPERIENCES.map((addon) => {
                  const active = addonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-4 rounded-xl text-left border flex items-start justify-between gap-3 transition-colors ${
                        active
                          ? 'bg-[#183D2B] text-[#F7F2E8] border-[#183D2B] dark:bg-[#D4AF67] dark:text-[#183D2B] dark:border-[#D4AF67]'
                          : 'bg-[#F7F2E8]/55 dark:bg-[#14291E] border-[#183D2B]/12 dark:border-[#F7F2E8]/12 hover:border-[#789461]'
                      }`}
                    >
                      <div>
                        <p className="font-semibold text-sm">{addon.label}</p>
                        <p className={`text-xs mt-0.5 font-mono-num ${active ? 'opacity-90' : 'opacity-70'}`}>
                          Sample ₹{addon.price.toLocaleString('en-IN')}{' '}
                          {addon.unit === 'per_person' ? '/ guest' : 'flat'}
                        </p>
                      </div>
                      <span
                        className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 mt-0.5 ${
                          active ? 'border-current' : 'border-current/30'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: Summary & Submit */}
          {step === 5 && (
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                Step 5: Review Demo Booking Summary
              </h2>

              <div className="mt-5 p-4 rounded-xl bg-[#EFE8DA] dark:bg-[#14291E] border border-[#D4AF67]/40 flex items-start gap-3 text-xs">
                <Info className="w-4 h-4 text-[#C49A6C] shrink-0 mt-0.5" />
                <p>
                  <strong>Demo Booking Request Notice:</strong> No real payment or card information is collected. Availability is simulated and all prices are sample estimates calculated on the server.
                </p>
              </div>

              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-[#F7F2E8]/60 dark:bg-[#14291E]">
                  <dt className="text-xs text-[#252B25]/60 dark:text-[#F4EDE0]/60">Booking Type</dt>
                  <dd className="font-semibold mt-0.5">{typeConfig.label}</dd>
                </div>
                <div className="p-4 rounded-xl bg-[#F7F2E8]/60 dark:bg-[#14291E]">
                  <dt className="text-xs text-[#252B25]/60 dark:text-[#F4EDE0]/60">Accommodation / Venue</dt>
                  <dd className="font-semibold mt-0.5">{selectedAcc?.name || typeConfig.label}</dd>
                </div>
                <div className="p-4 rounded-xl bg-[#F7F2E8]/60 dark:bg-[#14291E]">
                  <dt className="text-xs text-[#252B25]/60 dark:text-[#F4EDE0]/60">Dates</dt>
                  <dd className="font-mono-num font-semibold mt-0.5">
                    {isOvernight ? `${checkIn} → ${checkOut} (${breakdown.nights} night(s))` : `${eventDate} · ${preferredTime} (${eventDurationHours}h)`}
                  </dd>
                </div>
                <div className="p-4 rounded-xl bg-[#F7F2E8]/60 dark:bg-[#14291E]">
                  <dt className="text-xs text-[#252B25]/60 dark:text-[#F4EDE0]/60">Guests</dt>
                  <dd className="font-semibold mt-0.5">
                    {adults} Adult(s), {children} Child(ren)
                    {isOvernight ? ` · ${roomsOrTents} Unit(s)` : typeConfig.mode === 'event' ? ` · ${eventGuests} Est. Event Guests` : ''}
                  </dd>
                </div>
              </dl>

              <div className="mt-5">
                <label htmlFor="special-requests" className="block text-xs font-semibold mb-1.5">
                  Special Requests, Dietary Notes or Allergies (Optional)
                </label>
                <textarea
                  id="special-requests"
                  rows={3}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Jain meal preferences, senior-friendly room, floral theme ideas..."
                  className="w-full px-4 py-3 text-sm rounded-lg border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 bg-transparent"
                />
              </div>

              {submitError && (
                <p role="alert" className="mt-4 p-3.5 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 text-sm">
                  {submitError}
                </p>
              )}

              {!user ? (
                <div className="mt-6 p-5 rounded-xl bg-[#183D2B] text-[#F7F2E8] space-y-3">
                  <p className="font-display text-2xl font-semibold">Sign In to Save Your Demo Booking</p>
                  <p className="text-xs text-[#F7F2E8]/80">
                    Your selections are ready. Use One-Click Demo Customer Login to submit immediately, or sign in with your own account.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={quickDemoLoginAndSubmit}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#D4AF67] text-[#183D2B] text-sm font-semibold hover:bg-[#e1be79]"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{submitting ? 'Submitting...' : 'Demo Guest Login & Submit Booking'}</span>
                    </button>
                    <Link
                      to="/login"
                      state={{ from: '/book' }}
                      className="px-5 py-2.5 rounded-md border border-[#F7F2E8]/40 text-sm font-semibold"
                    >
                      Sign In / Register
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="mt-6">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={submitBookingNow}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60"
                  >
                    {submitting ? 'Saving Demo Booking Request...' : 'Submit Demo Booking Request'}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STEP 6: Confirmation */}
          {step === 6 && confirmed && (
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-9 h-9 text-[#789461] dark:text-[#D4AF67] shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#789461] dark:text-[#D4AF67]">
                    Demo Booking Request Confirmed
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#183D2B] dark:text-[#F7F2E8]">
                    Thank You for Choosing JAYGIT Farm House
                  </h2>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-[#EFE8DA] dark:bg-[#14291E] border border-[#D4AF67]/40 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#183D2B]/10 dark:border-[#F7F2E8]/10">
                  <span className="text-xs uppercase tracking-wider opacity-75">Booking Reference Number</span>
                  <span className="font-mono-num text-lg font-bold text-[#183D2B] dark:text-[#D4AF67]" data-testid="booking-reference">
                    {confirmed.referenceCode}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <p><strong>Experience:</strong> {confirmed.bookingLabel}</p>
                  <p><strong>Category:</strong> {confirmed.accommodationName}</p>
                  <p>
                    <strong>Dates:</strong>{' '}
                    {confirmed.checkIn ? `${confirmed.checkIn} to ${confirmed.checkOut}` : `${confirmed.eventDate} (${confirmed.preferredTime})`}
                  </p>
                  <p><strong>Status:</strong> {confirmed.status} (Demo Request)</p>
                  <p className="sm:col-span-2">
                    <strong>Estimated Sample Charge:</strong>{' '}
                    <span className="font-mono-num font-semibold">₹{confirmed.estimatedPrice.toLocaleString('en-IN')}</span> (No payment taken)
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 no-print">
                <Link
                  to="/dashboard?tab=bookings"
                  className="px-6 py-3 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-sm font-semibold"
                >
                  View My Bookings
                </Link>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#183D2B]/25 dark:border-[#F7F2E8]/25 text-sm font-semibold"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Summary</span>
                </button>
              </div>
            </div>
          )}

          {/* Wizard Navigation Buttons */}
          {step < 6 && (
            <div className="mt-8 pt-6 border-t border-[#183D2B]/10 dark:border-[#F7F2E8]/10 flex items-center justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md border border-[#183D2B]/20 dark:border-[#F7F2E8]/20 text-sm font-semibold"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <span />
              )}

              {step < 5 && (
                <button
                  type="button"
                  onClick={goToNext}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-md bg-[#183D2B] text-[#F7F2E8] dark:bg-[#D4AF67] dark:text-[#183D2B] text-sm font-semibold hover:opacity-90"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Live Sample Price Breakdown Sidebar */}
        <aside className="lg:col-span-4 rounded-2xl bg-[#183D2B] text-[#F7F2E8] p-6 sm:p-7 sticky top-24">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D4AF67]">
            <Calendar className="w-4 h-4" />
            <span>Sample Estimate</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-semibold">{selectedAcc?.name || typeConfig.label}</h3>
          <p className="mt-1 text-xs text-[#F7F2E8]/75">{breakdown.baseLabel}</p>

          <div className="mt-5 pt-4 border-t border-[#F7F2E8]/15 space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#F7F2E8]/80">Base sample charge</span>
              <span className="font-mono-num">₹{breakdown.baseAmount.toLocaleString('en-IN')}</span>
            </div>
            {breakdown.addonItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-xs text-[#F7F2E8]/80">
                <span>+ {item.label}</span>
                <span className="font-mono-num">₹{item.amount.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-[#F7F2E8]/20 flex items-baseline justify-between">
            <span className="text-xs uppercase tracking-wider text-[#D4AF67]">Estimated Total</span>
            <span className="font-mono-num text-2xl font-semibold text-[#D4AF67]">
              ₹{breakdown.totalEstimated.toLocaleString('en-IN')}
            </span>
          </div>

          <p className="mt-4 text-[11px] leading-relaxed text-[#F7F2E8]/65">
            Sample tariff estimate only. Final authoritative price is validated on the server upon submission; no online payment is requested.
          </p>
        </aside>
      </div>
    </div>
  );
}
