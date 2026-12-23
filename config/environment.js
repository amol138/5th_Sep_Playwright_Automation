import dotenv from 'dotenv';
import path from 'node:path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const testEnvironment = (process.env.TEST_ENV || 'QA').toUpperCase();

dotenv.config({
  path: path.resolve(process.cwd(), `.env.${testEnvironment.toLowerCase()}`),
  override: true,
});

const environmentConfigs = {
  QA: {
    sauceDemoUrl: process.env.SAUCE_DEMO_QA_URL || 'https://www.saucedemo.com',
    emoscapeUrl: process.env.EMOSCAPE_QA_URL || 'http://172.16.1.164:3000',
  },
  UAT: {
    sauceDemoUrl: process.env.SAUCE_DEMO_UAT_URL,
    emoscapeUrl: process.env.EMOSCAPE_UAT_URL,
  },
  PROD: {
    sauceDemoUrl: process.env.SAUCE_DEMO_PROD_URL,
    emoscapeUrl: process.env.EMOSCAPE_PROD_URL,
  },
};

export function getEnvironmentConfig() {
  const config = environmentConfigs[testEnvironment];

  if (!config) {
    throw new Error(`Unsupported TEST_ENV: ${testEnvironment}`);
  }

  if (!config.sauceDemoUrl || !config.emoscapeUrl) {
    throw new Error(`URLs must be configured for ${testEnvironment}`);
  }

  return config;
}

export function getRequiredEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} must be set`);
  }

  return value;
}
