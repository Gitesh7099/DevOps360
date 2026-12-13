import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';

const DEFAULT_DB_PATH = path.resolve(process.cwd(), 'data', 'jaygit.sqlite');
const dbPath = process.env.SQLITE_PATH ? path.resolve(process.env.SQLITE_PATH) : DEFAULT_DB_PATH;

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

export const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const ASSETS = {
  fields: '/src/assets/images/hero_fields_sunrise_1797157235044.jpg',
  cottage: '/src/assets/images/farmhouse_cottage_stay_1797157234932.jpg',
  camping: '/src/assets/images/lakeside_camping_night_1797157235347.jpg',
  thali: '/src/assets/images/farm_to_table_thali_1797157238009.jpg',
  wedding: '/src/assets/images/garden_wedding_lawn_1797157237261.jpg',
  spices: '/src/assets/images/organic_spices_orchard_1797157237252.jpg',
};

export function initializeDatabase(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      mobile TEXT NOT NULL DEFAULT '',
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'customer' CHECK(role IN ('customer', 'admin')),
      is_demo INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      token_hash TEXT NOT NULL UNIQUE,
      user_id INTEGER NOT NULL,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS accommodations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      short_description TEXT NOT NULL,
      full_description TEXT NOT NULL,
      capacity_label TEXT NOT NULL,
      max_guests INTEGER NOT NULL DEFAULT 2,
      sample_price INTEGER NOT NULL,
      price_unit TEXT NOT NULL DEFAULT 'night' CHECK(price_unit IN ('night', 'person')),
      amenities_json TEXT NOT NULL DEFAULT '[]',
      image_url TEXT NOT NULL,
      available_units INTEGER NOT NULL DEFAULT 4,
      is_available INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS event_packages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      booking_type TEXT NOT NULL,
      description TEXT NOT NULL,
      sample_capacity TEXT NOT NULL,
      sample_price INTEGER NOT NULL,
      facilities_json TEXT NOT NULL DEFAULT '[]',
      customizations_json TEXT NOT NULL DEFAULT '[]',
      image_url TEXT NOT NULL,
      is_available INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS experiences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      short_description TEXT NOT NULL,
      duration_label TEXT NOT NULL,
      sample_price INTEGER NOT NULL DEFAULT 0,
      image_url TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      sample_packaging TEXT NOT NULL,
      process_note TEXT NOT NULL,
      sample_price_label TEXT NOT NULL,
      image_url TEXT NOT NULL,
      is_available INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      caption TEXT NOT NULL,
      image_url TEXT NOT NULL,
      aspect TEXT NOT NULL DEFAULT 'landscape',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT NOT NULL UNIQUE,
      user_id INTEGER NOT NULL,
      booking_type TEXT NOT NULL,
      booking_label TEXT NOT NULL,
      accommodation_name TEXT,
      check_in TEXT,
      check_out TEXT,
      event_date TEXT,
      preferred_time TEXT,
      event_duration_hours INTEGER DEFAULT 4,
      adults INTEGER NOT NULL DEFAULT 2,
      children INTEGER NOT NULL DEFAULT 0,
      rooms_or_tents INTEGER NOT NULL DEFAULT 1,
      event_guests INTEGER NOT NULL DEFAULT 0,
      addons_json TEXT NOT NULL DEFAULT '[]',
      special_requests TEXT NOT NULL DEFAULT '',
      estimated_price INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending' CHECK(status IN ('Pending', 'Approved', 'Rejected', 'Cancelled', 'Completed')),
      is_demo_request INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS contact_inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      inquiry_type TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  seedDemoData();
}

