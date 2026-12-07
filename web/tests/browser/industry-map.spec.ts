import { expect, test } from "@playwright/test";
import { selectDarkTheme } from "./theme";

test("the overview shortcuts jump to five module cards with working destinations", async ({ page }) => {
  await page.goto("/industry");
  const links = page.locator("main h2 a");
  await expect(links).toHaveCount(5);
  const shortcuts = page.getByRole("navigation", { name: /Industry modules/ }).getByRole("link");
  await expect(shortcuts).toHaveCount(5);
  const shortcutColors = await shortcuts.evaluateAll(pills => pills.map(pill => getComputedStyle(pill).backgroundColor));
  expect(new Set(shortcutColors).size).toBe(5);
  for (const shortcut of await shortcuts.all()) {
    const target = await shortcut.getAttribute("href");
    await shortcut.click();
    expect(new URL(page.url()).hash).toBe(target);
    await expect(page.locator(`main > ol > li${target}`)).toBeFocused();
  }
  await page.goto("/industry");
  const first = links.first();
  const cards = page.locator("main > ol > li");
  const card = cards.first();
  await expect(card.getByRole("link", { name: "Technology & System", exact: true }).getByRole("img")).toHaveCount(1);
  const sectorLinks = card.getByRole("navigation", { name: /Technology sections/ }).getByRole("link");
  await expect(sectorLinks).toHaveCount(6);
  const sectorShortcuts = await sectorLinks.evaluateAll(links => links.map(link => ({
    href: link.getAttribute("href"),
    fill: getComputedStyle(link).backgroundColor,
  })));
  expect(new Set(sectorShortcuts.map(({ fill }) => fill)).size).toBe(1);
  const firstSector = sectorLinks.first();
  await firstSector.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(firstSector).toBeFocused();
  await expect(firstSector).toHaveCSS("outline-style", "solid");
  await expect(firstSector).toHaveCSS("background-image", /linear-gradient/);
  const image = card.getByRole("img", { name: /floating wind turbine with labelled blades/i });
  const illustrations = cards.getByRole("img");
  await expect(illustrations).toHaveCount(5);
  for (const illustration of await illustrations.all()) {
    await illustration.scrollIntoViewIfNeeded();
    await expect.poll(() => illustration.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(illustration).toHaveCSS("aspect-ratio", "16 / 9");
    await expect(illustration).toHaveCSS("object-fit", "contain");
  }
  await expect(cards.locator("figcaption, a[href^='https://']")).toHaveCount(0);
  await expect(cards.getByText(/^0[1-5]$/)).toHaveCount(0);
  const boxes = await cards.evaluateAll(entries => entries.map(entry => {
    const { left, top, bottom } = entry.getBoundingClientRect();
    return { left, top, bottom };
  }));
  expect(boxes.every((box, index) => box.left === boxes[0].left && (index === 0 || box.top >= boxes[index - 1].bottom))).toBe(true);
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
  await image.scrollIntoViewIfNeeded();
  const imageBox = (await image.boundingBox())!;
  await page.mouse.click(imageBox.x + imageBox.width / 2, imageBox.y + imageBox.height / 2);
  await expect(page).toHaveURL("/industry/learn/technology");
  const chapterLinks = page.getByRole("navigation", { name: /Technology sections/ }).getByRole("link");
  const chapterShortcuts = await chapterLinks.evaluateAll(links => links.map(link => ({
    href: `/industry/learn/technology${link.getAttribute("href")}`,
    fill: getComputedStyle(link).backgroundColor,
  })));
  expect(sectorShortcuts).toEqual(chapterShortcuts);
  await page.goto("/industry");
  await sectorLinks.getByText("Wind Turbine", { exact: true }).click();
  await expect(page).toHaveURL("/industry/learn/technology#wind-turbine");
  await expect(page.getByRole("region", { name: "Wind Turbine", exact: true })).toBeInViewport();
  await page.goto("/industry");
  const supplyCard = cards.filter({ has: page.getByRole("heading", { name: "Industry & Supply Chain", exact: true }) });
  await expect(supplyCard.getByRole("link", { name: "Industry & Supply Chain", exact: true }).getByRole("img")).toHaveCount(1);
  const supplyLinks = supplyCard.getByRole("navigation", { name: /Supply chain sections/ }).getByRole("link");
  await expect(supplyLinks).toHaveCount(5);
  await supplyLinks.getByText("Manufacturing & Fabrication", { exact: true }).click();
  await expect(page).toHaveURL("/industry/learn/supply-chain#manufacturing-fabrication");
  await expect(page.getByRole("region", { name: "Manufacturing & Fabrication", exact: true })).toBeInViewport();

  await page.goto("/industry");
  const lifecycleCard = page.locator("#project-lifecycle");
  await expect(lifecycleCard.getByRole("link", { name: "Project Lifecycle", exact: true }).getByRole("img")).toHaveCount(1);
  const lifecycleLinks = lifecycleCard.getByRole("navigation", { name: /Project lifecycle sectors/ }).getByRole("link");
  await expect(lifecycleLinks).toHaveCount(5);
  await lifecycleLinks.getByText("Engineering & Manufacturing", { exact: true }).click();
  await expect(page).toHaveURL("/industry/learn/project-lifecycle#manufacturing");
  await expect(page.getByRole("region", { name: "Engineering & Manufacturing", exact: true })).toBeInViewport();

  await page.goto("/industry");
  const powerCard = page.locator("#power-market-finance");
  await expect(powerCard.getByRole("link", { name: "Power, Market & Finance", exact: true }).getByRole("img")).toHaveCount(1);
  const powerLinks = powerCard.getByRole("navigation", { name: /Power, market and finance sectors/ }).getByRole("link");
  await expect(powerLinks).toHaveCount(5);
  await powerLinks.getByText("Revenue Support & Policy", { exact: true }).click();
  await expect(page).toHaveURL("/industry/learn/power-market-finance#revenue-support-policy");
  await expect(page.getByRole("region", { name: "Revenue Support & Policy", exact: true })).toBeInViewport();

  for (const { href, name } of destinations) {
    await page.goto(href);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    const moduleNav = page.getByRole("navigation", { name: "Industry Map", exact: true });
    if (href.endsWith("/technology") || href.endsWith("/supply-chain") || href.endsWith("/project-lifecycle") || href.endsWith("/power-market-finance")) await expect(moduleNav).toHaveCount(0);
    else await expect(moduleNav.locator("[aria-current='page']")).toHaveAttribute("href", href);
  }
});

test("the supply chain overview links to five sectors with activities and company profiles", async ({ page }) => {
  await page.goto("/industry/learn/supply-chain");
  const nav = page.getByRole("navigation", { name: /Supply chain sections/ });
  const shortcuts = nav.getByRole("link");
  await expect(shortcuts).toHaveCount(5);
  await expect(page.getByRole("img", { name: /Floating wind supply chain/ })).toBeVisible();
  for (const shortcut of await shortcuts.all()) {
    const target = await shortcut.getAttribute("href");
    await shortcut.click();
    expect(new URL(page.url()).hash).toBe(target);
    await expect(page.locator(`main section${target}`)).toBeFocused();
  }
  for (const section of await page.locator("main > section").all()) {
    await expect(section.getByRole("heading", { name: "Key activities" })).toBeVisible();
    await expect(section.getByRole("heading", { name: "Key companies" })).toBeVisible();
    expect(await section.locator('a[href^="/companies/"]').count()).toBeGreaterThan(0);
  }
  await expect(page.getByRole("link", { name: /Read the complete chain/ })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Browse the company directory" })).toHaveCount(0);
  await expect(page.getByRole("main").getByRole("navigation", { name: "Industry Map", exact: true })).toHaveCount(0);
});

test("the lifecycle preserves its overview, five sector shortcuts and all 17 original steps", async ({ page }) => {
  const route = "/industry/learn/project-lifecycle";
  const sectors = ["development", "investment", "manufacturing", "installation", "operations"];
  await page.goto(route);

  const overview = page.getByRole("img", { name: /project lifecycle/i });
  await expect(overview).toBeVisible();
  await expect(overview.locator("..")).toHaveAttribute("href", "/editorial/industry/project-lifecycle-overview.png");
  await expect.poll(() => overview.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);

  const shortcuts = page.getByRole("navigation", { name: /Project lifecycle sectors/i }).getByRole("link");
  await expect(shortcuts).toHaveCount(sectors.length);
  for (const [index, id] of sectors.entries()) {
    const shortcut = shortcuts.nth(index);
    await expect(shortcut).toHaveAttribute("href", `#${id}`);
    await shortcut.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(shortcut).toBeFocused();
    await expect(shortcut).toHaveCSS("outline-style", "solid");
    await expect(shortcut).toHaveCSS("background-image", /linear-gradient/);
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(`${route}#${id}`);

    const sector = page.locator(`section#${id}`);
    await expect(sector).toBeFocused();
    await expect(sector.locator(":scope > p")).toBeVisible();
    const figure = sector.locator("header figure");
    await expect(figure.getByRole("link")).toHaveAttribute("href", /^\/editorial\/industry\/project-lifecycle-.+\.png$/);
    const image = figure.getByRole("img");
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(sector.getByRole("heading", { name: "Key activities" })).toBeVisible();
    await expect(sector.getByRole("heading", { name: "Key participants" })).toBeVisible();
    await expect(sector.getByRole("heading", { name: "Key deliverables" })).toBeVisible();
    await expect(sector.getByRole("heading", { name: "Related companies & projects" })).toBeVisible();
    await expect(sector.locator('a[href^="/companies/"]').first()).toBeVisible();
    await expect(sector.locator('a[href^="/projects/"]').first()).toBeVisible();

    const steps = sector.locator("details");
    await steps.locator("summary").click();
    await expect(steps).toHaveAttribute("open", "");
    await expect(steps.getByRole("listitem").first()).toBeVisible();
  }

  const originalSteps = await page.locator("main details[open] li").allTextContents();
  expect(originalSteps).toHaveLength(17);
  expect(new Set(originalSteps).size).toBe(17);
});

test("lifecycle navigation and legacy anchors remain usable in mobile Chinese", async ({ page }) => {
  const route = "/industry/learn/project-lifecycle";
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(route);
  await page.getByRole("button", { name: "中文", exact: true }).click();
  await selectDarkTheme(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("项目全生命周期");
  await expect(page.locator(".theme-toggle")).toHaveAttribute("aria-pressed", "true");
  const links = page.getByRole("navigation", { name: /Project lifecycle sectors/i }).getByRole("link");
  await expect(links).toHaveCount(5);
  await expect(links.first()).toHaveText(/开发/);
  const first = (await links.first().boundingBox())!;
  const second = (await links.nth(1).boundingBox())!;
  const last = (await links.last().boundingBox())!;
  expect(first.y).toBe(second.y);
  expect(last.y).toBeGreaterThan(first.y);
  expect(first.height).toBeGreaterThanOrEqual(44);
  await links.last().click();
  await expect(page).toHaveURL(/#operations$/);
  await expect(page.locator("#operations h2")).toHaveText(/退役/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  for (const [legacy, current] of [["engineering", "manufacturing"], ["decommissioning", "operations"]]) {
    await page.goto(`${route}#${legacy}`);
    await expect(page.locator(`section#${current} #${legacy}`)).toHaveCount(1);
    await expect(page.locator(`section#${current} header img`)).toBeInViewport();
  }
});

test("technology chapters have diagram sources, explanations and working shortcuts", async ({ page, request }) => {
  await page.goto("/industry/learn/technology");
  const overviewFigure = page.getByRole("figure", { name: "Floating turbine and its main components" });
  const imagePath = "/editorial/industry/floating-offshore-wind-turbine-system-components.png";
  await expect(overviewFigure.getByRole("link", { name: "Open full-size illustration" })).toHaveAttribute("href", imagePath);
  const image = overviewFigure.getByRole("img", { name: /floating wind turbine with labelled blades/i });
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(overviewFigure.locator("figcaption")).toContainText("AI-generated illustration");
  expect((await request.get(imagePath)).headers()["content-type"]).toContain("image/png");
  const chapterFigures = page.locator("main section figure");
  await expect(chapterFigures.locator("figcaption")).toHaveCount(6);
  const chapterHeaders = page.locator("main section > header");
  await expect(chapterHeaders.getByRole("heading", { level: 2 })).toHaveCount(6);
  for (const header of await chapterHeaders.all()) {
    await expect(header).toHaveCSS("position", "absolute");
    await expect(header).toHaveCSS("clip-path", "inset(50%)");
  }
  const assetPaths = new Set<string>();
  for (const figure of await chapterFigures.all()) {
    const diagram = figure.getByRole("img");
    const asset = await figure.getByRole("link", { name: /Open full-size illustration:/ }).getAttribute("href");
    expect(asset).toMatch(/^\/editorial\/industry\/.+\.png$/);
    assetPaths.add(asset!);
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  expect(assetPaths.size).toBe(6);
  await expect(page.getByRole("heading", { name: "How it works", exact: true })).toHaveCount(6);
  const considerations = page.getByRole("heading", { name: "Key engineering considerations", exact: true });
  await expect(considerations).toHaveCount(6);
  for (const heading of await considerations.all()) {
    const cards = heading.locator("..").getByRole("listitem");
    await expect(cards.locator("p")).toHaveCount(await cards.count());
  }
  const chapterNav = page.getByRole("navigation", { name: /Technology sections/ });
  const cards = chapterNav.getByRole("link");
  await expect(cards).toHaveCount(6);
  const colors = await cards.evaluateAll(links => links.map(link => getComputedStyle(link).backgroundColor));
  expect(new Set(colors).size).toBe(1);
  const platformCard = chapterNav.getByRole("link", { name: "Floating Platform", exact: true });
  await platformCard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(platformCard).toBeFocused();
  await expect(platformCard).toHaveCSS("outline-style", "solid");
  await expect(platformCard).toHaveCSS("background-image", /linear-gradient/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#floating-platform$/);
  const platform = page.locator("#floating-platform");
  await expect(platform).toBeFocused();
  await expect(platform.getByRole("link", { name: /Four floating foundation concepts/ })).toHaveAttribute("href", /sumitomocorp\.com/);
  await expect(platform.getByText("Tension-leg platform (TLP)", { exact: true })).toBeVisible();
  await expect(platform.getByText(/Water displaced by the hull pushes it upward/)).toBeVisible();
  await expect(platform.getByText("The depth of the hull below the waterline.")).toBeVisible();
  await expect(platform.locator("ol > li")).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "Real-world examples" })).toHaveCount(0);
  await expect(page.locator('main section a:is([href^="/companies/"], [href^="/projects/"])')).toHaveCount(0);
  await expect(platform.getByRole("link", { name: "UK guide evidence" })).toHaveAttribute("href", "/industry/uk#uk-topic-05");
  await page.setViewportSize({ width: 320, height: 760 });
  await page.getByRole("button", { name: "中文", exact: true }).click();
  await selectDarkTheme(page);
  await expect(platform.getByRole("heading", { name: "浮式平台", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "查看全尺寸示意图", exact: true })).toBeVisible();
  await expect(platform.getByRole("link", { name: "查看全尺寸示意图：浮式平台" })).toBeVisible();
  await expect(platform.getByRole("img", { name: /并排展示四种浮式基础/ })).toBeVisible();
  await expect(page.getByRole("figure", { name: "浮式风机及其主要部件" }).getByRole("img", { name: /浮式风机示意图/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("each country has six guide sections and 22 addressable research questions", async ({ page }) => {
  for (const country of ["uk", "germany", "norway", "china"]) {
    await page.goto(`/industry/${country}`);
    const themes = page.getByRole("navigation", { name: /Country guide sections/ }).getByRole("link");
    await expect(themes).toHaveCount(6);
    const anchors = await themes.evaluateAll(elements => elements.map(link => link.getAttribute("href")!));
    for (const anchor of anchors) await expect(page.locator(anchor)).toHaveCount(1);
    await expect(page.locator(".country-question-index a")).toHaveCount(22);
    await expect(page.locator(`[id^="${country}-topic-"]`)).toHaveCount(22);
    await expect(page.locator(`#${country}-topic-18 table`).first()).toBeVisible();
    await page.goto(`/industry/${country}#${country}-topic-13`);
    const target = page.locator(`#${country}-topic-13`);
    await expect(target).toHaveAttribute("open", "");
    await expect(target.locator(":scope > summary")).toBeFocused();
  }
});

test("power, market and finance explains five sectors with accessible shortcuts and evidence", async ({ page }) => {
  await page.goto("/industry/learn/power-market-finance");
  const main = page.getByRole("main");
  const nav = main.getByRole("navigation", { name: /Power, market and finance sectors/ });
  const shortcuts = nav.getByRole("link");
  await expect(shortcuts).toHaveCount(5);
  const overview = main.getByRole("link", { name: "Open full-size illustration: Power, Market & Finance" });
  await expect(overview).toHaveAttribute("href", "/editorial/industry/power-market-and-finance-overview.png");
  const image = overview.getByRole("img");
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await shortcuts.first().press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(shortcuts.first()).toBeFocused();
  await expect(shortcuts.first()).toHaveCSS("outline-style", "solid");
  await expect(shortcuts.first()).toHaveCSS("background-image", /linear-gradient/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#power-transmission-grid$/);
  for (const shortcut of await shortcuts.all()) {
    const target = await shortcut.getAttribute("href");
    await shortcut.click();
    const sector = main.locator(`section${target}`);
    await expect(sector).toBeFocused();
    await expect(sector.getByRole("heading", { name: "How it works" })).toBeVisible();
    await expect(sector.locator("dt")).toHaveCount(5);
    const figure = sector.locator("header figure");
    await expect(figure.getByRole("link")).toHaveAttribute("href", `/editorial/industry/${target?.slice(1)}.png`);
    const sectorImage = figure.getByRole("img");
    await sectorImage.scrollIntoViewIfNeeded();
    await expect.poll(() => sectorImage.evaluate(node => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(sector.locator('a[href^="/projects/"]').first()).toBeVisible();
    await expect(sector.locator('a[href^="/industry/uk#uk-topic-"]').first()).toBeVisible();
  }
});
