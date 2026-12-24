---
title: "Vite and webpack"
section: how-to
order: 13
description: "Install the package and show a seeded order in a Vite or webpack project."
---

Install it.

```sh
npm install @johnmorrisdotca/tane
```

## Vite

The page.

```html no-check
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Tane with Vite</title>
  </head>
  <body>
    <ol id="order"></ol>
    <script type="module" src="./main.js"></script>
  </body>
</html>
```

The script.

```js no-check
import { mulberry32, shuffled } from "@johnmorrisdotca/tane";

/** The names in the order seed 42 gives, on every device. */
function showOrder(list) {
  const names = ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"];
  for (const name of shuffled(mulberry32(42), names)) {
    list.append(Object.assign(document.createElement("li"), { textContent: name }));
  }
}

// <ol id="order"></ol>
showOrder(document.getElementById("order"));
```

## webpack

The script makes its own list, so the page needs no HTML for it.

```js no-check
import { mulberry32, shuffled } from "@johnmorrisdotca/tane";

/** The names in the order seed 42 gives, on every device. */
function showOrder(list) {
  const names = ["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"];
  for (const name of shuffled(mulberry32(42), names)) {
    list.append(Object.assign(document.createElement("li"), { textContent: name }));
  }
}

showOrder(document.body.appendChild(document.createElement("ol")));
```

The configuration.

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
