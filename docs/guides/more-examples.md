---
title: More examples / その他の使用例
section: how-to
description: Use Tane from HTML, pick winners, build loot tables, reserve seeds, generate normally distributed numbers, call the command line from code and change the demo's colours. / HTML から使う方法、当選者の選び方、アイテムの出現率、シードの取り置き、正規分布の乱数、コードからのコマンド実行、デモの配色変更を紹介します。
---

## A page with nothing else / これだけで動くページ

Save this as a file and open it: the order of the list is the day's, the same for everybody who opens the page today. Reload it and nothing changes; open it tomorrow and it does:

以下をファイルに保存して開くと、今日このページを開いた全員に同じ順番のリストが表示されます。読み込み直しても変わりませんが、明日開くと順番が変わります。

```html
<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Today's order</title>
<ol id="order"></ol>
<script type="module">
  import { dailySeed, mulberry32, shuffled } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tane@1/dist/index.js";

  const order = shuffled(mulberry32(dailySeed(new Date())), ["Ada", "Grace", "Alan", "Edsger"]);
  document.getElementById("order").append(...order.map((name) => Object.assign(document.createElement("li"), { textContent: name })));
</script>
```

## Choose a winner, and a raffle / 1人または複数の当選者を選ぶ

`pick` takes one item, `sample` takes several with none twice, in the order drawn:

`pick` は項目を1つ選びます。`sample` は複数の項目を重複なしで選び、引いた順に返します。

```ts
import { mulberry32, pick, sample } from "@johnmorrisdotca/tane";

const names = ["Ann", "Bo", "Cy", "Di", "Ed"];
console.log(sample(mulberry32(5), names, 3));                    // → [ 'Di', 'Ed', 'Cy' ]
console.log(pick(mulberry32(5), names));                         // → Di
```

## A loot table / アイテムの出現率

`weightedPick` chooses in proportion to a weight. Over a thousand draws from one seed the shares come close to 70, 25 and 5 percent, and come to exactly the same counts on every machine:

`weightedPick` は重みに比例した確率で選びます。同じシードから1,000回引くと、割合は70％、25％、5％に近づき、それぞれの回数はどの環境でも一致します。

```ts
import { mulberry32, weightedPick } from "@johnmorrisdotca/tane";

const random = mulberry32(11);
const found = { common: 0, rare: 0, epic: 0 };
for (let draw = 0; draw < 1000; draw += 1) found[weightedPick(random, ["common", "rare", "epic"] as const, [70, 25, 5])] += 1;
console.log(found);                                              // → { common: 725, rare: 227, epic: 48 }
```

## Seeds that never meet a day / 日替わり用と重ならないシード

Keep a range of seeds aside as a block for the daily puzzles, and draw fresh seeds that never land in it; a seed in the block names its day:

日替わりパズル用にシードの範囲をブロックとして取り置きし、それ以外から新しいシードを引きます。ブロック内のシードからは対応する日付がわかります。

```ts
import { dayOfSeed, daySeed, freshSeed, inBlock } from "@johnmorrisdotca/tane";

const DAILY = { from: 1_000_000_000, size: 100_000_000 };
const seed = daySeed("2026-10-06", DAILY);
console.log(seed, dayOfSeed(seed, DAILY));                       // → 1020261006 2026-10-06
console.log(inBlock(freshSeed({ reserved: [DAILY] }), DAILY));   // → false
```

## Numbers that are not flat / 正規分布の乱数

`normal` draws from a bell curve (Box–Muller, two draws a number), for a height, a score or a wobble:

`normal` は、釣り鐘形の分布から乱数を引きます（Box–Muller 法で、値1つにつき2回抽選します）。身長や点数を作るときや、値に少しばらつきを付けるときに使えます。

```ts
import { mulberry32, normal } from "@johnmorrisdotca/tane";

const random = mulberry32(3);
console.log([1, 2, 3].map(() => Math.round(normal(random, 100, 15))));   // → [ 112, 117, 89 ]
```

## The command line from code / コードからコマンドラインを使う

The whole command line is one pure function, `runCli`, which gives back what to print and the exit code, so a test or a server can use it without a child process:

コマンドライン全体は、表示する内容と終了コードを返す純粋関数 `runCli` で動きます。テストやサーバーから子プロセスを立ち上げずに使えます。

```ts
import { runCli } from "@johnmorrisdotca/tane";

console.log(runCli(["--seed", "42", "--shuffle", "a", "b", "c"]));   // → { code: 0, out: 'c\na\nb\n', err: '' }
```

## A look of your own / 見た目を変える

The explorer's colours are CSS variables, and the table under [Theming](https://github.com/johnmorrisdotca/tane/blob/main/docs/guides/project-details.md#theming--見た目の設定) lists them with their light and dark values:

エクスプローラーの色は CSS 変数で変えられます。[見た目の設定](https://github.com/johnmorrisdotca/tane/blob/main/docs/guides/project-details.md#theming--見た目の設定)の表に、ライトとダークそれぞれの値があります。

```css
:root { --page: #fbf8f1; --accent: #b5452c; }
```
