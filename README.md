

# Playwright Automation Framework | SauceDemo

![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33?logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)

An advanced end-to-end test automation framework built using **Playwright, JavaScript and Page Object Model (POM)** to validate the SauceDemo web application.

The framework demonstrates reusable test architecture, data-driven testing, API validation, cross-browser execution, custom fixtures, test tagging, environment management and CI/CD integration.

## Project Overview

| Detail | Description |
|---|---|
| Project | SauceDemo Automation |
| Automation Tool | Playwright Test |
| Programming Language | JavaScript |
| Framework | Page Object Model |
| Browsers | Chromium, WebKit |
| API Testing | JSONPlaceholder |
| Test Reporting | Playwright HTML Report |
| CI/CD | GitHub Actions |
| Version Control | Git and GitHub |
| Environment Management | dotenv and cross-env |

**Application under test:** https://www.saucedemo.com/

**API test endpoint:** https://jsonplaceholder.typicode.com/

> JSONPlaceholder is a separate practice API used to demonstrate API testing and UI/API integration. It is not the SauceDemo application's backend API.

## Key Features

- Page Object Model (POM) architecture.
- Data-driven login testing.
- Centralized test credentials and test data.
- Functional and regression testing.
- Smoke and sanity testing.
- Shopping cart validation.
- Checkout workflow testing.
- Product inventory and sorting validation.
- Product details testing.
- API response validation.
- API and UI integration testing.
- Custom Playwright fixtures.
- Role-based testing.
- Problem-user behaviour testing.
- Cross-browser testing with Chromium and WebKit.
- Test tagging for selective execution.
- Multi-environment configuration.
- Production execution safety guard.
- BASE_URL presence and URL format validation.
- Screenshot, video and trace capture on failures.
- HTML execution reports.
- GitHub Actions CI/CD pipeline.

## Project Structure

