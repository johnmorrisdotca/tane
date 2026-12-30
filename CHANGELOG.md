# Changelog

All notable changes to this project are written here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org/). A change to the numbers any seed
produces is a breaking change. The one exception is a correction: an `int`
result above `max` is now `max`.

## [Unreleased]

## [1.5.0] - 2026-12-29

- The embed builder puts all nine code tabs, Copy code, Copy a link and Start again together. It also links to the picker and the docs and shows the licence. / 埋め込みビルダーで、9つのコードのタブと「コードをコピー」「この選択ツールへのリンクをコピー」「最初からやり直す」をまとめました。選択ツールとドキュメントへのリンク、ライセンスも表示します。

## [1.4.3] - 2026-12-28

- The demo and the docs site have the family's new header, tabs, buttons and footer, from Kazoku UI 2.1. / デモとドキュメントサイトのヘッダー、タブ、ボタン、フッターを、Kazoku UI 2.1 の新しいものにしました。

## [1.4.2] - 2026-12-24

### Added

- The demo has "Put it in your page": the code for the picker as HTML, ES module, React, Vue, Angular, Svelte or an iframe, using the seed and items on the page. / デモに「自分のページに入れる」を追加しました。ページのシードと項目を使って、HTML、ES モジュール、React、Vue、Angular、Svelte、iframe のコードをコピーできます。
- Guides for a CDN script tag, an iframe, Vite and webpack, frameworks, and TypeScript and Node, each with examples that are run against the packed package (`pnpm test:usage`). Five more guides are now in Japanese. / CDN のスクリプトタグ、iframe、Vite と webpack、フレームワーク、TypeScript と Node のガイドを追加しました。例は、配布する形のパッケージで実行して確かめています。ほかに、5つのガイドの日本語版も追加しました。

### Changed

- The demo's pages have the family's header line and credits, a shorter description under the title, and the same header height in English and Japanese. / デモの各ページに共通の見出し行とクレジットを追加し、タイトル下の説明を短くしました。見出しの高さは英語と日本語で同じです。

### Fixed

- A seed gives the same numbers as before. The one difference: `int` results that were above `max`, which can only happen with very large bounds, are now `max`. / 同じシードからは、これまでと同じ数が出ます。違うのは1点だけです。下限や上限がとても大きいときに `int` が `max` を超えて返していた値は、`max` になります。
- The command line no longer drops items named like a property of every object, such as `constructor` or `toString`. / コマンドラインで、`constructor` や `toString` など、どのオブジェクトにもあるプロパティと同じ名前の項目が消えてしまう不具合を直しました。
- `int` no longer returns one more than `max` when the bounds are very large, such as timestamps. / タイムスタンプのように下限や上限がとても大きい値のとき、`int` が `max` より1大きい数を返すことがあった不具合を直しました。
- `useSeeded` no longer loops on a `NaN` seed, and `useDailySeed` finds the new day within a minute after a computer wakes. / `useSeeded` でシードが `NaN` のとき、再描画が止まらなくなる不具合を直しました。`useDailySeed` は、コンピューターがスリープから戻ったあと、1分以内に新しい日付に切り替わるようになりました。
- These are now refused with a `RangeError` instead of giving a wrong answer or never returning: an infinite `limit` (`distinctBelow`), weights whose sum is not a finite number, and a weight above 0 with no item (`weightedPick`). / 次の値を指定すると、誤った結果を返したり処理が終わらなくなったりせず、`RangeError` を投げるようになりました。無限大の `limit`（`distinctBelow`）、合計が有限の数にならない重み、対応する項目がない0より大きい重み（`weightedPick`）。
- `tane` ends quietly when the program reading it closes the pipe, as `head` does. / `head` のように出力先が途中でパイプを閉じても、`tane` がエラーを出さずに終了するようになりました。
- `fillIn` leaves a brace such as `{toString}` as it is. / `fillIn` は、`{toString}` のような波括弧で囲まれた部分を置き換えず、そのまま残します。
- Documentation: the picker example uses `group-count`; the demo no longer says a CSV can be pasted back; `drawSeed` no longer says every seed is equally likely; the README now says ES2021 is needed, and ES2022 for the picker element. / ドキュメントを直しました。選択ツールの例では `group-count` を使うようにしました。デモから、CSV を貼り付けて戻せるという説明を削除しました。`drawSeed` の「どのシードも同じ確率」という説明を改めました。必要な言語仕様は ES2021 で、選択ツールの要素には ES2022 が必要です。

