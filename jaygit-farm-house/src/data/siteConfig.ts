export const DEMO_IMAGES = {
  fieldsSunrise: '/src/assets/images/hero_fields_sunrise_1797157235044.jpg',
  cottageStay: '/src/assets/images/farmhouse_cottage_stay_1797157234932.jpg',
  lakesideCamping: '/src/assets/images/lakeside_camping_night_1797157235347.jpg',
  farmThali: '/src/assets/images/farm_to_table_thali_1797157238009.jpg',
  weddingLawn: '/src/assets/images/garden_wedding_lawn_1797157237261.jpg',
  organicSpices: '/src/assets/images/organic_spices_orchard_1797157237252.jpg',
} as const;

export const SITE_INFO = {
  brandName: 'JAYGIT Farm House',
  tagline: 'Reconnect with Nature. Rediscover Life.',
  footerTagline: 'Rooted in Nature. Growing Memories.',
  sampleLocation: 'Countryside, Maharashtra, India (Demonstration Location)',
  sampleEmail: 'contact@jaygit.example',
  samplePhone: '+91 XXXXX XXXXX',
  sampleHours: '8:00 AM – 8:00 PM (Demonstration Reception Hours)',
  demoDisclaimer:
    'Illustrative demonstration site: photography, sample tariffs, capacities, schedules, and contact details are placeholder data until official JAYGIT Farm House details are finalized.',
} as const;

export interface HeroSlide {
  id: string;
  caption: string;
  subtitle: string;
  image: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'sunrise-fields',
    caption: 'Sunrise Over Terraced Crop Fields',
    subtitle: 'Golden morning mist drifting across verdant Maharashtra farmlands.',
    image: DEMO_IMAGES.fieldsSunrise,
    alt: 'Golden sunrise over terraced green agricultural fields and countryside farmhouse',
  },
  {
    id: 'farmhouse-stay',
    caption: 'Countryside Farmhouse Accommodation',
    subtitle: 'Handcrafted stone and teakwood cottages framed by mango canopies.',
    image: DEMO_IMAGES.cottageStay,
    alt: 'Rustic stone and wooden farmhouse cottage surrounded by mango trees and gardens',
  },
  {
    id: 'lakeside-camping',
    caption: 'Lakeside Camping Under the Stars',
    subtitle: 'Warm campfire circles and canvas tents beside tranquil waters.',
    image: DEMO_IMAGES.lakesideCamping,
    alt: 'Canvas glamping tents beside a calm countryside reservoir with a glowing campfire',
  },
  {
    id: 'mango-gardens',
    caption: 'Mango Orchards & Artisan Spice Craft',
    subtitle: 'Seasonal orchard walks and sun-dried traditional farm spices.',
    image: DEMO_IMAGES.organicSpices,
    alt: 'Fresh ripe mangoes in a wicker basket alongside wooden bowls of traditional Indian spices',
  },
  {
    id: 'musical-evenings',
    caption: 'Acoustic Musical Evenings',
    subtitle: 'Unplugged guitar melodies beneath warm veranda lanterns and clear skies.',
    image: DEMO_IMAGES.lakesideCamping,
    alt: 'Acoustic guitar and wooden chairs beside a warm evening campfire near canvas tents',
  },
  {
    id: 'garden-weddings',
    caption: 'Garden Weddings & Celebrations',
    subtitle: 'Floral arches, fairy-lit orchard lawns, and warm rural hospitality.',
    image: DEMO_IMAGES.weddingLawn,
    alt: 'Outdoor garden wedding lawn decorated with marigold and jasmine floral arches at twilight',
  },
];

export interface FarmMapZone {
  id: string;
  name: string;
  shortLabel: string;
  x: number;
  y: number;
  zoneType: 'welcome' | 'stay' | 'farm' | 'water' | 'dining' | 'events';
  description: string;
  activities: string[];
  image: string;
  route: string;
}

