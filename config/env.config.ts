/**
 * config/env.config.ts
 * Centralised environment configuration loader.
 * All test files should import from here instead of process.env directly.
 */

export interface EnvConfig {
  baseURL: string;
  testUserEmail: string;
  testUserPassword: string;
  apiBaseURL: string;
  logLevel: string;
  headless: boolean;
  env: string;
}

function getRequired(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(
      `[EnvConfig] Required environment variable "${key}" is not set. ` +
      `Make sure the correct .env.<env> file is loaded.`
    );
  }
  return value;
}

function getOptional(key: string, defaultValue: string): string {
  return process.env[key] || defaultValue;
}

export const envConfig: EnvConfig = {
  env:              getOptional('TEST_ENV', 'qa'),
  baseURL:          getOptional('BASE_URL', 'https://www.kapruka.com'),
  testUserEmail:    getOptional('TEST_USER_EMAIL', ''),
  testUserPassword: getOptional('TEST_USER_PASSWORD', ''),
  apiBaseURL:       getOptional('API_BASE_URL', 'https://www.kapruka.com/api'),
  logLevel:         getOptional('LOG_LEVEL', 'info'),
  headless:         getOptional('HEADLESS', 'true') === 'true',
};
