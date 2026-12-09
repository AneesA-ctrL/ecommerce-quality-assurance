# Final QA Testing Report

## 1. Project Overview

- **Project:** E-Commerce Website Quality Assurance
- **Application:** SauceDemo
- **Website:** https://www.saucedemo.com/
- **Testing Type:** Manual Testing and Automation Testing
- **Automation Tool:** Playwright
- **Programming Language:** JavaScript
- **Browser:** Chromium
- **Tester:** QA Portfolio Project

## 2. Testing Scope

The following application features were tested:

- User Login
- Product Listing and Sorting
- Shopping Cart
- Checkout Process
- Checkout Field Validation

## 3. Automation Results

| Test Case | Description | Result |
|---|---|---|
| AT-001 | Successful User Login | PASS |
| AT-002 | Add and Remove Product from Cart | PASS |
| AT-003 | Complete Checkout Successfully | PASS |

**Total Automated Tests:** 3  
**Passed:** 3  
**Failed:** 0  
**Pass Rate:** 100%

## 4. Automation Details

Playwright automation was implemented using JavaScript.

The automated tests verified:
- Successful login and navigation.
- Adding and removing a product from the cart.
- Completing checkout with customer information.
- Successful order confirmation.

## 5. Manual Testing

Manual testing covered login, product sorting, cart operations, and checkout scenarios.

Exploratory testing was also performed to investigate unexpected application behaviour.

Some observations remain pending further investigation or reproduction and are not classified as confirmed defects.

## 6. Test Environment

- Operating System: Windows
- IDE: Visual Studio Code
- Runtime: Node.js
- Automation Framework: Playwright 1.65.2
- Browser Project: Chromium

## 7. Conclusion

The three implemented automated test scenarios passed successfully in Chromium.

The project demonstrates practical experience with manual testing, exploratory testing, test documentation, defect investigation, and browser automation using Playwright.

Further testing across additional browsers and edge cases can improve coverage.