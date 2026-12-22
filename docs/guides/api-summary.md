---
title: API summary / API の概要
section: explanation
description: Look up the exports available from each entry point. / 各エントリーポイントのエクスポートを確認できます。
---

## API

The optional browser entry `@johnmorrisdotca/tane/element` adds `TanePicker`, `definePicker`, `parsePickerItems` and `TANE_EMBED_OPTION_KEYS`, with the types `TanePickerMode`, `TanePickDetail` and `TanePickerOptions`. `@johnmorrisdotca/tane/element/define` registers the custom tag and reexports the element entry.

Every export, by module. All of it comes from `@johnmorrisdotca/tane`, except
the two hooks.

### Stream calls / 乱数列の関数

| Export | What it is |
| --- | --- |
| `type Random` | `() => number`: a number in [0, 1), like `Math.random` |
| `type Step` | `{ value, state }`: one draw and the state after it |
| `mulberry32(seed)` | a seeded stream |
| `seededRandom(seed)` | the same function, under a plainer name |
| `step(state)` | one draw as a pure function: `{ value, state }` |
| `hashSeed(text)` | an unsigned 32-bit seed from any text |
| `deriveSeed(seed, ...labels)` | the seed of a labelled part |
| `fork(random)` | a new stream split off another, for one draw |

### Draw calls / 抽選の関数

`below`, `int`, `float`, `chance`, `pick`, `shuffle`, `shuffled`, `sample`,
`distinctBelow`, `weightedIndex`, `weightedPick`, `normal`: see
[Draws](#draws).

### Seeds / シード

| Export | What it is |
| --- | --- |
| `SEED_MOST` | 2147483647, the largest seed that travels |
| `type SeedBlock` | `{ from, size }`: seeds from `from` up to, not including, `from + size` |
| `type DrawSeedOptions` | `{ most?, reserved? }` |
| `isSeed(value, most?)` | whether a value read from outside is a whole number from 1 to `most` |
| `seedFrom(input)` | a seed from a number, its digits, or any text |
| `inBlock(seed, block)` | whether a seed falls inside a block |
| `checkBlocks(blocks, most?)` | the blocks sorted and checked; throws on a fault |
| `drawSeed(random, options?)` | a seed drawn from a stream, skipping reserved blocks: one draw |
| `freshSeed(options?)` | the same, from `Math.random` |

### Days / 日付

| Export | What it is |
| --- | --- |
| `type DayKey` | a date written `YYYY-MM-DD` |
| `dayKey(at, timeZone?)` | the day a moment falls on |
| `dailySeed(at, timeZone?)` | that day as a number |
| `isDayKey(text)` | whether a text is a real date written that way |
| `addDays(day, by)` | the day so many days on, or back |
| `daysBetween(from, to)` | how many days `to` is after `from` |
| `nextDayStart(at, timeZone?)` | the moment the day next turns |
| `daySeed(day, block)` | a day's seed inside a block kept for it |
| `dayOfSeed(seed, block)` | the day such a seed names, or `null` |

### Keeping a stream / 乱数列を保存する

| Export | What it is |
| --- | --- |
| `SAVE_FORMAT` | 1 |
| `type StreamPosition` | `{ seed, draws }` |
| `type SavedStream` | the object `toJSON` writes |
| `type CountedRandom` | a `Random` with `seed`, `draws` and `position()` |
| `counted(seed, draws?)` | a stream that counts its draws |
| `randomAt(seed, draws?)` | a stream that starts so many draws in |
| `stateAt(seed, draws?)` | the generator's state at that position |
| `savedStream(position)` | the position as the object `toJSON` writes |
| `toJSON(position)`, `fromJSON(text)` | JSON, and back, or `null` |
| `toText(position)`, `fromText(text)` | one line of text, and back, or `null` |
| `toCSV(position, count)` | the next `count` draws as CSV |
| `CSV_COLUMNS`, `MAX_CSV_ROWS` | the CSV's columns, and the most rows at once |

### Words and the command line / 表示文とコマンドライン

| Export | What it is |
| --- | --- |
| `STRINGS` | every string in English, Japanese and French: `STRINGS.fr.pageSeed` |
| `type TaneStrings`, `type Language` | the table's shape; `"en"`, `"ja"` or `"fr"` |
| `fillIn(template, values)` | fills a string's `{braces}` |
| `languageOf(tag)` | `"ja"` for a tag that starts `ja`, `"en"` otherwise |
| `runCli(args, surroundings?)` | the command line as a pure function |
| `cliLanguage(flag, env, locale?)` | the language the command line would speak |
| `type CliSurroundings`, `type CliResult` | what it is run in, and what it comes to |
| `CLI_MAX_COUNT` | 10000 |
| `VERSION` | this package's version |

### React (`@johnmorrisdotca/tane/react`)

| Export | What it is |
| --- | --- |
| `useDailySeed(timeZone?)` | `{ day, seed }` for today, changing at midnight on its own |
| `useSeeded(seed, make)` | what `make(random)` made from a fresh stream, made again only when the seed changes |
| `type DailySeed` | `{ day, seed }` |
