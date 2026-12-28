<p align="center"><a href="https://johnmorrisdotca.github.io/tane/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/thumbnail.png" alt="Tane: a field of seeds, each placed, turned and coloured by numbers drawn from one seed." width="1200"></picture></a></p>

<h1 align="center">Tane <sub>種</sub> — Seeded random numbers for JavaScript</h1>

<p align="center"><strong>Seeded random numbers: one seed, the same numbers everywhere.</strong><br>
A seedable random number generator with the draws a game needs: shuffle, pick, sample, weighted choice, sub-streams, and a seed a day for daily puzzles. The same in every browser and on every server.</p>

<p align="center" lang="ja"><strong>シード付きの乱数。同じシードなら、どこでも同じ数になります。</strong><br>
ゲームで使う抽選を備えた、シードを指定できる乱数生成器です。シャッフル、選択、サンプリング、重み付きの選択、独立した乱数列、日替わりパズル用のシードが使えます。どのブラウザーでも、どのサーバーでも同じ結果になります。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/tane/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/tane/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/tane"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/tane?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/tane/docs/api/main/index.html"><img alt="11.8 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-11.8%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/tane#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/tane/"><strong>Try a seed →</strong></a> · <a href="https://johnmorrisdotca.github.io/tane/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/tane/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/tane/api.html">API reference</a> · <a href="docs/spec.md">The specification</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/hero-desk-light.webp" alt="The seed explorer on a desk, under the demo's header with its language chooser and cloth swatches: the words table-7 typed as a seed, the number they come to, its first five numbers with the state after each, a list of names shuffled in that seed's order, and the day's seed with the time left in it." width="720">
</picture>
<br><em>The seed explorer on a desk, with the seed table-7.</em>
<br><em lang="ja">デスクトップで開いたシードエクスプローラーです。シードは table-7 です。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/hero-phone-light.webp" alt="The seed explorer on a phone, in Japanese: the seed typed in a box, the number it comes to, and the first numbers of its stream." width="220">
</picture>
<br><em>The same on a phone, in Japanese, in the device's light or dark.</em>
<br><em lang="ja">スマートフォンで日本語表示にした同じ画面です。端末のライト・ダーク設定に従います。</em>
</td>
</tr>
</table>

A seeded pseudo-random number generator (PRNG) for JavaScript and TypeScript,
with the everyday draws built on it and a seed for every day.

JavaScript と TypeScript 向けの、シード付き疑似乱数生成器（PRNG）です。よく使う抽選と、日ごとのシードが用意されています。

- **What is different.** The numbers are specified, not just implemented:
  [the specification](./docs/spec.md) says what every function computes and
  gives test vectors, so a seed replays the same in any version and in any
  port. And it is more than a generator: daily seeds by time zone, seeds kept
  aside in blocks, sub-streams by name, and a stream's position saved as one
  line of text.
  <br>**ほかと違うところ。** 乱数の結果は[仕様](./docs/spec.md)で決まっています。各関数の計算方法とテストベクトルが記載されているため、どのバージョンや移植先でも、同じシードから同じ結果を再現できます。生成器に加え、タイムゾーンごとの日替わりシード、取り置きできるシードブロック、名前付きの独立した乱数列、テキスト1行での位置の保存が使えます。
- **What it costs a project.** Nothing: no dependencies, and one import. A
  seeded shuffle is about 1 kB.
  <br>**導入の負担はありません。** 依存パッケージはなく、import は1つだけです。シード付きのシャッフルは約1 kB です。

## In 30 seconds / 30秒で始める

```sh
npm install @johnmorrisdotca/tane    # or pnpm add, or yarn add
```

```ts
import { dailySeed, int, mulberry32, seedFrom, shuffled } from "@johnmorrisdotca/tane";

const random = mulberry32(seedFrom("table-7"));   // a stream: call it like Math.random
int(random, 1, 6);                                // 1: the same on every machine
shuffled(random, ["♠", "♥", "♦", "♣"]);           // ["♦", "♣", "♥", "♠"]

dailySeed(new Date());                            // 20260930 on 30 September 2026, worldwide
```

And from a terminal, on Linux, macOS or Windows:

Linux、macOS、Windows のターミナルからも使えます。

```sh
npx @johnmorrisdotca/tane --seed table-7 --shuffle a b c   # the same order for that seed
```

