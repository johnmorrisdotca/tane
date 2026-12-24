---
title: その他の使用例
section: how-to
description: HTML から使う方法、当選者の選び方、アイテムの出現率、シードの予約、正規分布の乱数、コードからのコマンド実行、デモの配色変更を紹介します。
---

## これだけで動くページ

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

## 1人または複数の当選者を選ぶ

`pick` は項目を1つ選びます。`sample` は複数の項目を重複なしで選び、引いた順に返します。

```ts
import { mulberry32, pick, sample } from "@johnmorrisdotca/tane";

const names = ["Ann", "Bo", "Cy", "Di", "Ed"];
console.log(sample(mulberry32(5), names, 3));                    // → [ 'Di', 'Ed', 'Cy' ]
console.log(pick(mulberry32(5), names));                         // → Di
```

## アイテムの出現率

`weightedPick` は重みに比例した確率で選びます。同じシードから1,000回引くと、割合は70％、25％、5％に近づき、それぞれの回数はどの環境でも一致します。

```ts
import { mulberry32, weightedPick } from "@johnmorrisdotca/tane";

const random = mulberry32(11);
const found = { common: 0, rare: 0, epic: 0 };
for (let draw = 0; draw < 1000; draw += 1) found[weightedPick(random, ["common", "rare", "epic"] as const, [70, 25, 5])] += 1;
console.log(found);                                              // → { common: 725, rare: 227, epic: 48 }
```

## 日替わり用と重ならないシード

日替わりパズル用にシードの範囲をブロックとして予約して、それ以外から新しいシードを引きます。ブロック内のシードからは対応する日付がわかります。

```ts
import { dayOfSeed, daySeed, freshSeed, inBlock } from "@johnmorrisdotca/tane";

const DAILY = { from: 1_000_000_000, size: 100_000_000 };
const seed = daySeed("2026-10-06", DAILY);
console.log(seed, dayOfSeed(seed, DAILY));                       // → 1020261006 2026-10-06
console.log(inBlock(freshSeed({ reserved: [DAILY] }), DAILY));   // → false
```

## 正規分布の乱数

`normal` は、釣り鐘形の分布から乱数を引きます（Box–Muller 法で、値1つにつき2回抽選します）。身長や点数を作るときや、値に少しばらつきを付けるときに使えます。

```ts
import { mulberry32, normal } from "@johnmorrisdotca/tane";

const random = mulberry32(3);
console.log([1, 2, 3].map(() => Math.round(normal(random, 100, 15))));   // → [ 112, 117, 89 ]
```

## コードからコマンドラインを使う

コマンドライン全体は、表示する内容と終了コードを返す純粋関数 `runCli` で動きます。テストやサーバーから子プロセスを立ち上げずに使えます。

```ts
import { runCli } from "@johnmorrisdotca/tane";

console.log(runCli(["--seed", "42", "--shuffle", "a", "b", "c"]));   // → { code: 0, out: 'c\na\nb\n', err: '' }
```

## 見た目を変える

エクスプローラーの色は CSS 変数で変えられます。[見た目の設定](https://github.com/johnmorrisdotca/tane/blob/main/docs/guides/project-details.md#theming--見た目の設定)の表に、ライトとダークそれぞれの値があります。

```css
:root { --page: #fbf8f1; --accent: #b5452c; }
```
