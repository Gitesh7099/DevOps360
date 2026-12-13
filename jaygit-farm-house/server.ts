import cookieParser from 'cookie-parser';
import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { initializeDatabase } from './server/db';
import { attachSessionUser, csrfProtect, securityHeaders } from './server/middleware/security';
import { adminRouter } from './server/routes/admin';
import { authRouter } from './server/routes/auth';
import { bookingsRouter } from './server/routes/bookings';
import { publicRouter } from './server/routes/public';

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

async function startServer(): Promise<void> {
  initializeDatabase();

  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(securityHeaders);
  app.use(express.json({ limit: '512kb' }));
  app.use(cookieParser());
  app.use('/api', csrfProtect);
  app.use('/api', attachSessionUser);

  // REST API routes
  app.use('/api', publicRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/bookings', bookingsRouter);
  app.use('/api/admin', adminRouter);

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { maxAge: '7d' }));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JAYGIT Farm House server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start JAYGIT Farm House server:', err);
  process.exit(1);
});
