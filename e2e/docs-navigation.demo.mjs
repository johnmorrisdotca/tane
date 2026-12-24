import { expect, test } from "@playwright/test";
import { serve, setLanguage, tap } from "./demo.mjs";

for (const path of ["/", "/builder.html"]) {
  test(`the Docs link follows the selected language on ${path}`, async ({ page }) => {
    await serve(page);
    await page.goto(`${path}?lang=ja`);
    const docs = page.locator('[data-say="pageDocs"]');
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await setLanguage(page, "en");
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await setLanguage(page, "ja");
    await tap(page, '[data-say="pageDocs"]');
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  });
}
