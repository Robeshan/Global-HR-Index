import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { logger } from './logger';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secure-enterprise-jwt-secret-key-2026';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    name: string;
    email: string;
    role: 'Super Admin' | 'Company User' | 'Reviewer' | 'Visitor';
  };
}

// 1. Authenticate user session
export const authenticateSession = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const token = req.cookies?.hr_session;

  if (!token) {
    logger.warn('Unauthenticated access attempt blocked', { path: req.path, ip: req.ip });
    return res.status(401).json({ success: false, error: 'Unauthorized: No active session. Please log in.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    req.user = decoded;
    next();
  } catch (err: any) {
    logger.warn('Invalid session token blocked', { path: req.path, error: err.message });
    res.clearCookie('hr_session');
    return res.status(401).json({ success: false, error: 'Session expired or invalid. Please log in again.' });
  }
};

// 2. Enforce specific roles
export const requireRole = (allowedRoles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized: Session required.' });
    }

    if (!allowedRoles.includes(req.user.role)) {
      logger.warn('Unauthorized role access blocked', { 
        email: req.user.email, 
        role: req.user.role, 
        required: allowedRoles, 
        path: req.path 
      });
      return res.status(403).json({ success: false, error: 'Forbidden: You do not have permission to perform this action.' });
    }

    next();
  };
};
