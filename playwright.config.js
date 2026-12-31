
const path = require('path');
const dotenv = require('dotenv');

const environment = process.env.TEST_ENV || 'qa';

// Load environment-specific configuration
const envPath = path.resolve(__dirname, `.env.${environment}`);

const envResult = dotenv.config({
  path: envPath
});

// Require environment file locally.
// GitHub Actions provides BASE_URL through workflow environment variables.
if (envResult.error && !process.env.CI) {
  throw new Error(
    `Environment configuration file not found: .env.${environment}`
  );
}

// Production execution requires explicit authorization
if (
  environment === 'production' &&
  process.env.ALLOW_PRODUCTION_TESTS !== 'true'
) {
  throw new Error(
    'Production tests are blocked. Set ALLOW_PRODUCTION_TESTS=true only when execution is explicitly authorized.'
  );
}

// Validate BASE_URL
if (!process.env.BASE_URL) {
  throw new Error(
    `BASE_URL is missing in .env.${environment}`
  );
}

// Validate URL format
try {
  new URL(process.env.BASE_URL);
} catch {
  throw new Error(
    `Invalid BASE_URL in .env.${environment}`
  );
}

const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never'
    }]
  ],

  use: {
    baseURL: process.env.BASE_URL,
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 30000
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] }
    }
  ]
});
