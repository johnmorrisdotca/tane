---
title: Project details / プロジェクトで使うときの詳細
section: explanation
description: Use the package from plain HTML and look up its developer features, demo styles and source layout. / HTML だけで使う方法と、開発に役立つ点、デモの見た目、ソースの構成を確認できます。
---

## Plain HTML / HTML だけで使う

```html
<ol id="order"></ol>
<script type="module">
  import { dailySeed, mulberry32, shuffled } from "./node_modules/@johnmorrisdotca/tane/dist/index.js";

  const order = shuffled(mulberry32(dailySeed(new Date())), ["Ada", "Grace", "Alan", "Edsger"]);
  document.getElementById("order").append(...order.map((name) => Object.assign(document.createElement("li"), { textContent: name })));
</script>
```

No bundler is needed: `dist/index.js` is an ES module that imports nothing
outside the package, so a `<script type="module">` reads it as it is, from
wherever you serve it.

バンドラーは必要ありません。`dist/index.js` はパッケージの外から何も読み込まない ES モジュールなので、どこに配置しても、`<script type="module">` でそのまま読み込めます。

## What a developer gets / 開発に役立つ点

- **Typed results.** TypeScript types for everything, with a doc comment on
  every export.

  **型が付いています。** すべてに TypeScript の型があり、各エクスポートにドキュメントコメントが付いています。
- **A drop-in for `Math.random`.** A stream is `() => number` in [0, 1), so
  anything written against `Math.random` takes a seeded stream unchanged, and
  every draw here takes `Math.random` too.

  **`Math.random` の代わりに使えます。** 乱数列は0以上1未満の数を返す `() => number` です。`Math.random` を受け取るコードにはシード付きの乱数列をそのまま渡せます。ここの抽選関数にも `Math.random` を渡せます。
- **Draw counts you can rely on.** Every function says how many numbers it
  takes from the stream, because a caller's next number depends on it.

  **抽選回数が決まっています。** 次に出る数はそれまでに何回引いたかで決まるので、それぞれの関数が乱数列から何回引くかを明記しています。
- **No dependencies**, ES modules, a `default` export condition for tools that
  resolve from CommonJS, and `sideEffects: false`, so a bundler drops what you
  do not import.

  **依存パッケージはありません。** ES モジュールで、CommonJS から読み込み先を探すツール向けに `default` のエクスポート条件があり、`sideEffects: false` なので、バンドラーはインポートしない部分を除きます。
- **Sizes.** A stream, a shuffle, a whole number and today's seed are about
  1.3 kB minified (0.7 kB gzipped) once a bundler has shaken the rest out.
  Everything, with the command line's words in English, Japanese and French, is about 28 kB
  (10 kB gzipped).

  **サイズ。** 乱数列、シャッフル、整数、今日のシードだけなら、バンドラーが残りを取り除いたあとで約1.3 kB（gzip で0.7 kB）です。コマンドラインの3言語分の表示文を含めた全体は約28 kB（gzip で10 kB）です。
- **Where it runs.** Every current browser, Node 22 or later, Deno and Bun.

  **動作環境。** 現在のブラウザーすべてと、Node 22 以降、Deno、Bun で動きます。

