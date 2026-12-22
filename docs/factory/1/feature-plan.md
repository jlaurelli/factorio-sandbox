# Work Order #1 — Feature Plan: Show "FACTORIO WORKS" on the home page

## Summary

Work Order #1 is a smoke test of the Factory itself. It asks for the home page of the sandbox web app to show the heading "FACTORIO WORKS" and for the browser tab title to include "FACTORIO WORKS", backed by a test that covers the heading. The point is to prove a Work Order can travel end to end to a merged change, so the change should be as small as possible.

**Important finding:** the repo (`factorio-sandbox`) holds only a `README.md`. It has no web app, home page, or unit or e2e tests yet. To meet the Work Order, the build must add the smallest possible app that serves a home page, plus the smallest unit and e2e test setup that can check it. See Assumptions.

## Features

### F1 — "FACTORIO WORKS" home page heading

When someone opens the app's home page (`/`), they see a heading that reads "FACTORIO WORKS".

Acceptance criteria:
- Loading `/` shows a heading element (`h1`) whose text is exactly `FACTORIO WORKS` (all caps, one space, nothing else).
- It is the only `h1` on the page.
- An automated test (unit and/or e2e) checks for this heading, and that test passes.

### F2 — "FACTORIO WORKS" in the browser tab title

When the home page is open, the browser tab title includes "FACTORIO WORKS".

Acceptance criteria:
- `document.title` on `/` contains `FACTORIO WORKS`. Recommended: make it exactly `FACTORIO WORKS`.
- An automated check (the e2e test is the natural place) confirms the title.

### Cross-cutting acceptance

- The repo has a documented command to run unit tests and one to run e2e tests (for example in `README.md` or `package.json` scripts), and both pass.
- Any unit and e2e tests that already exist still pass. None exist today.

## Out of scope

- Any styling or layout beyond browser defaults: no custom fonts, colours, or CSS framework.
- Any other pages, routes, navigation, or reusable components.
- Deployment, hosting, CI pipeline changes, or a production build setup beyond what the tests need.
- Other content on the home page: no subtitle, logo, or footer.

## Assumptions

1. **No app exists, so this Work Order creates a minimal one.** The Work Order's "Out of scope: new pages or components" means no pages or components *beyond the home page itself*. The home page is the one page this work adds.
2. **The Architect picks the stack.** Prefer the lightest setup that supports a home page, unit tests, and e2e tests, because later Work Orders will build on it. A lighter choice is better than a heavier one.
3. **"Existing tests still pass" is trivially true today** because no tests exist. This Work Order sets up the first unit and e2e tests. Later Work Orders will rely on them.
4. **Exact title.** Recommend making the tab title exactly `FACTORIO WORKS` for simplicity. Any title that contains it also meets the requirement.
5. **Heading level.** "Heading" means an `h1`, the page's main heading.
6. **Language.** The page declares `lang="en"`.

## Design

**Design needed: yes, but a trivial one.** This work creates the app's first and only screen, the home page, which a person looks at. The Work Order forbids any styling, so the Design (`design/home.html`) shows only the unstyled page: browser-default rendering of a single `h1` reading "FACTORIO WORKS", with the tab title "FACTORIO WORKS". It is there to confirm what the screen contains, not to add any visual styling.
