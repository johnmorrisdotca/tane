<p align="center"><a href="https://johnmorrisdotca.github.io/tane/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/thumbnail.png" alt="Tane: a field of seeds, each placed, turned and coloured by numbers drawn from one seed." width="1200"></picture></a></p>

<h1 align="center">Tane <sub>種</sub> — Seeded random numbers for JavaScript</h1>

<p align="center"><strong>Seeded random numbers: one seed, the same numbers everywhere.</strong><br>
A seedable random number generator with the draws a game needs: shuffle, pick, sample, weighted choice, sub-streams, and a seed a day for daily puzzles. The same in every browser and on every server.</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/tane/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/tane/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/tane"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/tane?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/tane/docs/api/main/index.html"><img alt="11.6 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-11.6%20kB-2f5d4a"></a>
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
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/hero-phone-light.webp" alt="The seed explorer on a phone, in Japanese: the seed typed in a box, the number it comes to, and the first numbers of its stream." width="220">
</picture>
<br><em>The same on a phone, in Japanese, in the device's light or dark.</em>
</td>
</tr>
</table>

A seeded pseudo-random number generator (PRNG) for JavaScript and TypeScript,
with the everyday draws built on it and a seed for every day.

- **What is different.** The numbers are specified, not just implemented:
  [the specification](./docs/spec.md) says what every function computes and
  gives test vectors, so a seed replays the same in any version and in any
  port. And it is more than a generator: daily seeds by time zone, seeds kept
  aside in blocks, sub-streams by name, and a stream's position saved as one
  line of text.
- **What it costs a project.** Nothing: no dependencies, and one import. A
  seeded shuffle is about 1 kB.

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

```sh
npx @johnmorrisdotca/tane --seed table-7 --shuffle a b c   # the same order for that seed
```

