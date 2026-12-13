export type BookingTypeId =
  | 'farmhouse_stay'
  | 'hotel_accommodation'
  | 'camping'
  | 'wedding'
  | 'birthday_party'
  | 'corporate_event'
  | 'family_gathering'
  | 'educational_visit'
  | 'day_picnic'
  | 'custom_event';

export type BookingMode = 'stay' | 'camping' | 'event' | 'day';

export interface BookingTypeConfig {
  id: BookingTypeId;
  label: string;
  mode: BookingMode;
  baseRate: number;
  rateUnit: 'night' | 'person' | 'event';
  description: string;
}

export interface AddonExperienceConfig {
  id: string;
  label: string;
  price: number;
  unit: 'per_person' | 'flat';
  category: 'farm' | 'dining' | 'evening' | 'event';
}

export interface BookingPricingInput {
  bookingType: BookingTypeId;
  accommodationRate?: number;
  accommodationUnit?: 'night' | 'person';
  checkIn?: string;
  checkOut?: string;
  eventDate?: string;
  preferredTime?: string;
  eventDurationHours?: number;
  adults: number;
  children: number;
  roomsOrTents: number;
  eventGuests: number;
  addonIds: string[];
}

export interface BookingPriceBreakdown {
  nights: number;
  baseAmount: number;
  addonsAmount: number;
  totalEstimated: number;
  baseLabel: string;
  addonItems: Array<{ id: string; label: string; amount: number }>;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export const BOOKING_TYPES: BookingTypeConfig[] = [
  {
    id: 'farmhouse_stay',
    label: 'Farmhouse Stay',
    mode: 'stay',
    baseRate: 2499,
    rateUnit: 'night',
    description: 'Peaceful overnight countryside rooms and nature cottages.',
  },
  {
    id: 'hotel_accommodation',
    label: 'Hotel Accommodation',
    mode: 'stay',
    baseRate: 3999,
    rateUnit: 'night',
    description: 'Premium cottage suites with garden verandas and modern comfort.',
  },
  {
    id: 'camping',
    label: 'Lakeside Camping',
    mode: 'camping',
    baseRate: 1499,
    rateUnit: 'person',
    description: 'Canvas tents near the water reservoir with campfire ambiance.',
  },
  {
    id: 'wedding',
    label: 'Wedding & Marriage',
    mode: 'event',
    baseRate: 65000,
    rateUnit: 'event',
    description: 'Open-air garden wedding lawn with customizable floral setups.',
  },
  {
    id: 'birthday_party',
    label: 'Birthday Party',
    mode: 'event',
    baseRate: 12000,
    rateUnit: 'event',
    description: 'Joyful countryside lawn celebrations for family and friends.',
  },
  {
    id: 'corporate_event',
    label: 'Corporate Event',
    mode: 'event',
    baseRate: 24000,
    rateUnit: 'event',
    description: 'Offsite retreats, team activities, and farm-to-table dining.',
  },
  {
    id: 'family_gathering',
    label: 'Family Gathering',
    mode: 'event',
    baseRate: 15000,
    rateUnit: 'event',
    description: 'Private garden seating and traditional meals for reunions.',
  },
  {
    id: 'educational_visit',
    label: 'Educational Farm Visit',
    mode: 'day',
    baseRate: 599,
    rateUnit: 'person',
    description: 'Guided agricultural tours for schools, colleges, and groups.',
  },
  {
    id: 'day_picnic',
    label: 'Day Picnic',
    mode: 'day',
    baseRate: 899,
    rateUnit: 'person',
    description: 'Full-day access to gardens, orchard walks, and farm meals.',
  },
  {
    id: 'custom_event',
    label: 'Custom Event',
    mode: 'event',
    baseRate: 18000,
    rateUnit: 'event',
    description: 'Tailored celebrations, cultural evenings, or anniversary dinners.',
  },
];

export const ADDON_EXPERIENCES: AddonExperienceConfig[] = [
  { id: 'guided_farm_tour', label: 'Guided Farm Tour', price: 250, unit: 'per_person', category: 'farm' },
  { id: 'dairy_farm_visit', label: 'Dairy Farm Visit', price: 200, unit: 'per_person', category: 'farm' },
  { id: 'mango_garden_visit', label: 'Mango Garden Visit', price: 200, unit: 'per_person', category: 'farm' },
  { id: 'spice_tour', label: 'Spice Manufacturing Tour', price: 250, unit: 'per_person', category: 'farm' },
  { id: 'breakfast', label: 'Traditional Breakfast', price: 250, unit: 'per_person', category: 'dining' },
  { id: 'lunch', label: 'Maharashtrian Farm Lunch', price: 450, unit: 'per_person', category: 'dining' },
  { id: 'dinner', label: 'Farm-to-Table Dinner', price: 500, unit: 'per_person', category: 'dining' },
  { id: 'musical_evening', label: 'Acoustic Musical Evening', price: 1800, unit: 'flat', category: 'evening' },
  { id: 'campfire', label: 'Private Campfire Experience', price: 1200, unit: 'flat', category: 'evening' },
  { id: 'event_decoration', label: 'Custom Event Decoration', price: 8500, unit: 'flat', category: 'event' },
];

export function getBookingTypeConfig(id: BookingTypeId): BookingTypeConfig {
  return BOOKING_TYPES.find((item) => item.id === id) ?? BOOKING_TYPES[0];
}

export function calculateNights(checkIn?: string, checkOut?: string): number {
  if (!checkIn || !checkOut) return 1;
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function validateBookingInput(input: BookingPricingInput, todayIso?: string): ValidationResult {
  const errors: Record<string, string> = {};
  const config = getBookingTypeConfig(input.bookingType);
  const today = todayIso ?? new Date().toISOString().slice(0, 10);

  if (!BOOKING_TYPES.some((t) => t.id === input.bookingType)) {
    errors.bookingType = 'Please select a valid booking type.';
  }

  if (config.mode === 'stay' || config.mode === 'camping') {
    if (!input.checkIn) {
      errors.checkIn = 'Check-in date is required.';
    } else if (input.checkIn < today) {
      errors.checkIn = 'Check-in date cannot be in the past.';
    }

    if (!input.checkOut) {
      errors.checkOut = 'Check-out date is required.';
    } else if (input.checkIn && calculateNights(input.checkIn, input.checkOut) < 1) {
      errors.checkOut = 'Check-out date must be after check-in date.';
    } else if (input.checkIn && calculateNights(input.checkIn, input.checkOut) > 30) {
      errors.checkOut = 'Demo stays are limited to 30 nights.';
    }

    if (!Number.isInteger(input.roomsOrTents) || input.roomsOrTents < 1 || input.roomsOrTents > 20) {
      errors.roomsOrTents = 'Please choose between 1 and 20 rooms or tents.';
    }
  } else {
    if (!input.eventDate) {
      errors.eventDate = 'Event or visit date is required.';
    } else if (input.eventDate < today) {
      errors.eventDate = 'Selected date cannot be in the past.';
    }
    if (config.mode === 'event' && (!Number.isInteger(input.eventGuests) || input.eventGuests < 10 || input.eventGuests > 500)) {
      errors.eventGuests = 'Please enter between 10 and 500 estimated event guests.';
    }
  }

  if (!Number.isInteger(input.adults) || input.adults < 1 || input.adults > 200) {
    errors.adults = 'At least 1 adult guest is required.';
  }
  if (!Number.isInteger(input.children) || input.children < 0 || input.children > 200) {
    errors.children = 'Children count must be 0 or greater.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function calculateBookingPrice(input: BookingPricingInput): BookingPriceBreakdown {
  const config = getBookingTypeConfig(input.bookingType);
  const effectiveHeadcount =
    config.mode === 'event'
      ? Math.max(input.eventGuests || 0, input.adults + input.children)
      : Math.max(1, input.adults + Math.ceil((input.children || 0) * 0.5));

  const nights =
    config.mode === 'stay' || config.mode === 'camping'
      ? Math.max(1, calculateNights(input.checkIn, input.checkOut))
      : 1;

  const baseRate = input.accommodationRate ?? config.baseRate;
  const rateUnit = input.accommodationUnit ?? config.rateUnit;

  let baseAmount = 0;
  let baseLabel = '';

  if (config.mode === 'stay' && rateUnit === 'night') {
    const rooms = Math.max(1, input.roomsOrTents || 1);
    baseAmount = baseRate * rooms * nights;
    baseLabel = `₹${baseRate.toLocaleString('en-IN')} × ${rooms} room(s) × ${nights} night(s)`;
  } else if (config.mode === 'camping' || rateUnit === 'person') {
    const people = Math.max(1, input.adults + Math.ceil((input.children || 0) * 0.5));
    const multiplier = config.mode === 'camping' ? nights : 1;
    baseAmount = baseRate * people * multiplier;
    baseLabel =
      config.mode === 'camping'
        ? `₹${baseRate.toLocaleString('en-IN')} × ${people} guest eq. × ${nights} night(s)`
        : `₹${baseRate.toLocaleString('en-IN')} × ${people} guest eq.`;
  } else {
    const extraHours = Math.max(0, (input.eventDurationHours ?? 4) - 4);
    const guestFee = Math.max(0, effectiveHeadcount - 50) * 180;
    baseAmount = baseRate + extraHours * 2000 + guestFee;
    baseLabel = `${config.label} venue package (${effectiveHeadcount} est. guests)`;
  }

  const uniqueAddons = Array.from(new Set(input.addonIds));
  const addonItems = uniqueAddons
    .map((id) => ADDON_EXPERIENCES.find((item) => item.id === id))
    .filter((item): item is AddonExperienceConfig => Boolean(item))
    .map((addon) => {
      const amount = addon.unit === 'per_person' ? addon.price * effectiveHeadcount : addon.price;
      return { id: addon.id, label: addon.label, amount };
    });

  const addonsAmount = addonItems.reduce((sum, item) => sum + item.amount, 0);

  return {
    nights,
    baseAmount,
    addonsAmount,
    totalEstimated: baseAmount + addonsAmount,
    baseLabel,
    addonItems,
  };
}

export interface ItinerarySlot {
  time: string;
  title: string;
  description: string;
  tag: string;
}

export type InterestKey = 'agriculture' | 'orchard' | 'dairy' | 'spices' | 'dining' | 'camping' | 'music' | 'relaxation';

export function buildPerfectDayItinerary(selectedInterests: InterestKey[]): ItinerarySlot[] {
  const interests = new Set<InterestKey>(selectedInterests.length > 0 ? selectedInterests : ['agriculture', 'dairy', 'orchard', 'dining', 'music']);
  const schedule: ItinerarySlot[] = [
    {
      time: '8:00 AM',
      title: 'Welcome Countryside Breakfast',
      description: 'Begin your morning with poha, millet bhakri, fresh farm milk tea, and seasonal fruits in the shaded garden pavilion.',
      tag: 'Dining',
    },
  ];

  if (interests.has('agriculture')) {
    schedule.push({
      time: '9:00 AM',
      title: 'Guided Agricultural Farm Tour',
      description: 'Walk along terraced crop beds with our farm guides to observe soil preparation, drip irrigation, and seasonal crops.',
      tag: 'Agriculture',
    });
  } else {
    schedule.push({
      time: '9:30 AM',
      title: 'Morning Orchard & Reservoir Walk',
      description: 'A gentle guided stroll past landscaped gardens and the tranquil water reservoir in crisp morning light.',
      tag: 'Nature',
    });
  }

  if (interests.has('dairy')) {
    schedule.push({
      time: '11:00 AM',
      title: 'Dairy Farm Visit',
      description: 'Learn about humane cattle care, natural fodder practices, and traditional dairy routines with supervised farm hosts.',
      tag: 'Dairy',
    });
  } else if (interests.has('spices')) {
    schedule.push({
      time: '11:00 AM',
      title: 'Spice Craft & Drying Yard Tour',
      description: 'See how turmeric, chilli, and coriander are cleaned, sun-dried, stone-ground, and packed in small farm batches.',
      tag: 'Spices',
    });
  }

  schedule.push({
    time: '1:00 PM',
    title: 'Traditional Maharashtrian Farm Lunch',
    description: 'Savor a wholesome vegetarian thali featuring seasonal vegetables, hand-patted bhakri, dal, and homemade chutneys.',
    tag: 'Dining',
  });

  if (interests.has('orchard')) {
    schedule.push({
      time: '3:00 PM',
      title: 'Mango Garden Walk & Relaxation',
      description: 'Unwind under mature mango canopies, explore orchard care practices, and enjoy quiet afternoon photography.',
      tag: 'Orchard',
    });
  } else if (interests.has('spices')) {
    schedule.push({
      time: '3:00 PM',
      title: 'Artisan Spice Tasting & Workshop',
      description: 'Explore traditional Maharashtrian spice blends and traditional drying techniques with our spice workshop team.',
      tag: 'Spices',
    });
  } else {
    schedule.push({
      time: '3:30 PM',
      title: 'Garden Hammocks & Reservoir Pause',
      description: 'Relax with herbal infusions by the garden lawn or sketch the rolling countryside fields.',
      tag: 'Relaxation',
    });
  }

  schedule.push({
    time: '5:00 PM',
    title: 'Evening Tea & Countryside Snacks',
    description: 'Freshly brewed masala chai with crisp kanda bhaji and roasted farm corn as golden hour settles over the hills.',
    tag: 'Refreshments',
  });

  if (interests.has('music') || interests.has('camping')) {
    schedule.push({
      time: '7:00 PM',
      title: 'Acoustic Guitar, Campfire & Stargazing',
      description: 'Gather around the warm stone firepit beside the water reservoir for acoustic music, stories, and quiet stargazing.',
      tag: 'Evening',
    });
  } else {
    schedule.push({
      time: '7:30 PM',
      title: 'Lantern-Lit Garden Dinner',
      description: 'Close the evening with a calm, slow-paced dinner under warm veranda lanterns.',
      tag: 'Dining',
    });
  }

  return schedule;
}

export interface RecommendationItem {
  id: string;
  title: string;
  reason: string;
  bookingType: BookingTypeId;
}

export function getPersonalizedRecommendations(
  pastBookingTypes: BookingTypeId[]
): RecommendationItem[] {
  const seen = new Set(pastBookingTypes);
  const recs: RecommendationItem[] = [];

  if (!seen.has('camping')) {
    recs.push({
      id: 'rec-camping',
      title: 'Lakeside Camping & Acoustic Night',
      reason: seen.has('farmhouse_stay')
        ? 'Since you enjoy peaceful farmhouse stays, try an evening under the stars beside our reservoir.'
        : 'Popular countryside escape combining canvas tents, campfire warmth, and live acoustic guitar.',
      bookingType: 'camping',
    });
  }
  if (!seen.has('educational_visit')) {
    recs.push({
      id: 'rec-agro',
      title: 'Become a Farmer for a Day',
      reason: 'Hands-on supervised visit across crop terraces, dairy sheds, mango groves, and the spice unit.',
      bookingType: 'educational_visit',
    });
  }
  if (!seen.has('farmhouse_stay')) {
    recs.push({
      id: 'rec-stay',
      title: 'Premium Nature Cottage Weekend',
      reason: 'Wake to sunrise mist over terraced fields with traditional Maharashtrian breakfast included.',
      bookingType: 'farmhouse_stay',
    });
  }
  if (recs.length < 3) {
    recs.push({
      id: 'rec-family',
      title: 'Private Family Garden Gathering',
      reason: 'Host a relaxed afternoon reunion on the landscaped lawn with curated farm-to-table dining.',
      bookingType: 'family_gathering',
    });
  }
  return recs.slice(0, 3);
}
