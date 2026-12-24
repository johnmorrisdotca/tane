---
title: "TypeScript and Node"
section: how-to
order: 15
description: "Every export is typed, and the draws run on a server."
---

## TypeScript

```ts no-check
import { mulberry32, type Random, shuffled } from "@johnmorrisdotca/tane";

const random: Random = mulberry32(42);
const order: string[] = shuffled(random, ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"]);
console.log(order.join(" "));
```

## Node

No DOM is needed.

```js no-check
// A server gets the same order as the page. No DOM, no browser globals.
import { mulberry32, shuffled } from "@johnmorrisdotca/tane";

console.log(shuffled(mulberry32(42), ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"]).join(" "));
```
