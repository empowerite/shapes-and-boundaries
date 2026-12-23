// The built page, tried in a browser.
import { expect, test } from "@playwright/test";

const top = (page, id) => page.evaluate((i) => Math.round(document.getElementById(i).getBoundingClientRect().top), id);

test.beforeEach(async ({ page }) => {
  page.problems = [];
  page.on("pageerror", (e) => page.problems.push(e.message));
  page.on("response", (r) => { if (r.status() >= 400) page.problems.push(`${r.status()} ${r.url()}`); });
  await page.goto("/");
  await expect(page.locator("#nle-top")).toBeVisible();
});
test.afterEach(({ page }) => expect(page.problems).toEqual([]));

test("the page is no wider than the window", async ({ page }) => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test("every formula is typeset, and none is left as TeX", async ({ page }) => {
  expect(await page.locator(".katex").count()).toBeGreaterThan(3000);
  expect(await page.locator(".katex-error, .math").count()).toBe(0);
});

test("the contents lead into the book, and Back returns to them", async ({ page }) => {
  await page.getByRole("button", { name: "Contents", exact: true }).click();
  await page.locator('.nt-vmenu [data-v="contents"]').click();
  const panel = page.locator("#nle-meta");
  await expect(panel).toHaveAttribute("aria-hidden", "false");
  await panel.locator('.toc-ch > summary > a[href="#order-depth-and-grading"]').click();
  await expect(panel).toHaveAttribute("aria-hidden", "true");
  await expect.poll(() => top(page, "order-depth-and-grading")).toBeLessThan(200);
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(panel).toHaveAttribute("aria-hidden", "false");
});

test("each demonstration opens and draws something", async ({ page }) => {
  test.setTimeout(120_000);
  const cards = page.locator(".nle-card:not([data-start])");
  const n = await cards.count();
  expect(n).toBeGreaterThanOrEqual(15);
  for (let i = 0; i < n; i++) {
    const card = cards.nth(i), name = await card.getAttribute("data-card");
    await card.locator("button.nc-flip").click();
    // most draw a picture or a table; the proof writes out what is known and what is left to show
    await expect(card.locator(".nc-stage, svg:not(.nc-bar svg, .say svg), table, canvas, pre").first(), name).toBeVisible();
    await expect(card.locator(".nc-prose"), name).toBeHidden();
  }
});

test("a search finds a section", async ({ page, isMobile }) => {
  test.skip(isMobile, "the search field is folded away on a phone");
  await page.getByRole("searchbox", { name: "Search the book" }).fill("Smith normal");
  await expect(page.locator(".nt-hit").first()).toContainText("Smith normal form");
});

test("a play button opens the player on its section", async ({ page }) => {
  page.on("response", () => {});
  await page.locator("#one-edge button.say").click();
  await expect(page.locator("#say-bar .sb-title")).toContainText("One edge");
  page.problems = page.problems.filter((p) => !p.includes("/audio/"));   // a build of the pages alone has no recordings
});
