# Browser smoke tests

The shared Chromium suite covers the homepage week picker and edition links,
desktop and mobile navigation, Engineering and Research archives, Projects
and public evidence, Company Intelligence, Industry Map, Digital & AI, Global
Search, Subscribe, and the explanatory pages. It exercises keyboard operation,
deep links, responsive layouts, and English/Simplified Chinese in both themes.
Language-storage tests cover persistence, blocked access, failed reads, and
failed writes.

Subscribe uses an isolated server fixture with in-memory PostgreSQL and
intercepted mail. Live Neon and Resend credentials are unnecessary. Shared
smoke helpers fail on unexpected browser runtime and console errors and stub
decorative Google company favicons where needed so third-party availability
does not determine the result.

From `web/`, run:

```sh
npm ci
npx playwright install chromium
npm run build
npm run test:smoke
```

Playwright starts and stops the production server on `127.0.0.1:3100`; the build
must already exist. Stop any other server on that port before running. Linux
CI uses the official Playwright Noble image with browsers and system dependencies
preinstalled. The workflow pins the image version/digest and checks it against
the installed `@playwright/test` version; update these together. Local Linux
setup can use `npx playwright install --with-deps chromium`. Only Chromium
is configured, with one worker and no retries. Failed tests retain traces and
screenshots in ignored `test-results/`; CI uploads them only on failure.

The public-evidence and connected-context tests also save desktop and mobile Chinese/dark screenshots
in `test-results/` for visual review. These are local QA artifacts, not golden
image comparisons. External source links are checked by destination without
depending on a third-party website being available during CI.

## Industry guide acceptance

The shared suite checks the Industry Map modules, company directory, and
connected project journeys.
The four country guides have a separate local suite; CI does not run this
additional browser command. Run it sequentially after the shared suite because
both configurations own port 3100:

```powershell
node --test data/industry/country-guides.test.js data/industry/uk-guide.test.js
npx.cmd playwright test --config=app/industry/browser.playwright.config.ts
```

These focused checks cover the overview and
UK/Germany/Norway/China guides, keyboard disclosures, source scopes, country
navigation and 390px Chinese/dark table scrolling. Both suites fail on runtime
and console errors. Screenshots are local review artifacts, not golden-image
assertions. On Windows, use a terminal with normal process permissions so
Playwright can stop its production server; a shutdown stall is not a passed run.

## Presentation boundaries

Language persists in `localStorage` when available, with an in-memory fallback
for expected access/quota failures; source records keep their original text.
Chinese reading translations for Projects, Industry and Digital evidence are
stored separately from canonical records. Engineering news and Research paper
content, proper names and original citation titles retain their source language.
See [the translation audit](../../../docs/CHINESE_TRANSLATION_AUDIT.md) for scope,
coverage and fallback behaviour.
Theme uses the shared header’s toggle button and CSS. It survives client-side
navigation while the shell stays mounted and resets on a full reload. Exercise
English/Chinese and light/dark independently. Original sources and identifiers
remain unchanged.
See [the maintenance review](../../../docs/WEBSITE_MAINTENANCE.md)
for the historical acceptance record. [Project Status](../../../PROJECT_STATUS.md#current-validation-baseline)
describes the current baseline.
