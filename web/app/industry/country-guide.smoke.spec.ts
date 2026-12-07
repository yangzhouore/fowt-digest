import { test as base, expect } from "@playwright/test";
import { selectDarkTheme } from "../../tests/browser/theme";

const test = base.extend<{ errors: void }>({ errors: [async ({ page }, use) => {
  const errors: string[] = [];
  await page.route("https://www.google.com/s2/favicons?**", (route) => route.fulfill({ status: 200, contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg"/>' }));
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await use(); expect(errors).toEqual([]);
}, { auto: true }] });

test("overview connects four guides, comparison evidence and company project cards", async ({ page }) => {
  await page.goto("/industry/learn/country-ecosystems");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Country Ecosystems");
  await expect(page.getByRole("main").getByRole("navigation")).toHaveCount(0);
  await expect(page.locator("#country-comparison > :first-child").getByRole("heading", { level: 2 })).toHaveText("Industry and project activity");
  const overviewCards = page.locator("section[aria-labelledby='country-overview-heading'] a.country-overview-card");
  await expect(page.locator(".country-landing > :first-child + .country-collage img")).toHaveCount(1);
  await expect(overviewCards).toHaveCount(4);
  for (const [index, country] of ["uk", "germany", "norway", "china"].entries()) {
    const card = overviewCards.nth(index);
    await expect(card).toHaveAttribute("href", `/industry/${country}`);
    const artwork = card.locator("figure img");
    await artwork.scrollIntoViewIfNeeded();
    await expect.poll(() => artwork.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const imageBox = await artwork.boundingBox();
    const summaryBox = await card.locator(":scope > p").first().boundingBox();
    expect(summaryBox!.y).toBeGreaterThan(imageBox!.y + imageBox!.height);
  }
  await overviewCards.first().press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(overviewCards.first()).toBeFocused();
  await expect(overviewCards.first()).toHaveCSS("background-image", /linear-gradient/);
  await expect(overviewCards.first()).toHaveCSS("outline-style", "solid");
  const guides = page.getByRole("region", { name: "Country guides", exact: true });
  const guideCards = guides.getByRole("link");
  await expect(guideCards).toHaveCount(4);
  await expect(guides.locator("svg")).toHaveCount(0);
  await expect(guides.locator('img[src^="/flags/"]')).toHaveCount(4);
  for (const [index, country] of ["uk", "germany", "norway", "china"].entries()) {
    await expect(guideCards.nth(index)).toHaveAttribute("href", `/industry/${country}`);
  }
  await page.screenshot({ path: "test-results/international-overview-desktop.png", fullPage: false });
  await guides.getByRole("link", { name: "Germany", exact: true }).click();
  await expect(page).toHaveURL("/industry/germany");
  await expect(page.getByRole("navigation", { name: /Industry country guides/ }).getByRole("link", { name: "Germany", exact: true })).toHaveAttribute("aria-current", "page");
  await page.getByRole("link", { name: "Compare countries", exact: true }).click();
  const evidence = page.locator(".country-landing > section:last-child#comparison-evidence");
  await expect(evidence.getByRole("region")).toHaveCount(4);
  const sourceCard = evidence.locator(".country-evidence-card").first();
  await expect(sourceCard).toHaveAttribute("href", /^https:\/\//);
  await sourceCard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(sourceCard).toBeFocused();
  await expect(sourceCard).toHaveCSS("background-image", /linear-gradient/);
  await expect(sourceCard).toHaveCSS("outline-width", "2px");
  await expect(evidence.getByText(/First reading and committee referral/)).toBeVisible();
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Companies", exact: true }).click();
  await expect(page).toHaveURL("/companies");
  await page.getByRole("region", { name: "Company directory" }).getByRole("link", { name: "Equinor", exact: true }).click();
  const projects = page.getByRole("region", { name: "Related Projects" });
  await projects.getByRole("link", { name: "Hywind Scotland", exact: true }).click();
  await expect(page).toHaveURL("/projects/hywind-scotland");
});

for (const country of ["germany", "norway", "china"]) {
  test(`${country}: complete routes, organisation evidence and keyboard access`, async ({ page }) => {
    await page.goto(`/industry/${country}`);
    await expect(page.locator("h1")).toBeVisible();
    const countryCards = page.getByRole("navigation", { name: /Industry country guides/ }).getByRole("link");
    await expect(countryCards).toHaveCount(4);
    await expect(page.locator('.country-guide-switcher a[aria-current="page"]')).toHaveAttribute("href", `/industry/${country}`);
    const chapters = page.getByRole("navigation", { name: /Country guide sections/ });
    await expect(chapters.getByRole("link")).toHaveCount(6);
    await chapters.getByRole("link", { name: "At a Glance", exact: true }).click();
    const overview = page.locator(`#${country}-overview`);
    await expect(overview).toBeFocused();
    await expect(overview.locator("figure a")).toHaveAttribute("href", `/editorial/industry/country-ecosystem-${country}.png`);
    const projects = overview.getByRole("link", { name: /Projects and demonstrations/ });
    await projects.click();
    await expect(page.locator(`#${country}-topic-18 > summary`)).toBeFocused();
    await page.goto(`/industry/${country}`);
    await expect(page.locator(".uk-tier")).toHaveCount(9);
    await expect(page.locator(".country-topic")).toHaveCount(21);
    await page.screenshot({ path: `test-results/${country}-hero-desktop.png` });
    const firstTier = page.locator(".uk-tier").first();
    await firstTier.locator("summary").focus(); await page.keyboard.press("Enter");
    await expect(firstTier.locator("dl")).toBeVisible();
    const lifecycle = page.locator(`#${country}-topic-03`);
    await lifecycle.locator(":scope > summary").click();
    await expect(lifecycle.locator("tbody tr")).toHaveCount(17);
    const power = page.locator(`#${country}-topic-06`); await power.locator(":scope > summary").click();
    await expect(power.locator("tbody tr")).toHaveCount(12);
    const ownership = page.locator(`#${country}-topic-10`); await ownership.locator(":scope > summary").click();
    const revenue = page.locator(`#${country}-topic-13`); await revenue.locator(":scope > summary").click();
    if (country === "germany") await expect(revenue.getByText(/first reading and committee referral/)).toBeVisible();
    if (country === "norway") await expect(ownership.getByText(/export\/platform capacity was not upgraded/)).toBeVisible();
    if (country === "china") await expect(revenue.getByText(/not an awarded Chinese tariff/)).toBeVisible();
    await revenue.scrollIntoViewIfNeeded(); await page.screenshot({ path: `test-results/${country}-revenue-desktop.png` });
    const roles = page.locator(`#${country}-topic-19`); await roles.locator(":scope > summary").click();
    await expect(roles.locator(".uk-organisation-card")).toHaveCount(16);
    const card = roles.locator(".uk-organisation-card").first();
    await card.locator(".country-org-source > summary").click();
    await expect(card.locator(".country-source-list")).toBeVisible();
    await expect(card.getByText(/Claim scope \(English\)/).first()).toBeVisible();
    await card.scrollIntoViewIfNeeded(); await page.screenshot({ path: `test-results/${country}-roles-desktop.png` });
    const ids = await page.locator("[id]").evaluateAll((elements) => elements.map((e) => e.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  test(`${country}: Chinese mobile dark view keeps tables inside the page`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/industry/${country}`);
    await page.getByRole("button", { name: "中文", exact: true }).click();
    await selectDarkTheme(page);
    await expect(page.locator("h1")).toContainText(/。/);
    await page.screenshot({ path: `test-results/${country}-mobile-hero-zh-dark.png` });
    const lifecycle = page.locator(`#${country}-topic-03`); await lifecycle.locator(":scope > summary").click();
    await expect(lifecycle.getByRole("columnheader", { name: "推进前的条件", exact: true })).toBeVisible();
    const table = lifecycle.locator(".uk-table-scroll");
    await table.focus(); await page.keyboard.press("ArrowRight");
    await expect.poll(() => table.evaluate((e) => e.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await lifecycle.scrollIntoViewIfNeeded(); await page.screenshot({ path: `test-results/${country}-mobile-zh-dark.png` });
    await page.getByRole("link", { name: "国家比较", exact: true }).click();
    await expect(page).toHaveURL("/industry/learn/country-ecosystems#country-comparison");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("国家产业生态");
    await page.screenshot({ path: "test-results/international-overview-mobile-zh-dark.png" });
    const comparisons = page.locator("#country-comparison .country-comparison-group");
    await expect(comparisons).toHaveCount(2);
    for (const comparison of await comparisons.all()) {
      const rows = comparison.locator(".country-row");
      await expect(rows).toHaveCount(4);
      await expect(rows.locator("svg")).toHaveCount(0);
      await expect(rows.locator('.country-name img[src^="/flags/"]')).toHaveCount(4);
      for (const row of await rows.all()) {
        const tops = await row.locator("dl > div").evaluateAll(items => items.map(item => item.getBoundingClientRect().top));
        expect(new Set(tops).size).toBe(3);
      }
      await expect(rows.locator('a[href*="-topic-"]')).toHaveCount(12);
      const positions = await rows.evaluateAll(items => items.map(item => {
        const { left, right, top, bottom } = item.getBoundingClientRect();
        return { left, right, top, bottom };
      }));
      expect(positions.every((row, i) => row.left === positions[0].left && row.right <= 390 && (i === 0 || row.top >= positions[i - 1].bottom))).toBe(true);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
