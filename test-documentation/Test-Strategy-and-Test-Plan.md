# Test Strategy and Test Plan
## Playwright SauceDemo Automation Framework

| Document field | Details |
|---|---|
| Project | SauceDemo Web Application Automation |
| Document type | Test Strategy and Test Plan |
| Automation tool | Playwright Test |
| Programming language | JavaScript |
| Browsers configured | Chromium and WebKit |
| Test approach | UI and API automation |
| Framework design | Page Object Model (POM), custom fixtures, data-driven testing |
| CI/CD | GitHub Actions |
| Application under test | https://www.saucedemo.com/ |
| Practice API | https://jsonplaceholder.typicode.com/posts/1 |
| Author | Omkar Panditrao |

---

# Part A: Test Strategy

## 1. Purpose
Define the overall approach for validating the SauceDemo application through automated UI and API tests, including objectives, scope, test types, tools, execution, and completion criteria.

## 2. Testing Objectives
1. Validate critical workflows: login, inventory, product details, cart, and checkout.
2. Verify expected behaviour for different user roles.
3. Validate product information and sorting functionality.
4. Verify selected API response properties using a separate practice API.
5. Execute tests across Chromium and WebKit.
6. Investigate failures using Playwright debugging evidence.
7. Maintain reusable, readable, and maintainable automated tests.
8. Run tests locally and through GitHub Actions.

## 3. Scope of Testing

### 3.1 In Scope

**UI functional testing**
- Application accessibility and smoke validation.
- Login with valid, invalid, and locked-out user credentials.
- Inventory product visibility.
- Product sorting by name and price.
- Product details information.
- Add and remove products from the shopping cart.
- Checkout information validation and successful checkout.
- Standard, locked-out, and problem-user behaviour.

**API testing**
- HTTP status validation.
- Response body and expected field validation.
- Content-type validation for the JSONPlaceholder practice endpoint.

**Automation and execution**
- Page Object Model implementation.
- Data-driven login scenarios.
- Reusable custom fixtures.
- Chromium and WebKit execution.
- HTML report, screenshots, videos, and traces on failure according to configuration.
- GitHub Actions workflow execution.

### 3.2 Out of Scope
- Production performance and load testing.
- Security and penetration testing.
- Accessibility audit against WCAG.
- Mobile-device and responsive-layout certification.
- Real payment gateway integration or payment processing.
- Backend API testing of SauceDemo. JSONPlaceholder is a separate practice API.
- Full compatibility testing across all browsers and operating systems.

## 4. Test Approach

| Test category | Purpose |
|---|---|
| Smoke | Quickly verify application accessibility and core entry points. |
| Sanity | Validate selected functionality such as fixtures and user-role access. |
| Regression | Validate login, inventory, product, cart, checkout, and problem-user scenarios. |
| API | Validate the practice API's status, response fields, and content type. |
| Cross-browser | Execute configured tests in Chromium and WebKit. |

Tests are grouped using tags such as `@smoke`, `@sanity`, `@regression`, and `@api`.

## 5. Automation Framework Strategy
- **Page Object Model:** Page-specific locators and actions are maintained in classes under `pages/`.
- **Reusable fixtures:** Common setup and user-role authentication are maintained in `fixtures/testFixtures.js`.
- **Test data separation:** Login data is maintained separately under `test-data/`.
- **Independent scenarios:** Each test should validate a clear behaviour and avoid depending on another test's execution.
- **Stable locators:** Prefer unique attributes and scope locators to the relevant page section.
- **Debugging evidence:** Use configured screenshots, videos, traces, and HTML reports to investigate failures.
- **Cross-browser execution:** Use the configured Chromium and WebKit projects.

## 6. Test Environment

| Item | Configuration |
|---|---|
| Application | SauceDemo public demo website |
| API practice endpoint | JSONPlaceholder |
| Automation framework | Playwright Test |
| Language | JavaScript |
| Runtime | Node.js |
| Browser projects | Chromium and WebKit |
| Source control | Git and GitHub |
| CI/CD | GitHub Actions |
| Local terminal | Windows PowerShell |

Record exact Node.js and Playwright versions from the current environment and lockfile when preparing a formal execution cycle.

## 7. Entry Criteria
- The application or practice endpoint is reachable.
- Node.js and project dependencies are installed.
- Playwright browser binaries for configured projects are installed.
- Test code and required test data are available.
- Test configuration is valid.
- Intended test files are discoverable by Playwright.

## 8. Exit Criteria
- Planned test scenarios have been executed.
- Pass and fail results have been reviewed.
- Failed tests have been investigated and documented.
- Relevant defects or automation issues have been recorded.
- Required retesting has been completed.
- The execution report has been updated.

