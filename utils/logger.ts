/**
 * utils/logger.ts
 * Winston-based logger for structured, levelled logging.
 * Log level is driven by the LOG_LEVEL environment variable.
 */

import * as winston from 'winston';
import * as path from 'path';
import * as fs from 'fs';

// Ensure the log directory exists
const LOG_DIR = path.resolve(__dirname, '../reports/logs');
if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
}

const { combine, timestamp, printf, colorize, errors } = winston.format;

// ─── Custom Format ─────────────────────────────────────────────────────────

const logFormat = printf(({ level, message, timestamp: ts, stack }) => {
  const base = `[${ts}] [${level.toUpperCase()}] ${message}`;
  return stack ? `${base}\n${stack}` : base;
});

// ─── Logger Instance ───────────────────────────────────────────────────────

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',

  format: combine(
    errors({ stack: true }),
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    logFormat,
  ),

  transports: [
    // Console transport (colourised)
    new winston.transports.Console({
      format: combine(
        colorize({ all: true }),
        timestamp({ format: 'HH:mm:ss' }),
        logFormat,
      ),
    }),

    // Rotating daily file — all levels
    new winston.transports.File({
      filename: path.join(LOG_DIR, 'test-run.log'),
      maxsize: 5 * 1024 * 1024,  // 5 MB
      maxFiles: 5,
    }),

    // Errors-only file
    new winston.transports.File({
      filename: path.join(LOG_DIR, 'errors.log'),
      level: 'error',
    }),
  ],
});

// ─── Helper Wrappers ───────────────────────────────────────────────────────

/** Log the start of a test with step context */
export function logStep(step: string): void {
  logger.info(`▶ STEP: ${step}`);
}

/** Log the end of a test step */
export function logStepResult(step: string, passed: boolean): void {
  if (passed) {
    logger.info(`✔ PASS: ${step}`);
  } else {
    logger.error(`✖ FAIL: ${step}`);
  }
}

/** Log an API request summary */
export function logApiRequest(method: string, url: string, status?: number): void {
  logger.debug(`API ${method.toUpperCase()} → ${url}${status ? ` (${status})` : ''}`);
}
