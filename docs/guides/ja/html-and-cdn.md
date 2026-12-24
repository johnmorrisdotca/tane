---
title: "CDN のスクリプトタグ"
section: how-to
order: 11
description: "ビルドなしで、HTML ファイル1つでシード付きのシャッフルを表示します。"
---

`tane-picker` 要素は、シードで決まる順番で一覧を表示します。ファイルを保存して公開してください。`@1` はメジャーバージョンです。

## jsDelivr

```html no-check
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>A seeded shuffle with Tane</title>
  </head>
  <body>
    <tane-picker items='["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"]' seed="42" mode="shuffle"></tane-picker>
    <script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/tane@1/dist/element-define.js"></script>
  </body>
</html>
```

## unpkg

```html no-check
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>A seeded shuffle with Tane</title>
  </head>
  <body>
    <tane-picker items='["Ada", "Grace", "Alan", "Edsger", "Barbara", "Donald"]' seed="42" mode="shuffle"></tane-picker>
    <script type="module" src="https://unpkg.com/@johnmorrisdotca/tane@1/dist/element-define.js"></script>
  </body>
</html>
```