The cookbook, with the output of each example, is under [Examples](../../README.md#examples--使用例).

各例の出力がわかるレシピ集は、[使用例](../../README.md#examples--使用例)にあります。

## Theming / 見た目の設定

Tane's functions draw nothing, so what you build with their numbers looks
however your page looks. The optional picker element, `<tane-picker>`, is the
one part with a look of its own: its `size` and `theme` options set it.

Tane の関数は画面に何も表示しません。その乱数で作るものの見た目は、ページ側で決まります。見た目があるのは、任意で使う `<tane-picker>` 要素だけです。`size` と `theme` で変えられます。

The demo page uses the shared source stylesheet, [`family.css` from kazoku-ui](https://github.com/johnmorrisdotca/kazoku-ui),
and [`demo/tane.css`](../../demo/tane.css). The site build adds
[`demo/contrast.css`](../../demo/contrast.css) to the shared stylesheet for better
contrast in the light theme. These custom properties control light and dark styles.

デモページは共通のスタイルシート [kazoku-ui の `family.css`](https://github.com/johnmorrisdotca/kazoku-ui) と、[`demo/tane.css`](../../demo/tane.css) を使います。サイトのビルドでは、ライトテーマのコントラストを高めるために [`demo/contrast.css`](../../demo/contrast.css) を共通のスタイルシートに加えます。次のカスタムプロパティで、ライトとダークの見た目を調整できます。

| Property / プロパティ | What it colours or sizes / 色や大きさを変える箇所 | Light / ライト | Dark / ダーク |
| --- | --- | --- | --- |
| `--page` | the page behind everything / ページ全体の背景 | `#f4efe4` | `#141614` |
| `--ink` | text, and a pressed button / 文字と押されたボタン | `#1f2320` | `#ece8dc` |
| `--muted` | notes and labels / 補足とラベル | `#686c65` | `#a09d93` |
| `--rule` | borders and rules / 枠線と区切り線 | `#ddd6c6` | `#3a3d38` |
| `--surface` | panels, fields and buttons / パネル、入力欄、ボタン | `#fbf8f1` | `#1d201e` |
| `--felt`, `--felt-deep` | the green the seed sits on / シードを表示する緑の背景 | `#2f5d4a`, `#1f4135` | `#214337`, `#152c24` |
| `--felt-ink` | text on the felt / フェルト地の上の文字 | `#f3efe4` | the same / 同じ |
| `--accent`, `--accent-ink` | the selected tab, the focus ring / 選択中のタブ、フォーカスの枠 | `#b5452c`, `#fff` | the same / 同じ |
| `--good`, `--bad` | today's seed; a refusal / 今日のシードと、入力を受け付けられない場合の表示 | `#2f7a4f`, `#b5452c` | the same / 同じ |
| `--gold`, `--gold-ink` | a badge / バッジ | `#e0b43b`, `#1f2320` | the same / 同じ |
| `--radius` | the corners of panels / パネルの角 | `16px` | |
| `--font`, `--mono` | the type: the system's own, and its monospace / 書体。システムの標準書体と等幅書体 | | |
| `--intro-room`, `--intro-room-wide` | room kept for the header's words, so that changing language moves nothing / 言語を切り替えても配置がずれないように、ヘッダーの文章のために確保するスペース | `11rem`, `7.25rem` | |

The page follows the device's light or dark setting; `data-theme="light"` or
`"dark"` on `<html>` forces one. To give a copy of the explorer another look,
set the properties after the two stylesheets:

ページは端末のライト・ダーク設定に従います。`<html>` に `data-theme="light"` または `data-theme="dark"` を指定すると固定できます。エクスプローラーを複製して見た目を変えるには、2つのスタイルシートのあとでプロパティを指定してください。

```css
:root { --felt: #23405a; --felt-deep: #162a3c; --accent: #d4a017; --radius: 8px; }
```

## Roadmap / 今後の予定

- Generators with more state (sfc32, xoshiro128**) behind the same `Random`
  type, for simulations that draw billions of numbers. They would be new
  functions; `mulberry32` stays as it is.

  乱数を数十億回引くシミュレーション向けに、より多くの状態を持つ生成器（sfc32、xoshiro128**）を同じ `Random` 型で使えるようにします。新しい関数として加え、`mulberry32` はそのままです。
- Weighted sampling from a table built once (the alias method), for heavy use.

  頻繁に使う場合に備え、1回だけ作ったテーブルから重み付きでサンプリングします（エイリアス法）。
- Weekly and monthly seeds beside the daily one.

  日替わりに加え、週替わりと月替わりのシードも扱います。
- The vectors run against the family's other copies in their own CI.

  関連パッケージの別実装でも、それぞれの CI でテストベクトルを検証します。

Left out on purpose: cryptographic randomness, which the platform already
has; named distributions beyond the normal (exponential, Poisson and the
rest), which statistics libraries do well. The native picker provides ready-to-use
selection and grouping controls; broader game and puzzle screens belong to the
host application.

暗号用の乱数は実行環境に備わっているため含めません。指数分布やポアソン分布など、正規分布以外の名前付き分布は統計ライブラリに任せています。ピッカー要素には、そのまま使える選択やグループ分けの操作があります。ゲームやパズル全体の画面は、組み込み先のアプリで作ります。

Ideas and requests are welcome in the issues.

アイデアや要望は課題としてお寄せください。

## Architecture / コードの構成

The generator, the draws and the seed handling are plain functions with no
DOM and no dependencies, so every number is the same on every device. The
command line is one pure function too, and the React hooks are the only part
that needs a framework.

乱数生成、抽選、シードの処理は DOM や依存パッケージを使わない関数なので、どの端末でも同じ数が出ます。コマンドラインも1つの純粋関数です。フレームワークが必要なのは React のフックだけです。

```text
src/
├── element.ts                   # seeded picker and group-maker element
├── element-define.ts            # default tag registration
├── embed-day.ts                 # shared UTC embed date validation
├── index.ts    the main entry: everything below, and the command line's function, in one import
├── random.ts   the seeded generator (mulberry32), and the ways to start and split one
├── draws.ts    what a game draws from a stream: whole numbers, picks, shuffles, samples
├── seeds.ts    seeds as plain numbers people pass around, and the blocks kept aside for daily and weekly seeds
├── daily.ts    one seed a day, the same for everybody, in any time zone
├── save.ts     a stream's position written down and read back, as text, JSON or CSV
├── strings.ts  every word Tane says to a person, in English, Japanese and French
├── strings-fr.data.ts  the same words in French
├── cli-arguments.ts  the command line's words sorted into options and items
├── cli.ts      the command line as a pure function: arguments in, text and an exit code out
├── react.ts    the "/react" entry: hooks for today's seed and for a seeded stream
└── version.ts  the version of this package, as package.json has it
```

Tests sit beside the code they test (`*.test.ts`), and `src/docs.test.js` runs
the README's examples. `bin/` is the few lines that hand the command line the
real process, `scripts/` builds the demo and checks the package as npm packs
it, and `demo/` is the page published on GitHub Pages.


テスト（`*.test.ts`）は対象のコードのそばにあり、`src/docs.test.js` は README の使用例を実行します。`bin/` にはコマンドラインを実際のプロセスにつなぐ短いコードがあり、`scripts/` はデモをビルドし、配布用にパックした状態でパッケージを検査します。`demo/` は GitHub Pages で公開するページです。