Or with nothing to install, [try a seed in the explorer](https://johnmorrisdotca.github.io/tane/).

## Who it is for / こんなときに

- **Daily puzzles.** One puzzle for everybody today: `dailySeed(new Date())`
  is the date as a number, in UTC or by the midnight of any time zone.
- **Games.** A deal, a map or a bag of tiles that a link can replay, a
  computer player whose coin flips can be reproduced, and a saved game that
  is its seed and its moves.
- **Procedural generation.** Parts that never disturb each other:
  `deriveSeed(seed, "terrain")` and `deriveSeed(seed, "loot")` are separate
  streams from one seed.
- **Tests.** Random input that is the same on every run, and a failing case
  that is reported as one seed.
- **Teaching and simulation.** A classroom that all draws the same sample, and
  an experiment anybody can repeat.

**Not for secrets.** See [Not for secrets](#not-for-secrets).

## Features / 機能

- **Bit-for-bit reproducible.** mulberry32 over 32-bit whole-number
  arithmetic, so the same seed gives the same numbers in every engine. Golden
  values are pinned in the tests and never move between versions.
- **Specified.** [docs/spec.md](./docs/spec.md) defines every function in
  words and gives test vectors, also as
  [JSON](./docs/spec-vectors.json), and the tests run a second implementation
  written from those words against the package.
- **The draws you need.** Whole numbers, floats, coin flips, pick, shuffle (in
  place or a copy), sampling without replacement, weighted choice and a normal
  distribution.
- **Seeds from anything.** `seedFrom("table-7")` turns whatever a person typed
  into a seed; `hashSeed` is the hash under it.
- **Sub-streams.** `deriveSeed(seed, "deck")` and `deriveSeed(seed, "dice")`
  are unrelated streams from one seed, so adding a third part later never
  shifts the first two. `fork` splits a stream off another.
- **A position you can keep.** A stream's whole state is its seed and how many
  numbers have been drawn. `counted` keeps the count, `randomAt` picks a stream
  up at any draw in one step, and the position is written as text, JSON or CSV.
- **Seeds that travel.** Seeds are whole numbers from 1 to 2³¹ − 1, safe in an
  address or JSON. Keep ranges aside as *seed blocks* (the daily puzzles, a
  weekly event) and draw fresh seeds that never land in one.
- **One seed a day.** `dailySeed(date)` is the date as a number: 2026-09-30 is
  20260930. UTC by default, or the midnight of any IANA time zone, with
  calendar arithmetic that daylight saving cannot fool.
- **A command line.** `tane --seed 42 --shuffle a b c`, `tane --today`, with
  JSON and CSV. See [The command line](#the-command-line).
- **English, Japanese and French**, for the command line, the explorer's
  words and the `<tane-picker>` element.

### What's in it / 機能を画面で見る

Each picture is a part of [the seed explorer](https://johnmorrisdotca.github.io/tane/), the demo that runs the package, taken with `pnpm screenshots:readme`, in light and dark. The seed is `table-7` and the page's clock is fixed, so the same pictures come again.

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/numbers-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/numbers-desk-light.webp" alt="A table of the first five numbers of the seed table-7, each between 0 and 1 with its draw number and the generator's state after it, and a Ten more button." width="400">
</picture>
<br><em><strong>A stream</strong>: the first numbers of a seed, and the state after each.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/shuffle-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/shuffle-desk-light.webp" alt="A box of names typed by the reader and the same names listed as chips in the order the seed shuffles them, with the one it picks named below." width="400">
</picture>
<br><em><strong>A shuffle</strong>: the same order for the same seed, everywhere.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/today-utc-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/today-utc-desk-light.webp" alt="A card headed Today's seed with the number 20261001 in large green type, the code that makes it and the time left until it changes." width="400">
</picture>
<br><em><strong>A seed a day</strong>: the date as a number, the same worldwide.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/today-in-a-zone-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/today-in-a-zone-desk-light.webp" alt="A card headed Today's seed where you are, by midnight in a named zone, with the number 20261001, the code dailySeed(new Date(), UTC) and the time left in the day. Here the page was taken in UTC." width="400">
</picture>
<br><em><strong>By a place's midnight</strong>: a day that turns over with the reader's own.</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/parts-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/parts-desk-light.webp" alt="A row of dice chips showing rolls drawn from sub-streams named deck, dice and others of one seed, each unrelated to the others." width="400">
</picture>
<br><em><strong>Parts</strong>: sub-streams of one seed that never disturb each other.</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/keep-as-json-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/tane/main/docs/images/keep-as-json-desk-light.webp" alt="A panel with tabs Text, JSON and CSV, the JSON tab chosen, showing a stream's position as a small JSON object with its format, generator, algorithm, seed, draws and state, and a Copy button." width="400">
</picture>
<br><em><strong>A position kept</strong> as text, JSON or CSV, and read back without trust.</em>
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

```html
<script type="module">
  import { dailySeed, mulberry32, shuffled } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tane@1/dist/index.js";
</script>
```

Tane is plain functions over plain numbers. It has no interface of its own, so
every framework uses it the same way: make something from a seed, and show it.
The example below is the same small thing each time: a list in today's order,
the same for everybody who opens the page today.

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

Each of the five is built from the packed tarball, opened in Chromium and
WebKit and checked against the order the seed must give, by
`scripts/check-frameworks.mjs`, before a release names it.

### What a developer gets / 開発に役立つ点

- **Typed results.** TypeScript types for everything, with a doc comment on
  every export.
- **A drop-in for `Math.random`.** A stream is `() => number` in [0, 1), so
  anything written against `Math.random` takes a seeded stream unchanged, and
  every draw here takes `Math.random` too.
- **Draw counts you can rely on.** Every function says how many numbers it
  takes from the stream, because a caller's next number depends on it.
- **No dependencies**, ES modules, a `default` export condition for tools that
  resolve from CommonJS, and `sideEffects: false`, so a bundler drops what you
  do not import.
- **Sizes.** A stream, a shuffle, a whole number and today's seed are about
  1.3 kB minified (0.7 kB gzipped) once a bundler has shaken the rest out.
  Everything, with the command line's words in two languages, is about 28 kB
  (10 kB gzipped).
- **Where it runs.** Every current browser, Node 22 or later, Deno and Bun.

The cookbook, with the output of each example, is under [Examples](#examples).

### Embed builder / 埋め込みビルダー

[Build a seeded picker](https://johnmorrisdotca.github.io/tane/builder.html), preview picks, shuffles or balanced groups and copy element, iframe, module, React 19, Vue, Svelte, Angular, HTML or URL code. The setup link includes the item list; the embed saves nothing.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tane@1/dist/element-define.js"></script>
<tane-picker items='["A","B","C"]' seed="42" size="small"></tane-picker>
```

Attributes reflect to properties. `items` accepts one item per line or a JSON string array; `mode` is pick/shuffle/groups, `count` sets the sample size and `group-count` sets balanced groups. A UTC `daily` date takes priority over the seed. The first draw appears on mounting; the button advances the native stream. `result` contains only item indices, while `selection` gives item text locally. Native events and frame messages carry indices, with no item names. `pick()` advances and `reset()` restarts the seed. See [the embed guide](docs/embeds.md) for host options and display settings.

## Examples / 使用例

Every TypeScript and JavaScript block that can run is type-checked against the built package and run by `pnpm test:readme`, so the output after `// →` is what the code prints. Tane is plain functions over plain numbers: nothing here needs a browser or a network.

### The same seed, the same numbers / 同じシードなら同じ数

A stream is a function you call like `Math.random`. The same seed gives the same numbers in every browser and on every server, and the numbers are specified (see [docs/spec.md](docs/spec.md)), so a port in another language agrees:

```ts
import { mulberry32, seedFrom } from "@johnmorrisdotca/tane";

const a = mulberry32(42);
const b = mulberry32(seedFrom("42"));    // digits are the number itself
console.log(a(), a());                   // → 0.6011037519201636 0.44829055899754167
console.log(b() === 0.6011037519201636); // → true
```

### Deal a hand, and roll the dice / カードを配ってダイスを振る

Give each part of a game its own stream with `deriveSeed`, and the deck stays the deck however many dice are rolled, and however many parts are added later:

```ts
import { deriveSeed, int, mulberry32, shuffled } from "@johnmorrisdotca/tane";

const deck = shuffled(mulberry32(deriveSeed(7, "deck")), ["A", "K", "Q", "J", "10"]);
const dice = mulberry32(deriveSeed(7, "dice"));
console.log(deck);                                              // → [ 'Q', 'K', '10', 'J', 'A' ]
console.log([1, 2, 3].map(() => int(dice, 1, 6)));              // → [ 6, 6, 5 ]
```

### A loot table / アイテムの出現率

`weightedPick` chooses in proportion to a weight. Over a thousand draws from one seed the shares come close to 70, 25 and 5 percent, and come to exactly the same counts on every machine:

```ts
import { mulberry32, weightedPick } from "@johnmorrisdotca/tane";

const random = mulberry32(11);
const found = { common: 0, rare: 0, epic: 0 };
for (let draw = 0; draw < 1000; draw += 1) found[weightedPick(random, ["common", "rare", "epic"] as const, [70, 25, 5])] += 1;
console.log(found);                                              // → { common: 725, rare: 227, epic: 48 }
```

### The puzzle of the day, worldwide / 世界共通の日替わりパズル

`dailySeed(date)` is the date as a number, in UTC unless a zone is named. Everybody who plays today plays the same puzzle, and a seed that is a date names its day:

```ts
import { dailySeed, dayKey, mulberry32, pick } from "@johnmorrisdotca/tane";

const at = new Date("2026-10-06T10:00:00Z");
console.log(dayKey(at), dailySeed(at));                          // → 2026-10-06 20261006
console.log(pick(mulberry32(dailySeed(at)), ["red", "green", "blue", "gold"]));   // → gold
console.log(dailySeed(new Date("2026-10-06T03:30:00Z"), "America/Toronto"));       // → 20261005
```

### Save a game and carry on / ゲームを保存して再開する

A stream's whole state is its seed and how many numbers have been drawn, so a saved game is one line of text, and a stream can be picked up at any draw in one step:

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

The second prints today's order by Tokyo's midnight, so its output is not fixed here. `--json` and `--csv` print the numbers in a format a script can read; the whole command line is under [The command line](#the-command-line).

## Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Getting started / はじめに](docs/guides/getting-started.md) | Install Tane and replay a sequence from a seed.<br>Tane をインストールし、シードから同じ乱数列を再現します。 |
| [Shuffle and pick / シャッフルと選択](docs/guides/shuffle-and-pick.md) | Shuffle, pick and sample items.<br>項目のシャッフル、選択、サンプリングを扱います。 |
| [Sub-streams / 独立した乱数列](docs/guides/sub-streams.md) | Give each part of a game its own stream.<br>ゲームの部分ごとに独立した乱数列を作ります。 |
| [Daily seeds / 日替わりのシード](docs/guides/daily-seeds.md) | Make puzzles that change at midnight.<br>午前0時に切り替わるパズルを作ります。 |
| [Seed ranges / シードの範囲](docs/guides/seed-ranges.md) | Set aside seed blocks and draw from the seeds outside them.<br>シードブロックを取り置きし、その外からシードを選びます。 |
| [Save and resume / 保存と再開](docs/guides/save-and-resume.md) | Save a stream's position and pick up where it left off.<br>乱数列の位置を保存し、その続きから再開します。 |
| [Embeds and hooks / 埋め込みとフック](docs/guides/embed-and-hooks.md) | Use the picker element and the React hooks.<br>ピッカー要素と React のフックを使います。 |
| [More examples / その他の使用例](docs/guides/more-examples.md) | See a standalone page, raffles, reserved seeds, normal draws, command-line calls from code and custom colours.<br>単独で動くページ、当選者選び、シードの取り置き、正規分布の乱数、コードからのコマンド実行、配色の変更を紹介します。 |
| [Streams and draws / 乱数列と抽選](docs/guides/stream-reference.md) | Look up stream operations, draw counts, seed blocks, calendar arithmetic and saved formats.<br>乱数列の操作、抽選回数、シードブロック、暦に沿った計算、保存形式を確認できます。 |
| [Command-line reference / コマンドラインのリファレンス](docs/guides/command-line.md) | Find options and examples for the command line.<br>コマンドラインのオプションと使用例を確認できます。 |
| [API summary / API の概要](docs/guides/api-summary.md) | See the exports by module.<br>モジュールごとのエクスポートを確認できます。 |
| [Engine design / エンジンの設計](docs/guides/engine-design.md) | Read how the generator is specified and tested.<br>乱数生成器の仕様と検証方法を確認できます。 |
| [Troubleshooting / 困ったとき](docs/guides/troubleshooting.md) | Check why results differ or a saved position fails to load.<br>結果が異なる場合や保存した位置を読み込めない場合の原因を調べます。 |
| [Upgrading / アップグレード](docs/guides/upgrading.md) | Check what stays stable when you upgrade.<br>アップグレードしても変わらない点を確認できます。 |

## Not for secrets / 秘密に使わない

mulberry32 is a fast statistical generator, not a cryptographic one: its whole
state is 32 bits and can be recovered from a few outputs. Use
`crypto.getRandomValues` for passwords, tokens, invite codes, or a game where a
player could profit from predicting the next card.

Its 2³² seeds are also all the streams there are. That is plenty for a daily
puzzle or a deal, and too few to draw from at random for, say, every possible
order of a 52-card deck: a seeded shuffle reaches at most 2³² of them.

## API

The [documentation](https://johnmorrisdotca.github.io/tane/docs/) includes bilingual guides, local search and public signatures, parameters, return values and checked examples, built from the source by `pnpm docs:site`. The [API index](https://johnmorrisdotca.github.io/tane/api.html) keeps the existing export anchors.

## Theming / 見た目の設定

Tane draws nothing: it has no component and no stylesheet, so there is nothing
of its own to theme, and what you build with its numbers looks however your
page looks.

The demo page uses the shared source stylesheet, [`demo/family.css`](./demo/family.css),
and [`demo/tane.css`](./demo/tane.css). The site build adds
[`demo/contrast.css`](./demo/contrast.css) to the shared stylesheet for better
contrast in the light theme. These custom properties control light and dark styles.

| Property | What it colours or sizes | Light | Dark |
| --- | --- | --- | --- |
| `--page` | the page behind everything | `#f4efe4` | `#141614` |
| `--ink` | text, and a pressed button | `#1f2320` | `#ece8dc` |
| `--muted` | notes and labels | `#686c65` | `#a09d93` |
| `--rule` | borders and rules | `#ddd6c6` | `#3a3d38` |
| `--surface` | panels, fields and buttons | `#fbf8f1` | `#1d201e` |
| `--felt`, `--felt-deep` | the green the seed sits on | `#2f5d4a`, `#1f4135` | `#214337`, `#152c24` |
| `--felt-ink` | text on the felt | `#f3efe4` | the same |
| `--accent`, `--accent-ink` | the selected tab, the focus ring | `#b5452c`, `#fff` | the same |
| `--good`, `--bad` | today's seed; a refusal | `#2f7a4f`, `#b5452c` | the same |
| `--gold`, `--gold-ink` | a badge | `#e0b43b`, `#1f2320` | the same |
| `--radius` | the corners of panels | `16px` | |
| `--font`, `--mono` | the type: the system's own, and its monospace | | |
| `--intro-room`, `--intro-room-wide` | room kept for the header's words, so that changing language moves nothing | `11rem`, `7.25rem` | |

The page follows the device's light or dark setting; `data-theme="light"` or
`"dark"` on `<html>` forces one. To give a copy of the explorer another look,
set the properties after the two stylesheets:

```css
:root { --felt: #23405a; --felt-deep: #162a3c; --accent: #d4a017; --radius: 8px; }
```

## Limits / 制限

All of these are exported constants or stated in the doc comments, and each
is refused by name.

| Limit | Value | Constant |
| --- | --- | --- |
| A generator's seed | any whole number, read modulo 2³² | |
| A seed that travels | 1 to 2,147,483,647 | `SEED_MOST` |
| The stream's period | 4,294,967,296 draws, then it repeats | |
| Text `seedFrom` reads as a number | 1 to 10 digits, up to 4,294,967,295 | |
| Rows of CSV at once | 100,000 | `MAX_CSV_ROWS` |
| Numbers from one run of the command line | 10,000 | `CLI_MAX_COUNT` |
| Draws in a position | up to 2⁵³ − 1 | |
| Days | the years 0000 to 9999, on the Gregorian calendar | |

## Accessibility / アクセシビリティ

Tane draws nothing and plays no sound, so the package has nothing to see, hear
or focus: what you build with its numbers is as accessible as you make it.
Its command line prints plain text, in English or Japanese.

The demo page, the explorer, is the worked example. Each of its sections is a
labelled region, the seed and the numbers it comes to are in a polite live
region, so a screen reader hears them change, the three ways of writing a
position down are a tab list that says which is selected, a paste field says
when what was pasted cannot be read, and a refusal is a status message.
`src/docs.test.js` checks these against the page's source.

## Browser and runtime support / 対応ブラウザーと実行環境

Every current browser, Node 22 or later, Deno and Bun. It needs ES2020 and
`Math.imul`. Time zones other than UTC use `Intl.DateTimeFormat`, which every
one of those has. The demo is tested in Chromium and in WebKit, Safari's
engine, at phone size with touch.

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

## Roadmap / 今後の予定

- Generators with more state (sfc32, xoshiro128**) behind the same `Random`
  type, for simulations that draw billions of numbers. They would be new
  functions; `mulberry32` stays as it is.
- Weighted sampling from a table built once (the alias method), for heavy use.
- Weekly and monthly seeds beside the daily one.
- The vectors run against the family's other copies in their own CI.

Left out on purpose: cryptographic randomness, which the platform already
has; named distributions beyond the normal (exponential, Poisson and the
rest), which statistics libraries do well. The native picker provides ready-to-use
selection and grouping controls; broader game and puzzle screens belong to the
host application.

Ideas and requests are welcome in the issues.

## Architecture / コードの構成

The generator, the draws and the seed handling are plain functions with no
DOM and no dependencies, so every number is the same on every device. The
command line is one pure function too, and the React hooks are the only part
that needs a framework.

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
├── strings.ts  every word Tane says to a person, in English and Japanese
├── strings-fr.data.ts  the same words in French
├── cli.ts      the command line as a pure function: arguments in, text and an exit code out
├── react.ts    the "/react" entry: hooks for today's seed and for a seeded stream
└── version.ts  the version of this package, as package.json has it
```

Tests sit beside the code they test (`*.test.ts`), and `src/docs.test.js` runs
the README's examples. `bin/` is the few lines that hand the command line the
real process, `scripts/` builds the demo and checks the package as npm packs
it, and `demo/` is the page published on GitHub Pages.

## The name / 名前について

*Tane* (種, たね) is the Japanese word for a seed, the kind you plant. Say it
in two even beats: ta-ne, "tah-neh".

The same word is used for the secret behind a conjuring trick: *tane-akashi*
(種明かし) is showing how the trick was done. That suits a package whose
randomness has nothing up its sleeve: give it the seed and anybody can see
exactly how the cards came to fall as they did.

## Where it comes from, and where it is used / 開発のきっかけと利用先

Tane was built for [Itsutsu](https://itsutsu.com), a site for board games,
puzzles, card games and dice games played at your own pace. *Itsutsu* (五つ) is
Japanese for "five", after five in a row, the game the site began with. Every
deal, every daily puzzle and every computer player's coin flip there comes
from these functions, exactly as published here.

### Used by / 利用しているプロジェクト

- [Itsutsu](https://itsutsu.com), for its daily puzzles, its deals and its
  computer players.

That is the whole list so far. Using Tane in something? Open an
[*Add my project*](https://github.com/johnmorrisdotca/tane/issues/new?template=add-my-project.md)
issue and we will add you.

### The family / 関連パッケージ

<!-- family:start (made by scripts/family-readme.mjs from scripts/family-template.mjs; change those, not this) -->
Tane is one of thirty-two packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ): dominoes and Mexican Train. [Demo](https://johnmorrisdotca.github.io/domino/).
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人): five hidden-rank strategy games with pass-the-device play. [Demo](https://johnmorrisdotca.github.io/gunjin/).
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ): one rules engine for abstract board games, from gomoku and Reversi to Go and checkers. [Demo](https://johnmorrisdotca.github.io/narabe/).
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六): backgammon and its variants, with the doubling cube and match play. [Demo](https://johnmorrisdotca.github.io/sugoroku/).
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下): world conquest for two to six, on a map of the real world. [Demo](https://johnmorrisdotca.github.io/tenka/).

**Games — cards & tiles**

- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ): a colour-card shedding game for two to eight, with the house rules people play. [Demo](https://johnmorrisdotca.github.io/hitotsu/).
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ): mahjong tiles drawn as SVG, stacked layouts, and the matching solitaire Awase. [Demo](https://johnmorrisdotca.github.io/jarajara/).
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字): a crossword tile race, in English and Japanese kana. [Demo](https://johnmorrisdotca.github.io/kumimoji/).
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ): a deck of playing cards, card games with computer players, and solitaires. [Demo](https://johnmorrisdotca.github.io/toranpu/).

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石): gem and stone matching puzzles: falling triplets, stone collapse, colour chains and gem swap. [Demo](https://johnmorrisdotca.github.io/houseki/).
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷): minesweeper on shaped grids with verified no-guess boards. [Demo](https://johnmorrisdotca.github.io/jirai/).
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり): eight hyper-casual puzzle games, some of them physics: draw a shield, pull pins, cut ropes, slide blocks, pour tubes. [Demo](https://johnmorrisdotca.github.io/karakuri/).
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数): grid number puzzles: Sudoku and its variants, Futoshiki and Skyscrapers. [Demo](https://johnmorrisdotca.github.io/kazu/).
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ): a turning cube for the browser, 2×2 to 7×7, with record solves to replay. [Demo](https://johnmorrisdotca.github.io/kyuubu/).
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮): mazes on squares, hexagons, triangles and circles, made from a seed and drawn through with a finger or the mouse. [Demo](https://johnmorrisdotca.github.io/meikyuu/).
- [Suido](https://github.com/johnmorrisdotca/suido) (水道): a pipe puzzle: turn the pieces until the water reaches every drain. [Demo](https://johnmorrisdotca.github.io/suido/).
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石): peg solitaire with nine boards and seeded solvable challenges. [Demo](https://johnmorrisdotca.github.io/tobiishi/).
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ): a line-joining logic puzzle whose every level has exactly one answer. [Demo](https://johnmorrisdotca.github.io/tsunagi/).

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ): dice, with notation, exact odds, real sounds and the dice of many games. [Demo](https://johnmorrisdotca.github.io/korokoro/).
- [Tane](https://github.com/johnmorrisdotca/tane) (種): seeded random numbers and daily seeds, the same in every browser and on every server. [Demo](https://johnmorrisdotca.github.io/tane/).

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首): find a kanji by the parts it is made of. [Demo](https://johnmorrisdotca.github.io/bushu/).
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し): a drawer of small Japanese text tools: era dates, kanji numerals, readings and sentence difficulty. [Demo](https://johnmorrisdotca.github.io/hikidashi/).
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉): word lists and word-game rules in English, French, German and Japanese. [Demo](https://johnmorrisdotca.github.io/kotoba/).

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス): parse and format addresses in the United States, Canada, Japan, Australia, France, Germany and the United Kingdom. [Demo](https://johnmorrisdotca.github.io/address-plus/).
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図): maps of the world and of countries' regions, in English and Japanese, with a quiz and callouts. [Demo](https://johnmorrisdotca.github.io/chizu/).
- [Hata](https://github.com/johnmorrisdotca/hata) (旗): country and regional flags as SVG, at their true proportions and keyed by ISO code. [Demo](https://johnmorrisdotca.github.io/hata/).
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国): countries and their regions, with ISO codes and names in English and Japanese. [Demo](https://johnmorrisdotca.github.io/kuni/).

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具): sports emblems as SVG: trophies, medals, crests, and the ball and gear of every sport, with optional 3D turning. [Demo](https://johnmorrisdotca.github.io/dougu-sports/).
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場): sports fields, rinks, courts and ballparks drawn to scale as SVG, with each team and the score on them. [Demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/).
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手): sports jerseys, sweaters, kits, caps, helmets and retired-number banners as SVG, front and back, with optional 2.5D turning. [Demo](https://johnmorrisdotca.github.io/senshu-jerseys/).
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦): a sport-agnostic tournament bracket, drawn as SVG, from a list of ties. [Demo](https://johnmorrisdotca.github.io/taisen-brackets/).

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ): seeded test data and REST APIs for frontend development, with latency and error drills. [Demo](https://spxis.github.io/rest-in-pieces/).


**This package is Tane.** The demos of all thirty-two share one header and footer, so each links the rest.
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
pnpm test:readme         # type-check and run the examples in this README
pnpm screenshots:readme  # retake the README's pictures into docs/images (builds the demo first)
```

Use pnpm 10.34.10. The Vitest thresholds in `vitest.config.ts` may only rise.
The screenshot baselines in `e2e/screenshots/` are taken with the Linux x64
Playwright image used by CI. When the layout changes, run the screenshot tests
in that image with `--update-snapshots` and review the resulting images.
The README pictures live separately in `docs/images`.

`pnpm check` で Biome による静的検査と整形の確認、TypeScript の厳密な型検査、
ビルド、Vitest のカバレッジ、配布パッケージの検査を実行します。カバレッジの下限は
引き上げのみ可能です。`pnpm test:demo` では、Playwright で画面操作とスクリーンショットを
検証し、axe でアクセシビリティを検査します。

## Contributing / 開発への参加

See [CONTRIBUTING.md](./CONTRIBUTING.md). The one rule that matters most: a
seed's numbers never change, so every change is checked against the golden
values in the tests and the vectors in the specification.

```sh
pnpm install
pnpm check   # lint, types, build, coverage, tarball and source size
pnpm site    # build the demo into ./site, then serve it
```

Please follow the [code of conduct](./CODE_OF_CONDUCT.md). An input that makes
the generator or a parser run for very long, or text that gets out of the
explorer into the page, is for the [security policy](./SECURITY.md), not a
public issue.

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

The latest release, 1.4.0, adds French to the command line, the words and the picker element.

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. mulberry32 is by Tommy Ettinger and in the
public domain.
