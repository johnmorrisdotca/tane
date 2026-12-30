import process from "node:process";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { at, NOW, serve } from "./demo.mjs";

const views = [
  { name: "explorer", path: "/?lang=en&seed=table-7", ready: at("seed-number"), project: "chromium-desk" },
  { name: "builder", path: "/builder.html?lang=en", ready: "#bld-embed [part=code]", project: "chromium-desk" },
  {
    name: "picker",
    path: "/embed/?items=Apple%0ABanana%0ACherry&seed=42&count=2&theme=dark&label=Seeded%20picker",
    ready: "tane-picker li:first-child",
    project: "chromium-phone",
  },
  { name: "docs", path: "/docs/index.html", ready: "main h1", project: "chromium-desk" },
];

async function openView(page, view) {
  await serve(page);
  await page.clock.setFixedTime(NOW);
  await page.goto(view.path);
  await expect(page.locator(view.ready)).not.toBeEmpty();
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}

for (const view of views) {
  test(`${view.name} matches its screenshot`, async ({ page }, testInfo) => {
    test.skip(
      process.platform !== "linux" || process.arch !== "x64" || testInfo.project.name !== view.project,
      "Screenshots use the pinned Linux x64 Playwright image from CI.",
    );
    await openView(page, view);
    await expect(page).toHaveScreenshot(`${view.name}.png`, { animations: "disabled", caret: "hide", scale: "css" });
  });

  test(`${view.name} passes axe`, async ({ page }) => {
    await openView(page, view);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"])
      .analyze();
    expect(
      violations.map(({ id, nodes }) => ({
        id,
        nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
      })),
    ).toEqual([]);
  });
}