## [1.4.1] - 2026-12-23

### Changed

- The README is in English and Japanese, with the longer reference and examples moved into guides under `docs/guides/`, and the package keywords are trimmed.

### Fixed

- An explicit seed of `1` now takes over from a host-supplied picker stream, and clearing the seed returns control to the host stream.
- Improve muted text contrast across the demo and docs and keep the picker's dark button readable in WebKit.
- Keep the seed explorer in place when switching between English and Japanese on a phone.
- Buttons, tabs and other controls are no longer selected as text when they are pressed or dragged.

## [1.4.0] - 2026-12-06

### Added

- French: every string in `STRINGS` (`STRINGS.fr`, in `src/strings-fr.data.ts`), the command line (`--lang fr`, or a French system), and the `<tane-picker>` element's buttons and group headings (`lang="fr"`). `languageOf` and `cliLanguage` read `fr-*` tags. The builder and embed page offer French. Every French string is listed beside its English in `docs/strings-fr.md`, made and held by a test like `docs/strings-ja.md`.
- The README opens with the package's thumbnail, and the demo carries it as its link preview (og:image) and publishes the card, a dark card and an icon on Pages at `thumbnail.png`, `thumbnail-dark.png` and `icon.png`.

## [1.3.1] - 2026-10-31

### Changed

- Biome replaces ESLint as the formatter and linter, with the family's shared settings in `scripts/biome-family.json`; `pnpm lint` checks formatting too, and `pnpm format` applies it. The code is formatted once to 120 columns. Nothing a user of the package sees has changed.
- `pnpm check` also holds every source file to at most 500 lines of code (`scripts/check-size.mjs`; blank lines, comments, tests and data files are not counted). TypeScript targets ES2022 and refuses switch fallthrough and unmarked overrides.

## [1.3.0] - 2026-10-14

The picker and group-maker are elements with the family's standard embed attributes and a shared builder, and the package has an English and Japanese documentation site with a checked example for every export. The generator, the sequences, the saved positions and the daily seeds are unchanged.

### Added

- Add the bilingual documentation site, checked public examples, paired guides, local search and machine-readable pages.
- Add the seeded picker and balanced group-maker element, shared embed builder and validated iframe route. Use native streams/draws, support reflected properties and host options, and keep item text out of composed native events and frame messages.
- Share a package-independent embed builder for option controls, preview adapters, code tabs and shareable links.

### Changed

- The API link in the demo's header reads "API" in English, so that the header takes the same number of rows in English and in Japanese on a phone, as the demo's test of a language change asks.
- Synchronize documentation tooling for repository layouts, generated type references, Node entry points and repository-specific README links.
- Keep large documentation resource catalogues on the entry index and the active resource beside core navigation, preserving every reference page; render valid default imports in HTML and Markdown.
- Group the package family by kind, alphabetize each group, and include the geography packages and REST in Pieces in the shared footer and README.
- Repository only: `e2e/shots.mjs` no longer takes the README's pictures (`pnpm screenshots:readme` does, since the last release) and keeps its general pictures.
- Update the shared family description for addresses in all seven supported countries, including France and Germany.

## [1.2.2] - 2026-10-06

Nothing that was exported has changed.

### Changed

