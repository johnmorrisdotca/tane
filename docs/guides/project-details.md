---
title: Project details / プロジェクトで使うときの詳細
section: explanation
description: Use the package from plain HTML and look up its developer features, demo styles and source layout. / HTML だけで使う方法と、開発に役立つ点、デモの見た目、ソースの構成を確認できます。
---

## 2. Plain HTML / HTML だけで使う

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

## What a developer gets / 開発に役立つ点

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
