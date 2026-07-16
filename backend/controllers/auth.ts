import { Request, Response } from 'express';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { loadUsers, saveUsers, UserRecord } from '../utils/userStore';
import { logger } from '../utils/logger';

const JWT_SECRET = process.env.JWT_SECRET || 'super-secure-enterprise-jwt-secret-key-2026';

// Password Validation Helper
const validatePassword = (password: string): boolean => {
  if (password.length < 12) return false;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasDigit = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  return hasUpper && hasLower && hasDigit && hasSpecial;
};

// 1. User Registration
export const registerController = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role = 'Company User' } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Name, email, and password are required' });
    }

    // Strict Domain Check: Only @intalent.asia allowed
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail.endsWith('@intalent.asia')) {
      logger.warn('Registration blocked: domain mismatch', { email: normalizedEmail });
      return res.status(403).json({ success: false, error: 'Only @intalent.asia email addresses are allowed to register.' });
    }

    // Strong Password Policy Check
    if (!validatePassword(password)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Password must be at least 12 characters long and contain uppercase, lowercase, numbers, and special characters.' 
      });
    }

    const users = loadUsers();
    const existing = users.find(u => u.email.toLowerCase() === normalizedEmail);
    if (existing) {
      return res.status(409).json({ success: false, error: 'User with this email already exists.' });
    }

    // Hash password with bcryptjs
    const salt = bcryptjs.genSaltSync(10);
    const passwordHash = bcryptjs.hashSync(password, salt);

    const newUser: UserRecord = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      role: role === 'Super Admin' ? 'Super Admin' : 'Company User', // Limit Admin creation to safe bounds or preset
      created_at: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    logger.info('User registered successfully', { email: normalizedEmail, role: newUser.role });

    return res.status(201).json({
      success: true,
      message: 'User registered successfully. You can now login.'
    });

  } catch (err: any) {
    logger.error('Registration error:', { error: err.message });
    return res.status(500).json({ success: false, error: 'Internal server error during registration.' });
  }
};

// 2. User Login with HttpOnly Cookie
export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const users = loadUsers();
    const user = users.find(u => u.email.toLowerCase() === normalizedEmail);

    if (!user) {
      logger.warn('Login attempt failed: user not found', { email: normalizedEmail });
      return res.status(401).json({ success: false, error: 'Invalid email or password.' });
    }

    // Compare password hashes
    const match = bcryptjs.compareSync(password, user.passwordHash);
    if (!match) {
      logger.warn('Login attempt failed: password mismatch', { email: normalizedEmail });
      return res.status(401).json({ success: false, error: 'Invalid email or password.' });
    }

    // Generate JWT token containing user context
    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Set the cookie with secure properties (HttpOnly, Secure, SameSite)
    res.cookie('hr_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    logger.info('User logged in successfully', { email: normalizedEmail, role: user.role });

    return res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (err: any) {
    logger.error('Login error:', { error: err.message });
    return res.status(500).json({ success: false, error: 'Internal server error during login.' });
  }
};

// 3. User Logout
export const logoutController = async (req: Request, res: Response) => {
  try {
    res.clearCookie('hr_session');
    return res.json({ success: true, message: 'Logged out successfully.' });
  } catch (err: any) {
    logger.error('Logout error:', { error: err.message });
    return res.status(500).json({ success: false, error: 'Internal server error during logout.' });
  }
};

// 4. Verify Active Session (Get Current Logged in User)
export const meController = async (req: Request, res: Response) => {
  try {
    const token = req.cookies.hr_session;
    if (!token) {
      return res.status(401).json({ success: false, error: 'No active session.' });
    }

    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      return res.json({
        success: true,
        user: {
          id: decoded.id,
          name: decoded.name,
          email: decoded.email,
          role: decoded.role
        }
      });
    } catch (jwtErr) {
      res.clearCookie('hr_session');
      return res.status(401).json({ success: false, error: 'Session expired or invalid.' });
    }
  } catch (err: any) {
    logger.error('Session verification error:', { error: err.message });
    return res.status(500).json({ success: false, error: 'Internal server error.' });
  }
};