export const FARM_MAP_ZONES: FarmMapZone[] = [
  {
    id: 'entrance',
    name: 'Main Entrance Gate',
    shortLabel: 'Entrance',
    x: 11,
    y: 78,
    zoneType: 'welcome',
    description: 'Tree-lined gravel avenue welcoming guests into the calm rhythm of the countryside.',
    activities: ['Guest welcome drink', 'Parking zone', 'Guided orientation map'],
    image: DEMO_IMAGES.fieldsSunrise,
    route: '/about',
  },
  {
    id: 'reception',
    name: 'Reception Veranda',
    shortLabel: 'Reception',
    x: 24,
    y: 67,
    zoneType: 'welcome',
    description: 'Shaded wooden veranda for warm check-ins, tour scheduling, and fresh seasonal refreshments.',
    activities: ['Demo booking desk', 'Farm tour briefing', 'Artisan spice corner'],
    image: DEMO_IMAGES.cottageStay,
    route: '/contact',
  },
  {
    id: 'accommodation',
    name: 'Farmhouse Accommodation',
    shortLabel: 'Cottages',
    x: 34,
    y: 44,
    zoneType: 'stay',
    description: 'Classic Farmhouse Rooms, Premium Nature Cottages, and Family Suites tucked into flowering gardens.',
    activities: ['Overnight stays', 'Morning tea on verandas', 'Quiet reading alcoves'],
    image: DEMO_IMAGES.cottageStay,
    route: '/stay',
  },
  {
    id: 'camping',
    name: 'Lakeside Camping Zone',
    shortLabel: 'Camping',
    x: 78,
    y: 33,
    zoneType: 'stay',
    description: 'Breezy meadow of canvas glamping tents overlooking the calm countryside water reservoir.',
    activities: ['Canvas tent stays', 'Stargazing lawn', 'Morning mist views'],
    image: DEMO_IMAGES.lakesideCamping,
    route: '/stay',
  },
  {
    id: 'mango-orchard',
    name: 'Mango Orchard',
    shortLabel: 'Mango Grove',
    x: 52,
    y: 24,
    zoneType: 'farm',
    description: 'Fragrant rows of mature mango trees offering cool afternoon shade and seasonal orchard walks.',
    activities: ['Guided orchard walks', 'Seasonal fruit tasting', 'Birdwatching'],
    image: DEMO_IMAGES.organicSpices,
    route: '/agriculture',
  },
  {
    id: 'crop-fields',
    name: 'Terraced Crop Fields',
    shortLabel: 'Crop Fields',
    x: 26,
    y: 23,
    zoneType: 'farm',
    description: 'Living agricultural demonstration plots showcasing soil care, seasonal grains, and drip irrigation.',
    activities: ['Crop lifecycle tour', 'Seed & soil observation', 'Photography'],
    image: DEMO_IMAGES.fieldsSunrise,
    route: '/agriculture',
  },
  {
    id: 'reservoir',
    name: 'Water Reservoirs',
    shortLabel: 'Reservoir',
    x: 72,
    y: 52,
    zoneType: 'water',
    description: 'Peaceful farm pond and rainwater conservation system supporting sustainable irrigation across the land.',
    activities: ['Safe guided reservoir walk', 'Irrigation education', 'Sunset reflections'],
    image: DEMO_IMAGES.lakesideCamping,
    route: '/agriculture',
  },
  {
    id: 'dairy-farm',
    name: 'Dairy Farm',
    shortLabel: 'Dairy Farm',
    x: 15,
    y: 43,
    zoneType: 'farm',
    description: 'Clean, airy cattle shelter demonstrating ethical cattle care, natural fodder, and traditional dairy work.',
    activities: ['Supervised dairy visit', 'Cattle care learning', 'Traditional fodder demo'],
    image: DEMO_IMAGES.fieldsSunrise,
    route: '/agriculture',
  },
  {
    id: 'spice-unit',
    name: 'Spice Manufacturing Unit',
    shortLabel: 'Spice Craft',
    x: 45,
    y: 62,
    zoneType: 'farm',
    description: 'Small-batch sun-drying yard and spice grinding workshop celebrating traditional Maharashtrian flavours.',
    activities: ['Sun-drying yard tour', 'Spice grinding demo', 'Product catalog showcase'],
    image: DEMO_IMAGES.organicSpices,
    route: '/products',
  },
  {
    id: 'restaurant',
    name: 'Farm-to-Table Pavilion',
    shortLabel: 'Dining',
    x: 52,
    y: 48,
    zoneType: 'dining',
    description: 'Open-air timber dining pavilion serving wholesome Maharashtrian thalis, millet bhakri, and warm masala chai.',
    activities: ['Traditional breakfast', 'Vegetarian farm thali', 'Evening snacks'],
    image: DEMO_IMAGES.farmThali,
    route: '/dining',
  },
  {
    id: 'garden',
    name: 'Botanical & Leisure Garden',
    shortLabel: 'Garden',
    x: 61,
    y: 72,
    zoneType: 'welcome',
    description: 'Landscaped floral pathways, stone benches, and herbal borders crafted for unhurried strolls.',
    activities: ['Morning walks', 'Family picnic corners', 'Herb identification'],
    image: DEMO_IMAGES.cottageStay,
    route: '/gallery',
  },
  {
    id: 'wedding-lawn',
    name: 'Celebration & Wedding Lawn',
    shortLabel: 'Wedding Lawn',
    x: 84,
    y: 71,
    zoneType: 'events',
    description: 'Expansive open-air lawn surrounded by mature trees for weddings, birthdays, and family milestones.',
    activities: ['Garden weddings', 'Anniversary dinners', 'Corporate retreats'],
    image: DEMO_IMAGES.weddingLawn,
    route: '/events',
  },
  {
    id: 'musical-area',
    name: 'Musical Evening & Campfire Circle',
    shortLabel: 'Music Circle',
    x: 87,
    y: 48,
    zoneType: 'events',
    description: 'Warm stone firepit amphitheatre beside the reservoir for acoustic guitar sessions and stargazing.',
    activities: ['Acoustic guitar evenings', 'Campfire stories', 'Stargazing'],
    image: DEMO_IMAGES.lakesideCamping,
    route: '/book?type=camping',
  },
];

