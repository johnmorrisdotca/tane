---
title: "Embed in an iframe"
section: how-to
order: 12
description: "Put the picker in any page with an iframe."
---

The embed page shows the picker its address describes: `items` (one a line), `seed`, `mode` (`pick`, `shuffle` or `groups`), `count`, `group-count`, `size`, `theme` and `lang`. The demo's "Put it in your page" writes this code for you.

```html no-check
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Tane in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/tane/embed/?items=Ada%0AGrace%0AAlan%0AEdsger%0ABarbara%0ADonald&amp;seed=42&amp;mode=shuffle&amp;lang=en"
  title="Tane"
  width="480"
  height="414"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```
