import { Router } from 'express';
import { db } from '../db';
import { requireAdmin, sanitizeText } from '../middleware/security';

export const adminRouter = Router();

adminRouter.use(requireAdmin);

adminRouter.get('/overview', (_req, res) => {
  const totalBookings = (db.prepare('SELECT COUNT(*) as c FROM bookings').get() as { c: number }).c;
  const pendingBookings = (
    db.prepare("SELECT COUNT(*) as c FROM bookings WHERE status = 'Pending'").get() as { c: number }
  ).c;
  const approvedBookings = (
    db.prepare("SELECT COUNT(*) as c FROM bookings WHERE status = 'Approved'").get() as { c: number }
  ).c;
  const upcomingEvents = (
    db
      .prepare(
        "SELECT COUNT(*) as c FROM bookings WHERE booking_type IN ('wedding','birthday_party','corporate_event','family_gathering','custom_event') AND status IN ('Pending','Approved')"
      )
      .get() as { c: number }
  ).c;
  const stayReservations = (
    db
      .prepare(
        "SELECT COUNT(*) as c FROM bookings WHERE booking_type IN ('farmhouse_stay','hotel_accommodation','camping') AND status IN ('Pending','Approved')"
      )
      .get() as { c: number }
  ).c;

  const bookings = db
    .prepare(
      `SELECT b.*, u.full_name as customer_name, u.email as customer_email, u.mobile as customer_mobile
       FROM bookings b
       JOIN users u ON u.id = b.user_id
       ORDER BY b.created_at DESC, b.id DESC`
    )
    .all();

  const customers = db
    .prepare(
      `SELECT id, full_name, email, mobile, role, is_demo, created_at,
        (SELECT COUNT(*) FROM bookings WHERE user_id = users.id) as booking_count
       FROM users
       WHERE role = 'customer'
       ORDER BY created_at DESC`
    )
    .all();

  const inquiries = db
    .prepare('SELECT * FROM contact_inquiries ORDER BY created_at DESC, id DESC')
    .all();

  const accommodations = db.prepare('SELECT * FROM accommodations ORDER BY id ASC').all();
  const events = db.prepare('SELECT * FROM event_packages ORDER BY id ASC').all();
  const experiences = db.prepare('SELECT * FROM experiences ORDER BY id ASC').all();
  const products = db.prepare('SELECT * FROM products ORDER BY id ASC').all();
  const gallery = db.prepare('SELECT * FROM gallery_items ORDER BY id DESC').all();

  res.json({
    stats: {
      totalBookings,
      pendingBookings,
      approvedBookings,
      upcomingEvents,
      stayReservations,
    },
    bookings,
    customers,
    inquiries,
    accommodations,
    events,
    experiences,
    products,
    gallery,
  });
});

adminRouter.patch('/bookings/:id/status', (req, res) => {
  const id = Number(req.params.id);
  const status = sanitizeText(req.body?.status, 20);
  const allowed = ['Pending', 'Approved', 'Rejected', 'Cancelled', 'Completed'];

  if (!Number.isInteger(id) || !allowed.includes(status)) {
    res.status(400).json({ error: 'Invalid booking status update.' });
    return;
  }

  const info = db
    .prepare('UPDATE bookings SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
    .run(status, id);

  if (info.changes === 0) {
    res.status(404).json({ error: 'Booking not found.' });
    return;
  }

  res.json({ ok: true, id, status });
});

adminRouter.patch('/accommodations/:id', (req, res) => {
  const id = Number(req.params.id);
  const samplePrice = Math.round(Number(req.body?.sample_price));
  const availableUnits = Math.round(Number(req.body?.available_units));
  const isAvailable = req.body?.is_available ? 1 : 0;

  if (!Number.isInteger(id) || !Number.isFinite(samplePrice) || samplePrice < 100 || samplePrice > 250000) {
    res.status(400).json({ error: 'Please provide a valid sample price.' });
    return;
  }

  db.prepare(
    'UPDATE accommodations SET sample_price = ?, available_units = ?, is_available = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
  ).run(samplePrice, Math.max(0, Math.min(100, availableUnits || 0)), isAvailable, id);

  res.json({ ok: true });
});

adminRouter.patch('/events/:id', (req, res) => {
  const id = Number(req.params.id);
  const samplePrice = Math.round(Number(req.body?.sample_price));
  const isAvailable = req.body?.is_available ? 1 : 0;
  if (!Number.isInteger(id) || !Number.isFinite(samplePrice) || samplePrice < 500) {
    res.status(400).json({ error: 'Please provide a valid sample event price.' });
    return;
  }

  db.prepare('UPDATE event_packages SET sample_price = ?, is_available = ? WHERE id = ?').run(
    samplePrice,
    isAvailable,
    id
  );
  res.json({ ok: true });
});

adminRouter.patch('/experiences/:id', (req, res) => {
  const id = Number(req.params.id);
  const samplePrice = Math.round(Number(req.body?.sample_price));
  const isActive = req.body?.is_active ? 1 : 0;
  if (!Number.isInteger(id) || !Number.isFinite(samplePrice) || samplePrice < 0) {
    res.status(400).json({ error: 'Invalid experience update.' });
    return;
  }
  db.prepare('UPDATE experiences SET sample_price = ?, is_active = ? WHERE id = ?').run(
    samplePrice,
    isActive,
    id
  );
  res.json({ ok: true });
});

adminRouter.patch('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const samplePriceLabel = sanitizeText(req.body?.sample_price_label, 80);
  const isAvailable = req.body?.is_available ? 1 : 0;
  if (!Number.isInteger(id) || !samplePriceLabel) {
    res.status(400).json({ error: 'Invalid product update.' });
    return;
  }
  db.prepare('UPDATE products SET sample_price_label = ?, is_available = ? WHERE id = ?').run(
    samplePriceLabel,
    isAvailable,
    id
  );
  res.json({ ok: true });
});

adminRouter.post('/gallery', (req, res) => {
  const title = sanitizeText(req.body?.title, 120);
  const category = sanitizeText(req.body?.category, 60);
  const caption = sanitizeText(req.body?.caption, 240);
  const imageUrl = sanitizeText(req.body?.image_url, 240);

  if (!title || !category || !imageUrl.startsWith('/src/assets/images/')) {
    res.status(400).json({ error: 'Please select a valid local demo image and provide title & category.' });
    return;
  }

  const info = db
    .prepare('INSERT INTO gallery_items (title, category, caption, image_url, aspect) VALUES (?, ?, ?, ?, ?)')
    .run(title, category, caption || `${title} (illustrative demo image).`, imageUrl, 'landscape');

  res.status(201).json({ id: Number(info.lastInsertRowid) });
});

adminRouter.delete('/gallery/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: 'Invalid gallery ID.' });
    return;
  }
  db.prepare('DELETE FROM gallery_items WHERE id = ?').run(id);
  res.json({ ok: true });
});

adminRouter.patch('/inquiries/:id', (req, res) => {
  const id = Number(req.params.id);
  const status = sanitizeText(req.body?.status, 30);
  if (!Number.isInteger(id) || !['New', 'Reviewed', 'Resolved'].includes(status)) {
    res.status(400).json({ error: 'Invalid inquiry status.' });
    return;
  }
  db.prepare('UPDATE contact_inquiries SET status = ? WHERE id = ?').run(status, id);
  res.json({ ok: true });
});