export const CROP_LIFECYCLE_STAGES = [
  {
    step: '01',
    title: 'Soil Preparation',
    subtitle: 'Nourishing Living Earth',
    summary:
      'Before a single seed is placed, soil is aerated, enriched with farmyard compost, and leveled along gentle contour terraces to retain precious monsoon moisture.',
    highlights: ['Organic matter & compost enrichment', 'Contour terracing to reduce erosion', 'Natural soil health testing'],
  },
  {
    step: '02',
    title: 'Sowing & Seed Selection',
    subtitle: 'Choosing Resilient Varieties',
    summary:
      'Locally adapted seeds suited to Maharashtra’s climate are carefully chosen and sown at balanced spacing to encourage strong roots and natural airflow.',
    highlights: ['Regionally resilient seed varieties', 'Optimal depth and row spacing', 'Seasonal calendar alignment'],
  },
  {
    step: '03',
    title: 'Irrigation & Water Care',
    subtitle: 'Every Drop Conserved',
    summary:
      'Water stored in farm reservoirs is guided thoughtfully through drip lines and shaded channels, minimizing evaporation and supporting healthy root zones.',
    highlights: ['Rainwater harvesting ponds', 'Drip & micro-irrigation efficiency', 'Mulching to hold soil moisture'],
  },
  {
    step: '04',
    title: 'Crop Growth & Care',
    subtitle: 'Observation & Natural Balance',
    summary:
      'Daily field walks monitor foliage vitality, encourage beneficial pollinators, and apply gentle traditional crop-care methods without harsh shortcuts.',
    highlights: ['Natural companion planting', 'Pollinator-friendly flowering borders', 'Regular guided field checks'],
  },
  {
    step: '05',
    title: 'Harvesting',
    subtitle: 'Picked at Peak Maturity',
    summary:
      'Seasonal vegetables, grains, spices, and mangoes are hand-harvested at dawn when flavours, aromas, and natural moisture are at their peak.',
    highlights: ['Gentle hand-picking techniques', 'Early-morning harvest freshness', 'Zero-rush sorting by maturity'],
  },
  {
    step: '06',
    title: 'Processing & Preservation',
    subtitle: 'From Field to Pantry',
    summary:
      'Harvested turmeric, chillies, and grains are cleaned, sun-dried on elevated yards, stone-ground in small batches, and sealed to preserve authentic taste.',
    highlights: ['Hygienic cleaning & grading', 'Natural solar drying yards', 'Small-batch grinding & packaging'],
  },
];