```text
playwright-saucedemo-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── api/
│   └── apiHelper.js
│
├── constants/
│
├── fixtures/
│   └── testFixtures.js
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CheckoutPage.js
│   └── ProductDetailsPage.js
│
├── test-data/
│   ├── loginData.js
│   └── userCredentials.js
│
├── tests/
│   ├── api/
│   │   ├── api.spec.js
│   │   └── uiIntegration.spec.js
│   │
│   └── ui/
│       ├── smoke.spec.js
│       ├── login.spec.js
│       ├── cart.spec.js
│       ├── checkout.spec.js
│       ├── inventory.spec.js
│       ├── productDetails.spec.js
│       ├── fixture.spec.js
│       ├── userRoles.spec.js
│       └── problemUser.spec.js
│
├── test-documentation/
│   ├── Issues-and-RCA.md
│   ├── Test-Execution-Report.md
│   ├── Product-Details-Locator-Issue-and-RCA.md
│   └── Test-Strategy-and-Test-Plan.md
│
├── utils/
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

### Clone the repository

```bash
git clone https://github.com/omkar8956/playwright-saucedemo-automation.git
cd playwright-saucedemo-automation
```

### Install dependencies

```bash
npm install
```

### Install Playwright browsers

```bash
npx playwright install chromium webkit
```

### Environment configuration

The framework supports three environment profiles:

| Environment | Configuration file |
|---|---|
| QA | `.env.qa` |
| Staging | `.env.staging` |
| Production | `.env.production` |

Example environment configuration:

```env
BASE_URL=https://www.saucedemo.com
```

Set the `TEST_ENV` variable to select an environment. The framework loads the corresponding environment file using dotenv.

**Important:** The current QA, staging and production profiles all point to SauceDemo for framework practice. They are configuration profiles, not separate deployed environments.

Environment files are excluded from Git using `.gitignore`. Do not commit real credentials or sensitive environment values.

### Environment safety validations

The Playwright configuration includes:

- Validation that the selected environment file exists.
- Validation that `BASE_URL` is present.
- Validation that `BASE_URL` has a valid URL format.
- Production execution blocked by default unless explicitly authorized.

## Test Execution Commands

### Execute all tests

```powershell
npm.cmd test
```

### Execute tests by environment

```powershell
npm.cmd run test:qa
npm.cmd run test:staging
npm.cmd run test:production
```

Production execution is intentionally blocked unless explicit authorization is provided through the environment variable `ALLOW_PRODUCTION_TESTS=true`.

### Execute smoke tests

```powershell
npm.cmd run test:qa:smoke
npm.cmd run test:staging:smoke
npm.cmd run test:production:smoke
```

### Execute regression tests

```powershell
npm.cmd run test:qa:regression
npm.cmd run test:staging:regression
```

### Execute integration tests

```powershell
npm.cmd run test:qa:integration
```

### Execute tests in individual browsers

```powershell
npx.cmd playwright test --project=chromium
npx.cmd playwright test --project=webkit
```

### Execute tests with visible browser

```powershell
npm.cmd run test:headed
```

### Interactive test runner

```powershell
npm.cmd run test:ui
```

### Execute tests by tags

```powershell
npx.cmd playwright test --grep "@smoke"
npx.cmd playwright test --grep "@regression"
npx.cmd playwright test --grep "@sanity"
npx.cmd playwright test --grep "@api"
npx.cmd playwright test --grep "@integration"
```

### View HTML report

```powershell
npm.cmd run report
```

### Debug test traces

```powershell
npx.cmd playwright show-trace test-results/your-trace.zip
```

**Windows PowerShell note:** Use `npm.cmd` and `npx.cmd` if PowerShell blocks npm or npx scripts because of its execution policy.

## Test Coverage

| Module | Coverage |
|---|---|
| Login | Valid, invalid and locked-user login |
| Inventory | Product display and sorting |
| Shopping Cart | Add, remove and cart validation |
| Checkout | Customer details and order completion |
| Product Details | Product information and cart actions |
| API | Status code, response fields and content type |
| API/UI Integration | API response followed by UI login and inventory validation |
| Fixtures | Reusable authenticated browser setup |
| User Roles | Standard, locked and problem users |
| Problem User | Sorting and application behaviour |
| Smoke | Application accessibility and login page elements |

## Test Execution Summary

**Latest locally confirmed execution: 64 passed.**

| Execution Metric | Result |
|---|---:|
| Total Test Executions | 64 |
| Passed | 64 |
| Failed | 0 |
| Skipped | 0 |
| Chromium | 32 passed |
| WebKit | 32 passed |
| Execution Duration | 29.4 seconds |

The execution count represents test executions across both configured browsers, not necessarily 64 unique test scenarios.

## Reporting and Debugging

The framework is configured to capture:

- Screenshots on test failure.
- Videos for failed tests.
- Playwright traces for debugging.
- HTML execution reports.

These reports help investigate failures, inspect browser behaviour and identify locator or application issues.

## CI/CD Integration

GitHub Actions automatically executes the Playwright test suite when changes are pushed to the `main` branch or a pull request is created.

The workflow:

1. Checks out the repository.
2. Installs Node.js.
3. Installs npm dependencies.
4. Installs Chromium and WebKit.
5. Executes Playwright tests.
6. Uploads the HTML report as a workflow artifact.

Workflow file:

`.github/workflows/playwright.yml`

## Test Documentation

Detailed project documentation:

- [Issues and Root Cause Analysis](test-documentation/Issues-and-RCA.md)
- [Test Execution Report](test-documentation/Test-Execution-Report.md)
- [Product Details Locator Issue and RCA](test-documentation/Product-Details-Locator-Issue-and-RCA.md)
- [Test Strategy and Test Plan](test-documentation/Test-Strategy-and-Test-Plan.md)

## Skills Demonstrated

- Functional Testing
- UI Automation Testing
- API Testing
- JavaScript
- Playwright Test
- Page Object Model
- Data-driven Testing
- Cross-browser Testing
- Custom Fixtures
- Environment Configuration
- Test Design and Execution
- Defect Analysis and Root Cause Analysis
- Git and GitHub
- CI/CD Automation

## Author

**Omkar Panditrao**

QA Engineer | Functional Testing | Automation Testing

GitHub: https://github.com/omkar8956

---

*This project is developed for learning, demonstrating and practising modern QA automation engineering concepts.*

