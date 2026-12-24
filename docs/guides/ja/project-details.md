---
title: プロジェクトで使うときの詳細
section: explanation
description: HTML だけで使う方法と、開発に役立つ点、デモの見た目、ソースの構成を確認できます。
---

## HTML だけで使う

```html
<ol id="order"></ol>
<script type="module">
  import { dailySeed, mulberry32, shuffled } from "./node_modules/@johnmorrisdotca/tane/dist/index.js";

  const order = shuffled(mulberry32(dailySeed(new Date())), ["Ada", "Grace", "Alan", "Edsger"]);
  document.getElementById("order").append(...order.map((name) => Object.assign(document.createElement("li"), { textContent: name })));
</script>
```

バンドラーは必要ありません。`dist/index.js` はパッケージの外から何も読み込まない ES モジュールなので、どこに配置しても、`<script type="module">` でそのまま読み込めます。

## 開発に役立つ点

- **型が付いています。** すべてに TypeScript の型があり、各エクスポートにドキュメントコメントが付いています。
- **`Math.random` の代わりに使えます。** 乱数列は0以上1未満の数を返す `() => number` です。`Math.random` を受け取るコードにはシード付きの乱数列をそのまま渡せます。ここの抽選関数にも `Math.random` を渡せます。
- **抽選回数が決まっています。** 次に出る数はそれまでに何回引いたかで決まるので、それぞれの関数が乱数列から何回引くかを明記しています。
- **依存パッケージはありません。** ES モジュールで、CommonJS から読み込み先を探すツール向けに `default` のエクスポート条件があり、`sideEffects: false` なので、バンドラーはインポートしない部分を除きます。
- **サイズ。** 乱数列、シャッフル、整数、今日のシードだけなら、バンドラーが残りを取り除いたあとで約1.3 kB（gzip で0.7 kB）です。コマンドラインの3言語分の表示文を含めた全体は約28 kB（gzip で10 kB）です。
- **動作環境。** 現在のブラウザーすべてと、Node 22 以降、Deno、Bun で動きます。

各例の出力がわかるレシピ集は、[使用例](../../../README.md#examples--使用例)にあります。

## 見た目の設定

Tane の関数は画面に何も表示しません。その乱数で作るものの見た目は、ページ側で決まります。見た目があるのは、任意で使う `<tane-picker>` 要素だけです。`size` と `theme` で変えられます。

デモページは共通のスタイルシート [kazoku-ui の `family.css`](https://github.com/johnmorrisdotca/kazoku-ui) と、[`demo/tane.css`](../../../demo/tane.css) を使います。サイトのビルドでは、ライトテーマのコントラストを高めるために [`demo/contrast.css`](../../../demo/contrast.css) を共通のスタイルシートに加えます。次のカスタムプロパティで、ライトとダークの見た目を調整できます。

| プロパティ | 色や大きさを変える箇所 | ライト | ダーク |
| --- | --- | --- | --- |
| `--page` | ページ全体の背景 | `#f4efe4` | `#141614` |
| `--ink` | 文字と押されたボタン | `#1f2320` | `#ece8dc` |
| `--muted` | 補足とラベル | `#686c65` | `#a09d93` |
| `--rule` | 枠線と区切り線 | `#ddd6c6` | `#3a3d38` |
| `--surface` | パネル、入力欄、ボタン | `#fbf8f1` | `#1d201e` |
| `--felt`, `--felt-deep` | シードを表示する緑の背景 | `#2f5d4a`, `#1f4135` | `#214337`, `#152c24` |
| `--felt-ink` | フェルト地の上の文字 | `#f3efe4` | 同じ |
| `--accent`, `--accent-ink` | 選択中のタブ、フォーカスの枠 | `#b5452c`, `#fff` | 同じ |
| `--good`, `--bad` | 今日のシードと、入力を受け付けられない場合の表示 | `#2f7a4f`, `#b5452c` | 同じ |
| `--gold`, `--gold-ink` | バッジ | `#e0b43b`, `#1f2320` | 同じ |
| `--radius` | パネルの角 | `16px` | |
| `--font`, `--mono` | 書体。システムの標準書体と等幅書体 | | |
| `--intro-room`, `--intro-room-wide` | 言語を切り替えても配置がずれないように、ヘッダーの文章のために確保するスペース | `11rem`, `7.25rem` | |

ページは端末のライト・ダーク設定に従います。`<html>` に `data-theme="light"` または `data-theme="dark"` を指定すると固定できます。エクスプローラーを複製して見た目を変えるには、2つのスタイルシートのあとでプロパティを指定してください。

```css
:root { --felt: #23405a; --felt-deep: #162a3c; --accent: #d4a017; --radius: 8px; }
```

## 今後の予定

- 乱数を数十億回引くシミュレーション向けに、より多くの状態を持つ生成器（sfc32、xoshiro128**）を同じ `Random` 型で使えるようにします。新しい関数として加え、`mulberry32` はそのままです。
- 頻繁に使う場合に備え、1回だけ作ったテーブルから重みを付けて選びます（エイリアス法）。
- 日替わりに加え、週替わりと月替わりのシードも扱います。
- 関連パッケージの別実装でも、それぞれの CI で検証値を確認します。

暗号用の乱数は実行環境にもともとあるため含めません。指数分布やポアソン分布など、正規分布以外の名前付き分布は統計ライブラリーに任せています。ピッカー要素には、そのまま使える選択やグループ分けの操作があります。ゲームやパズル全体の画面は、組み込み先のアプリで作ります。

アイデアや要望は issues にお寄せください。

## コードの構成

乱数生成、抽選、シードの処理は DOM や依存パッケージを使わない関数なので、どの端末でも同じ数が出ます。コマンドラインも1つの純粋関数です。フレームワークが必要なのは React のフックだけです。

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
├── strings.ts  every word Tane says to a person, in English, Japanese and French
├── strings-fr.data.ts  the same words in French
├── cli-arguments.ts  the command line's words sorted into options and items
├── cli.ts      the command line as a pure function: arguments in, text and an exit code out
├── react.ts    the "/react" entry: hooks for today's seed and for a seeded stream
└── version.ts  the version of this package, as package.json has it
```

テスト（`*.test.ts`）は対象のコードのそばにあり、`src/docs.test.js` は README の使用例を実行します。`bin/` にはコマンドラインを実際のプロセスにつなぐ短いコードがあり、`scripts/` はデモをビルドし、配布用にパックした状態でパッケージを検査します。`demo/` は GitHub Pages で公開するページです。
