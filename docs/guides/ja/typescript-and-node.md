---
title: "TypeScript と Node"
section: how-to
order: 15
description: "すべてのエクスポートに型があり、抽選はサーバーでも動きます。"
---

## TypeScript

```ts no-check
import { mulberry32, type Random, shuffled } from "@johnmorrisdotca/tane";

const random: Random = mulberry32(42);
const order: string[] = shuffled(random, ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"]);
console.log(order.join(" "));
```

## Node

DOM は要りません。

```js no-check
// A server gets the same order as the page. No DOM, no browser globals.
import { mulberry32, shuffled } from "@johnmorrisdotca/tane";

console.log(shuffled(mulberry32(42), ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"]).join(" "));
```
