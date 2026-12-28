import { expect, test } from "@playwright/test";
import { serve, setLanguage, tap } from "./demo.mjs";

for (const path of ["/", "/builder.html"]) {
  test(`the Docs link follows the selected language on ${path}`, async ({ page }) => {
    await serve(page);
    await page.goto(`${path}?lang=ja`);
    // On a phone the links are in the Menu, and the header's own are hidden.
    const phone = page.viewportSize().width < 700;
    const link = `${phone ? ".fam-menu-pages" : "header > nav >"} [data-say="pageDocs"]`;
    const docs = page.locator(link);
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await setLanguage(page, "en");
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await setLanguage(page, "ja");
    if (phone) await tap(page, "kazoku-menu.fam-menu button.opener");
    await tap(page, link);
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  });
}
