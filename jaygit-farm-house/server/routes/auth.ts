import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { db } from '../db';
import {
  clearSessionCookie,
  createSession,
  hashSessionToken,
  isValidEmail,
  rateLimit,
  requireAuth,
  sanitizeText,
  SESSION_COOKIE_NAME,
  setSessionCookie,
} from '../middleware/security';

export const authRouter = Router();

authRouter.get('/me', (req, res) => {
  const adminRow = db
    .prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1")
    .get() as { id: number } | undefined;

  res.json({
    user: req.user ?? null,
    adminConfigured: Boolean(adminRow || process.env.ADMIN_DEMO_PASSWORD?.trim()),
  });
});

authRouter.post('/register', rateLimit(60_000, 15), (req, res) => {
  const fullName = sanitizeText(req.body?.fullName, 120);
  const email = sanitizeText(req.body?.email, 160).toLowerCase();
  const mobile = sanitizeText(req.body?.mobile, 30);
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const acceptTerms = Boolean(req.body?.acceptTerms);

  if (fullName.length < 2) {
    res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
    return;
  }
  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (mobile.length < 8) {
    res.status(400).json({ error: 'Please enter a valid mobile number.' });
    return;
  }
  if (password.length < 8) {
    res.status(400).json({ error: 'Password must be at least 8 characters long.' });
    return;
  }
  if (!acceptTerms) {
    res.status(400).json({ error: 'Please accept the terms and conditions to register.' });
    return;
  }

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existing) {
    res.status(409).json({ error: 'An account with this email already exists.' });
    return;
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const info = db
    .prepare(
      `INSERT INTO users (full_name, email, mobile, password_hash, role, is_demo)
       VALUES (?, ?, ?, ?, 'customer', 0)`
    )
    .run(fullName, email, mobile, passwordHash);

  const userId = Number(info.lastInsertRowid);
  const { token, maxAgeMs } = createSession(userId, false);
  setSessionCookie(req, res, token, maxAgeMs);

  res.status(201).json({
    user: {
      id: userId,
      fullName,
      email,
      mobile,
      role: 'customer',
      isDemo: false,
    },
  });
});

authRouter.post('/login', rateLimit(60_000, 20), (req, res) => {
  const email = sanitizeText(req.body?.email, 160).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const rememberMe = Boolean(req.body?.rememberMe);

  if (!isValidEmail(email) || !password) {
    res.status(400).json({ error: 'Please provide both email and password.' });
    return;
  }

  const row = db
    .prepare('SELECT id, full_name, email, mobile, password_hash, role, is_demo FROM users WHERE email = ?')
    .get(email) as
    | {
        id: number;
        full_name: string;
        email: string;
        mobile: string;
        password_hash: string;
        role: 'customer' | 'admin';
        is_demo: number;
      }
    | undefined;

  if (!row || !bcrypt.compareSync(password, row.password_hash)) {
    res.status(401).json({ error: 'Invalid email address or password.' });
    return;
  }

  const { token, maxAgeMs } = createSession(row.id, rememberMe);
  setSessionCookie(req, res, token, maxAgeMs);

  res.json({
    user: {
      id: row.id,
      fullName: row.full_name,
      email: row.email,
      mobile: row.mobile,
      role: row.role,
      isDemo: row.is_demo === 1,
    },
  });
});

// Restricted one-click Demo Customer login (customer role ONLY)
authRouter.post('/demo-login', rateLimit(60_000, 30), (req, res) => {
  const row = db
    .prepare(
      "SELECT id, full_name, email, mobile, role, is_demo FROM users WHERE email = ? AND role = 'customer' AND is_demo = 1"
    )
    .get('demo.guest@jaygit.example') as
    | {
        id: number;
        full_name: string;
        email: string;
        mobile: string;
        role: 'customer';
        is_demo: number;
      }
    | undefined;

  if (!row) {
    res.status(500).json({ error: 'Demo guest account is unavailable.' });
    return;
  }

  const { token, maxAgeMs } = createSession(row.id, false);
  setSessionCookie(req, res, token, maxAgeMs);

  res.json({
    user: {
      id: row.id,
      fullName: row.full_name,
      email: row.email,
      mobile: row.mobile,
      role: row.role,
      isDemo: true,
    },
  });
});

// One-time secure first-run admin bootstrap when ADMIN_DEMO_PASSWORD env var is unset
authRouter.post('/admin-bootstrap', rateLimit(60_000, 10), (req, res) => {
  if (process.env.ADMIN_DEMO_PASSWORD?.trim()) {
    res.status(403).json({ error: 'Administrator credentials are already configured via environment variables.' });
    return;
  }

  const existingAdmin = db.prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1").get();
  if (existingAdmin) {
    res.status(409).json({ error: 'Administrator account has already been claimed. Please sign in.' });
    return;
  }

  const fullName = sanitizeText(req.body?.fullName, 120) || 'JAYGIT Demo Administrator';
  const email = (sanitizeText(req.body?.email, 160) || 'admin@jaygit.example').toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please provide a valid administrator email.' });
    return;
  }
  if (password.length < 8) {
    res.status(400).json({ error: 'Administrator password must be at least 8 characters.' });
    return;
  }

  const emailTaken = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (emailTaken) {
    res.status(409).json({ error: 'That email is already registered as a customer account.' });
    return;
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const info = db
    .prepare(
      `INSERT INTO users (full_name, email, mobile, password_hash, role, is_demo)
       VALUES (?, ?, ?, ?, 'admin', 1)`
    )
    .run(fullName, email, '+91 90000 00000', passwordHash);

  const userId = Number(info.lastInsertRowid);
  const { token, maxAgeMs } = createSession(userId, false);
  setSessionCookie(req, res, token, maxAgeMs);

  res.status(201).json({
    user: {
      id: userId,
      fullName,
      email,
      mobile: '+91 90000 00000',
      role: 'admin',
      isDemo: true,
    },
  });
});

authRouter.put('/profile', requireAuth, (req, res) => {
  const fullName = sanitizeText(req.body?.fullName, 120);
  const mobile = sanitizeText(req.body?.mobile, 30);

  if (fullName.length < 2) {
    res.status(400).json({ error: 'Full name must be at least 2 characters.' });
    return;
  }

  db.prepare('UPDATE users SET full_name = ?, mobile = ? WHERE id = ?').run(
    fullName,
    mobile,
    req.user!.id
  );

  res.json({
    user: {
      ...req.user!,
      fullName,
      mobile,
    },
  });
});

authRouter.post('/logout', (req, res) => {
  const rawToken = req.cookies?.[SESSION_COOKIE_NAME];
  if (rawToken && typeof rawToken === 'string') {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashSessionToken(rawToken));
  }
  clearSessionCookie(req, res);
  res.json({ ok: true });
});
