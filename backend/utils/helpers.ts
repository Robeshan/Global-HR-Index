import { logger } from './logger';

export const logMessage = (level: 'INFO' | 'WARN' | 'ERROR', message: string, meta?: any) => {
  const lowercaseLevel = level.toLowerCase() as 'info' | 'warn' | 'error';
  logger[lowercaseLevel](message, meta);
};

export const sanitizeString = (input: string): string => {
  return input.trim().replace(/[<>]/g, ''); // Basic XSS sanitization helper
};