- The README takes the family's one layout, fully: a hero picture of the explorer on a desk and on a phone in light and dark, a picture of each part of the explorer (a stream, a shuffle, the day's seed in UTC and in a zone, parts, and a position kept as JSON), an Install section, an Examples section of twelve examples whose output is what they print, and the sections the standard asks for. Its pictures are in `docs/images` (WebP, light and dark) and are retaken with `pnpm screenshots:readme` (it replaces `pnpm pictures`, `docs/desktop.jpg` and `docs/phone.jpg`); they are not in the tarball, and `pnpm test:package` fails if one is.
- `docs/spec.md`, `docs/spec-vectors.json` and `docs/strings-ja.md` are no longer in the tarball: the family's standard keeps `docs/` out of what npm installs, and the README links the specification on GitHub, where it is read. The specification itself is unchanged, and so is every number the package draws.
- The README's CSV and help blocks name their language (`text`), and the API section's sub-headings read "Stream calls" and "Draw calls", so that every heading in the README is its own anchor.
- `pnpm test:readme` type-checks and runs every TypeScript and JavaScript example in the README against the built package, as a CI job of its own, and `pnpm check` holds the README to the family's lint.
- Repository only: the package and everything it exports are unchanged. `CONTRIBUTING.md` is the family's one text with a section of its own for Tane, held to the master in johnmorrisdotca/.github by `src/family.test.js`; `ci.yml` and `pages.yml` are the family's one text (`pnpm check`, the demo, and the package on Linux, macOS and Windows), and any jobs of the package's own after them.
- The demo's own stylesheet is `demo/tane.css`, named for the package like the family's.

### Fixed

- The API reference page wraps a long entry path instead of running about 2 px wider than a 360 px screen. Nothing the package exports has changed.

## [1.2.1] - 2026-10-05

Nothing that was exported has changed.

### Added

- A test holds every `@johnmorrisdotca/tane@N` version pin in the README to this package's major version.

### Changed

- The family's list, in the README and in the demo's footer, names all twenty-four packages, Karakuri and Houseki included.
- The npm description is one sentence of 250 characters or fewer, so npm and its search show it whole; it is also the repository's About text. `homepage` is the demo site and `author` is `"John Morris"`, the same in every package.
- The GitHub Actions workflows use the current versions of the actions (checkout 7, setup-node 7, pnpm/action-setup 6; configure-pages 6, upload-pages-artifact 5 and deploy-pages 5 for Pages), which clears GitHub's Node 20 deprecation warning.

## [1.2.0] - 2026-10-01

### Added

- A README Accessibility section, and the family's list of all nineteen packages, each held to its source by a test.
- `SECURITY.md`, and a `CODE_OF_CONDUCT.md` that is the family's shared text, with the copy a test holds them to in `scripts/community`.

### Changed

- **Needs Node 22 or later; Node 20 is no longer supported.** Nothing else about the package changed: no export and no seed's numbers.
- The GitHub release's notes will be that version's section of this changelog, not a pointer to it (`scripts/release-notes.mjs`).

- **A Help switch in the demo.** Beside the language chooser in the family header, shared by every demo. Off (the default) the page is as it was; on, each option row (the seed, the items to shuffle, the form a seed is kept in, reading one back) says in one plain line what it does, in English or Japanese, and every button in it has the same words as its hover text. Kept on the device. The README's pictures are retaken with it.

## [1.1.1] - 2026-10-01

Nothing that was exported has changed.

### Added

- **An API reference page**, `api.html` on the demo site: every export of every entry point, with its signature and its doc comment, made from the source when the site is built so it cannot fall behind the code. The README and the demo's header link to it.
- **An Architecture section in the README**: how the source is split and what each file is for, held to the real files by a test.

## [1.1.0] - 2026-09-30

Nothing that was exported has changed, and every seed gives the numbers it
always gave.

### Added

- **A specification.** [docs/spec.md](./docs/spec.md) says what every function
  computes, in words a port can follow, with test vectors, also as
  `docs/spec-vectors.json`. The tests run a second implementation, written
  from those words, against the package. Both files ship in the package.
- **A stream's position, kept and read back.** `counted(seed)` is a stream
  that counts its draws; `randomAt(seed, draws)` picks a stream up at any draw
  in one step; `stateAt` is the state there. `toJSON` and `fromJSON`, `toText`
  and `fromText` (`tane:1:42:7`), and `toCSV` for a spreadsheet. What is read
  is never trusted: a position that does not add up is refused.
