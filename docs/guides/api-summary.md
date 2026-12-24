---
title: API summary / API の概要
section: explanation
description: Look up the exports available from each entry point. / 各エントリーポイントのエクスポートを確認できます。
---

## API

The optional browser entry `@johnmorrisdotca/tane/element` adds `TanePicker`, `definePicker`, `parsePickerItems` and `TANE_EMBED_OPTION_KEYS`, with the types `TanePickerMode`, `TanePickDetail` and `TanePickerOptions`. `@johnmorrisdotca/tane/element/define` registers the custom tag and reexports the element entry.

ブラウザー向けの任意のエントリーポイント `@johnmorrisdotca/tane/element` には、`TanePicker`、`definePicker`、`parsePickerItems`、`TANE_EMBED_OPTION_KEYS` と、型の `TanePickerMode`、`TanePickDetail`、`TanePickerOptions` があります。`@johnmorrisdotca/tane/element/define` はカスタムタグを登録し、要素のエントリーポイントを再エクスポートします。

Every export, by module. All of it comes from `@johnmorrisdotca/tane`, except
the two hooks.

すべてのエクスポートをモジュールごとに示します。2つのフックを除き、すべて `@johnmorrisdotca/tane` からインポートできます。

### Stream calls / 乱数列の関数

| Export / エクスポート | What it is / 内容 |
| --- | --- |
| `type Random` | `() => number`: a number in [0, 1), like `Math.random` / `Math.random` と同じく0以上1未満の数を返す `() => number` |
| `type Step` | `{ value, state }`: one draw and the state after it / `{ value, state }` は1回の抽選結果とその直後の状態 |
| `mulberry32(seed)` | a seeded stream / シード付きの乱数列 |
| `seededRandom(seed)` | the same function, under a plainer name / わかりやすい名前にした同じ関数 |
| `step(state)` | one draw as a pure function: `{ value, state }` / 1回の抽選を純粋関数として行い、`{ value, state }` を返す |
| `hashSeed(text)` | an unsigned 32-bit seed from any text / 任意の文字列から作った符号なし32ビットのシード |
| `deriveSeed(seed, ...labels)` | the seed of a labelled part / ラベルを付けた部分のシード |
| `fork(random)` | a new stream split off another, for one draw / 元の乱数列から1回引いて作る、別の乱数列 |

### Draw calls / 抽選の関数

