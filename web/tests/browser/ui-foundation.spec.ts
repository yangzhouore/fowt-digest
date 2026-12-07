import { expect, test, type Locator, type Page } from "@playwright/test";
import { selectDarkTheme } from "./theme";

async function expectTitleToFit(title: Locator, width: number) {
  await expect(title).toBeVisible();
  const layout = await title.evaluate((element) => {
    const text = document.createRange();
    text.selectNodeContents(element);
    const box = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return {
      font: parseFloat(style.fontSize),
      bodyFont: parseFloat(getComputedStyle(document.body).fontSize),
      overflow: style.overflowX,
      width: document.documentElement.scrollWidth,
      lines: Array.from(text.getClientRects(), ({ left, right }) => ({ left, right })),
      left: box.left,
      right: box.right,
    };
  });
  expect(layout.font).toBeGreaterThan(layout.bodyFont);
  expect(layout.font).toBeGreaterThanOrEqual(28);
  expect(layout.overflow).toBe("visible");
  expect(layout.width).toBeLessThanOrEqual(width);
  expect(layout.lines.length).toBeGreaterThan(0);
  for (const line of layout.lines) {
    expect(line.left).toBeGreaterThanOrEqual(layout.left - 1);
    expect(line.right).toBeLessThanOrEqual(layout.right + 1);
  }
  return layout.lines.length;
}

for (const width of [1440, 390, 320]) {
  test(`Haiyou Guanlan title retains its hierarchy at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/projects/haiyou-guanlan");
    const title = page.getByRole("heading", { level: 1, name: "Haiyou Guanlan" });
    await expectTitleToFit(title, width);
  });
}

test("a long project name wraps at mobile width in both languages", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/projects/celtic-sea-round5-ocean-winds-pda");
  const title = page.getByRole("heading", { level: 1 });
  await expect(title).toHaveText("Celtic Sea Round 5 Ocean Winds Project Development Area");
  expect(await expectTitleToFit(title, 320)).toBeGreaterThan(1);
  await page.getByRole("button", { name: "中文", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  expect(await expectTitleToFit(title, 320)).toBeGreaterThan(1);
});

test("project readiness states retain distinct labels and accessible colors in both themes", async ({ page }) => {
  const colors = { light: new Map<string, string>(), dark: new Map<string, string>() };
  for (const [slug, states] of [
    ["haiyou-guanlan", ["SECURED", "NOT VERIFIED"]],
    ["celtic-sea-round5-ocean-winds-pda", ["ACTIVE", "UNKNOWN", "NOT STARTED"]],
  ] as const) {
    await page.goto(`/projects/${slug}`);
    const evidence = page.getByRole("region", { name: "Public evidence by readiness area" });
    for (const theme of ["light", "dark"] as const) {
      if (theme === "dark") await selectDarkTheme(page);
      await expect(page.locator("html")).toHaveCSS("color-scheme", theme);
      for (const state of states) {
        const label = evidence.getByText(state, { exact: true }).first();
        await expect(label).toHaveClass(new RegExp(`project-intel-state-${state.toLowerCase().replaceAll(" ", "-")}`));
        const { color, ratio } = await label.evaluate((element) => {
          const color = getComputedStyle(element).color;
          let parent: Element | null = element;
          let background = "rgba(0, 0, 0, 0)";
          while (parent && background === "rgba(0, 0, 0, 0)") {
            background = getComputedStyle(parent).backgroundColor;
            parent = parent.parentElement;
          }
          const luminance = (value: string) => value.match(/[\d.]+/g)!.slice(0, 3)
            .map((channel) => Number(channel) / 255)
            .map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
            .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
          const levels = [luminance(color), luminance(background)].sort((a, b) => b - a);
          return { color, ratio: (levels[0] + 0.05) / (levels[1] + 0.05) };
        });
        expect(ratio, `${state} in ${theme} mode`).toBeGreaterThanOrEqual(4.5);
        colors[theme].set(state, color);
      }
    }
  }
  for (const theme of ["light", "dark"] as const) {
    expect(new Set(colors[theme].values()).size).toBe(5);
  }
});

async function focusWithKeyboard(page: Page, target: Locator) {
  await target.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(target).toBeFocused();
  expect(await target.evaluate((element) => element.matches(":focus-visible"))).toBe(true);
}

async function expectFocusRing(surface: Locator) {
  await expect(surface).toHaveCSS("outline-style", "solid");
  await expect(surface).toHaveCSS("outline-width", "2px");
}

test("Industry uses shared title roles and reserves rainbow for country links", async ({ page }) => {
  await page.goto("/industry/learn/country-ecosystems");
  await expect(page.locator("#compare-industry")).toHaveCSS("font-size", "24px");
  const country = page.locator(".country-card").first();
  await expect(country.getByRole("heading")).toHaveCSS("font-size", "20px");
  await expect(country).toHaveCSS("background-image", "none");

  const guideLink = country.getByRole("link");
  await focusWithKeyboard(page, guideLink);
  await expectFocusRing(guideLink);
  await expect(country).toHaveCSS("background-image", /linear-gradient/);

  const staticPanel = page.locator("section[aria-labelledby='reading-rule-heading'] .country-overview-card").first();
  await staticPanel.hover();
  await expect(staticPanel).toHaveCSS("background-image", "none");
});

test("navigation, search, buttons and linked surfaces expose visible keyboard focus", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const nav = page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Projects" });
  await focusWithKeyboard(page, nav);
  await expectFocusRing(nav);

  const theme = page.getByRole("button", { name: "Dark mode" });
  await focusWithKeyboard(page, theme);
  await expectFocusRing(theme);

  const search = page.getByRole("searchbox", { name: "Site-wide search" });
  await focusWithKeyboard(page, search);
  await expectFocusRing(page.getByRole("search"));

  const story = page.locator(".briefing-story").first();
  const headline = story.getByRole("heading").getByRole("link");
  const rest = await story.evaluate((element) => getComputedStyle(element).backgroundImage);
  await headline.hover();
  await expect(story).not.toHaveCSS("background-image", rest);
  await page.mouse.move(1, 1);
  await focusWithKeyboard(page, headline);
  await expectFocusRing(story);
  await expect(story).not.toHaveCSS("background-image", rest);

  await page.goto("/projects/haiyou-guanlan");
  const sourceCard = page.locator(".project-source-cards > li").first();
  await focusWithKeyboard(page, sourceCard.getByRole("link"));
  await expectFocusRing(sourceCard);

  const facts = page.locator(".project-confirmed");
  const factsBackground = await facts.evaluate((element) => getComputedStyle(element).backgroundImage);
  await facts.hover();
  await expect(facts).toHaveCSS("background-image", factsBackground);
});

test("a project card gives its destination and secondary disclosure distinct feedback", async ({ page }) => {
  await page.goto("/projects");
  const card = page.locator(".project-comparison-row").filter({ has: page.getByRole("heading", { name: "Haiyou Guanlan", exact: true }) });
  const headingLink = card.getByRole("link", { name: "Haiyou Guanlan", exact: true });
  const disclosure = card.getByLabel("Assessment, gates & milestones — Haiyou Guanlan");
  const rest = await card.evaluate((element) => getComputedStyle(element).backgroundImage);
  await disclosure.hover();
  await expect(card).toHaveCSS("background-image", rest);
  await headingLink.hover();
  await expect(card).not.toHaveCSS("background-image", rest);
  await page.mouse.move(1, 1);
  await focusWithKeyboard(page, disclosure);
  await expectFocusRing(disclosure);
  await expect(card).toHaveCSS("background-image", rest);
});
