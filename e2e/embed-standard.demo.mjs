import { expect, test } from "@playwright/test";
import { serve, tap } from "./demo.mjs";

const codeSelector = "#bld-embed [part=code]";

function mockClipboard() {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: {
      writeText: async (text) => {
        globalThis.copied = text;
      },
    },
  });
}

test("the builder keeps its preview, twelve settings, nine tabs and three actions", async ({ page }) => {
  await serve(page);
  await page.addInitScript(mockClipboard);
  await page.goto("/builder.html?lang=en");
  const panel = page.locator("#bld-embed");
  await expect(page.locator("#bld-stage tane-picker")).toHaveCount(1);
  await expect(page.locator("#bld-makers button")).toHaveCount(1);
  const options = page.locator("#bld-groups [data-option]");
  await expect(options).toHaveCount(12);
  expect(await options.evaluateAll((rows) => rows.map((row) => row.dataset.option))).toEqual([
    "items",
    "seed",
    "daily",
    "mode",
    "count",
    "group-count",
    "controls",
    "size",
    "width",
    "theme",
    "lang",
    "label",
  ]);
  await expect(panel.getByRole("tab")).toHaveText([
    "Custom element",
    "iframe",
    "ES module",
    "React 19",
    "Vue",
    "Svelte",
    "Angular",
    "Plain HTML",
    "iframe URL",
  ]);
  await expect(panel.locator("[part=copy]")).toHaveText("Copy code");
  await expect(panel.locator('[slot="actions"]')).toHaveText(["Copy a link to this picker", "Start again"]);
  await expect(panel.locator("[part=note]")).toContainText("items, seed and size");
  await expect(panel.locator("[part=credits]")).toContainText("Tane is open source under the MIT licence.");
  await expect(panel.locator("[part=docs]")).toHaveAttribute("href", "docs/index.html");
  await expect(panel.locator("[part=preview]")).toBeHidden();
  await expect(panel.locator("[part=size]")).toBeHidden();
  await tap(page, '#opt-size [data-value="large"]');
  await expect(panel.locator("[part=open]")).toHaveAttribute("href", /^embed\/\?.*size=large/);
  await tap(page, '#bld-embed [data-kind="react"]');
  await expect(page.locator(codeSelector)).toContainText('size="large"');
  await expect(page).toHaveURL(/&show=react$/);
  await tap(page, "#bld-embed [part=copy]");
  await expect.poll(() => page.evaluate(() => globalThis.copied)).toBe(await page.locator(codeSelector).textContent());
  await tap(page, "#bld-link");
  await expect(page.locator("#bld-copied")).toHaveText("The link is copied.");
  const link = await page.evaluate(() => globalThis.copied);
  expect(link).toBe(page.url());
  await page.goto("about:blank");
  await page.goto(link);
  await expect(panel.locator('[data-kind="react"]')).toHaveAttribute("aria-selected", "true");
  await expect(page.locator(codeSelector)).toContainText('size="large"');
  await tap(page, "#bld-reset");
  await expect(page.locator(codeSelector)).toContainText('size="medium"');
});

