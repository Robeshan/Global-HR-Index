export const logMessage = (level: 'INFO' | 'WARN' | 'ERROR', message: string, meta?: any) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] [${level}] ${message}`, meta ? JSON.stringify(meta) : '');
};

export const sanitizeString = (input: string): string => {
  return input.trim().replace(/[<>]/g, ''); // Basic XSS sanitization helper
};
