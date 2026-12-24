// The demo's "Put it in your page": kazoku-ui's embed panel, filled with the three pickers of the tane-picker element,
// and following the seed and the items on the page.
import { embedSnippet } from "@johnmorrisdotca/kazoku-ui/embed-panel";
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import "./dist/element-define.js";
import { parsePickerItems } from "./dist/element.js";
import { VERSION } from "./dist/index.js";

const SITE = "https://johnmorrisdotca.github.io/tane/";
const WORDS = {
  en: {
    title: "Put it in your page",
    text: "Choose a picker, then copy the code for your page. It uses the seed and the items above.",
    credit: "Tane is open source under the MIT licence.",
    pick: "Pick",
    shuffle: "Shuffle",
    groups: "Groups",
  },
  ja: {
    title: "自分のページに入れる",
    text: "抽選の種類を選んで、ページ用のコードをコピーできます。上のシードと項目を使います。",
    credit: "Tane は MIT ライセンスのオープンソースです。",
    pick: "選択",
    shuffle: "シャッフル",
    groups: "グループ分け",
  },
};
const MODES = ["pick", "shuffle", "groups"];
const WIDTHS = { 320: "small", 480: "medium", 640: "large" };

const panel = document.getElementById("embed-panel");
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
let mode = "pick";

/** The choices the code carries: what is in the boxes, or the element's own list and seed where a box cannot be used. */
function chosen() {
  const typed = document
    .getElementById("items")
    .value.split(/[\s,]+/)
    .filter((item) => item !== "");
  const items = parsePickerItems(JSON.stringify(typed)) ?? ["A", "B", "C"];
  return { items, seed: document.getElementById("seed").value.trim() || "1" };
}

/** The height the picker needs in a frame: its button and the credit line, and a line for each item shown. */
const heightOf = (items) =>
  240 + (mode === "pick" ? 1 : items.length) * 29 + (mode === "groups" ? Math.min(2, items.length) * 80 : 0);

function spec(size, preview) {
  const { items, seed } = chosen();
  const attrs = [
    ["items", JSON.stringify(items)],
    ["seed", seed],
    ["mode", mode],
    ["size", WIDTHS[size] ?? "medium"],
    ["lang", lang()],
  ];
  const query = new URLSearchParams(attrs);
  return {
    package: "@johnmorrisdotca/tane",
    cdn: `https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tane@${VERSION}`,
    tag: "tane-picker",
    element: "element/define",
    entries: [],
    attrs,
    name: "picker",
    iframe: {
      src: `${preview ? "" : SITE}embed/?${query}`,
      title: "Tane",
      width: size,
      height: heightOf(items),
    },
  };
}

function refresh() {
  const words = WORDS[lang()];
  document.getElementById("put-title").textContent = words.title;
  document.getElementById("put-text").textContent = words.text;
  panel.setAttribute("lang", lang());
  panel.items = MODES.map((id) => ({ id, label: words[id], words: `${WORDS.en[id]} ${WORDS.ja[id]}` }));
  panel.value = mode;
  panel.openHref = `embed/?${new URLSearchParams(spec(480, true).attrs)}`;
  panel.update();
}

panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason === "pick") mode = detail.value;
  if (detail.reason === "pick" || detail.reason === "size") refresh();
});
panel.generate = ({ kind, size, preview }) => embedSnippet(kind, spec(size, preview));
panel.preview = ({ kind, size }) => {
  if (kind === "iframe") return undefined;
  const picker = document.createElement("tane-picker");
  for (const [name, value] of spec(size, true).attrs) picker.setAttribute(name, value);
  return picker;
};
panel.credits = () => WORDS[lang()].credit;
document.addEventListener("tane-page", refresh);
new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["lang"] });
refresh();