test("the shared builder covers every picker option and writes all host formats", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await serve(page);
  await page.goto("/builder.html?lang=ja");
  await expect(page.locator("#bld-stage .tn-picker li")).toHaveCount(1);
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  const panel = page.locator("#bld-embed");
  await expect(panel.locator("[part=copy]")).toHaveText("コードをコピー");
  await expect(panel.locator("[part=docs]")).toHaveAttribute("href", "docs/ja/index.html");
  await expect(panel.locator("[part=credits]")).toContainText("Tane は MIT ライセンスのオープンソースです。");
  await expect(panel.getByRole("tab")).toHaveCount(9);
  await page.locator('#bld-makers [data-maker="picker"]').click();
  await page.locator('#opt-lang [data-value=""]').click();
  await expect(page.locator("#bld-stage tane-picker button")).toHaveText("選ぶ");
  await expect(panel.locator("[part=open]")).toHaveAttribute("href", /[?&]lang=ja$/);
  for (const format of ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
    const tab = panel.locator(`[data-kind="${format}"]`);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    const expected = format === "iframe" || format === "url" ? "embed/?" : "tane-picker";
    await expect(page.locator(codeSelector)).toContainText(expected);
  }
  await page.locator("#opt-items").fill("A\nB\nC\nD");
  await expect(page.locator(codeSelector)).toContainText("A%0AB%0AC%0AD");
  await expect(page.locator(codeSelector)).toContainText("lang=ja");
  await page.locator('#opt-lang [data-value="fr"]').click();
  await expect(panel.locator("[part=open]")).toHaveAttribute("href", /[?&]lang=fr$/);
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(true);
});
test("picks advance the native stream, preserve keyboard focus and reset to the first result", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/?items=A%0AB%0AC%0AD&seed=42&size=small");
  const picker = page.locator("tane-picker");
  await expect(picker.locator("li")).toHaveCount(1);
  const expected = await picker.evaluate(async () => {
    const { mulberry32, sample } = await import("../dist/index.js");
    const random = mulberry32(42);
    return [sample(random, [0, 1, 2, 3], 1), sample(random, [0, 1, 2, 3], 1), sample(random, [0, 1, 2, 3], 1)];
  });
  expect(await picker.evaluate((element) => element.result.indices)).toEqual(expected[0]);
  const button = picker.getByRole("button", { name: "Pick", exact: true });
  await button.focus();
  await page.keyboard.press("Enter");
  expect(await picker.evaluate((element) => element.result.indices)).toEqual(expected[1]);
  await expect(button).toBeFocused();
  await picker.evaluate((element) => {
    element.options = { onPick: () => undefined };
    element.theme = "dark";
  });
  await page.keyboard.press("Enter");
  expect(await picker.evaluate((element) => element.result.indices)).toEqual(expected[2]);
  await picker.evaluate((element) => element.reset());
  expect(await picker.evaluate((element) => element.result.indices)).toEqual(expected[0]);
});
test("groups are balanced, use the native shuffle and repeat for a UTC day", async ({ page }) => {
  await serve(page);
  const query = "?items=A%0AB%0AC%0AD%0AE&daily=2026-10-09&mode=groups&group-count=2&size=small";
  await page.goto(`/embed/${query}`);
  const picker = page.locator("tane-picker");
  await expect(picker.locator("li")).toHaveCount(5);
  const result = await picker.evaluate(async (element) => {
    const { mulberry32, shuffled, dailySeed } = await import("../dist/index.js");
    return {
      actual: element.result,
      expected: shuffled(mulberry32(dailySeed(new Date("2026-10-09T00:00:00Z"))), [0, 1, 2, 3, 4]),
      selection: element.selection,
    };
  });
  expect(result.actual.indices).toEqual(result.expected);
  expect(result.actual.groups.map((group) => group.length)).toEqual([3, 2]);
  expect(result.selection.flat().sort()).toEqual(["A", "B", "C", "D", "E"]);
  await page.reload();
  await expect(picker.locator("li")).toHaveCount(5);
  expect(await picker.evaluate((element) => element.result)).toEqual(result.actual);
});
test("host names stay local, events compose with indices, and weights use the native picker", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/");
  await expect(page.locator("li")).toHaveCount(1);
  const result = await page.evaluate(async () => {
    const { definePicker } = await import("../dist/element.js");
    definePicker("article-picker");
    definePicker("article-picker");
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    document.body.append(host);
    const picker = document.createElement("article-picker");
    picker.options = { items: ["Private Alice", "Private Bob"], seed: 42, weights: [0, 1] };
    shadow.append(picker);
    const heard = new Promise((resolve) =>
      document.addEventListener(
        "tane-pick",
        (event) =>
          resolve({
            composed: event.composed,
            bubbles: event.bubbles,
            detail: JSON.parse(JSON.stringify(event.detail)),
          }),
        { once: true },
      ),
    );
    picker.pick();
    const event = await heard;
    return { event, selection: picker.selection, result: picker.result };
  });
  expect(result.event).toMatchObject({ composed: true, bubbles: true, detail: { indices: [1] } });
  expect(JSON.stringify(result.event)).not.toContain("Private");
  expect(result.selection).toEqual(["Private Bob"]);
});
test("copied group iframe forwards indices, fits later draws, and never reads storage", async ({ page, baseURL }) => {
  await serve(page);
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-stage li")).toHaveCount(1);
  await page.locator("#opt-items").fill("Alice\nBob\nCara\nDrew");
  await page.locator('[data-option="mode"] [data-value="groups"]').click();
  await page.locator('#bld-embed [data-kind="iframe"]').click();
  await expect(page.locator(codeSelector)).toContainText("mode=groups");
  const code = (await page.locator(codeSelector).textContent())
    .replaceAll("https://johnmorrisdotca.github.io/tane/", `${baseURL}/`)
    .replace('loading="lazy"', "");
  const article = new URL("/", baseURL);
  article.hostname = "article.test";
  await page.route(article.href, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<style>body{margin:0;width:320px}</style><script>window.messages=[];addEventListener('message',e=>messages.push(e.data));</script>${code}`,
    }),
  );
  await page.goto(article.href);
  await expect(page.frameLocator("iframe").locator("li")).toHaveCount(4);
  await expect.poll(() => page.evaluate(() => globalThis.messages.some((m) => m.type === "tane-load"))).toBe(true);
  await page.frameLocator("iframe").getByRole("button", { name: "Make groups", exact: true }).click();
  const messages = await page.evaluate(() => globalThis.messages);
  for (const name of ["Alice", "Bob", "Cara", "Drew"]) expect(JSON.stringify(messages)).not.toContain(name);
  const frame = page.frames().find((f) => f.url().startsWith(`${baseURL}/embed/`));
  expect(
    await frame.evaluate(
      () =>
        document.documentElement.scrollHeight <= globalThis.innerHeight &&
        document.documentElement.scrollWidth <= globalThis.innerWidth &&
        globalThis.localStorage.length === 0,
    ),
  ).toBe(true);
});
test("hostile item text stays text and malformed frame fields are ignored", async ({ page }) => {
  await serve(page);
  await page.goto(
    `/embed/?items=${encodeURIComponent(JSON.stringify(['<img src=x onerror="bad">']))}&mode=bad&count=-1&group-count=999&daily=2026-02-30&width=Infinity&label=%3Cscript%3E`,
  );
  await expect(page.locator("li")).toHaveText('<img src=x onerror="bad">');
  expect(await page.locator("img,script[src=x]").count()).toBe(0);
  for (const name of ["mode", "count", "group-count", "daily", "width"])
    await expect(page.locator("tane-picker")).not.toHaveAttribute(name, /.*/);
  await expect(page.locator("tane-picker")).toHaveAttribute("aria-label", "<script>");
});

test("oversized seeds stop the preview, open link and even an immediate copy", async ({ page }) => {
  await serve(page);
  await page.addInitScript(mockClipboard);
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-stage li")).toHaveCount(1);
  const panel = page.locator("#bld-embed");
  const open = panel.locator("[part=open]");
  await expect(open).toBeVisible();
  await panel.evaluate((element) => {
    globalThis.copied = "keep this";
    const seed = document.getElementById("opt-seed");
    seed.value = "x".repeat(201);
    seed.dispatchEvent(new Event("input", { bubbles: true }));
    element.shadowRoot.querySelector("[part=copy]").click();
  });
  expect(await page.evaluate(() => globalThis.copied)).toBe("keep this");
  await expect(panel.getByRole("status")).toBeEmpty();
  await expect(page.locator("#bld-stage tane-picker")).toHaveCount(0);
  await expect(open).toBeHidden();
  await expect(open).not.toHaveAttribute("href", /.*/);
  await expect(page.locator(codeSelector)).toHaveText("");
  await expect(panel.locator("[part=copy]")).toBeDisabled();
  await expect(page.locator("#bld-note")).toContainText("200 characters");
  await page.locator("#opt-seed").fill("42");
  await expect(page.locator(codeSelector)).toContainText('seed="42"');
  await expect(panel.locator("[part=copy]")).toBeEnabled();
  await expect(open).toBeVisible();
  await expect(open).toHaveAttribute("href", /[?&]seed=42&/);
});