Or with nothing to install, [try a seed in the explorer](https://johnmorrisdotca.github.io/tane/).

インストールせずに、[エクスプローラーでシードを試す](https://johnmorrisdotca.github.io/tane/)こともできます。

## Who it is for / こんなときに

- **Daily puzzles.** One puzzle for everybody today: `dailySeed(new Date())`
  is the date as a number, in UTC or by the midnight of any time zone.
  <br>**日替わりパズル。** 今日の問題を全員で共有できます。`dailySeed(new Date())` は、UTC または指定したタイムゾーンの午前0時で区切った日付を数で返します。
- **Games.** A deal, a map or a bag of tiles that a link can replay, a
  computer player whose coin flips can be reproduced, and a saved game that
  is its seed and its moves.
  <br>**ゲーム。** カードの配り方、マップ、タイルの袋をリンクで再現できます。コンピューターのプレイヤーが行うコイン投げも再現でき、シードと手順を残せばゲームを保存できます。
- **Procedural generation.** Parts that never disturb each other:
  `deriveSeed(seed, "terrain")` and `deriveSeed(seed, "loot")` are separate
  streams from one seed.
  <br>**手続き型生成。** それぞれの部分が互いに影響しません。`deriveSeed(seed, "terrain")` と `deriveSeed(seed, "loot")` は、同じシードから別々の乱数列を作ります。
- **Tests.** Random input that is the same on every run, and a failing case
  that is reported as one seed.
  <br>**テスト。** 実行するたびに同じランダムな入力を使えます。失敗したケースはシード1つで報告できます。
- **Teaching and simulation.** A classroom that all draws the same sample, and
  an experiment anybody can repeat.
  <br>**教育とシミュレーション。** 授業で全員が同じサンプルを引けるほか、誰でも同じ実験を繰り返せます。

**Not for secrets.** See [Not for secrets](#not-for-secrets--秘密に使わない).

**秘密には使えません。** [秘密に使わない](#not-for-secrets--秘密に使わない)を参照してください。

## Features / 機能

- **Bit-for-bit reproducible.** mulberry32 over 32-bit whole-number
  arithmetic, so the same seed gives the same numbers in every engine. Golden
  values are pinned in the tests and never move between versions.
  <br>**ビット単位で同じ結果。** mulberry32 は32ビットの整数演算を使うので、同じシードなら JavaScript エンジンが違っても同じ数になります。テストの期待値は固定されており、バージョンが変わっても変わりません。
- **Specified.** [docs/spec.md](./docs/spec.md) defines every function in
  words and gives test vectors, also as
  [JSON](./docs/spec-vectors.json), and the tests run a second implementation
  written from those words against the package.
  <br>**仕様が明確。** [docs/spec.md](./docs/spec.md) にすべての関数の説明とテストベクトルがあり、ベクトルは [JSON](./docs/spec-vectors.json) でも提供しています。テストでは、その仕様をもとに書いた別の実装とパッケージの結果を照合します。
- **The draws you need.** Whole numbers, floats, coin flips, pick, shuffle (in
  place or a copy), sampling without replacement, weighted choice and a normal
  distribution.
  <br>**よく使う抽選。** 整数、小数、コイン投げ、選択、シャッフル（元の配列を変更する方法とコピーする方法）、重複なしのサンプリング、重み付きの選択、正規分布が使えます。
- **Seeds from anything.** `seedFrom("table-7")` turns whatever a person typed
  into a seed; `hashSeed` is the hash under it.
  <br>**入力からシードを作る。** `seedFrom("table-7")` は、入力された文字列をシードに変えます。その処理で使うハッシュは `hashSeed` です。
- **Sub-streams.** `deriveSeed(seed, "deck")` and `deriveSeed(seed, "dice")`
  are unrelated streams from one seed, so adding a third part later never
  shifts the first two. `fork` splits a stream off another.
  <br>**独立した乱数列。** `deriveSeed(seed, "deck")` と `deriveSeed(seed, "dice")` は、同じシードから作る互いに独立した乱数列です。あとから3つ目の部分を足しても、最初の2つは変わりません。`fork` は乱数列から別の乱数列を分けます。
- **A position you can keep.** A stream's whole state is its seed and how many
  numbers have been drawn. `counted` keeps the count, `randomAt` picks a stream
  up at any draw in one step, and the position is written as text, JSON or CSV.
  <br>**位置を保存できる。** 乱数列の状態は、シードと、これまでに乱数を引いた回数で決まります。`counted` は回数を数え、`randomAt` なら任意の位置からすぐに再開できます。位置はテキスト、JSON、CSV で書き出せます。
- **Seeds that travel.** Seeds are whole numbers from 1 to 2³¹ − 1, safe in an
  address or JSON. Keep ranges aside as *seed blocks* (the daily puzzles, a
  weekly event) and draw fresh seeds that never land in one.
  <br>**やり取りできるシード。** シードは1から2³¹ − 1までの整数で、アドレスや JSON に入れられます。日替わりパズルや毎週のイベント用に範囲を *シードブロック* として取り置きし、新しいシードをそこに含まれない範囲から引くことができます。
- **One seed a day.** `dailySeed(date)` is the date as a number: 2026-09-30 is
  20260930. UTC by default, or the midnight of any IANA time zone, with
  calendar arithmetic that daylight saving cannot fool.
  <br>**今日のシード。** `dailySeed(date)` は日付を数にします。2026-09-30 なら 20260930 です。既定では UTC を使い、指定すれば任意の IANA タイムゾーンの午前0時で切り替わります。暦に沿って計算するので、夏時間の影響を受けません。
- **A command line.** `tane --seed 42 --shuffle a b c`, `tane --today`, with
  JSON and CSV. See [The command line](docs/guides/command-line.md#the-command-line--コマンドライン).
  <br>**コマンドライン。** `tane --seed 42 --shuffle a b c` や `tane --today` を使え、JSON と CSV に対応しています。[コマンドライン](docs/guides/command-line.md#the-command-line--コマンドライン)を参照してください。
- **English, Japanese and French**, for the command line, the explorer's
  words and the `<tane-picker>` element.
  <br>コマンドライン、エクスプローラーの表示文、`<tane-picker>` 要素は、**英語、日本語、フランス語**に対応しています。

### What's in it / 機能を画面で見る

Each picture is a part of [the seed explorer](https://johnmorrisdotca.github.io/tane/), the demo that runs the package, taken with `pnpm screenshots:readme`, in light and dark. The seed is `table-7` and the page's clock is fixed, so the same pictures come again.

各画像は、パッケージを実際に動かすデモの[シードエクスプローラー](https://johnmorrisdotca.github.io/tane/)の一部です。`pnpm screenshots:readme` でライトとダークの両方を撮っています。シードを `table-7` にし、ページの時計を固定しているので、同じ画像を再現できます。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/numbers-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/numbers-desk-light.webp" alt="A table of the first five numbers of the seed table-7, each between 0 and 1 with its draw number and the generator's state after it, and a Ten more button." width="400">
</picture>
<br><em><strong>A stream</strong>: the first numbers of a seed, and the state after each.</em>
<br><em lang="ja"><strong>乱数列</strong>。シードから出る最初の数と、1回引くごとの状態です。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/shuffle-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/shuffle-desk-light.webp" alt="A box of names typed by the reader and the same names listed as chips in the order the seed shuffles them, with the one it picks named below." width="400">
</picture>
<br><em><strong>A shuffle</strong>: the same order for the same seed, everywhere.</em>
<br><em lang="ja"><strong>シャッフル</strong>。同じシードなら、どこでも同じ順番になります。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/today-utc-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/today-utc-desk-light.webp" alt="A card headed Today's seed with the number 20261001 in large green type, the code that makes it and the time left until it changes." width="400">
</picture>
<br><em><strong>A seed a day</strong>: the date as a number, the same worldwide.</em>
<br><em lang="ja"><strong>今日のシード</strong>。日付をそのまま数にしたもので、世界共通です。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/today-in-a-zone-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/today-in-a-zone-desk-light.webp" alt="A card headed Today's seed where you are, by midnight in a named zone, with the number 20261001, the code dailySeed(new Date(), UTC) and the time left in the day. Here the page was taken in UTC." width="400">
</picture>
<br><em><strong>By a place's midnight</strong>: a day that turns over with the reader's own.</em>
<br><em lang="ja"><strong>地域の午前0時で切り替え</strong>。その人の地域で日付が変わる時刻に切り替わります。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/parts-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/parts-desk-light.webp" alt="A row of dice chips showing rolls drawn from sub-streams named deck, dice and others of one seed, each unrelated to the others." width="400">
</picture>
<br><em><strong>Parts</strong>: sub-streams of one seed that never disturb each other.</em>
<br><em lang="ja"><strong>部分ごとの乱数列</strong>。1つのシードから作りますが、互いに影響しません。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/keep-as-json-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/keep-as-json-desk-light.webp" alt="A panel with tabs Text, JSON and CSV, the JSON tab chosen, showing a stream's position as a small JSON object with its format, generator, algorithm, seed, draws and state, and a Copy button." width="400">
</picture>
<br><em><strong>A position kept</strong> as text, JSON or CSV, and read back without trust.</em>
<br><em lang="ja"><strong>位置の保存</strong>。テキスト、JSON、CSV で書き出し、読み込むときは内容を確かめます。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

### Install under another name / 別の名前でインストール

```sh
npm install random@npm:@johnmorrisdotca/tane
```

```ts no-check
import { seededRandom } from "random";
console.log(seededRandom(42)());
```

### Install / インストール

```sh
npm install @johnmorrisdotca/tane
```

```sh
pnpm add @johnmorrisdotca/tane
```

```sh
yarn add @johnmorrisdotca/tane
```

A page with no bundler imports it from a CDN as an ES module, naming the major version so that a release that changes what you use is one you choose:

バンドラーを使わないページでは、CDN から ES モジュールとして読み込みます。メジャーバージョンを指定しておくと、使っている機能が変わるリリースに切り替える時期を自分で決められます。

```html
<script type="module">
  import { dailySeed, mulberry32, shuffled } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tane@1/dist/index.js";
</script>
```

Tane is plain functions over plain numbers. It has no interface of its own, so
every framework uses it the same way: make something from a seed, and show it.
The example below is the same small thing each time: a list in today's order,
the same for everybody who opens the page today.

Tane は数値を扱う関数の集まりです。独自の画面はないため、どのフレームワークでも、シードから結果を作って表示するという使い方は同じです。以下の例はどれも、今日ページを開いた人全員に同じ順番でリストを表示します。

### 1. The API alone / API だけで使う

```ts
import { counted, deriveSeed, int, mulberry32, sample, shuffled, toText, weightedPick } from "@johnmorrisdotca/tane";

const seed = 42;
const deck = shuffled(mulberry32(deriveSeed(seed, "deck")), ["A", "K", "Q", "J"]);   // the deal
const dice = mulberry32(deriveSeed(seed, "dice"));                                    // a stream of its own
int(dice, 1, 6);                                                                      // 5

sample(mulberry32(seed), ["a", "b", "c", "d", "e"], 2);                // ["d", "c"]: two, none twice
weightedPick(mulberry32(seed), ["common", "rare", "epic"], [90, 9, 1]); // "common"

const random = counted(seed);            // a stream that knows where it is
shuffled(random, [1, 2, 3, 4, 5]);
toText(random.position());               // "tane:1:42:4": seed 42, four draws in
```

### 2. Plain HTML / HTML だけで使う

See the [project guide](docs/guides/project-details.md) for a plain HTML example and details about types, packaging and runtime support.

HTML だけで使う例や、型、パッケージの仕組み、対応する実行環境については、[プロジェクトガイド](docs/guides/project-details.md)を参照してください。

### 3. React

```tsx no-run
import { shuffled } from "@johnmorrisdotca/tane";
import { useDailySeed, useSeeded } from "@johnmorrisdotca/tane/react";

export function TodaysOrder({ names }: { names: string[] }) {
  const { day, seed } = useDailySeed();                       // moves to tomorrow at midnight on its own
  const order = useSeeded(seed, (random) => shuffled(random, names));
  return (
    <ol aria-label={day}>
      {order.map((name) => <li key={name}>{name}</li>)}
    </ol>
  );
}
```

`useDailySeed` re-renders once, at the next midnight in the zone. `useSeeded`
makes its value from a fresh stream whenever the seed changes, so the result
depends on the seed alone and never on how often the component rendered. In
Next.js, use them from a client component (`"use client"`).

`useDailySeed` は、そのタイムゾーンの次の午前0時に1回、再描画します。`useSeeded` は、シードが変わるたびに新しい乱数列から値を作ります。結果はシードだけで決まり、コンポーネントを何回描画しても変わりません。Next.js ではクライアントコンポーネント（`"use client"`）から使ってください。

### 4. Vue

```vue
<script setup>
import { computed } from "vue";
import { dailySeed, mulberry32, shuffled } from "@johnmorrisdotca/tane";

const props = defineProps({ names: Array });
const order = computed(() => shuffled(mulberry32(dailySeed(new Date())), props.names));
</script>

<template>
  <ol><li v-for="name in order" :key="name">{{ name }}</li></ol>
</template>
```

### 5. Svelte and Angular

```svelte
<script>
  import { dailySeed, mulberry32, shuffled } from "@johnmorrisdotca/tane";
  let { names } = $props();
  const order = $derived(shuffled(mulberry32(dailySeed(new Date())), names));
</script>

<ol>{#each order as name (name)}<li>{name}</li>{/each}</ol>
```

```ts no-check
// Angular: a standalone component
import { Component, computed, input } from "@angular/core";
import { dailySeed, mulberry32, shuffled } from "@johnmorrisdotca/tane";

@Component({
  selector: "todays-order",
  template: `<ol>@for (name of order(); track name) {<li>{{ name }}</li>}</ol>`,
})
export class TodaysOrder {
  names = input.required<string[]>();
  order = computed(() => shuffled(mulberry32(dailySeed(new Date())), this.names()));
}
```

The React, Vue, Svelte and Angular examples here, and the plain HTML page in
[the project guide](docs/guides/project-details.md#plain-html--html-だけで使う),
are built from the packed tarball, opened in Chromium and WebKit and checked
against the order the seed must give, by `scripts/check-frameworks.mjs`, before
a release names them.

ここに載せた React、Vue、Svelte、Angular の例と、[プロジェクトガイド](docs/guides/project-details.md#plain-html--html-だけで使う)の HTML だけのページは、リリースで取り上げる前に `scripts/check-frameworks.mjs` で確かめます。配布用の tarball からビルドし、Chromium と WebKit で開いて、シードで決まる順番どおりかを調べます。

### Embed builder / 埋め込みビルダー

[Build a seeded picker](https://johnmorrisdotca.github.io/tane/builder.html), preview picks, shuffles or balanced groups and copy element, iframe, module, React 19, Vue, Svelte, Angular, HTML or URL code. The setup link includes the item list; the embed saves nothing.

[シード付きピッカーを作り](https://johnmorrisdotca.github.io/tane/builder.html)、選択、シャッフル、人数をそろえたグループ分けをプレビューできます。要素、iframe、モジュール、React 19、Vue、Svelte、Angular、HTML、URL のコードをコピーできます。設定リンクには項目のリストが入り、埋め込み先では何も保存しません。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tane@1/dist/element-define.js"></script>
<tane-picker items='["A","B","C"]' seed="42" size="small"></tane-picker>
```

Attributes reflect to properties. `items` accepts one item per line or a JSON string array; `mode` is pick/shuffle/groups, `count` sets the sample size and `group-count` sets balanced groups. A UTC `daily` date takes priority over the seed. The first draw appears on mounting; the button advances the native stream. `result` contains only item indices, while `selection` gives item text locally. Native events and frame messages carry indices, with no item names. `pick()` advances and `reset()` restarts the seed. See [the embed guide](docs/embeds.md) for host options and display settings.

属性の値はプロパティに反映されます。`items` には1行に1項目を並べたテキストか、JSON の文字列配列を指定できます。`mode` は `pick`、`shuffle`、`groups` のいずれかで、`count` は選ぶ件数、`group-count` は人数をそろえたグループの数です。`daily` に UTC の日付を指定するとシードより優先されます。最初の抽選結果は要素がページに追加されたときに表示され、ボタンを押すと要素の乱数列が進みます。`result` には項目のインデックスだけが入り、`selection` を使うと、手元で項目の文字列を取得できます。要素のイベントとフレームのメッセージにはインデックスだけが入り、項目名は含まれません。`pick()` は乱数列を進め、`reset()` はシードの最初に戻します。埋め込み先で使えるオプションや表示の設定は[埋め込みガイド](docs/embeds.md)を参照してください。

## Examples / 使用例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. Tane is plain functions over plain numbers: nothing here needs a browser or a network.

実行できる TypeScript と JavaScript のコードはすべて、`pnpm test:readme` でビルド済みのパッケージに対して型を検査し、実行しています。`// →` のあとは実際の出力です。Tane は数値を扱う関数の集まりで、ここではブラウザーもネットワークも必要ありません。

### The same seed, the same numbers / 同じシードなら同じ数

A stream is a function you call like `Math.random`. The same seed gives the same numbers in every browser and on every server, and the numbers are specified (see [docs/spec.md](docs/spec.md)), so a port in another language agrees:

乱数列は `Math.random` と同じように呼び出す関数です。同じシードなら、どのブラウザーでも、どのサーバーでも同じ数になります。出る数は[仕様](docs/spec.md)で決まっているので、別の言語に移植しても一致します。

```ts
import { mulberry32, seedFrom } from "@johnmorrisdotca/tane";

const a = mulberry32(42);
const b = mulberry32(seedFrom("42"));    // digits are the number itself
console.log(a(), a());                   // → 0.6011037519201636 0.44829055899754167
console.log(b() === 0.6011037519201636); // → true
```

### Deal a hand, and roll the dice / カードを配ってダイスを振る

Give each part of a game its own stream with `deriveSeed`, and the deck stays the deck however many dice are rolled, and however many parts are added later:

ゲームの部分ごとに `deriveSeed` で乱数列を分けます。ダイスを何回振っても、あとから部分をいくつ増やしても、カードの並びは変わりません。

```ts
import { deriveSeed, int, mulberry32, shuffled } from "@johnmorrisdotca/tane";

const deck = shuffled(mulberry32(deriveSeed(7, "deck")), ["A", "K", "Q", "J", "10"]);
const dice = mulberry32(deriveSeed(7, "dice"));
console.log(deck);                                              // → [ 'Q', 'K', '10', 'J', 'A' ]
console.log([1, 2, 3].map(() => int(dice, 1, 6)));              // → [ 6, 6, 5 ]
```

### The puzzle of the day, worldwide / 世界共通の日替わりパズル

`dailySeed(date)` is the date as a number, in UTC unless a zone is named. Everybody who plays today plays the same puzzle, and a seed that is a date names its day:

`dailySeed(date)` は日付を数にします。タイムゾーンを指定しなければ UTC を使います。今日遊ぶ人は全員同じパズルを解き、日付をもとにしたシードからは、その日付がわかります。

```ts
import { dailySeed, dayKey, mulberry32, pick } from "@johnmorrisdotca/tane";

const at = new Date("2026-10-06T10:00:00Z");
console.log(dayKey(at), dailySeed(at));                          // → 2026-10-06 20261006
console.log(pick(mulberry32(dailySeed(at)), ["red", "green", "blue", "gold"]));   // → gold
console.log(dailySeed(new Date("2026-10-06T03:30:00Z"), "America/Toronto"));       // → 20261005
```

### Save a game and carry on / ゲームを保存して再開する

A stream's whole state is its seed and how many numbers have been drawn, so a saved game is one line of text, and a stream can be picked up at any draw in one step:

乱数列の状態はシードと、乱数を引いた回数で決まります。そのためゲームをテキスト1行で保存し、乱数列の任意の位置から1ステップで再開できます。

```ts
import { counted, fromText, randomAt, toText } from "@johnmorrisdotca/tane";

const random = counted(42);
for (let draw = 0; draw < 7; draw += 1) random();
const saved = toText(random.position());
console.log(saved, fromText(saved));                             // → tane:1:42:7 { seed: 42, draws: 7 }
console.log(randomAt(42, 7)() === random());                     // → true: the eighth number, in one step
```

### From a terminal / ターミナルから使う

```sh
npx @johnmorrisdotca/tane --seed 42 --shuffle a b c
```

```text
c
a
b
```

```sh
npx @johnmorrisdotca/tane --today --zone Asia/Tokyo --shuffle a b c
```

The second prints today's order by Tokyo's midnight, so its output is not fixed here. `--json` and `--csv` print the numbers in a format a script can read; the whole command line is under [The command line](docs/guides/command-line.md#the-command-line--コマンドライン).

2つ目の例は東京の午前0時を基準にした今日の順番を表示するので、ここでは出力が決まりません。`--json` と `--csv` は、スクリプトで読み取れる形式で数を出力します。詳しくは[コマンドライン](docs/guides/command-line.md#the-command-line--コマンドライン)を参照してください。

## Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Getting started / はじめに](docs/guides/getting-started.md) | Install Tane and replay a sequence from a seed.<br>Tane をインストールし、シードから同じ乱数列を再現します。 |
| [More examples / その他の使用例](docs/guides/more-examples.md) | See a standalone page, raffles, loot tables, reserved seeds, normal draws, command-line calls from code and custom colours.<br>単独で動くページ、当選者選び、アイテムの出現率、シードの取り置き、正規分布の乱数、コードからのコマンド実行、配色の変更を紹介します。 |
| [Streams and draws / 乱数列と抽選](docs/guides/stream-reference.md) | Look up stream operations, draw counts, seed blocks, calendar arithmetic and saved formats.<br>乱数列の操作、抽選回数、シードブロック、暦に沿った計算、保存形式を確認できます。 |
| [Command-line reference / コマンドラインのリファレンス](docs/guides/command-line.md) | Find options and examples for the command line.<br>コマンドラインのオプションと使用例を確認できます。 |
| [API summary / API の概要](docs/guides/api-summary.md) | See the exports by module.<br>モジュールごとのエクスポートを確認できます。 |
| [Project details / プロジェクトで使うときの詳細](docs/guides/project-details.md) | Read about plain HTML, developer features, theming, the roadmap and the source tree.<br>HTML だけで使う例、開発に役立つ点、見た目の設定、今後の予定、ソースの構成を確認できます。 |
| [A script tag from a CDN / CDN のスクリプトタグ](docs/guides/html-and-cdn.md) | A seeded shuffle in one HTML file.<br>HTML ファイル1つで、シード付きのシャッフルを表示します。 |
| [Embed in an iframe / iframe で埋め込む](docs/guides/embed-in-an-iframe.md) | Put the picker in any page.<br>選択ツールを好きなページに置きます。 |
| [Vite and webpack / Vite と webpack](docs/guides/bundlers.md) | Use the package with a bundler.<br>バンドラーを使うプロジェクトで使います。 |
| [In a framework / フレームワークで使う](docs/guides/frameworks.md) | React, Vue, Svelte and Angular.<br>React、Vue、Svelte、Angular の例です。 |
| [TypeScript and Node / TypeScript と Node](docs/guides/typescript-and-node.md) | Types, and draws on a server.<br>型と、サーバーでの抽選を確認できます。 |

Find the other guides, including Japanese editions, on the [documentation site](https://johnmorrisdotca.github.io/tane/docs/).

日本語版を含むその他のガイドは、[ドキュメントサイト](https://johnmorrisdotca.github.io/tane/docs/)で確認できます。

## Not for secrets / 秘密に使わない

mulberry32 is a fast statistical generator, not a cryptographic one: its whole
state is 32 bits and can be recovered from a few outputs. Use
`crypto.getRandomValues` for passwords, tokens, invite codes, or a game where a
player could profit from predicting the next card.

mulberry32 は統計用途の高速な生成器で、暗号用途には使えません。状態の全体が32ビットで、数回の出力から復元できます。パスワード、トークン、招待コード、次のカードを予測するとプレイヤーが有利になるゲームには `crypto.getRandomValues` を使ってください。

Its 2³² seeds are also all the streams there are. That is plenty for a daily
puzzle or a deal, and too few to draw from at random for, say, every possible
order of a 52-card deck: a seeded shuffle reaches at most 2³² of them.

乱数列の数はシードの数と同じ2³²通りです。日替わりパズルやカードを配るには十分ですが、たとえば52枚のカードの並べ方すべてから無作為に選ぶには足りません。シード付きのシャッフルで出せるのは最大2³²通りです。

## API

The [documentation](https://johnmorrisdotca.github.io/tane/docs/) includes bilingual guides, local search and public signatures, parameters, return values and checked examples, built from the source by `pnpm docs:site`. The [API index](https://johnmorrisdotca.github.io/tane/api.html) keeps the existing export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/tane/docs/)には、英語と日本語のガイド、サイト内検索、公開 API のシグネチャ、引数、戻り値、検証済みの使用例があります。`pnpm docs:site` でソースから生成します。[API 一覧](https://johnmorrisdotca.github.io/tane/api.html)では、エクスポートごとの以前からのアンカー（ページ内のリンク先）もそのまま使えます。

See the [API summary](docs/guides/api-summary.md) for the exports by module.

モジュールごとのエクスポートは、[API の概要](docs/guides/api-summary.md)を参照してください。

## Theming / 見た目の設定

See [Theming in the project guide](docs/guides/project-details.md#theming--見た目の設定) for the explorer's custom properties and their light and dark values.

エクスプローラーのカスタムプロパティと、ライト・ダークそれぞれの値は、[プロジェクトガイドの見た目の設定](docs/guides/project-details.md#theming--見た目の設定)を参照してください。

## Limits / 制限

All of these are exported constants or stated in the doc comments, and each
is refused by name.

これらの制限はすべて、エクスポートされた定数か、ドキュメントコメントに明記されています。制限を超えると、どの制限かを示して拒否します。

| Limit / 制限 | Value / 値 | Constant / 定数 |
| --- | --- | --- |
| A generator's seed<br>生成器のシード | any whole number, read modulo 2³²<br>任意の整数を2³²で割った余りとして読み取ります | |
| A seed that travels<br>やり取りできるシード | 1 to 2,147,483,647 | `SEED_MOST` |
| The stream's period<br>乱数列の周期 | 4,294,967,296 draws, then it repeats<br>4,294,967,296回引くと繰り返します | |
| Text `seedFrom` reads as a number<br>`seedFrom` が数として読む文字列 | 1 to 10 digits, up to 4,294,967,295<br>1〜10桁で、最大4,294,967,295です | |
| Rows of CSV at once<br>一度に出力する CSV の行数 | 100,000 | `MAX_CSV_ROWS` |
| Numbers from one run of the command line<br>コマンドラインで一度に出す数の個数 | 10,000 | `CLI_MAX_COUNT` |
| Draws in a position<br>位置として保存できる抽選回数 | up to 2⁵³ − 1<br>最大2⁵³ − 1回です | |
| Days<br>日付 | the years 0000 to 9999, on the Gregorian calendar<br>グレゴリオ暦で0000年から9999年までです | |

## Accessibility / アクセシビリティ

Tane draws nothing and plays no sound, so the package has nothing to see, hear
or focus: what you build with its numbers is as accessible as you make it.
Its command line prints plain text, in English, Japanese or French.

Tane 自体は何も表示せず、音も鳴らさないので、見たり聞いたりフォーカスを当てたりする対象はありません。アクセシビリティは、Tane の数値を使って作る側で決まります。コマンドラインは英語、日本語、フランス語のいずれかでプレーンテキストを出力します。

The demo page, the explorer, is the worked example. Each of its sections is a
labelled region, the seed and the numbers it comes to are in a polite live
region, so a screen reader hears them change, the three ways of writing a
position down are a tab list that says which is selected, a paste field says
when what was pasted cannot be read, and a refusal is a status message.
`src/docs.test.js` checks these against the page's source.

デモのエクスプローラーで実装例を確認できます。各セクションにはラベルがあり、シードとそこから出る数は `aria-live="polite"` の領域にあるため、変わるとスクリーンリーダーが読み上げます。位置を保存する3つの形式はタブの一覧になっていて、選択中のタブがわかります。貼り付けた内容が読めなければ入力欄で知らせ、受け付けられない場合はステータスメッセージが出ます。`src/docs.test.js` はページのソースをもとにこれらを確認します。

## Browser and runtime support / 対応ブラウザーと実行環境

Every current browser, Node 22 or later, Deno and Bun. It needs ES2021, and ES2022 for the picker element. Time zones other than UTC use `Intl.DateTimeFormat`, which every
one of those has. The demo is tested in Chromium and in WebKit, Safari's
engine, at phone size with touch.

現在のブラウザーすべてと、Node 22 以降、Deno、Bun で動きます。ES2021 が必要です。選択ツールの要素には ES2022 が必要です。UTC 以外のタイムゾーンには、これらの環境がすべて備えている `Intl.DateTimeFormat` を使います。デモは Chromium と、Safari のエンジンである WebKit で、スマートフォンの画面サイズとタッチ操作を使ってテストしています。

## Languages / 対応言語

English, Japanese and French for the command line (`--lang`, or the
system's), `STRINGS` and the `<tane-picker>` element (`lang="fr"`). The demo
page's chooser switches between English and Japanese, follows the browser's
language on a first visit, and takes `?lang=ja` or `?lang=en` in the address;
its builder and embed page also offer French.
**Japanese and French: included; not yet reviewed by a native reader.
Corrections welcome.** Every string is listed beside its English in
[docs/strings-ja.md](./docs/strings-ja.md) and
[docs/strings-fr.md](./docs/strings-fr.md), and there is an
[issue template](https://github.com/johnmorrisdotca/tane/issues/new?template=fix-a-translation.md)
for fixing one.

コマンドライン（`--lang` またはシステムの設定）、`STRINGS`、`<tane-picker>` 要素（`lang="fr"`）は、英語、日本語、フランス語に対応しています。デモページの切り替えでは英語と日本語を選べます。初回はブラウザーの言語に従い、アドレスに `?lang=ja` や `?lang=en` も指定できます。ビルダーと埋め込みページではフランス語も選べます。

**日本語とフランス語を収録しています。母語話者による確認はこれからです。修正を歓迎します。** [docs/strings-ja.md](./docs/strings-ja.md) と [docs/strings-fr.md](./docs/strings-fr.md) に、英語と対にした表示文の一覧があります。修正には[専用の課題テンプレート](https://github.com/johnmorrisdotca/tane/issues/new?template=fix-a-translation.md)を使えます。

## Roadmap / 今後の予定

See the [roadmap in the project guide](docs/guides/project-details.md#roadmap--今後の予定) for planned and out-of-scope features.

予定している機能と対象外の機能は、[プロジェクトガイドの今後の予定](docs/guides/project-details.md#roadmap--今後の予定)を参照してください。

## Architecture / コードの構成

See [Architecture in the project guide](docs/guides/project-details.md#architecture--コードの構成) for the source tree and the roles of the package, command line and demo.

ソースの構成と、パッケージ、コマンドライン、デモそれぞれの役割は、[プロジェクトガイドのコードの構成](docs/guides/project-details.md#architecture--コードの構成)を参照してください。

<a name="the-name"></a>

## The name / 名前について

*Tane* (種, たね) is the Japanese word for a seed, the kind you plant. Say it
in two even beats: ta-ne, "tah-neh".

*Tane*（種、たね）は、植物の「種」を表す日本語です。「た・ね」と、同じ長さの2拍で発音します。

The same word is used for the secret behind a conjuring trick: *tane-akashi*
(種明かし) is showing how the trick was done. That suits a package whose
randomness has nothing up its sleeve: give it the seed and anybody can see
exactly how the cards came to fall as they did.

手品の仕掛けにも同じ「種」という言葉を使います。種明かし（*tane-akashi*）は、どうやったかを見せることです。シードがあれば、どうしてカードがその順番になったかを誰でも確かめられる、このパッケージの乱数に合った名前です。

## Where it comes from, and where it is used / 開発のきっかけと利用先

Tane was built for [Itsutsu](https://itsutsu.com), a site for board games,
puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is
Japanese for "five", after five in a row, the game the site began with. Every
deal, every daily puzzle and every computer player's coin flip there comes
from these functions, exactly as published here.

Tane は、ボードゲーム、パズル、カードゲーム、ダイスゲームを自分のペースで遊べるサイト [Itsutsu](https://itsutsu.com) のために作られました。*Itsutsu*（五つ）は日本語で「5つ」を意味し、サイトで最初に公開した五目並べにちなんでいます。そこでのカードの配り方、日替わりパズル、コンピューターのプレイヤーのコイン投げには、すべてここに公開している関数がそのまま使われています。

### Used by / 利用しているプロジェクト

- [Itsutsu](https://itsutsu.com), for its daily puzzles, its deals and its
  computer players.
  <br>[Itsutsu](https://itsutsu.com) では、日替わりパズル、カードの配り方、コンピューターのプレイヤーに使っています。

That is the whole list so far. Using Tane in something? Open an
[*Add my project*](https://github.com/johnmorrisdotca/tane/issues/new?template=add-my-project.md)
issue and we will add you.

今のところ、一覧はこれだけです。Tane を使ったプロジェクトがあれば、[*Add my project*](https://github.com/johnmorrisdotca/tane/issues/new?template=add-my-project.md) の課題を作成してください。一覧に追加します。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Tane is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Tane は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up. Not on npm yet.
  日本の名字を調べる。npm ではまだ公開していません。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Tane.** All the demos share one header and footer and link to each other.

**このパッケージは Tane です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

```sh
pnpm install --frozen-lockfile
pnpm check               # lint, types, build, coverage, tarball and source size
pnpm lint                # Biome lint and formatting check
pnpm typecheck           # strict TypeScript, without emitting files
pnpm test:coverage       # Vitest with V8 coverage and minimum thresholds
TANE_TEST_PORT=8876 pnpm test:demo  # Playwright interactions, screenshots and axe
pnpm test:cli            # the command line, as a child process
pnpm test:package        # pack it, install the tarball, and use it as published
TANE_TEST_PORT=8876 pnpm test:frameworks  # framework examples built from the packed tarball
pnpm test:readme         # type-check and run the examples in the README and guides
pnpm screenshots:readme  # retake the README's pictures into docs/images (builds the demo first)
```

Use pnpm 10.34.10. The Vitest thresholds in `vitest.config.ts` may only rise.
The screenshot baselines in `e2e/screenshots/` are taken with the Linux x64
Playwright image used by CI. When the layout changes, run the screenshot tests
in that image with `--update-snapshots` and review the resulting images.
The README pictures live separately in `docs/images`.

`pnpm` 10.34.10 を使います。`vitest.config.ts` のしきい値は引き上げのみ可能です。`e2e/screenshots/` の基準画像は、CI で使う Linux x64 のブラウザーテスト用イメージで撮っています。レイアウトを変えたら、そのイメージでスクリーンショットのテストに `--update-snapshots` を付けて実行し、できた画像を確認してください。README 用の画像は別に `docs/images` にあります。

## Contributing / 開発への参加

See [CONTRIBUTING.md](./CONTRIBUTING.md). The one rule that matters most: a
seed's numbers never change, so every change is checked against the golden
values in the tests and the vectors in the specification.

[CONTRIBUTING.md](./CONTRIBUTING.md) を参照してください。何より大切なルールは、同じシードから出る数を変えないことです。変更のたびに、テストの固定した期待値と仕様のテストベクトルに照らして確認します。

```sh
pnpm install
pnpm check   # lint, types, build, coverage, tarball and source size
pnpm site    # build the demo into ./site, then serve it
```

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). An input that makes
the generator or a parser run for very long, or text that gets out of the
explorer into the page, is for the [security policy](./SECURITY.md), not a
public issue.

[行動規範](./CODE_OF_CONDUCT.md)に従ってください。生成器やパーサーが長時間動き続ける入力や、エクスプローラーの表示欄を抜け出してページに入り込むテキストについては、公開の課題ではなく[セキュリティポリシー](./SECURITY.md)に従って報告してください。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) を参照してください。

The latest release, 1.4.2, corrects small faults found in a review of all the code: the command line no longer drops items such as `constructor`, `int` never returns more than `max`, and `tane … | head -1` ends quietly. A seed gives the same numbers as before.

最新リリースの 1.4.2 では、コード全体を見直して見つかった小さな不具合を直しました。コマンドラインで `constructor` のような項目が消えなくなり、`int` が `max` より大きい数を返さなくなり、`tane … | head -1` がエラーを出さずに終わるようになりました。同じシードからは、これまでと同じ数が出ます。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. mulberry32 is by Tommy Ettinger and in the
public domain.

ライセンスは [MIT](./LICENSE) です（© John Morris）。mulberry32 は Tommy Ettinger が作ったもので、パブリックドメインです。