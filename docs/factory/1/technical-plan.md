# Work Order #1 — Technical Plan

## Approach

The repo holds only `README.md`, so this Work Order creates the smallest web app that can serve a home page, plus the first unit and e2e test setup. Later Work Orders will build on this, so the stack should be light but conventional.

**Stack:** Node (v24 is on the runner) with npm, [Vite](https://vite.dev) as dev server and build tool (vanilla TypeScript template, no framework), [Vitest](https://vitest.dev) for unit tests, and [Playwright](https://playwright.dev) (Chromium only) for e2e tests.

**Files added** (all at the repo root unless noted):

| File | Purpose |
| --- | --- |
| `package.json` | `"type": "module"`, `"private": true`, scripts `dev`, `build`, `preview`, `test` (Vitest, single run), `test:e2e` (Playwright). Dev dependencies only: `vite`, `vitest`, `typescript`, `jsdom`, `@playwright/test`. |
| `package-lock.json` | Committed so installs are reproducible. |
| `tsconfig.json` | Strict, `noEmit`, ESNext modules, `moduleResolution: "bundler"`, includes `src`, `tests`, config files. |
| `.gitignore` | `node_modules/`, `dist/`, `test-results/`, `playwright-report/`. |
| `index.html` | The home page. Static HTML matching `docs/factory/1/design/home.html`: `<html lang="en">`, `<title>FACTORIO WORKS</title>`, one `<h1>FACTORIO WORKS</h1>`. Loads `/src/main.ts` as a module script so later Work Orders have an entry point. |
| `src/main.ts` | Empty entry module (a comment only). It must not change the DOM. |
| `vitest.config.ts` | Unit tests in `tests/unit/**/*.test.ts`, environment `node` (the test builds its own jsdom). Excludes `tests/e2e`. |
| `tests/unit/home.test.ts` | Reads `index.html` from disk, parses it with `jsdom`'s `JSDOM`, asserts the title and heading. |
| `playwright.config.ts` | `testDir: "tests/e2e"`, Chromium project only, `webServer` runs `npm run build && npm run preview -- --port 4173 --strictPort`, `baseURL: "http://localhost:4173"`, `reuseExistingServer: !process.env.CI`. |
| `tests/e2e/home.spec.ts` | Opens `/`, asserts the title and the `h1`. |
| `README.md` | Adds a short "Development" section: `npm install`, `npm run dev`, `npm test`, `npx playwright install chromium`, `npm run test:e2e`. |

**Why the heading lives in static HTML, not in JS:** the Feature Flow recommends the heading and title show without JavaScript. Putting them in `index.html` meets that, matches the Design exactly, and needs no framework. Vite serves `index.html` as the root page in both dev and preview.

## Decisions

- **Vite + vanilla TS** over a plain static file server: a static server alone would satisfy this Work Order, but Vite gives later Work Orders a module entry point, TypeScript and a build with near-zero cost. Rejected React/Next/etc. as heavier than the Planner asked for.
- **Vitest + jsdom on `index.html`** for the unit test, rather than rendering via JS. The page is static, so the honest unit is the HTML file. Rejected moving the heading into `main.ts` just to make it unit-testable: that would break the no-JS behaviour.
- **Playwright against `vite preview` of the built app**, not the dev server: this also checks that `npm run build` works. Chromium only, to keep install and runtime small.
- **Exact title `FACTORIO WORKS`**, as the Planner recommends. Tests check exact text for the `h1` and that the title contains the string (exact match is also fine).
- **No CSS file.** Browser defaults only, per Out of scope.
- **No CI workflow.** Out of scope; the Factory runs the npm scripts.

## Test strategy

- **Unit (Implementer, T1):** `tests/unit/home.test.ts`
  - `document.title` contains `FACTORIO WORKS` (exact equality is fine).
  - There is exactly one `h1`, and its `textContent.trim()` is exactly `FACTORIO WORKS`.
  - `<html>` has `lang="en"`.
- **E2E (Tester, after T2 lands the harness):** `tests/e2e/home.spec.ts`
  - `await expect(page).toHaveTitle(/FACTORIO WORKS/)`.
  - `page.getByRole('heading', { level: 1 })` has count 1 and exact text `FACTORIO WORKS`.
  - With JavaScript disabled (`test.use({ javaScriptEnabled: false })`), the heading and title are still present.
- No property or fuzz tests: there is no logic with an input space.

## Risks

- **Playwright browser download:** `npx playwright install chromium` needs network access to the Playwright CDN and may need system libraries (`--with-deps`). If the Factory's environment blocks it, T2's e2e run fails even though the app is fine. Mitigation: T1 is independent and mergeable on its own; T2 documents the install command.
- **Port clash on 4173:** `--strictPort` makes this fail loudly rather than silently testing another server.
- **Sandbox placeholder dotfiles** (`.bashrc`, `.mcp.json`, `.vscode`, etc.) may appear at the repo root during a session. Stage files by name; do not add these to `.gitignore` or commit them.
- **Scope creep:** the Work Order is a smoke test. Reviewers should reject styling, extra components, or extra pages.