export const AGRICULTURE_CONCEPTS = [
  { title: 'Soil Preparation', desc: 'Compost blending, aeration, and natural humus building for healthy seasonal beds.' },
  { title: 'Seed Selection', desc: 'Understanding germination strength, local climate adaptation, and seasonal timing.' },
  { title: 'Sowing Practices', desc: 'Line sowing, nursery saplings, and spacing techniques for thriving yields.' },
  { title: 'Irrigation Systems', desc: 'Balancing drip lines, gravity channels, and reservoir scheduling across seasons.' },
  { title: 'Crop Growth Monitoring', desc: 'Observing leaf health, natural shade, and weather rhythms throughout the season.' },
  { title: 'Harvesting Craft', desc: 'Recognizing peak ripeness for grains, garden greens, spices, and orchard fruit.' },
  { title: 'Agricultural Processing', desc: 'Cleaning, curing, drying, and milling produce cleanly at the farm gate.' },
  { title: 'Organic Farming Practices', desc: 'Composting, crop rotation, mulching, and biological soil stewardship.' },
  { title: 'Water Conservation', desc: 'Farm ponds, bunding, and rainwater recharge protecting rural groundwater.' },
  { title: 'Sustainable Agriculture', desc: 'Integrating trees, livestock, and seasonal crops into one balanced rural ecosystem.' },
  { title: 'Dairy Farming', desc: 'Respectful cattle care, clean shelters, balanced green fodder, and daily farm routines.' },
  { title: 'Spice Production', desc: 'Traditional sun-drying and cool-grinding techniques for fragrant regional masalas.' },
];

