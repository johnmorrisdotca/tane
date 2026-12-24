---
title: "iframe で埋め込む"
section: how-to
order: 12
description: "iframe を使って、選択ツールを好きなページに置きます。"
---

埋め込みページには、アドレスで指定した選択ツールが表示されます。指定できるのは `items`（1行に1項目）、`seed`、`mode`（`pick`、`shuffle`、`groups`）、`count`、`group-count`、`size`、`theme`、`lang` です。デモの「自分のページに入れる」では、このコードをコピーできます。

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
