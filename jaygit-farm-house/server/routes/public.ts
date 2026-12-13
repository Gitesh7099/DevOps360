import { Router } from 'express';
import { db } from '../db';
import { isValidEmail, rateLimit, sanitizeText } from '../middleware/security';

export const publicRouter = Router();

publicRouter.get('/health', (_req, res) => {
  try {
    db.prepare('SELECT 1').get();
    res.json({ status: 'ok', service: 'jaygit-farm-house', timestamp: new Date().toISOString() });
  } catch {
    res.status(503).json({ status: 'degraded' });
  }
});

publicRouter.get('/catalog', (_req, res) => {
  const accommodations = (db.prepare('SELECT * FROM accommodations ORDER BY id ASC').all() as Record<string, unknown>[]).map(
    (row) => ({
      ...row,
      amenities: JSON.parse(String(row.amenities_json || '[]')),
      isAvailable: Boolean(row.is_available),
    })
  );

  const events = (db.prepare('SELECT * FROM event_packages ORDER BY id ASC').all() as Record<string, unknown>[]).map(
    (row) => ({
      ...row,
      facilities: JSON.parse(String(row.facilities_json || '[]')),
      customizations: JSON.parse(String(row.customizations_json || '[]')),
      isAvailable: Boolean(row.is_available),
    })
  );

  const experiences = db.prepare('SELECT * FROM experiences WHERE is_active = 1 ORDER BY id ASC').all();
  const products = db.prepare('SELECT * FROM products WHERE is_available = 1 ORDER BY id ASC').all();
  const gallery = db.prepare('SELECT * FROM gallery_items ORDER BY id ASC').all();

  res.json({ accommodations, events, experiences, products, gallery });
});

publicRouter.post('/inquiries', rateLimit(60_000, 10), (req, res) => {
  const fullName = sanitizeText(req.body?.fullName, 120);
  const email = sanitizeText(req.body?.email, 160).toLowerCase();
  const phone = sanitizeText(req.body?.phone, 30);
  const inquiryType = sanitizeText(req.body?.inquiryType, 80) || 'General Inquiry';
  const message = sanitizeText(req.body?.message, 1200);

  if (fullName.length < 2) {
    res.status(400).json({ error: 'Please enter your full name.' });
    return;
  }
  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (message.length < 10) {
    res.status(400).json({ error: 'Please include a short message (at least 10 characters).' });
    return;
  }

  const info = db
    .prepare(
      `INSERT INTO contact_inquiries (full_name, email, phone, inquiry_type, message, status)
       VALUES (?, ?, ?, ?, ?, 'New')`
    )
    .run(fullName, email, phone, inquiryType, message);

  res.status(201).json({
    id: Number(info.lastInsertRowid),
    message: 'Your demonstration inquiry has been saved. Our team reviews demo messages in the Admin Dashboard.',
  });
});
