// "Put it in your page": the panel writes the code for the picker chosen, from the seed and items on the page.
import { expect, test } from "@playwright/test";

import { at, open, openTab, setLanguage, tap, type } from "./demo.mjs";

const panel = "#embed-panel";

test("the panel follows the picker chosen, the seed and the items", async ({ page }) => {
  const errors = await open(page, "?seed=42&items=Ada+Grace+Alan");
  const code = page.locator(`${panel} pre`);
  await expect(code).toContainText('seed="42"');
  await expect(code).toContainText('mode="pick"');
  await expect(code).toContainText("Ada");
  await openTab(page, "use");
  await tap(page, `${panel} button:has-text("Groups")`);
  await expect(code).toContainText('mode="groups"');
  await openTab(page, "try");
  await type(page, at("seed"), "7");
  await openTab(page, "use");
  await expect(code).toContainText('seed="7"');
  await tap(page, `${panel} button:has-text("iframe")`);
  await expect(code).toContainText("https://johnmorrisdotca.github.io/tane/embed/?items=");
  await page.locator(`${panel} iframe`).scrollIntoViewIfNeeded();
  await expect(page.frameLocator(`${panel} iframe`).locator("tane-picker li")).toHaveCount(3);
  expect(errors).toEqual([]);
});

test("the panel is in the page's language", async ({ page }) => {
  const errors = await open(page, "?seed=42");
  await setLanguage(page, "ja");
  await openTab(page, "use");
  await expect(page.locator("#put-title")).toHaveText("自分のページに入れる");
  await expect(page.locator(`${panel} button:has-text("グループ分け")`)).toBeVisible();
  await expect(page.locator(`${panel} pre`)).toContainText('lang="ja"');
  expect(errors).toEqual([]);
});

test("the embed page's credit line fits in the frame the code names", async ({ page }) => {
  await open(page);
  const query = "items=Ada%0AGrace%0AAlan%0AEdsger%0ABarbara%0ADonald&seed=42&mode=shuffle";
  await page.setViewportSize({ width: 320, height: 414 });
  await page.goto(`/embed/?${query}`);
  await expect(page.locator("tane-picker li")).toHaveCount(6);
  const credit = await page.locator("kazoku-page-credits").boundingBox();
  expect(credit.y + credit.height).toBeLessThanOrEqual(414);
  const picker = await page.locator("tane-picker").boundingBox();
  expect(picker.y).toBeGreaterThanOrEqual(0);
});
