# E-Commerce Website Quality Assurance Project

A hands-on Software Quality Assurance project demonstrating manual testing, exploratory testing, bug investigation, and automated browser testing using Playwright.

## Project Overview

This project evaluates the functionality of the SauceDemo e-commerce website through practical QA testing techniques.

**Website:** https://www.saucedemo.com/

## Tools & Technologies

- JavaScript
- Playwright
- Node.js
- Visual Studio Code
- Chromium
- Git & GitHub

## Testing Coverage

### Manual Testing
- Login validation
- Product listing and sorting
- Shopping cart operations
- Checkout workflow
- Form validation

### Automation Testing
Three automated test scenarios were implemented:

| Test | Description | Result |
|---|---|---|
| AT-001 | Successful Login | PASS |
| AT-002 | Add and Remove Cart Product | PASS |
| AT-003 | Complete Checkout | PASS |

**Execution result: 3/3 passed (Chromium).**

## Project Structure

```text
ecommerce-quality-assurance/
│
├── tests/
│   ├── login.spec.js
│   ├── cart.spec.js
│   └── checkout.spec.js
│
├── test-cases/
│   ├── test-cases.md
│   └── exploratory-testing-notes.md
│
├── bug-reports/
│   ├── BUG-001.md
│   └── BUG-002.md
│
├── test-evidence/
│   ├── login/
│   ├── cart/
│   └── checkout/
│
├── reports/
│   └── final-qa-report.md
│
├── playwright.config.js
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project:

```bash
cd ecommerce-quality-assurance
```

Install dependencies:

```bash
npm install
```

Install Chromium:

```bash
npx playwright install chromium
```

## Run Automated Tests

Run all tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run an individual test:

```bash
npx playwright test tests/login.spec.js --project=chromium
```

View the HTML report:

```bash
npx playwright show-report
```

## Test Results

The current automated test execution achieved:

- Total automated tests: 3
- Passed: 3
- Failed: 0
- Pass rate: 100%

*Results represent the implemented Chromium test scenarios only.*

## Learning Outcomes

Through this project, I gained practical experience in:

- Writing and executing manual test cases.
- Performing exploratory testing.
- Documenting and investigating defects.
- Automating web workflows with Playwright.
- Using assertions and locators.
- Generating HTML test reports.

## Author

Software Engineering Student | Aspiring QA Engineer

**Project Type:** Software Quality Assurance Portfolio Project