export const DINING_MENU = [
  {
    category: 'Traditional Maharashtrian Breakfast',
    items: [
      { name: 'Kanda Poha with Fresh Coriander & Peanuts', desc: 'Flattened rice tempered with mustard seeds, curry leaves, turmeric, and lime.', note: 'Vegetarian · Contains peanuts' },
      { name: 'Thalipeeth with White Butter & Curd', desc: 'Savory multi-grain flatbread cooked crisp on an iron griddle.', note: 'Vegetarian · Contains dairy & millet' },
      { name: 'Sabudana Khichdi', desc: 'Lightly spiced tapioca pearls sautéed with roasted peanuts and cumin.', note: 'Vegetarian · Gluten-free option' },
    ],
  },
  {
    category: 'Vegetarian Thali',
    items: [
      { name: 'JAYGIT Countryside Brass Thali (Sample)', desc: 'Two seasonal vegetable sabzis, pithla, varan-bhat, jowar & bajra bhakri, thecha, fresh curd, papad, and sweet.', note: 'Vegetarian · Customizable spice level' },
      { name: 'Festive Puran Poli Thali (Pre-Order Sample)', desc: 'Classic jaggery-lentil stuffed flatbread served with katachi amti, warm ghee, and seasonal accompaniments.', note: 'Vegetarian · Contains wheat & dairy' },
    ],
  },
  {
    category: 'Traditional Indian Meals',
    items: [
      { name: 'Dal Tadka & Jeera Rice', desc: 'Slow-simmered yellow lentils finished with garlic, cumin, and farm-ground turmeric.', note: 'Vegetarian · Mild spice' },
      { name: 'Bharli Vangi (Stuffed Baby Eggplant)', desc: 'Tender brinjals simmered in roasted peanut, coconut, and regional goda masala gravy.', note: 'Vegetarian · Contains peanuts & sesame' },
    ],
  },
  {
    category: 'Seasonal Farm Vegetables',
    items: [
      { name: 'Methi & Besan Zunka', desc: 'Rustic stir-fried fenugreek greens and spiced gram flour paired with warm bhakri.', note: 'Vegetarian · Vegan-friendly on request' },
      { name: 'Seasonal Gourd & Leafy Green Stir-Fry', desc: 'Daily rotating preparation inspired by seasonal produce available locally.', note: 'Vegetarian · Lightly spiced' },
    ],
  },
  {
    category: 'Fresh Dairy Products',
    items: [
      { name: 'Chilled Spiced Mattha (Buttermilk)', desc: 'Hand-churned curd blended with roasted cumin, ginger, and fresh coriander.', note: 'Contains dairy' },
      { name: 'Warm Farm Milk & Saffron Kesari Glass', desc: 'Slow-simmered evening milk infused with cardamom and nutmeg.', note: 'Contains dairy & tree nuts' },
    ],
  },
  {
    category: 'Organic Spice-Inspired Dishes',
    items: [
      { name: 'Turmeric & Pepper Rasam Broth', desc: 'Warm, soothing lentil broth featuring our small-batch cured turmeric.', note: 'Vegetarian · Gluten-free' },
      { name: 'Kala Masala Mixed Vegetable Curry', desc: 'Aromatic dark spice blend prepared in our demonstration spice workshop.', note: 'Vegetarian · Medium spice' },
    ],
  },
  {
    category: 'Evening Snacks',
    items: [
      { name: 'Crisp Kanda Bhaji & Green Chilli', desc: 'Golden gram-flour onion fritters served hot during twilight breezes.', note: 'Vegetarian' },
      { name: 'Roasted Corn on the Cob (Bhutta)', desc: 'Char-kissed sweet corn rubbed with lime, rock salt, and mild chilli.', note: 'Vegetarian · Gluten-free' },
    ],
  },
  {
    category: 'Tea & Refreshments',
    items: [
      { name: 'Lemongrass & Ginger Masala Chai', desc: 'Freshly plucked garden lemongrass brewed with Assam tea leaves and cardamom.', note: 'Contains dairy (black tea available)' },
      { name: 'Seasonal Kokum & Mint Cooler', desc: 'Refreshing coastal-inspired kokum sharbat with roasted cumin.', note: 'Vegan · Caffeine-free' },
    ],
  },
  {
    category: 'Special Dinner Experiences',
    items: [
      { name: 'Campfire Lakeside Dinner Spread (Sample)', desc: 'Lantern-lit outdoor dining beside the reservoir with slow-cooked rural specialties.', note: 'Advance booking recommended' },
      { name: 'Private Orchard Family Table', desc: 'Curated multi-course countryside dinner served under mango canopies.', note: 'Customizable dietary preferences' },
    ],
  },
];

export const SPICE_WORKFLOW_STAGES = [
  { step: '01', title: 'Cultivation', detail: 'Grown in sun-warmed countryside plots with compost-rich soil care.' },
  { step: '02', title: 'Harvesting', detail: 'Hand-harvested at full maturity when essential oils peak.' },
  { step: '03', title: 'Cleaning', detail: 'Carefully washed, winnowed, and hand-sorted to remove impurities.' },
  { step: '04', title: 'Drying', detail: 'Spread across elevated solar drying yards for natural curing.' },
  { step: '05', title: 'Grinding', detail: 'Slow, cool-temperature grinding preserves deep aroma and natural colour.' },
  { step: '06', title: 'Packaging', detail: 'Sealed in small demonstration batches to retain countryside freshness.' },
];

