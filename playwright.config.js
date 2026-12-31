const path = require('path');

require('dotenv').config({
  path: path.resolve(__dirname, '.env')
});

console.log('Loaded BASE_URL:', process.env.BASE_URL);
require('dotenv').config();
console.log('BASE_URL:', process.env.BASE_URL);
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

  // Location of test files
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // CI configuration
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  // Reporting
  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never'
    }]
  ],

  // Common configuration
  use: {
    baseURL: process.env.BASE_URL,

    headless: true,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',

    actionTimeout: 10000,
    navigationTimeout: 30000
  },

  // Browser configurations
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome']
      }
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari']
      }
    }
  ]

});
