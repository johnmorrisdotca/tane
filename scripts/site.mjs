// Builds the static demo for GitHub Pages into ./site: the page, put together from the family's
// shared header and footer and this package's own body, its two stylesheets, and the compiled library.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import process from "node:process";

import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
  withFamilyTabs,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "tane";
const ALT = "Tane: a field of seeds, each placed, turned and coloured by numbers drawn from one seed.";
const icon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cellipse cx='50' cy='58' rx='26' ry='34' fill='%232f5d4a'/%3E%3Cpath d='M50 26 C 50 10, 66 6, 74 10 C 70 20, 60 26, 50 26 Z' fill='%236b9a6f'/%3E%3C/svg%3E`;
/** The header line of a page: the package's name and what the page shows. */
const headerOf = (en, ja) =>
  pageHeaderHtml({
    en: { name: "Tane 種", what: en, description: "Seeded random numbers, draws and shuffles." },
    ja: { name: "種 Tane", what: ja, description: "シードから作る乱数、抽選、シャッフル。" },
  });
const CREDITS = pageCreditsHtml(
  {
    en: ["The numbers, draws and code are the Tane package's own (MIT)."],
    ja: ["乱数、抽選の結果、コードは、Tane パッケージ（MIT）独自のものです。"],
  },
  { href: "https://github.com/johnmorrisdotca/tane/blob/main/LICENSE" },
);
const EMBED_CREDITS = pageCreditsHtml(
  { en: ["Made with the Tane package (MIT)."], ja: ["Tane パッケージ（MIT）で作っています。"] },
  { href: "https://johnmorrisdotca.github.io/tane/", embed: true },
);
const footer = familyFooter({
  id,
  credits: "The numbers, draws and code are the Tane package's own, under the MIT licence.",
  creditsJa: "乱数、抽選の結果、コードは、Tane パッケージ独自のものです（MITライセンス）。",
  cards: process.env.FAMILY_CARDS,
});
const parts = {
  head: `${familyHead({ id, title: "Tane 種 — Seeded random numbers for JavaScript", description: "Type a seed and see its first numbers, a shuffle and today's seed: the same on every device and every server. A seeded random number generator for games, daily puzzles and tests. Free and open source.", ogTitle: "Tane 種 — Seeded random numbers for JavaScript", ogDescription: "One seed, the same numbers everywhere." })}
    ${thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT })}
    <link rel="icon" href="${icon}" />`,
  header: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer,
  scripts: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page.js"></script>
    <script type="module" src="page-frame.js"></script>`,
};
const page = withFamilyTabs(
  readFileSync("demo/index.html", "utf8").replace(/<!--family:([a-z]+)-->/g, (match, key) => parts[key] ?? match),
  { id, api: "api.html", cards: process.env.FAMILY_CARDS },
);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
for (const file of ["tane.css", "page.js"]) cpSync(`demo/${file}`, `site/${file}`);
const familyStyle = readFileSync(familyCssPath(), "utf8").trimEnd();
const contrast = readFileSync("demo/contrast.css", "utf8");
writeFileSync("site/family.css", `${familyStyle}\n\n${contrast}`);
cpSync("dist", "site/dist", { recursive: true });
cpSync("docs/spec-vectors.json", "site/spec-vectors.json");
writeFileSync("site/index.html", page);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync("site/api.html", apiPage({ id, name: "Tane", icon, footer }));
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  builderHead: familyHead({
    id,
    title: "Tane 種 — Seeded random numbers for JavaScript",
    description: "Choose a list and seed, preview picks or groups and copy the embed code.",
  }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toGallery" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer,
  script: `<script>${FAMILY_SCRIPT}</script>
    <script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`,
};
writeFileSync(
  "site/builder.html",
  readFileSync("demo/builder.html", "utf8")
    .replace("<!--family:head-->", () => builderParts.builderHead)
    .replace("<!--frame:header-->", () => headerOf("Embed builder", "埋め込みコードの作成"))
    .replace("<!--frame:credits-->", () => CREDITS)
    .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => builderParts[key]),
);
mkdirSync("site/embed", { recursive: true });
writeFileSync(
  "site/embed/index.html",
  readFileSync("demo/embed/index.html", "utf8").replace("<!--frame:credits-->", () => EMBED_CREDITS),
);
cpSync("demo/builder.css", "site/builder.css");
const bundle = (options) =>
  build({ bundle: true, format: "esm", target: "es2022", legalComments: "none", logLevel: "warning", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";', resolveDir: "." },
  outfile: "site/page-frame.js",
});
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js", external: ["./dist/*"] });
await bundle({
  entryPoints: ["demo/builder.js"],
  outfile: "site/builder.js",
  external: ["./dist/*", "./family-embed-builder.js"],
});