- `seedFrom`: a seed from whatever a person typed, a whole number as itself
  and any other text hashed.
- **A command line.** `tane --seed table --count 10`, `--int 1..6`,
  `--shuffle`, `--pick`, `--sample`, `--derive`, `--today` with `--zone`,
  `--at` a position, `--stdin`, `--json` and `--csv`, in English and Japanese,
  on Linux, macOS and Windows. `runCli` is the same thing as a pure function.
- **Japanese.** Every string the command line and the explorer show is in
  `STRINGS`, in English and Japanese, listed side by side in
  `docs/strings-ja.md`. Not yet reviewed by a native reader.
- `VERSION`, `fillIn`, `languageOf`, and the types `StreamPosition`,
  `SavedStream`, `CountedRandom`, `TaneStrings`, `Language`, `CliSurroundings`
  and `CliResult`.
- The demo is a seed explorer, in the family's look, in English and Japanese:
  type a seed and see its first numbers, a shuffle, today's seed, and its
  position to copy or read back.
- Checks: the package is packed with npm, installed into an empty project and
  used by `import`, by `require` and as a command, on Linux, macOS and Windows;
  the README's examples are run by the tests; React, Vue, Svelte, Angular and a
  plain page are each built from the packed tarball and opened in Chromium and
  WebKit; and the demo is driven by taps in both.

### Changed

- The README follows the family's order, with a full reference, and the
  package's description and keywords say more of what it does.
- The exports name an `import` condition beside `default`. Both point at the
  same file as before.

## [1.0.1] - 2026-09-30

### Fixed

- The exports use the `default` condition, so a CommonJS loader (such as a
  test runner that compiles to CommonJS) finds the package as well as an ES
  module import does.

## [1.0.0] - 2026-09-30

### Added

- `mulberry32` (also `seededRandom`): a seeded stream shaped like `Math.random`,
  with its numbers pinned by golden-value tests.
- `step`: the generator as a pure function over one stored integer.
- `hashSeed`, `deriveSeed` and `fork`: seeds from text, labelled sub-streams,
  and a stream split off another.
- Draws: `below`, `int`, `float`, `chance`, `pick`, `shuffle`, `shuffled`,
  `sample`, `distinctBelow`, `weightedIndex`, `weightedPick` and `normal`.
- Seeds that travel: `SEED_MOST`, `isSeed`, seed blocks with `inBlock` and
  `checkBlocks`, and `drawSeed` / `freshSeed`, which never land in a reserved
  block.
- Days: `dayKey`, `dailySeed`, `isDayKey`, `addDays`, `daysBetween`,
  `nextDayStart`, `daySeed` and `dayOfSeed`, in UTC or any IANA time zone.
- React hooks `useDailySeed` and `useSeeded`, from `@johnmorrisdotca/tane/react`.
- A static demo, published to GitHub Pages.

[Unreleased]: https://github.com/johnmorrisdotca/tane/compare/v1.5.0...HEAD
[1.5.0]: https://github.com/johnmorrisdotca/tane/compare/v1.4.3...v1.5.0
[1.4.3]: https://github.com/johnmorrisdotca/tane/compare/v1.4.2...v1.4.3
[1.4.2]: https://github.com/johnmorrisdotca/tane/compare/v1.4.1...v1.4.2
[1.4.1]: https://github.com/johnmorrisdotca/tane/compare/v1.4.0...v1.4.1
[1.4.0]: https://github.com/johnmorrisdotca/tane/compare/v1.3.1...v1.4.0
[1.3.0]: https://github.com/johnmorrisdotca/tane/compare/v1.2.2...v1.3.0
[1.2.1]: https://github.com/johnmorrisdotca/tane/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/johnmorrisdotca/tane/compare/v1.1.1...v1.2.0
[1.1.1]: https://github.com/johnmorrisdotca/tane/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/johnmorrisdotca/tane/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/johnmorrisdotca/tane/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/johnmorrisdotca/tane/releases/tag/v1.0.0
