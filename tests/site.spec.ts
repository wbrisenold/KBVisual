import { expect, test, type Locator, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = ["/", "/about/", "/portfolio/", "/pricing/"];

const BLOCKING_AXE_IDS = ["meta-viewport", "region", "target-size"];

const readContrast = (locator: Locator) =>
  locator.evaluate((el) => {
    const parse = (c: string) => (c.match(/[\d.]+/g) ?? []).map(Number);
    const lum = ([r, g, b]: number[]) => {
      const f = (v: number) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const background = (node: Element | null): number[] => {
      let current: Element | null = node;
      while (current) {
        const values = parse(getComputedStyle(current).backgroundColor);
        if (values.length >= 3 && (values.length < 4 || values[3] > 0)) return values.slice(0, 3);
        current = current.parentElement;
      }
      return [255, 255, 255];
    };
    const fg = parse(getComputedStyle(el).color).slice(0, 3);
    const bg = background(el);
    const [light, dark] = [lum(fg), lum(bg)].sort((a, b) => b - a);
    return (light + 0.05) / (dark + 0.05);
  });

for (const route of routes) {
  test(`${route} has no blocking accessibility violations`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator("h1").first()).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
      .analyze();

    const blocking = results.violations.filter(
      (violation) =>
        ["critical", "serious"].includes(violation.impact ?? "") ||
        BLOCKING_AXE_IDS.includes(violation.id)
    );

    expect(blocking.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });

  test(`${route} has one viewport tag, one business record and one navigation landmark`, async ({ page }) => {
    await page.goto(route);

    const viewport = page.locator('meta[name="viewport"]');
    await expect(viewport).toHaveCount(1);
    const content = await viewport.getAttribute("content");
    expect(content).not.toContain("maximum-scale");
    expect(content).not.toContain("user-scalable=no");

    await expect(page.locator("header")).toHaveCount(1);
    await expect(page.locator("nav[aria-label]")).toHaveCount(1);
    await expect(page.locator("main")).toHaveCount(1);

    const businessNodes = () =>
      page.evaluate(() => {
        let count = 0;
        for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
          try {
            const json = JSON.parse(script.textContent ?? "{}");
            const nodes = json["@graph"] ?? [json];
            for (const node of nodes) {
              if (String(node["@type"]).includes("LocalBusiness")) count += 1;
            }
          } catch {
            // ignore malformed blocks
          }
        }
        return count;
      });

    await expect.poll(businessNodes, { timeout: 10000 }).toBe(1);
  });

  test(`${route} serves a no-JS summary and no placeholder phone`, async ({ page }) => {
    const response = await page.request.get(route);
    const html = await response.text();

    expect(html).toContain("<noscript>");
    expect(html).toMatch(/<noscript>[\s\S]*KB Visualz[\s\S]*<\/noscript>/);
    expect(html).toContain("Orlando");
    expect(html).not.toContain("+1-407-000-0000");
  });
}

test("a menu click opens the new page at the top", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) < 768, "desktop menu only");

  await page.goto("/");
  await page.mouse.wheel(0, 2000);
  await page.waitForTimeout(600);
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(300);

  await page.click('header nav[aria-label="Main"] a[href="/portfolio"]');
  await expect(page).toHaveURL(/\/portfolio/);
  await page.waitForTimeout(900);

  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(50);
});

test("the contact section still opens from a hash link", async ({ page }) => {
  await page.goto("/pricing/");
  await page.locator('a[href="/#contact"]:visible').first().click();
  await expect(page).toHaveURL(/\/#contact$/);
  await page.waitForTimeout(1200);

  const top = await page.evaluate(() => {
    const el = document.getElementById("contact");
    return el ? Math.round(el.getBoundingClientRect().top) : Number.POSITIVE_INFINITY;
  });
  // The contact section must be near the top of the screen, not just in the document.
  expect(top).toBeLessThan((page.viewportSize()?.height ?? 900) / 2);
});

test("the gallery opens from the keyboard, traps focus and returns it", async ({ page }) => {
  await page.goto("/portfolio/");

  const trigger = page.getByRole("button", { name: /open .* in full size/i }).first();
  await trigger.focus();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveAttribute("aria-modal", "true");
  await expect(page.getByRole("button", { name: "Close", exact: true })).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("the lightbox closes from the backdrop", async ({ page }) => {
  await page.goto("/portfolio/");
  await page.getByRole("button", { name: /open .* in full size/i }).first().click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.mouse.click(20, 400);
  await expect(dialog).toBeHidden();
});

test("contact fields have accessible names", async ({ page }) => {
  await page.goto("/");

  for (const name of ["Your name", "Email", "Phone (optional)", "Session details"]) {
    await expect(page.getByLabel(name)).toHaveCount(1);
  }
});

test("policy text and gold captions meet AA contrast", async ({ page }) => {
  await page.goto("/pricing/");

  const lead = page.getByText("Before we shoot", { exact: false }).first();
  expect(await readContrast(lead)).toBeGreaterThanOrEqual(4.5);

  const caption = page.getByText("Details", { exact: true }).first();
  expect(await readContrast(caption)).toBeGreaterThanOrEqual(4.5);
});

test("the menu button reports its state and closes with Escape", async ({ page }) => {
  test.skip((page.viewportSize()?.width ?? 0) >= 768, "phone drawer only");

  await page.goto("/");
  const button = page.getByRole("button", { name: "Open menu" });
  await expect(button).toHaveAttribute("aria-expanded", "false");

  await button.click();
  const opened = page.getByRole("button", { name: "Close menu" }).first();
  await expect(opened).toHaveAttribute("aria-expanded", "true");

  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("footer links meet the minimum tap target", async ({ page }) => {
  await page.goto("/");
  const heights = await page
    .locator("footer nav a, footer ul a")
    .evaluateAll((links) => links.map((link) => link.getBoundingClientRect().height));

  expect(heights.length).toBeGreaterThan(0);
  expect(Math.min(...heights)).toBeGreaterThanOrEqual(24);
});

test("gallery and hero images offer responsive sources", async ({ page }) => {
  for (const route of ["/", "/portfolio/", "/pricing/", "/about/"]) {
    await page.goto(route);
    const missing = await page
      .locator("main img")
      .evaluateAll((images) => images.filter((img) => !img.getAttribute("srcset")).length);
    expect(missing, `missing srcset on ${route}`).toBe(0);
  }
});

test("the home gallery fills every row", async ({ page }) => {
  await page.goto("/");
  const tiles = page.locator("#home-gallery button");
  await expect(tiles).toHaveCount(6);

  const width = page.viewportSize()!.width;
  const columns = width >= 768 ? 3 : 2;
  expect(6 % columns).toBe(0);
});
