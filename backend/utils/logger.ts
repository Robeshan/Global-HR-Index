import winston from 'winston';

const { combine, timestamp, json, colorize, printf } = winston.format;

// Format to map Winston levels to Google Cloud Logging severity keys
const gcpSeverityFormat = winston.format((info) => {
  const severityMap: Record<string, string> = {
    error: 'ERROR',
    warn: 'WARNING',
    info: 'INFO',
    http: 'DEBUG',
    verbose: 'DEBUG',
    debug: 'DEBUG',
    silly: 'DEFAULT',
  };
  info.severity = severityMap[info.level] || 'DEFAULT';
  return info;
});

// Custom format for clean development console output
const devFormat = printf(({ level, message, timestamp, ...metadata }) => {
  let msg = `${timestamp} [${level}]: ${message}`;
  if (Object.keys(metadata).length > 0) {
    msg += ` ${JSON.stringify(metadata)}`;
  }
  return msg;
});

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: process.env.NODE_ENV === 'production' 
    ? combine(gcpSeverityFormat(), timestamp(), json())
    : combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), colorize(), devFormat),
  transports: [
    new winston.transports.Console()
  ]
});