export const EVENING_CALENDAR = [
  {
    day: 'Every Friday · 7:00 PM',
    title: 'Acoustic Guitar & Campfire Circle',
    location: 'Lakeside Firepit',
    description: 'Unplugged indie, classic Hindi, and Marathi folk melodies beside crackling embers.',
  },
  {
    day: 'Every Saturday · 7:30 PM',
    title: 'Lantern Dinner & Stargazing Session',
    location: 'Water Reservoir Lawn',
    description: 'Open-air Maharashtrian dinner followed by quiet constellation spotting away from city glare.',
  },
  {
    day: 'Every Sunday · 6:00 PM',
    title: 'Countryside Chai & Sunset Folk Stories',
    location: 'Garden Pavilion',
    description: 'Family-friendly evening tea, bhaji counter, and acoustic percussion.',
  },
  {
    day: 'Seasonal Full-Moon Evenings',
    title: 'Harvest Moon Musical Gathering',
    location: 'Wedding & Amphitheatre Lawn',
    description: 'Curated festive acoustic performances under moonlit mango orchards (demonstration schedule).',
  },
];

export const SEASONAL_EXPERIENCES = [
  {
    season: 'Summer · March to May',
    title: 'Mango Orchard Harvest',
    description: 'Walk through fragrant golden canopies, learn natural hay ripening, and cool off with kokum and raw mango panha.',
    image: DEMO_IMAGES.organicSpices,
  },
  {
    season: 'Monsoon · June to September',
    title: 'Emerald Fields & Reservoir Mist',
    description: 'Watch rainwater fill the terraced ponds, experience sowing season, and sip ginger masala chai on stone verandas.',
    image: DEMO_IMAGES.fieldsSunrise,
  },
  {
    season: 'Winter · November to February',
    title: 'Lakeside Camping & Acoustic Nights',
    description: 'Crisp starry evenings around stone campfires, unplugged guitar sessions, and warm millet bhakri dinners.',
    image: DEMO_IMAGES.lakesideCamping,
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Are the prices, rooms, and schedules shown here live bookings?',
    a: 'No. This is the JAYGIT Farm House interactive demonstration website. All bookings submitted here are saved as demonstration booking requests without collecting payment or card details, and all tariffs/capacities are sample figures.',
  },
  {
    q: 'What types of accommodation are available in the demonstration?',
    a: 'You can explore Classic Farmhouse Rooms, Premium Nature Cottages, Family Farm Stays, Garden View Rooms, Lakeside Camping Tents, and Group Camping Experiences.',
  },
  {
    q: 'Are the agricultural activities safe for children and school groups?',
    a: 'Yes. All farm tours, dairy visits, orchard walks, and reservoir viewpoints are guided and supervised. Visitors never operate hazardous machinery or enter restricted zones.',
  },
  {
    q: 'What food options are served at the farm pavilion?',
    a: 'Our sample menu highlights traditional Maharashtrian vegetarian breakfasts, brass thalis, seasonal farm vegetables, dairy items, and evening snacks. Dietary and allergy preferences can be noted in your booking request.',
  },
  {
    q: 'Can we host weddings, birthdays, or corporate retreats?',
    a: 'Yes. Our Events & Weddings page showcases sample outdoor lawn celebrations, customizable floral decor, farm-to-table catering, and overnight cottage blocks. Actual venue capacities will be confirmed upon site visit.',
  },
  {
    q: 'How can I explore the customer dashboard without creating an account?',
    a: 'On the Login page, click "One-Click Demo Customer Login" to explore a restricted sample guest account with pre-seeded bookings, recommendations, and printable summaries.',
  },
];

export const DEMO_TESTIMONIALS = [
  {
    name: 'Priya & Rohan Deshmukh',
    context: 'Fictional Sample Guest Review · Weekend Cottage Stay',
    quote:
      'Waking up to misty green terraces and bird song felt worlds away from city traffic. The evening guitar session beside the campfire was our family’s favorite memory.',
  },
  {
    name: 'Prof. S. Joshi',
    context: 'Fictional Sample Review · College Agro-Education Visit',
    quote:
      'Students saw soil preparation, drip irrigation, and small-batch spice drying firsthand in a well-guided, peaceful countryside environment.',
  },
  {
    name: 'Neha Patwardhan',
    context: 'Fictional Sample Review · Family Reunion Picnic',
    quote:
      'Three generations of our family relaxed comfortably—grandparents enjoyed the shaded garden verandas while the children loved the dairy farm and mango orchard.',
  },
];
