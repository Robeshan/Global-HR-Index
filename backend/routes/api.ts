import { Router } from 'express';

export const apiRouter = Router();

// Health check endpoint
apiRouter.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Define more backend API routes here (e.g. /companies, /leads, etc.)
