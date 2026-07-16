import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { createServer as createViteServer } from 'vite';
import { apiRouter } from './backend/routes/api';
import { serveSitemap } from './backend/controllers/sitemap';
import { logger } from './backend/utils/logger';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // 1. Mount Helmet for security headers (HSTS, CSP, Clickjacking protection, etc.)
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https://apis.google.com"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://fonts.cdnfonts.com"],
        imgSrc: ["'self'", "data:", "https:", "http:", "referrerpolicy:"],
        fontSrc: ["'self'", "data:", "https://fonts.gstatic.com", "https://fonts.cdnfonts.com"],
        connectSrc: ["'self'", "wss:", "https:", "http:", "http://localhost:*", "ws://localhost:*"],
        frameSrc: ["'self'"],
        mediaSrc: ["'self'", "https:", "http:"],
        frameAncestors: ["*"], // Allow embedding the applet in AI Studio's preview iframe
      }
    },
    frameguard: false, // Disable X-Frame-Options to allow iframe rendering in AI Studio
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" }
  }));

  // 2. HTTPS enforcement middleware for production (Cloudflare / GCP Cloud Run context)
  app.use((req, res, next) => {
    if (process.env.NODE_ENV === 'production') {
      const isSecure = req.secure || req.headers['x-forwarded-proto'] === 'https';
      if (!isSecure) {
        logger.info('Redirecting plain HTTP request to secure HTTPS', { url: req.url });
        return res.redirect(301, `https://${req.headers.host}${req.url}`);
      }
    }
    next();
  });

  // 3. Body and cookie parsing
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(cookieParser());

  // 4. Rate limiting for backend API routes
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 150, // Limit each IP to 150 requests per windowMs
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: {
      success: false,
      error: 'Too many requests from this IP, please try again after 15 minutes.'
    }
  });
  app.use('/api', apiLimiter);

  // 5. API Router
  app.use('/api', apiRouter);

  // Dynamic Sitemap Route
  app.get('/sitemap.xml', serveSitemap);

  // 6. Vite integration as middleware for dev, static serving for production
  if (process.env.NODE_ENV !== 'production') {
    logger.info('Starting Express server in DEVELOPMENT mode with Vite Middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    logger.info('Starting Express server in PRODUCTION mode...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    logger.info(`Server running successfully on port ${PORT}`);
  });
}

startServer().catch((err) => {
  logger.error('Failed to start full-stack server:', { error: err.message || err });
});
