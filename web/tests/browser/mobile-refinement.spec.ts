import { expect, test } from "@playwright/test";
import { selectDarkTheme } from "./theme";

test.describe("mobile filters", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("Companies keeps search, category, and the selected country visible", async ({ page }) => {
    await page.goto("/companies");
    const main = page.getByRole("main");
    const search = main.getByRole("searchbox", { name: "Search by company name" });
    const category = main.getByRole("combobox", { name: "Company categories" });
    const more = main.getByRole("button", { name: "More filters" });
    const norway = main.getByRole("button", { name: /^Norway / });

    await expect(search).toBeVisible();
    await expect(norway).toBeHidden();
    await search.fill("Equinor");
    await category.selectOption("developers-owners-utilities");
    await more.press("Enter");
    await expect(more).toHaveAttribute("aria-expanded", "true");
    await norway.click();
    await more.press("Enter");
    await expect(norway).toBeHidden();
    await expect(main.getByRole("list", { name: "Active additional filters" })).toHaveText("Norway");
    await expect(main.getByRole("heading", { name: "Equinor", exact: true })).toBeVisible();
    await more.click();
    await expect(norway).toHaveAttribute("aria-pressed", "true");
  });

  test("Projects keeps capacity and country state when the mobile panel closes", async ({ page }) => {
    await page.goto("/projects");
    const lifecycle = page.getByRole("combobox", { name: "Lifecycle" });
    const more = page.getByRole("button", { name: "More filters" });
    await lifecycle.selectOption("operational");
    await expect(page.getByRole("combobox", { name: "Region", exact: true })).toBeVisible();
    await more.click();
    const capacity = page.getByRole("group", { name: "Total capacity" }).getByRole("button", { name: /^< 100 MW/ });
    const country = page.getByRole("combobox", { name: "Country", exact: true });
    await capacity.click();
    await country.selectOption("United Kingdom");
    await more.click();
    await expect(country).toBeHidden();
    const active = page.getByRole("list", { name: "Active additional filters" });
    await expect(active).toContainText("Total capacity: < 100 MW");
    await expect(active).toContainText("Country: United Kingdom");
    await more.click();
    await expect(capacity).toHaveAttribute("aria-pressed", "true");
    await expect(country).toHaveValue("United Kingdom");
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(active).toHaveCount(0);
    await expect(lifecycle).toHaveValue("All");
  });

  test("Engineering applies a collapsed category alongside search and region", async ({ page }) => {
    await page.goto("/engineering");
    const main = page.getByRole("main");
    const more = main.getByRole("button", { name: "More filters" });
    const policy = main.getByRole("button", { name: "Policy", exact: true });
    await expect(policy).toBeHidden();
    await main.getByRole("searchbox").fill("2026");
    await main.getByRole("combobox", { name: "Filter by region" }).selectOption("Europe");
    await more.click();
    await policy.click();
    await more.click();
    await expect(main.getByRole("list", { name: "Active additional filters" })).toHaveText("Policy");
    const match = main.locator(".engineering-news-copy > p").first();
    await expect(match).toContainText(/^policy \/ Europe/);
    await expect(page.locator(".site-search-entry kbd")).toBeHidden();
  });
});

test("global and local search placeholders meet minimum contrast in both themes", async ({ page }) => {
  for (const route of ["/engineering", "/archive"]) {
    await page.goto(route);
    await expect(page.locator(".site-search-entry kbd")).toBeVisible();
    await expect(page.getByRole("combobox", { name: "Filter by region" })).toHaveCount(0);
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") await selectDarkTheme(page);
      const ratios = await page.locator("input[placeholder]").evaluateAll((fields) => fields.map((field) => {
        const context = document.createElement("canvas").getContext("2d")!;
        function luminance(color: string) {
          context.clearRect(0, 0, 1, 1);
          context.fillStyle = color;
          context.fillRect(0, 0, 1, 1);
          return Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3)
            .map((channel) => channel / 255)
            .map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
            .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
        }
        let surface = field;
        while (getComputedStyle(surface).backgroundColor === "rgba(0, 0, 0, 0)" && surface.parentElement) {
          surface = surface.parentElement;
        }
        const placeholder = getComputedStyle(field, "::placeholder");
        const foreground = luminance(placeholder.color);
        const background = luminance(getComputedStyle(surface).backgroundColor);
        return { opacity: placeholder.opacity, ratio: (Math.max(foreground, background) + 0.05) /
          (Math.min(foreground, background) + 0.05) };
      }));
      expect(ratios).toHaveLength(2);
      for (const { opacity, ratio } of ratios) {
        expect(opacity).toBe("1");
        expect(ratio, `${route} in ${theme} mode`).toBeGreaterThanOrEqual(4.5);
      }
    }
  }
});
