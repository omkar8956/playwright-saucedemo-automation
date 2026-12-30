# Playwright Automation Framework | SauceDemo

![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33?logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)

An advanced end-to-end test automation framework built using **Playwright, JavaScript and Page Object Model (POM)** to validate the SauceDemo web application.

The framework demonstrates reusable test architecture, data-driven testing, API validation, cross-browser execution, custom fixtures, test tagging and CI/CD integration.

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

**Application under test:** https://www.saucedemo.com/

**API test endpoint:** https://jsonplaceholder.typicode.com/

## Key Features

- Page Object Model (POM) architecture.
- Data-driven login testing.
- Functional and regression testing.
- Smoke and sanity testing.
- Shopping cart validation.
- Checkout workflow testing.
- Product inventory and sorting validation.
- Product details testing.
- API response validation.
- Custom Playwright fixtures.
- Role-based testing.
- Problem-user behaviour testing.
- Cross-browser testing with Chromium and WebKit.
- Test tagging for selective execution.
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
│   └── loginData.js
│
├── tests/
│   ├── api/
│   │   └── api.spec.js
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

## Test Execution Commands

### Execute all tests

```bash
npx playwright test
```

### Execute tests in individual browsers

```bash
npx playwright test --project=chromium
npx playwright test --project=webkit
```

### Execute tests with visible browser

```bash
npx playwright test --headed
```

### Interactive test runner

```bash
npx playwright test --ui
```

### Execute tests by tags

```bash
npx playwright test --grep "@smoke"
npx playwright test --grep "@regression"
npx playwright test --grep "@sanity"
npx playwright test --grep "@api"
```

### View HTML report

```bash
npx playwright show-report
```

**Windows PowerShell note:** If PowerShell blocks npm or npx scripts, use `npm.cmd` and `npx.cmd` instead.

## Test Coverage

| Module | Coverage |
|---|---|
| Login | Valid, invalid and locked-user login |
| Inventory | Product display and sorting |
| Shopping Cart | Add, remove and cart validation |
| Checkout | Customer details and order completion |
| Product Details | Product information and cart actions |
| API | Status code, response fields and content type |
| Fixtures | Reusable authenticated browser setup |
| User Roles | Standard, locked and problem users |
| Problem User | Sorting and application behaviour |

## Test Execution Summary

**Latest locally confirmed execution: 62 passed.**

The suite runs against Chromium and WebKit. The execution count represents test executions across the configured browsers, not necessarily 62 unique test scenarios.

## Reporting and Debugging

The framework is configured to capture:

- Screenshots on test failure.
- Videos for failed tests.
- Playwright traces for debugging.
- HTML execution reports.

To inspect a failed test trace:

```bash
npx playwright show-trace test-results/your-trace.zip
```

## CI/CD Integration

GitHub Actions is configured to automatically execute the Playwright test suite when changes are pushed to the `main` branch or a pull request is created.

The workflow:

1. Checks out the repository.
2. Installs Node.js.
3. Installs npm dependencies.
4. Installs Chromium and WebKit.
5. Executes Playwright tests.
6. Uploads the HTML report as a workflow artifact.

Workflow file:

`.github/workflows/playwright.yml`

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
- Test Design and Execution
- Defect Analysis
- Git and GitHub
- CI/CD Automation

## Author

**Omkar Panditrao**

QA Engineer | Functional Testing | Automation Testing

GitHub: https://github.com/omkar8956

---

*This project is developed for learning, demonstrating and practising modern QA automation engineering concepts.*

- [Issues and Root Cause Analysis (RCA)](test-documentation/Issues-and-RCA.md)
- [Test Execution Report](test-documentation/Test-Execution-Report.md)