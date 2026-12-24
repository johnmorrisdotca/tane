---
title: API の概要
section: explanation
description: 各エントリーポイントのエクスポートを確認できます。
---

## API

ブラウザー向けの任意のエントリーポイント `@johnmorrisdotca/tane/element` には、`TanePicker`、`definePicker`、`parsePickerItems`、`TANE_EMBED_OPTION_KEYS` と、型の `TanePickerMode`、`TanePickDetail`、`TanePickerOptions` があります。`@johnmorrisdotca/tane/element/define` はカスタムタグを登録し、要素のエントリーポイントを再エクスポートします。

すべてのエクスポートをモジュールごとに示します。2つのフックを除き、すべて `@johnmorrisdotca/tane` からインポートできます。

### 乱数列の関数

| エクスポート | 内容 |
| --- | --- |
| `type Random` | `Math.random` と同じく0以上1未満の数を返す `() => number` |
| `type Step` | `{ value, state }` は1回の抽選結果とその直後の状態 |
| `mulberry32(seed)` | シード付きの乱数列 |
| `seededRandom(seed)` | わかりやすい名前にした同じ関数 |
| `step(state)` | 1回の抽選を純粋関数として行い、`{ value, state }` を返す |
| `hashSeed(text)` | 任意の文字列から作った符号なし32ビットのシード |
| `deriveSeed(seed, ...labels)` | ラベルを付けた部分のシード |
| `fork(random)` | 元の乱数列から1回引いて作る、別の乱数列 |

### 抽選の関数

`below`、`int`、`float`、`chance`、`pick`、`shuffle`、`shuffled`、`sample`、`distinctBelow`、`weightedIndex`、`weightedPick`、`normal` は、[抽選](https://github.com/johnmorrisdotca/tane/blob/main/docs/guides/stream-reference.md#draws--抽選)を参照してください。

### シード

| エクスポート | 内容 |
| --- | --- |
| `SEED_MOST` | やり取りできるシードの最大値は 2147483647 |
| `type SeedBlock` | `{ from, size }` は `from` 以上 `from + size` 未満のシードの範囲 |
| `type DrawSeedOptions` | `{ most?, reserved? }` |
| `isSeed(value, most?)` | 外部から読み取った値が1以上 `most` 以下の整数かどうか |
| `seedFrom(input)` | 数値、数字で表したその数値、または任意の文字列から作るシード |
| `inBlock(seed, block)` | シードがブロックの範囲内にあるかどうか |
| `checkBlocks(blocks, most?)` | 検証して並べ替えたブロック。問題があれば例外を投げる |
| `drawSeed(random, options?)` | 予約したブロックを除き、乱数列から1回だけ引いて選ぶシード |
| `freshSeed(options?)` | 同じ処理を `Math.random` で行う |

### 日付

| エクスポート | 内容 |
| --- | --- |
| `type DayKey` | `YYYY-MM-DD` で表した日付 |
| `dayKey(at, timeZone?)` | 指定した時刻が属する日付 |
| `dailySeed(at, timeZone?)` | その日付を表す数 |
| `isDayKey(text)` | `YYYY-MM-DD` の形式で書かれた実在の日付かどうか |
| `addDays(day, by)` | 指定した日数だけ先、または前の日付 |
| `daysBetween(from, to)` | `to` が `from` の何日後か |
| `nextDayStart(at, timeZone?)` | 次に日付が変わる時刻 |
| `daySeed(day, block)` | 予約したブロック内で、その日付に対応するシード |
| `dayOfSeed(seed, block)` | そのシードに対応する日付、または `null` |

### 乱数列を保存する

| エクスポート | 内容 |
| --- | --- |
| `SAVE_FORMAT` | 1 |
| `type StreamPosition` | `{ seed, draws }` |
| `type SavedStream` | `toJSON` が書き出すオブジェクト |
| `type CountedRandom` | `seed`、`draws`、`position()` を持つ `Random` |
| `counted(seed, draws?)` | 乱数を引いた回数を数える乱数列 |
| `randomAt(seed, draws?)` | 指定した回数だけ引いた位置から始まる乱数列 |
| `stateAt(seed, draws?)` | 指定した位置での生成器の状態 |
| `savedStream(position)` | 位置を `toJSON` が書き出す形のオブジェクトにしたもの |
| `toJSON(position)`, `fromJSON(text)` | JSON に書き出し、読み込む。読み込めない場合は `null` |
| `toText(position)`, `fromText(text)` | テキスト1行に書き出し、読み込む。読み込めない場合は `null` |
| `toCSV(position, count)` | 次の `count` 回分の抽選結果を CSV にしたもの |
| `CSV_COLUMNS`, `MAX_CSV_ROWS` | CSV の列と、一度に出力できる最大の行数 |

### 表示文とコマンドライン

| エクスポート | 内容 |
| --- | --- |
| `STRINGS` | 英語、日本語、フランス語のすべての表示文。例は `STRINGS.fr.pageSeed` |
| `type TaneStrings`, `type Language` | 表示文の表の形と、`"en"`、`"ja"`、`"fr"` のいずれかを表す型 |
| `fillIn(template, values)` | 文字列内の `{braces}` に値を入れる |
| `languageOf(tag)` | `ja` で始まるタグなら `"ja"`、`fr` で始まるタグなら `"fr"`、それ以外なら `"en"` |
| `runCli(args, surroundings?)` | コマンドラインを純粋関数として実行する |
| `cliLanguage(flag, env, locale?)` | コマンドラインが使う言語 |
| `type CliSurroundings`, `type CliResult` | コマンドラインを実行する環境と、その実行結果 |
| `CLI_MAX_COUNT` | 10000 |
| `VERSION` | このパッケージのバージョン |

### React (`@johnmorrisdotca/tane/react`)

| エクスポート | 内容 |
| --- | --- |
| `useDailySeed(timeZone?)` | 今日の `{ day, seed }`。午前0時に自動で切り替わる |
| `useSeeded(seed, make)` | 新しい乱数列から `make(random)` で作った値。シードが変わったときだけ作り直す |
| `type DailySeed` | `{ day, seed }` |
