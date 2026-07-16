import { Router } from 'express';
import { handleAdBid, serveAd, getAdminBids, handleAdminOverride, handleAdRenew } from '../controllers/adAuction';
import { serveBadgeEmbed } from '../controllers/badgeEmbed';
import { registerController, loginController, logoutController, meController } from '../controllers/auth';
import { authenticateSession, requireRole } from '../utils/authMiddleware';

export const apiRouter = Router();

// Health check endpoint
apiRouter.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Authentication routes
apiRouter.post('/auth/register', registerController);
apiRouter.post('/auth/login', loginController);
apiRouter.post('/auth/logout', logoutController);
apiRouter.get('/auth/me', meController);

// Trust Badge dynamic SVG embed route (Public)
apiRouter.get('/badges/embed/:slug', serveBadgeEmbed);

// Public Ad Serving route
apiRouter.get('/ads/serve', serveAd);

// Secure Ad Auction Bidding and Renewals (Super Admin or Company User)
apiRouter.post('/ads/bid', authenticateSession, requireRole(['Super Admin', 'Company User']), handleAdBid);
apiRouter.post('/ads/renew', authenticateSession, requireRole(['Super Admin', 'Company User']), handleAdRenew);

// Strictly Protected Admin Overrides and Listing (Super Admin ONLY)
apiRouter.get('/ads/admin', authenticateSession, requireRole(['Super Admin']), getAdminBids);
apiRouter.post('/ads/admin/override', authenticateSession, requireRole(['Super Admin']), handleAdminOverride);