A passing automation run does not certify the application as production-ready. It provides evidence for the scenarios included in this project.

## 9. Defect and Failure Management
1. Review the failed test name and error message.
2. Check the Playwright HTML report.
3. Inspect screenshot, video, and trace when available.
4. Determine whether the cause is an application, test-data, environment, or automation issue.
5. Record observed and expected behaviour, reproduction steps, and evidence.
6. Correct the issue or raise it for investigation.
7. Rerun the affected test and relevant regression tests.
8. Update execution and RCA documentation where appropriate.

## 10. Risks and Mitigations

| Risk | Mitigation |
|---|---|
| Demo application availability or behaviour changes | Recheck the application and review failures before classifying them as product defects. |
| Unstable or overly broad locators | Use stable attributes and scope locators to the correct page component. |
| Browser-specific behaviour | Execute tests in both configured browser projects. |
| Test data or user-role behaviour changes | Keep test data centralised and verify role-specific expectations. |
| CI differs from local environment | Review workflow logs and use the lockfile for reproducible dependency installation. |
| Practice API availability changes | Investigate API endpoint failures separately from SauceDemo UI results. |

---

# Part B: Test Plan

## 11. Test Plan Overview
This test plan describes execution of scenarios included in the current automation framework. It maps coverage to test files and defines how the suite is run.

## 12. Test Coverage and Mapping

| Area | Coverage | Test file |
|---|---|---|
| Smoke | Application accessibility and basic page elements | `tests/ui/smoke.spec.js` |
| Login | Valid, invalid, and locked-out credentials | `tests/ui/login.spec.js` |
| Cart | Add, verify, and remove products | `tests/ui/cart.spec.js` |
| Checkout | Checkout information, required fields, and successful completion | `tests/ui/checkout.spec.js` |
| Inventory | Product count and name/price sorting | `tests/ui/inventory.spec.js` |
| Product details | Product information, add to cart, and return to inventory | `tests/ui/productDetails.spec.js` |
| Fixtures | Authenticated access and inventory access | `tests/ui/fixture.spec.js` |
| User roles | Standard, locked-out, and problem users | `tests/ui/userRoles.spec.js` |
| Problem user | Login, inventory, sorting behaviour, and cart action | `tests/ui/problemUser.spec.js` |
| API | Response status, body fields, and content type | `tests/api/api.spec.js` |

## 13. Test Execution Schedule
Suggested execution sequence:
1. Run smoke tests to check basic application availability.
2. Run sanity tests for selected fixture and user-role checks.
3. Run regression tests for the main UI workflows.
4. Run API tests against the practice API.
5. Run the complete suite across configured browser projects.
6. Review the HTML report and investigate failures.

This is a suggested sequence. The GitHub Actions workflow may execute the complete suite according to its configured command.

## 14. Execution Commands

Run all tests:
```powershell
npx.cmd playwright test
```

List discovered tests:
```powershell
npx.cmd playwright test --list
```

Run smoke tests:
```powershell
npx.cmd playwright test --grep "@smoke"
```

Run sanity tests:
```powershell
npx.cmd playwright test --grep "@sanity"
```

Run regression tests:
```powershell
npx.cmd playwright test --grep "@regression"
```

Run API tests:
```powershell
npx.cmd playwright test --grep "@api"
```

Run only Chromium:
```powershell
npx.cmd playwright test --project=chromium
```

Run only WebKit:
```powershell
npx.cmd playwright test --project=webkit
```

Run in headed mode:
```powershell
npx.cmd playwright test --headed
```

Open the HTML report:
```powershell
npx.cmd playwright show-report
```

## 15. Reporting
The framework is configured to generate a Playwright HTML report. Screenshots, videos, and traces are retained on failure according to the project configuration.

For each execution cycle, record:
- Execution date and environment.
- Browser project(s).
- Test category or command executed.
- Total tests, passed, failed, skipped, and retries.
- Failure summary and investigation status.
- Defects or automation issues identified.
- Retest outcome.

Do not reuse old execution counts as the result of a new run. Record the actual output from the relevant execution.

## 16. Deliverables
- Playwright automation source code.
- Page Object Model classes.
- Test data and custom fixtures.
- Playwright configuration.
- GitHub Actions workflow.
- HTML test execution report generated by Playwright.
- Test Execution Report documentation.
- Issues and Root Cause Analysis documentation.
- This Test Strategy and Test Plan.

## 17. Approval and Review
This document describes the current scope and approach of the portfolio automation project. Review and update it when test coverage, browser configuration, application workflows, or framework architecture changes.

**Prepared by:** Omkar Panditrao  
**Project:** Playwright SauceDemo Automation Framework
