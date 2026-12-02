import { expect, test } from "@playwright/test";
import { selectDarkTheme } from "./theme";

test("the overview links to five working modules and keeps attributed references separate", async ({ page }) => {
  await page.goto("/industry");
  const links = page.locator("main h2 a");
  await expect(links).toHaveCount(5);
  await expect(page.locator("main figure figcaption")).toHaveCount(5);
  await expect(page.locator("main figure a[href^='https://']")).toHaveCount(5);
  const first = links.first();
  const card = page.locator("main > ol > li").first();
  await expect(card).toHaveCSS("background-image", "none");
  await first.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(first).toBeFocused();
  await expect(first).toHaveCSS("outline-style", "solid");
  await expect(card).toHaveCSS("background-image", /linear-gradient/);
  const destinations = await links.evaluateAll(elements => elements.map(link => ({
    href: link.getAttribute("href")!,
    name: link.textContent!,
  })));
  for (const { href, name } of destinations) {
    await page.goto(href);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page.locator("main nav [aria-current='page']")).toHaveAttribute("href", href);
  }
});

test("the lifecycle groups all 17 steps and stacks its timeline in mobile Chinese", async ({ page }) => {
  await page.goto("/industry/learn/project-lifecycle");
  const timeline = page.locator("main section ol").first();
  await expect(timeline.getByRole("link")).toHaveCount(7);
  const first = timeline.getByRole("link").first();
  const last = timeline.getByRole("link").last();
  expect((await first.boundingBox())!.y).toBe((await last.boundingBox())!.y);
  const steps = page.locator("main details");
  await expect(steps).toHaveCount(7);
  await expect(steps.locator("li")).toHaveCount(17);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "中文", exact: true }).click();
  await selectDarkTheme(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("项目全生命周期");
  await expect(page.locator(".theme-toggle")).toHaveAttribute("aria-pressed", "true");
  expect((await first.boundingBox())!.x).toBe((await last.boundingBox())!.x);
  expect((await last.boundingBox())!.y).toBeGreaterThan((await first.boundingBox())!.y);
  await last.click();
  await expect(page).toHaveURL(/#decommissioning$/);
  await expect(page.locator("#decommissioning h2")).toHaveText("退役");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("technology examples link to canonical records and each country has seven guide themes", async ({ page }) => {
  await page.goto("/industry/learn/technology");
  const platform = page.locator("main section").filter({ has: page.getByRole("heading", { name: "Floating Platform", exact: true }) });
  await platform.locator("summary").click();
  await expect(platform.getByRole("link", { name: "Equinor" })).toHaveAttribute("href", "/companies/equinor");
  await expect(platform.getByRole("link", { name: "WindFloat Atlantic" })).toHaveAttribute("href", "/projects/windfloat-atlantic");
  for (const country of ["uk", "germany", "norway", "china"]) {
    await page.goto(`/industry/${country}`);
    const themes = page.getByRole("navigation", { name: /Country guide themes/ }).getByRole("link");
    await expect(themes).toHaveCount(7);
    const anchors = await themes.evaluateAll(elements => elements.map(link => link.getAttribute("href")!));
    for (const anchor of anchors) await expect(page.locator(anchor)).toHaveCount(1);
  }
});
