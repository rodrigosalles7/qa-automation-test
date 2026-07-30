# QA Automation Test

Playwright framework with one UI test for Sauce Demo and one API test for JSONPlaceholder.

This repository also includes two additional exercise folders: `postman/` and `sql-exercise/`.

## Install and run

Install dependencies:

```bash
npm ci
npx playwright install
```

Run the full suite:

```bash
npm test
```

Run smoke tests:

```bash
npm run test:smoke
```

Run a single test file:

```bash
npm test -- tests/ui/sauce-demo-cart.ui.spec.ts --project=ui
npm test -- tests/api/jsonplaceholder.api.spec.ts --project=api
```

## Report

Open the latest HTML report:

```bash
npm run report
```

The UI project uses a Playwright setup project to save Sauce Demo auth state at `playwright/.auth/sauce-demo.json`.

## CI

GitHub Actions runs the API and UI projects in a matrix using `.github/workflows/playwright.yml`.

## Design decisions

- Used Playwright Test because it supports UI and API checks in one runner with shared reporting.
- Split auth, UI, and API into separate projects so setup is reusable and API checks are not repeated by browser.
- Kept a small Page Object Model around Sauce Demo and moved reusable values into builders.
- Used stable `data-test` locators, `@smoke` tags, and response schema validation for clearer intent.
- Deliberately skipped extra test scenarios and matcher libraries; with more time I would add richer test result annotations.