`below`, `int`, `float`, `chance`, `pick`, `shuffle`, `shuffled`, `sample`,
`distinctBelow`, `weightedIndex`, `weightedPick`, `normal`: see
[Draws](https://github.com/johnmorrisdotca/tane/blob/main/docs/guides/stream-reference.md#draws--抽選).

`below`、`int`、`float`、`chance`、`pick`、`shuffle`、`shuffled`、`sample`、`distinctBelow`、`weightedIndex`、`weightedPick`、`normal` は、[抽選](https://github.com/johnmorrisdotca/tane/blob/main/docs/guides/stream-reference.md#draws--抽選)を参照してください。

### Seeds / シード

| Export / エクスポート | What it is / 内容 |
| --- | --- |
| `SEED_MOST` | 2147483647, the largest seed that travels / やり取りできるシードの最大値は 2147483647 |
| `type SeedBlock` | `{ from, size }`: seeds from `from` up to, not including, `from + size` / `{ from, size }` は `from` 以上 `from + size` 未満のシードの範囲 |
| `type DrawSeedOptions` | `{ most?, reserved? }` |
| `isSeed(value, most?)` | whether a value read from outside is a whole number from 1 to `most` / 外部から読み取った値が1以上 `most` 以下の整数かどうか |
| `seedFrom(input)` | a seed from a number, its digits, or any text / 数値、数字で表したその数値、または任意の文字列から作るシード |
| `inBlock(seed, block)` | whether a seed falls inside a block / シードがブロックの範囲内にあるかどうか |
| `checkBlocks(blocks, most?)` | the blocks sorted and checked; throws on a fault / 検証して並べ替えたブロック。問題があれば例外を投げる |
| `drawSeed(random, options?)` | a seed drawn from a stream, skipping reserved blocks: one draw / 取り置きしたブロックを除き、乱数列から1回だけ引いて選ぶシード |
| `freshSeed(options?)` | the same, from `Math.random` / 同じ処理を `Math.random` で行う |

### Days / 日付

| Export / エクスポート | What it is / 内容 |
| --- | --- |
| `type DayKey` | a date written `YYYY-MM-DD` / `YYYY-MM-DD` で表した日付 |
| `dayKey(at, timeZone?)` | the day a moment falls on / 指定した時刻が属する日付 |
| `dailySeed(at, timeZone?)` | that day as a number / その日付を表す数 |
| `isDayKey(text)` | whether a text is a real date written that way / `YYYY-MM-DD` の形式で書かれた実在の日付かどうか |
| `addDays(day, by)` | the day so many days on, or back / 指定した日数だけ先、または前の日付 |
| `daysBetween(from, to)` | how many days `to` is after `from` / `to` が `from` の何日後か |
| `nextDayStart(at, timeZone?)` | the moment the day next turns / 次に日付が変わる時刻 |
| `daySeed(day, block)` | a day's seed inside a block kept for it / 取り置きしたブロック内で、その日付に対応するシード |
| `dayOfSeed(seed, block)` | the day such a seed names, or `null` / そのシードに対応する日付、または `null` |

### Keeping a stream / 乱数列を保存する

| Export / エクスポート | What it is / 内容 |
| --- | --- |
| `SAVE_FORMAT` | 1 |
| `type StreamPosition` | `{ seed, draws }` |
| `type SavedStream` | the object `toJSON` writes / `toJSON` が書き出すオブジェクト |
| `type CountedRandom` | a `Random` with `seed`, `draws` and `position()` / `seed`、`draws`、`position()` を持つ `Random` |
| `counted(seed, draws?)` | a stream that counts its draws / 乱数を引いた回数を数える乱数列 |
| `randomAt(seed, draws?)` | a stream that starts so many draws in / 指定した回数だけ引いた位置から始まる乱数列 |
| `stateAt(seed, draws?)` | the generator's state at that position / 指定した位置での生成器の状態 |
| `savedStream(position)` | the position as the object `toJSON` writes / 位置を `toJSON` が書き出す形のオブジェクトにしたもの |
| `toJSON(position)`, `fromJSON(text)` | JSON, and back, or `null` / JSON に書き出し、読み込む。読み込めない場合は `null` |
| `toText(position)`, `fromText(text)` | one line of text, and back, or `null` / テキスト1行に書き出し、読み込む。読み込めない場合は `null` |
| `toCSV(position, count)` | the next `count` draws as CSV / 次の `count` 回分の抽選結果を CSV にしたもの |
| `CSV_COLUMNS`, `MAX_CSV_ROWS` | the CSV's columns, and the most rows at once / CSV の列と、一度に出力できる最大の行数 |

### Words and the command line / 表示文とコマンドライン

| Export / エクスポート | What it is / 内容 |
| --- | --- |
| `STRINGS` | every string in English, Japanese and French: `STRINGS.fr.pageSeed` / 英語、日本語、フランス語のすべての表示文。例は `STRINGS.fr.pageSeed` |
| `type TaneStrings`, `type Language` | the table's shape; `"en"`, `"ja"` or `"fr"` / 表示文の表の形と、`"en"`、`"ja"`、`"fr"` のいずれかを表す型 |
| `fillIn(template, values)` | fills a string's `{braces}` / 文字列内の `{braces}` に値を入れる |
| `languageOf(tag)` | `"ja"` for a tag that starts `ja`, `"fr"` for one that starts `fr`, `"en"` otherwise / `ja` で始まるタグなら `"ja"`、`fr` で始まるタグなら `"fr"`、それ以外なら `"en"` |
| `runCli(args, surroundings?)` | the command line as a pure function / コマンドラインを純粋関数として実行する |
| `cliLanguage(flag, env, locale?)` | the language the command line would speak / コマンドラインが使う言語 |
| `type CliSurroundings`, `type CliResult` | what it is run in, and what it comes to / コマンドラインを実行する環境と、その実行結果 |
| `CLI_MAX_COUNT` | 10000 |
| `VERSION` | this package's version / このパッケージのバージョン |

### React (`@johnmorrisdotca/tane/react`)

| Export / エクスポート | What it is / 内容 |
| --- | --- |
| `useDailySeed(timeZone?)` | `{ day, seed }` for today, changing at midnight on its own / 今日の `{ day, seed }`。午前0時に自動で切り替わる |
| `useSeeded(seed, make)` | what `make(random)` made from a fresh stream, made again only when the seed changes / 新しい乱数列から `make(random)` で作った値。シードが変わったときだけ作り直す |
| `type DailySeed` | `{ day, seed }` |
