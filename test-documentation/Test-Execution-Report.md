# Test Execution Report

## SauceDemo Playwright Automation Framework

### 1. Project Information

| Field | Details |
|---|---|
| Project Name | SauceDemo Automation |
| Application | https://www.saucedemo.com/ |
| Automation Tool | Playwright |
| Programming Language | JavaScript |
| Framework | Page Object Model |
| Execution Browsers | Chromium and WebKit |
| API Testing | JSONPlaceholder |
| Reporting Tool | Playwright HTML Report |
| CI/CD | GitHub Actions |
| Test Execution Status | Passed |

### 2. Execution Summary

**Latest confirmed complete execution:** 62 successful test executions.

| Metric | Result |
|---|---:|
| Total Executions | 62 |
| Passed | 62 |
| Failed | 0 |
| Skipped | 0 |
| Pass Percentage | 100% |

*These figures represent the previously confirmed complete execution. Update them after every new full-suite run.*

### 3. Module-Wise Execution Summary

| Test Module | Executions | Status |
|---|---:|---|
| Login Testing | 6 | Passed |
| Shopping Cart | 6 | Passed |
| Checkout | 6 | Passed |
| API Testing | 4 | Passed |
| Inventory Testing | 10 | Passed |
| Product Details | 10 | Passed |
| Custom Fixtures | 4 | Passed |
| User Role Testing | 6 | Passed |
| Problem User Testing | 10 | Passed |
| **Total** | **62** | **Passed** |

### 4. Browser Coverage

The automation suite is configured to execute against:

- Chromium
- WebKit

Cross-browser execution helps validate application behaviour across different browser engines.

### 5. Test Category Coverage

| Category | Coverage |
|---|---|
| Smoke Testing | Application accessibility and basic functionality |
| Regression Testing | Login, cart, checkout, inventory and product details |
| Sanity Testing | Custom fixtures and user-role scenarios |
| API Testing | HTTP status, response fields and content type |

### 6. API + UI Integration Testing

**Test Coverage:**
- Validated JSONPlaceholder API response using Playwright APIRequestContext.
- Verified HTTP status code 200 and response payload.
- Logged into SauceDemo through the UI using standard user credentials.
- Verified successful navigation to the inventory page.
- Confirmed all six inventory products were displayed.

**Execution:**
- Browsers: Chromium and WebKit
- Test scenarios: 1
- Total executions: 2
- Passed: 2
- Failed: 0

**Implementation:**
- Created reusable `api/apiHelper.js`.
- Created `tests/api/uiIntegration.spec.js`.
- Added `@integration` test tag.

**Note:** JSONPlaceholder is an independent practice API and is not the backend API of SauceDemo. This scenario demonstrates sequential API and UI validation.


### 7. Test Automation Features

The framework includes:

1. Page Object Model architecture.
2. Reusable custom fixtures.
3. Role-based login scenarios.
4. Data-driven testing.
5. API validation.
6. Cross-browser execution.
7. Test tagging.
8. Screenshot and video capture on failure.
9. Playwright trace recording on failure.
10. HTML execution reporting.
11. GitHub Actions CI/CD integration.
12. API and UI integration testing
13. Reusable API helper using Playwright APIRequestContext
14. Integration test tagging and execution

### 8. Issues Identified During Development

A total of seven technical and application-behaviour issues were documented during framework development.

| Issue ID | Description | Final Status |
|---|---|---|
| QA-001 | PowerShell npm execution issue | Resolved |
| QA-002 | Firefox uninstall CLI error | Resolved |
| QA-003 | Duplicate test declaration | Resolved |
| QA-004 | Undefined inventory locator | Resolved |
| QA-005 | Product details strict mode violation | Resolved |
| QA-006 | Missing authenticatedPage fixture | Resolved |
| QA-007 | Problem-user price sorting behaviour | Test updated |

Detailed investigation:

[Issues and Root Cause Analysis](Issues-and-RCA.md)

### 9. Execution and Reporting Commands

Execute all tests:

```powershell
npx.cmd playwright test
```

Execute Chromium:

```powershell
npx.cmd playwright test --project=chromium
```

Execute WebKit:

```powershell
npx.cmd playwright test --project=webkit
```

Execute smoke tests:

```powershell
npx.cmd playwright test --grep "@smoke"
```

Execute regression tests:

```powershell
npx.cmd playwright test --grep "@regression"
```

Generate and open HTML report:

```powershell
npx.cmd playwright show-report
```

### 10. CI/CD Execution

GitHub Actions is configured to execute the automation suite on:

- Push to the main branch.
- Pull requests targeting the main branch.
- Manual workflow execution.

The workflow installs dependencies and browsers, executes tests and uploads the HTML report.

### 11. Conclusion

The SauceDemo Playwright automation framework demonstrates end-to-end functional testing, API validation, reusable test architecture, cross-browser execution and CI/CD integration.

The latest confirmed full execution achieved 62 successful test executions across Chromium and WebKit.

The framework also maintains documented troubleshooting findings and root cause analysis to support maintainability and continuous improvement.

---

**Prepared by:** Omkar Panditrao  
**Role:** QA Engineer | Functional & Automation Testing  
**Project:** Playwright SauceDemo Automation