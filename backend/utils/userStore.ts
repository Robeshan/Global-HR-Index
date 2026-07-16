import fs from 'fs';
import path from 'path';
import bcryptjs from 'bcryptjs';
import { logger } from './logger';

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'Super Admin' | 'Company User' | 'Reviewer' | 'Visitor';
  created_at: string;
}

const DATA_DIR = path.join(process.cwd(), 'backend', 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

export function loadUsers(): UserRecord[] {
  try {
    if (!fs.existsSync(USERS_FILE)) {
      // Seed with a default Super Admin user
      const defaultAdminPassword = 'IntalentAsia2026!';
      const salt = bcryptjs.genSaltSync(10);
      const passwordHash = bcryptjs.hashSync(defaultAdminPassword, salt);
      
      const defaultUsers: UserRecord[] = [
        {
          id: 'usr-admin',
          name: 'Platform Super Admin',
          email: 'growthmarketing@intalent.asia',
          passwordHash,
          role: 'Super Admin',
          created_at: new Date().toISOString()
        }
      ];
      
      fs.writeFileSync(USERS_FILE, JSON.stringify(defaultUsers, null, 2), 'utf-8');
      logger.info('Created default Super Admin user at seed time');
      return defaultUsers;
    }
    
    const raw = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err: any) {
    logger.error('Failed to load users from store:', { error: err.message });
    return [];
  }
}

export function saveUsers(users: UserRecord[]): boolean {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
    return true;
  } catch (err: any) {
    logger.error('Failed to save users to store:', { error: err.message });
    return false;
  }
}
