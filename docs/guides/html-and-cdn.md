---
title: "A script tag from a CDN"
section: how-to
order: 11
description: "A seeded shuffle in one HTML file, with nothing to build."
---

The `tane-picker` element shows the list in the order its seed gives. Save the file and serve it. `@1` is the major version.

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
