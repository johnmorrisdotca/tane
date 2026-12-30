import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { parsePickerItems, TANE_EMBED_OPTION_KEYS, TanePicker } from "./dist/element.js";
import { embedDay } from "./dist/embed-day.js";
import { VERSION } from "./dist/index.js";
import "./dist/element-define.js";
import { FAMILY_EMBED_BUILDER_WORDS, familyEmbedBuilder } from "./family-embed-builder.js";

const words = {
  en: {
    ...FAMILY_EMBED_BUILDER_WORDS.en,
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Choose a list and a seed, then copy the embed code.",
    name: "Tane means seed in Japanese.",
    nameLink: "About the name",
    foot: "The setup link includes the list. The embed saves nothing.",
    toGallery: "The seeded random tools",
    makerPicker: "A picker or group maker",
    makerPickerSays: "Pick without replacement, shuffle a list or make balanced groups.",
    copyLink: "Copy a link to this picker",
    onlyDifferent:
      "The code always includes the items, seed and size. Other settings appear when they differ from the defaults.",
    credit: "Tane is open source under the MIT licence.",
    badItems: "Use 1–200 nonempty items, one per line or in a JSON string array.",
    badDay: "Use a real UTC date written YYYY-MM-DD, today or off.",
    badCounts: "Choose a pick count from 1–200 and a group count from 1–20.",
    badSeed: "Use at most 200 characters for a seed, without control characters.",
  },
  ja: {
    ...FAMILY_EMBED_BUILDER_WORDS.ja,
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch: "一覧とシードを選んで、埋め込みコードをコピーできます。",
    name: "「種」は英語の seed に当たる日本語です。",
    nameLink: "名前について",
    foot: "設定のリンクには一覧が入ります。埋め込みは何も保存しません。",
    toGallery: "シード付きの乱数ツール",
    makerPicker: "選択とグループ分け",
    makerPickerSays: "重複なく選び、一覧をシャッフルし、人数をそろえてグループに分けます。",
    copyLink: "この選択ツールへのリンクをコピー",
    onlyDifferent:
      "コードには、項目、シード、表示の大きさが必ず入ります。ほかの設定は、初期値と異なる場合だけ入ります。",
    credit: "Tane は MIT ライセンスのオープンソースです。",
    badItems: "空でない項目を1〜200個指定してください。1行に1項目、またはJSONの文字列配列で指定します。",
    badDay: "実在する日付をYYYY-MM-DD形式で入力するか、today または off を指定してください。UTCの日付を使います。",
    badCounts: "選ぶ数は1〜200、グループ数は1〜20の整数で指定してください。",
    badSeed: "シードは200文字以内で、制御文字を含めずに指定してください。",
  },
};
const row = (id, kind, en, ja, extra = {}) => ({
  id,
  kind,
  group: "picker",
  names: { picker: id, ...(["items", "seed"].includes(id) ? { mount: id } : {}) },
  say: { en: { label: en[0], help: en[1] }, ja: { label: ja[0], help: ja[1] } },
  ...extra,
});
const options = [
  row(
    "items",
    "moves",
    ["Items", "One item per line or a JSON string array. This list is included in the setup link."],
    ["項目", "1行に1項目、またはJSONの文字列配列です。設定のリンクにはこの一覧が入ります。"],
    { default: "A\nB\nC" },
  ),
  row(
    "seed",
    "text",
    ["Seed", "A number or text; the same seed gives the same first draw."],
    ["シード", "数値またはテキストです。同じシードでは最初の選択が同じになります。"],
    { default: "1" },
  ),
  row(
    "daily",
    "text",
    ["Daily", "A UTC date, today or off. Daily takes priority over seed."],
    ["日替わり", "UTCの日付、today、offです。日替わりはシードより優先します。"],
  ),
  row(
    "mode",
    "choice",
    ["Operation", "Pick, shuffle or make groups."],
    ["操作", "選択、シャッフル、グループ分けから選びます。"],
    {
      default: "pick",
      choices: ["pick", "shuffle", "groups"],
      choiceLabels: { ja: { pick: "選択", shuffle: "シャッフル", groups: "グループ分け" } },
    },
  ),
  row(
    "count",
    "number",
    ["Pick count", "Items to choose, without replacement, up to the list length."],
    ["選ぶ数", "一覧の項目数を上限として、重複なく選びます。"],
    { default: 1, range: { min: 1, max: 200, step: 1 } },
  ),
  row(
    "group-count",
    "number",
    ["Groups", "Balanced groups, up to the list length."],
    ["グループ数", "一覧の項目数を上限として、人数をそろえて分けます。"],
    { default: 2, range: { min: 1, max: 20, step: 1 } },
  ),
  row(
    "controls",
    "boolean",
    ["Button", "Show the button for the next draw."],
    ["ボタン", "次の選択を行うボタンを表示します。"],
    { default: true },
  ),
  row("size", "choice", ["Display size", "Small, medium or large."], ["表示の大きさ", "小・中・大を選びます。"], {
    default: "medium",
    choices: ["small", "medium", "large"],
  }),
  row(
    "width",
    "number",
    ["Width", "Pixels, fitting a narrower parent."],
    ["幅", "ピクセルで指定します。狭い表示枠にも収まります。"],
    { range: { min: 200, max: 1000, step: 10 } },
  ),
  row(
    "theme",
    "choice",
    ["Theme", "Light, dark or the device's preference."],
    ["配色", "明るい配色・暗い配色、または端末の設定に合わせます。"],
    { default: "auto", choices: ["auto", "light", "dark"] },
  ),
  row(
    "lang",
    "choice",
    ["Language", "Controls and spoken results."],
    ["読み上げる言語", "操作ボタンと結果の読み上げに使います。"],
    { choices: ["en", "ja", "fr"] },
  ),
  row(
    "label",
    "text",
    ["Spoken label", "An optional screen-reader label."],
    ["読み上げる名前", "スクリーンリーダー用の名前です。指定は任意です。"],
  ),
];
const leftOut = {
  "mount.random": "A host-supplied native random stream belongs to options.",
  "mount.weights": "Private weight data belongs to host options; the public builder uses uniform draws.",
  "mount.onPick": "Host callbacks receive index-only native event detail.",
};
let mounted;
const page = globalThis.familyLanguage({
  id: "tane",
  words,
  onChange: () => {
    docsLink();
    mounted?.draw();
  },
});
const heights = {};
const key = (settings) => JSON.stringify(settings);
function problem(settings) {
  const count = Number(settings.count ?? 1);
  const groups = Number(settings["group-count"] ?? 2);
  if (!Number.isInteger(count) || count < 1 || count > 200 || !Number.isInteger(groups) || groups < 1 || groups > 20)
    return "badCounts";
  const seed = String(settings.seed ?? "1");
  if (seed.length > 200 || [...seed].some((char) => char.charCodeAt(0) < 32)) return "badSeed";
  if (parsePickerItems(settings.items ?? "A\nB\nC") === null) return "badItems";
  try {
    embedDay(settings.daily);
  } catch {
    return "badDay";
  }
  return null;
}
function estimatedHeight(settings) {
  const items = parsePickerItems(settings.items ?? "A\nB\nC") ?? [];
  const mode = settings.mode ?? "pick";
  const lines = items.map((item) => Math.max(1, Math.ceil([...item].length / 14))).sort((a, b) => b - a);
  const used = mode === "pick" ? lines.slice(0, Number(settings.count ?? 1)) : lines;
  return (
    240 +
    used.reduce((sum, n) => sum + n, 0) * 29 +
    (mode === "groups" ? Math.min(Number(settings["group-count"] ?? 2), items.length) * 80 : 0)
  );
}
const panel = document.getElementById("bld-embed");
const copy = panel.shadowRoot.querySelector("[part=copy]");
// The panel can disable Copy during this click when it finishes a pending edit.
copy.addEventListener(
  "click",
  (event) => {
    if (copy.disabled) event.stopImmediatePropagation();
  },
  true,
);
const builder = familyEmbedBuilder({
  id: "tane",
  packageName: "@johnmorrisdotca/tane",
  major: VERSION.split(".")[0],
  site: "https://johnmorrisdotca.github.io/tane/",
  title: "Tane · seeded picker",
  titleJa: "選択ツールの埋め込み",
  credits: ({ lang }) => words[lang].credit,
  options,
  leftOut,
  groups: { picker: { en: "The picker", ja: "選択の設定" } },
  makers: {
    picker: {
      names: "picker",
      element: "picker",
      tag: "tane-picker",
      embed: "embed/",
      required: ["items", "seed", "size"],
      description: "makerPickerSays",
      formats: ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"],
      width: 640,
      height: (settings) => Math.max(estimatedHeight(settings), heights[key(settings)] ?? 0),
    },
  },
  code: ({ maker, format, settings }) => {
    copy.disabled = problem(settings) !== null;
    if (copy.disabled) {
      panel.openHref = "";
      return null;
    }
    const frame = { ...settings, lang: settings.lang ?? page.lang };
    panel.openHref = builder.embedAddress(options, frame, maker);
    if ((format === "iframe" || format === "url") && settings.lang === undefined)
      return builder.codeFor(maker, format, options, frame);
    return undefined;
  },
});
builder.validateCoverage({ picker: TanePicker.observedAttributes, mount: TANE_EMBED_OPTION_KEYS });
mounted = builder.mount({
  words,
  language: () => page,
  initial: { picker: { items: "A\nB\nC", seed: "1", size: "medium", lang: page.lang } },
  renderPreview: ({ stage, attrs, settings, note, say }) => {
    if (problem(settings) !== null) {
      note.textContent = say(problem(settings));
      return { destroy: () => undefined };
    }
    const picker = globalThis.document.createElement("tane-picker");
    for (const [name, value] of attrs) picker.setAttribute(name, value);
    const measure = () => {
      const box = picker.getBoundingClientRect();
      heights[key(settings)] = Math.ceil(box.height * Math.max(1, box.width / 280)) + 100;
      mounted?.refreshCode();
    };
    picker.addEventListener("tane-load", measure);
    picker.addEventListener("tane-pick", measure);
    stage.append(picker);
    return {
      destroy() {
        picker.remove();
      },
    };
  },
});

function docsLink() {
  const href = page.lang === "ja" ? "docs/ja/index.html" : "docs/index.html";
  document.querySelector('[data-say="pageDocs"]')?.setAttribute("href", href);
  panel.docsHref = href;
}
docsLink();
