# QA Automation — Debug & Build Challenge

**Duration: 55 minutes**

---

## Your Mission

You've just joined our QA team and inherited this test suite for an e-commerce site. Some tests are flaky, some are broken, and one is completely missing. We don't expect you to fix everything — we want to see how you prioritize, how you debug, and the quality of the code you write.

> Use Google and documentation freely. We care about your process, not memorization.

---

## Setup

> **Requires Node.js 18 or higher.** If you use nvm: `nvm use` (an `.nvmrc` is included).

```bash
nvm use   # if using nvm
npm install
npx playwright install chromium
```

**Run all tests:**
```bash
npx playwright test
```

**Run a single file:**
```bash
npx playwright test tests/login.spec.js
```

**Open the HTML report after a run:**
```bash
npx playwright show-report
```

**Run in headed mode (see the browser):**
```bash
npx playwright test --headed
```

---

## Target Site

**URL:** https://www.saucedemo.com

**Test credentials:**
| Username | Password |
|---|---|
| `standard_user` | `secret_sauce` |

---

## The 8 Challenges

Work through as many as you can in 55 minutes. Prioritize whichever you think demonstrates your skills best.

| # | File | Status | What to do |
|---|---|---|---|
| 1 | `tests/login.spec.js` | Broken | Tests are slow and unreliable — fix the waits |
| 2 | `tests/search.spec.js` | Fragile | Selectors break on minor DOM changes — make them resilient |
| 3 | `tests/cart.spec.js` | False positive | Tests pass but verify nothing — add meaningful assertions |
| 4 | `tests/checkout.spec.js` | Broken on 2nd run | State leaks between tests — fix test isolation |
| 5 | `tests/filter.spec.js` | Flaky | Race condition causes intermittent failures — find and fix it |
| 6 | `tests/api-validation.spec.js` | Shallow | Only checks status codes — add proper response validation |
| 7 | `tests/product-page.spec.js` | **MISSING** | Write this from scratch — use the Page Object Model |
| 8 | `tests/accessibility.spec.js` | Inadequate | Not actually testing accessibility — implement real a11y checks |

---

## Hints

- For **#7 (product-page.spec.js)**: Look at `pages/LoginPage.js` to understand the POM pattern we use. Test the product detail page at `/inventory-item.html?id=4`.
- For **#8 (accessibility.spec.js)**: The `@axe-core/playwright` package is already installed. Check its docs.
- For **#6 (api-validation.spec.js)**: Tests hit the [Fake Store API](https://fakestoreapi.com). Validate more than just the HTTP status.

---

## What We're Looking For

- **Debugging ability** — can you read someone else's code and identify *why* it fails?
- **Code quality** — clean, readable, maintainable fixes (not just making the test green)
- **Test design** — for the missing test, do you think about edge cases, structure, and the POM pattern?
- **Prioritization** — given limited time, what do you tackle first and why?

Good luck.