function seedDemoData(): void {
  // 1. Seed restricted demo customer account
  const existingDemo = db
    .prepare('SELECT id FROM users WHERE email = ?')
    .get('demo.guest@jaygit.example') as { id: number } | undefined;

  let demoUserId: number;
  if (!existingDemo) {
    // Non-privileged demo customer account used strictly for one-click trial exploration
    const demoHash = bcrypt.hashSync('JaygitDemoGuest!2026', 10);
    const info = db
      .prepare(
        `INSERT INTO users (full_name, email, mobile, password_hash, role, is_demo)
         VALUES (?, ?, ?, ?, 'customer', 1)`
      )
      .run('Aarav Kulkarni', 'demo.guest@jaygit.example', '+91 90000 00001', demoHash);
    demoUserId = Number(info.lastInsertRowid);
  } else {
    demoUserId = existingDemo.id;
  }

  // 2. If ADMIN_DEMO_PASSWORD env var is configured, ensure admin account stays synced
  const envAdminPass = process.env.ADMIN_DEMO_PASSWORD?.trim();
  if (envAdminPass && envAdminPass.length >= 6) {
    const existingAdmin = db
      .prepare('SELECT id FROM users WHERE email = ? AND role = ?')
      .get('admin@jaygit.example', 'admin') as { id: number } | undefined;
    const hash = bcrypt.hashSync(envAdminPass, 10);
    if (!existingAdmin) {
      db.prepare(
        `INSERT INTO users (full_name, email, mobile, password_hash, role, is_demo)
         VALUES (?, ?, ?, ?, 'admin', 1)`
      ).run('JAYGIT Demo Administrator', 'admin@jaygit.example', '+91 90000 00000', hash);
    } else {
      db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hash, existingAdmin.id);
    }
  }

  // 3. Seed Accommodations
  const accCount = (db.prepare('SELECT COUNT(*) as c FROM accommodations').get() as { c: number }).c;
  if (accCount === 0) {
    const insertAcc = db.prepare(`
      INSERT INTO accommodations (slug, name, category, short_description, full_description, capacity_label, max_guests, sample_price, price_unit, amenities_json, image_url, available_units)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const accommodations = [
      [
        'classic-farmhouse-room',
        'Classic Farmhouse Room',
        'Farmhouse Stay',
        'Warm stone-walled countryside room opening onto quiet mango orchard paths.',
        'Thoughtfully crafted with natural stone walls, handcrafted teak furniture, airy cotton linens, and a private shaded sit-out facing terraced fields. Ideal for couples or solo travelers seeking rural calm.',
        '2 Adults · 1 Child',
        3,
        2499,
        'night',
        JSON.stringify(['Shaded veranda', 'Morning farm tea', 'En-suite bath', 'Orchard view', 'Guided farm walk']),
        ASSETS.cottage,
        6,
      ],
      [
        'premium-nature-cottage',
        'Premium Nature Cottage',
        'Nature Cottage',
        'Independent terracotta-roofed wooden cottage nestled amid mature mango trees.',
        'Our signature countryside sanctuary featuring high timber ceilings, brass lantern lighting, an expansive wrap-around veranda, and direct access to walking trails beside the herb garden.',
        '2–3 Adults · Garden Veranda',
        3,
        3999,
        'night',
        JSON.stringify(['Private cottage', 'Wrap-around veranda', 'Traditional breakfast', 'Garden swing', 'Air conditioning']),
        ASSETS.cottage,
        4,
      ],
      [
        'family-farm-stay',
        'Family Farm Stay',
        'Family Suite',
        'Spacious two-bedroom farmhouse wing tailored for multi-generational retreats.',
        'Designed for families gathering in the countryside, featuring connecting bedrooms, a common courtyard sit-out, and easy access to children-friendly supervised farm learning activities.',
        'Up to 6 Guests',
        6,
        5999,
        'night',
        JSON.stringify(['2 bedrooms', 'Private courtyard', 'Family dining setup', 'Farm tour included', 'Kids nature corner']),
        ASSETS.fields,
        3,
      ],
      [
        'garden-view-room',
        'Garden View Room',
        'Farmhouse Stay',
        'Bright ground-floor suite framed by bougainvillea, jasmine beds, and bird song.',
        'Step straight onto dewy manicured lawns each morning. Features natural terracotta flooring, breezy cross-ventilation, and handcrafted countryside decor.',
        '2–3 Guests',
        3,
        2999,
        'night',
        JSON.stringify(['Direct lawn access', 'Terracotta interiors', 'Tea & coffee kettle', 'Attached bath', 'Reading alcove']),
        ASSETS.cottage,
        5,
      ],
      [
        'lakeside-camping-tent',
        'Lakeside Camping Tent',
        'Camping',
        'Weather-proof canvas glamping tent pitched near our serene water reservoir.',
        'Experience crisp countryside nights with comfortable ground bedding, warm lantern light, shared stone campfire circle, and acoustic evening gatherings under clear skies.',
        '2–3 Guests per Tent',
        3,
        1499,
        'person',
        JSON.stringify(['Canvas tent & bedding', 'Campfire access', 'Evening tea & dinner', 'Clean washroom block', 'Stargazing lawn']),
        ASSETS.camping,
        10,
      ],
      [
        'group-camping-experience',
        'Group Camping Experience',
        'Group Camping',
        'Clustered lakeside tents curated for college groups, trekking clubs, and reunions.',
        'A dedicated tented meadow with a private bonfire ring, acoustic jam space, morning farm walk, and hearty traditional Maharashtrian meals prepared fresh.',
        '8–30 Guests (Group)',
        30,
        1199,
        'person',
        JSON.stringify(['Clustered tents', 'Dedicated firepit', 'Group breakfast & dinner', 'Guided farm tour', 'Outdoor games lawn']),
        ASSETS.camping,
        15,
      ],
    ];

    for (const row of accommodations) insertAcc.run(...row);
  }

  // 4. Seed Event Packages
  const eventCount = (db.prepare('SELECT COUNT(*) as c FROM event_packages').get() as { c: number }).c;
  if (eventCount === 0) {
    const insertEvent = db.prepare(`
      INSERT INTO event_packages (slug, name, booking_type, description, sample_capacity, sample_price, facilities_json, customizations_json, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const events = [
      [
        'weddings-marriages',
        'Weddings & Marriages',
        'wedding',
        'Celebrate timeless vows beneath mature orchard canopies and warm fairy lights on our open-air countryside lawn.',
        'Sample range: 80–300 guests (to be confirmed on site)',
        65000,
        JSON.stringify(['Landscaped garden lawn', 'Mandap pavilion space', 'Bridal prep suites', 'Farm-to-table catering kitchen', 'Parking zone']),
        JSON.stringify(['Marigold & jasmine floral decor', 'Traditional Maharashtrian feast', 'Acoustic sangeet evening', 'Guest cottage blocks']),
        ASSETS.wedding,
      ],
      [
        'engagement-ceremonies',
        'Engagement Ceremonies',
        'custom_event',
        'Intimate afternoon or twilight ring ceremonies framed by floral arches and warm lantern hospitality.',
        'Sample range: 50–150 guests',
        32000,
        JSON.stringify(['Garden stage setup', 'Shaded guest seating', 'Refreshment pavilion', 'Sound system support']),
        JSON.stringify(['Pastel linen drapery', 'Live acoustic music', 'Custom thali menu']),
        ASSETS.wedding,
      ],
      [
        'birthday-parties',
        'Birthday Parties',
        'birthday_party',
        'Joyful outdoor birthdays with garden games, farm walks for children, and relaxed evening dining.',
        'Sample range: 20–100 guests',
        12000,
        JSON.stringify(['Private garden pocket', 'Evening lighting', 'Kids nature corner', 'Traditional snack counter']),
        JSON.stringify(['Theme floral decor', 'Bonfire & acoustic music', 'Farm-fresh cake table']),
        ASSETS.cottage,
      ],
      [
        'anniversary-celebrations',
        'Anniversary Celebrations',
        'custom_event',
        'Quiet candle-lit garden dinners and intimate family milestones amid serene countryside greenery.',
        'Sample range: 15–80 guests',
        16000,
        JSON.stringify(['Lantern-lit pergola', 'Curated dinner service', 'Acoustic guitar backdrop']),
        JSON.stringify(['Private lakeside table', 'Floral canopy', 'Overnight cottage stay']),
        ASSETS.camping,
      ],
      [
        'family-gatherings',
        'Family Gatherings',
        'family_gathering',
        'Reconnect across generations with orchard strolls, traditional home-style meals, and sunlit veranda conversations.',
        'Sample range: 20–120 guests',
        15000,
        JSON.stringify(['Shaded courtyard', 'Guided farm tour', 'Traditional buffet area', 'Senior-friendly seating']),
        JSON.stringify(['Full-day meal plan', 'Group photography walk', 'Evening campfire']),
        ASSETS.thali,
      ],
      [
        'corporate-outings',
        'Corporate Outings',
        'corporate_event',
        'Unplug from screens with countryside strategy sessions, outdoor team-building, and farm-to-table lunches.',
        'Sample range: 25–150 guests',
        24000,
        JSON.stringify(['Open-air pavilion meeting space', 'Team activity lawn', 'Full-day catering', 'Overnight cottage option']),
        JSON.stringify(['Guided agro-workshop', 'Evening bonfire & live music', 'Custom signage']),
        ASSETS.fields,
      ],
      [
        'school-college-trips',
        'School & College Educational Trips',
        'educational_visit',
        'Structured, supervised agricultural learning tours exploring crop cycles, water conservation, dairy care, and spices.',
        'Sample range: 30–180 students',
        14000,
        JSON.stringify(['Supervised farm guides', 'Shade learning pavilion', 'Clean drinking water & dining', 'Bus parking']),
        JSON.stringify(['Crop lifecycle briefing', 'Dairy & orchard walk', 'Student-friendly traditional lunch']),
        ASSETS.fields,
      ],
      [
        'private-parties',
        'Private Parties',
        'custom_event',
        'Reserved evening lawns with warm fairy lighting, acoustic performances, and countryside dining.',
        'Sample range: 20–90 guests',
        18000,
        JSON.stringify(['Dedicated lawn', 'Warm ambient lighting', 'Barbecue & snack counter']),
        JSON.stringify(['Live acoustic set', 'Campfire circle', 'Custom dinner spread']),
        ASSETS.camping,
      ],
      [
        'cultural-events',
        'Cultural Events',
        'custom_event',
        'Host folk music evenings, harvest celebrations, poetry circles, and regional culinary showcases.',
        'Sample range: 40–200 guests',
        22000,
        JSON.stringify(['Amphitheatre lawn', 'Acoustic sound readiness', 'Traditional hospitality zone']),
        JSON.stringify(['Folk stage decor', 'Seasonal harvest feast', 'Artisan showcase stalls']),
        ASSETS.wedding,
      ],
      [
        'group-picnics',
        'Group Picnics',
        'day_picnic',
        'Breezy countryside day outings packed with orchard walks, farm meals, and afternoon leisure.',
        'Sample range: 15–120 guests',
        11000,
        JSON.stringify(['Garden seating', 'Morning breakfast & lunch', 'Guided farm walk', 'Rest rooms']),
        JSON.stringify(['Mango orchard session', 'Evening tea & bhaji', 'Outdoor lawn games']),
        ASSETS.thali,
      ],
    ];

    for (const row of events) insertEvent.run(...row);
  }

  // 5. Seed Experiences
  const expCount = (db.prepare('SELECT COUNT(*) as c FROM experiences').get() as { c: number }).c;
  if (expCount === 0) {
    const insertExp = db.prepare(`
      INSERT INTO experiences (slug, title, category, short_description, duration_label, sample_price, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    const experiences = [
      ['agricultural-farm-tour', 'Agricultural Farm Tour', 'Agriculture', 'Explore terraced crop lands, understand traditional and modern farming techniques, and learn how seasonal produce is cultivated.', '90 mins · Guided', 250, ASSETS.fields],
      ['mango-garden', 'Mango Garden', 'Orchard', 'Walk through fragrant mango orchards and enjoy seasonal agricultural stories under cool green canopies.', '60 mins · Seasonal', 200, ASSETS.spices],
      ['water-reservoirs', 'Water Reservoirs', 'Conservation', 'Discover the importance of rainwater harvesting, irrigation channels, and agricultural water management through safe guided visits.', '45 mins · Guided', 150, ASSETS.camping],
      ['dairy-farm', 'Dairy Farm', 'Agriculture', 'Learn about humane dairy farming, cattle care, fodder preparation, and everyday farm routines with supervised hosts.', '60 mins · Guided', 200, ASSETS.fields],
      ['organic-spice-manufacturing', 'Organic Spice Manufacturing', 'Craft', 'Discover how whole spices are cultivated, cleaned, sun-dried, ground, and packed in small batches.', '60 mins · Workshop', 250, ASSETS.spices],
      ['camping-under-the-stars', 'Camping Under the Stars', 'Evening', 'Enjoy peaceful lakeside canvas camping, crackling campfires, and clear countryside night skies.', 'Overnight · Sample', 1499, ASSETS.camping],
      ['musical-evenings', 'Musical Evenings', 'Evening', 'Experience soulful acoustic guitar sessions, live unplugged music, and warm lantern-lit evenings.', '2 hours · Evening', 350, ASSETS.camping],
      ['farm-to-table-dining', 'Farm-to-Table Dining', 'Culinary', 'Savor freshly prepared meals inspired by traditional Indian and Maharashtrian countryside cuisine.', 'Meals · Pavilion', 450, ASSETS.thali],
      ['garden-experiences', 'Garden Experiences', 'Nature', 'Relax across landscaped flowering gardens, shaded pathways, and peaceful morning nature walks.', 'Flexible · Leisure', 0, ASSETS.cottage],
      ['educational-farm-visits', 'Educational Farm Visits', 'Education', 'Interactive, supervised agricultural learning programs for school students, college groups, and curious families.', 'Half / Full Day', 599, ASSETS.fields],
    ];
    for (const row of experiences) insertExp.run(...row);
  }

  // 6. Seed Products
  const prodCount = (db.prepare('SELECT COUNT(*) as c FROM products').get() as { c: number }).c;
  if (prodCount === 0) {
    const insertProd = db.prepare(`
      INSERT INTO products (slug, name, category, description, sample_packaging, process_note, sample_price_label, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const products = [
      ['turmeric-powder', 'Turmeric Powder (Haldi)', 'Spices', 'Aromatic golden turmeric cultivated in sun-warmed countryside soil, boiled, sun-dried, and finely ground.', 'Sample 250g kraft pouch / glass jar', 'Cleaned, cured, sun-dried & cool-ground in small batches', 'Sample ₹180 / 250g', ASSETS.spices],
      ['red-chilli-powder', 'Red Chilli Powder', 'Spices', 'Vibrant countryside red chillies hand-sorted and sun-dried for balanced natural warmth and deep colour.', 'Sample 250g airtight pouch', 'Destemmed, sun-dried & slowly pounded to retain natural oils', 'Sample ₹210 / 250g', ASSETS.spices],
      ['coriander-powder', 'Coriander Powder (Dhane)', 'Spices', 'Fragrant whole coriander seeds lightly sun-warmed and ground fresh for everyday Indian curries.', 'Sample 250g kraft pouch', 'Winnowed, dry-cleaned & stone-milled', 'Sample ₹140 / 250g', ASSETS.spices],
      ['cumin-seeds', 'Whole Cumin (Jeera)', 'Spices', 'Earthy whole cumin seeds carefully cleaned and packed to preserve aromatic essential oils.', 'Sample 200g glass jar', 'Gravity-cleaned, sun-aired & sealed fresh', 'Sample ₹195 / 200g', ASSETS.spices],
      ['garam-masala', 'Homestyle Garam Masala', 'Spice Blends', 'Slow-roasted whole spices blended using a classic Maharashtrian rural family recipe.', 'Sample 150g jar', 'Dry-roasted whole spices ground in cool batches', 'Sample ₹240 / 150g', ASSETS.spices],
      ['traditional-spice-blends', 'Kala & Goda Masala Blends', 'Spice Blends', 'Traditional regional spice blends crafted for festive dals, stuffed vegetables, and countryside thalis.', 'Sample 200g pouch', 'Roasting, cooling & small-batch blending', 'Sample ₹220 / 200g', ASSETS.spices],
      ['seasonal-mangoes', 'Seasonal Orchard Mangoes', 'Orchard Produce', 'Tree-ripened summer mangoes harvested gently from our countryside mango groves during peak season.', 'Sample dozen hay-lined crate', 'Hand-picked at maturity & naturally ripened in hay', 'Seasonal Inquiry', ASSETS.spices],
      ['fresh-agricultural-produce', 'Seasonal Farm Vegetables & Grains', 'Fresh Produce', 'Freshly harvested leafy greens, millets, and seasonal vegetables available during farm visits.', 'Sample woven basket pack', 'Morning harvest directly from seasonal plots', 'Farm Gate Inquiry', ASSETS.fields],
      ['dairy-products', 'Traditional Dairy Specialties', 'Dairy', 'Fresh farm milk, cultured curd, and slow-simmered traditional ghee prepared in small farm batches.', 'Sample 500ml glass bottle / jar', 'Hygienic morning milking & traditional bilona-style simmering', 'Farm Gate Inquiry', ASSETS.thali],
    ];
    for (const row of products) insertProd.run(...row);
  }

  // 7. Seed Gallery Items
  const galCount = (db.prepare('SELECT COUNT(*) as c FROM gallery_items').get() as { c: number }).c;
  if (galCount === 0) {
    const insertGal = db.prepare(`
      INSERT INTO gallery_items (title, category, caption, image_url, aspect)
      VALUES (?, ?, ?, ?, ?)
    `);
    const gallery = [
      ['Sunrise Over Terraced Crop Fields', 'Farm and agriculture', 'Golden morning light across terraced Maharashtra greenery (illustrative demo image).', ASSETS.fields, 'landscape'],
      ['Mango Orchard Canopy Walk', 'Mango garden', 'Shaded seasonal orchard pathways bursting with lush foliage (illustrative demo image).', ASSETS.spices, 'square'],
      ['Stone & Teak Countryside Cottage', 'Accommodation', 'Warm veranda lanterns welcoming evening guests (illustrative demo image).', ASSETS.cottage, 'landscape'],
      ['Lakeside Canvas Glamping', 'Camping', 'Tents illuminated beside the calm water reservoir at dusk (illustrative demo image).', ASSETS.camping, 'landscape'],
      ['Tranquil Water Reservoir Reflections', 'Water reservoirs', 'Still twilight waters conserving monsoon rain for surrounding fields (illustrative demo image).', ASSETS.camping, 'portrait'],
      ['Morning Farm & Dairy Landscape', 'Dairy farm', 'Peaceful rural morning routine along countryside paths (illustrative demo image).', ASSETS.fields, 'square'],
      ['Traditional Maharashtrian Brass Thali', 'Food', 'Wholesome millet bhakri, seasonal curries, and fresh curd (illustrative demo image).', ASSETS.thali, 'square'],
      ['Sun-Dried Farm Spices & Mangoes', 'Organic spices', 'Golden turmeric, red chilli, cumin, and ripe summer mangoes (illustrative demo image).', ASSETS.spices, 'landscape'],
      ['Campfire & Acoustic Guitar Night', 'Musical evenings', 'Unplugged melodies beside glowing embers under a starry sky (illustrative demo image).', ASSETS.camping, 'landscape'],
      ['Twilight Marigold Wedding Mandap', 'Weddings', 'Floral arches and fairy lights across the celebration lawn (illustrative demo image).', ASSETS.wedding, 'landscape'],
      ['Flowering Cottage Lawns', 'Gardens', 'Bougainvillea, stepping stones, and shaded afternoon lawns (illustrative demo image).', ASSETS.cottage, 'portrait'],
      ['Open-Air Pavilion Dining', 'Food', 'Sunlit rustic teakwood table overlooking kitchen gardens (illustrative demo image).', ASSETS.thali, 'landscape'],
    ];
    for (const row of gallery) insertGal.run(...row);
  }

  // 8. Seed Sample Bookings for the Demo Customer
  const bookingCount = (db.prepare('SELECT COUNT(*) as c FROM bookings').get() as { c: number }).c;
  if (bookingCount === 0) {
    const insertBooking = db.prepare(`
      INSERT INTO bookings (
        reference_code, user_id, booking_type, booking_label, accommodation_name,
        check_in, check_out, event_date, preferred_time, event_duration_hours,
        adults, children, rooms_or_tents, event_guests, addons_json, special_requests,
        estimated_price, status, is_demo_request
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);

    insertBooking.run(
      'JYT-20261224-1042',
      demoUserId,
      'farmhouse_stay',
      'Farmhouse Stay',
      'Premium Nature Cottage',
      '2026-12-24',
      '2026-12-26',
      null,
      null,
      4,
      2,
      1,
      1,
      0,
      JSON.stringify(['guided_farm_tour', 'breakfast', 'campfire']),
      'Early morning orchard walk preference and vegetarian Maharashtrian meals.',
      10698,
      'Approved'
    );

    insertBooking.run(
      'JYT-20270112-2088',
      demoUserId,
      'camping',
      'Lakeside Camping',
      'Lakeside Camping Tent',
      '2027-01-12',
      '2027-01-13',
      null,
      null,
      4,
      4,
      0,
      2,
      0,
      JSON.stringify(['musical_evening', 'dinner']),
      'Interested in acoustic guitar evening and stargazing.',
      9796,
      'Pending'
    );

    insertBooking.run(
      'JYT-20261105-0914',
      demoUserId,
      'educational_visit',
      'Educational Farm Visit',
      'Guided Farm Learning Program',
      null,
      null,
      '2026-11-05',
      '09:00',
      6,
      6,
      4,
      1,
      10,
      JSON.stringify(['dairy_farm_visit', 'lunch']),
      'Family agricultural learning day with children.',
      9992,
      'Completed'
    );
  }

  // 9. Seed Sample Contact Inquiry
  const inquiryCount = (db.prepare('SELECT COUNT(*) as c FROM contact_inquiries').get() as { c: number }).c;
  if (inquiryCount === 0) {
    db.prepare(`
      INSERT INTO contact_inquiries (full_name, email, phone, inquiry_type, message, status)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      'Meera Deshpande (Demo)',
      'meera.demo@jaygit.example',
      '+91 90000 00002',
      'Wedding & Celebrations',
      'Looking for sample details on a twilight garden wedding lawn setup for around 150 guests next winter.',
      'New'
    );
  }
}
