---
title: 乱数列と抽選
section: explanation
description: 乱数列と抽選、名前を付けた部分、シードブロック、日付、位置の保存を扱います。
---

## 乱数列

```ts
import { fork, hashSeed, mulberry32, seedFrom, step } from "@johnmorrisdotca/tane";

const random = mulberry32(42);
random();                     // 0.6011037519201636
random();                     // 0.44829055899754167

hashSeed("room-7");           // 948657874: any text as a seed
seedFrom("42");               // 42: digits are the number itself
seedFrom("table");            // 115308040: anything else is hashed

const first = step(42);       // one draw as a pure function
first.value;                  // 0.6011037519201636, the same as mulberry32(42)()
first.state;                  // 1831565855: keep it, and step(first.state) is the next draw

const side = fork(random);    // a stream of its own, for one draw from `random`
```

`mulberry32(seed)` はシードを符号なし32ビット整数として読み取るので、どの整数でも使えます。2³² + 1 は 1 と同じシードです。`seededRandom` は同じ関数につけた、よりわかりやすい名前です。

## 抽選

どの抽選関数も最初に乱数列を受け取るので、`Math.random` も渡せます。

| 関数 | 戻り値 | 抽選回数 |
| --- | --- | --- |
| `below(random, n)` | 0以上 `n` 未満の整数 | 1 |
| `int(random, min, max)` | `min` 以上 `max` 以下の整数 | 1 |
| `float(random, min, max)` | `min` 以上 `max` 未満の数 | 1 |
| `chance(random, p)` | 確率 `p` で `true` | 1 |
| `pick(random, items)` | 項目1つ | 1 |
| `shuffle(random, array)` | その場でシャッフルした元の配列（Fisher–Yates 法） | length − 1 |
| `shuffled(random, items)` | シャッフルしたコピー | length − 1 |
| `sample(random, items, count)` | 重複しない `count` 個の項目を引いた順に並べたもの | `count` |
| `distinctBelow(random, count, limit)` | `limit` 未満の重複しない整数を `count` 個。重複したら引き直します | 場合による |
| `weightedIndex(random, weights)` | 重みに比例した確率で選んだインデックス | 1回。重みの合計が0なら0回 |
| `weightedPick(random, items, weights)` | そのインデックスの項目 | 同じ |
| `normal(random, mean = 0, spread = 1)` | 正規分布に従う数（Box–Muller 法） | 2 |

`below`、`int`、`pick`、`weightedPick` では、範囲やリストが空の場合、`NaN` や `undefined` を返さずに `RangeError` を投げます。

```ts
import { below, chance, float, mulberry32 } from "@johnmorrisdotca/tane";

below(mulberry32(42), 10);      // 6
float(mulberry32(42), 0, 10);   // 6.011037519201636
chance(mulberry32(42), 0.5);    // false: the draw was 0.601…
```

## 互いに影響しない部分

```ts
import { deriveSeed } from "@johnmorrisdotca/tane";

deriveSeed(42, "deck");        // 3104557420
deriveSeed(42, "dice");        // 217474656
deriveSeed(42, "round", 3);    // round 3's seed: labels are read in order
```

ゲームの部分ごとに乱数列を分ければ、ダイスを何回振ってもカードの並びは変わりません。ラベルには文字列か整数を使えます。数値の 3 と文字列の "3" は別の部分になります。

## やり取りできるシード

```ts
import { checkBlocks, drawSeed, freshSeed, inBlock, isSeed, mulberry32, SEED_MOST } from "@johnmorrisdotca/tane";

SEED_MOST;                          // 2147483647: the largest seed, 2³¹ − 1
isSeed(Number("20260930"));         // true: a whole number from 1 to SEED_MOST
isSeed(Number("abc"));              // false

const DAILY = { from: 1_000_000_000, size: 100_000_000 };
freshSeed({ reserved: [DAILY] });   // a new seed, never one a day is played at
drawSeed(mulberry32(42));           // 1290860478: the same, from a stream of your own
inBlock(1_020_261_003, DAILY);      // true
checkBlocks([DAILY]);               // the blocks sorted; throws if two overlap
```

`drawSeed` は1回の抽選を使って、予約したブロックを飛ばし、残りのシードから選びます。抽選をやり直す必要はありません。Tane の乱数列では、1回の抽選の結果は2³²通りです。これが残りのシードの数で割り切れないときは、一部のシードがほかより少し選ばれやすくなります。たとえば、既定の範囲から100,000,000個を除外すると、約10個に1個のシードが、ほかのシードの1.5倍の確率で選ばれます。

| オプション | 意味 | 既定値 |
| --- | --- | --- |
| `most` | 抽選で選べる最大のシード | `SEED_MOST` |
| `reserved` | 抽選から除外するブロック。互いに重なってはいけません | なし |

## 今日のシード

```ts
import { addDays, dailySeed, dayKey, dayOfSeed, daySeed, daysBetween, isDayKey, nextDayStart } from "@johnmorrisdotca/tane";

const at = new Date("2026-10-01T03:30:00Z");
dayKey(at);                                  // "2026-10-01"
dailySeed(at);                               // 20261001
dailySeed(at, "America/Toronto");            // 20260930: still the evening before there
nextDayStart(at, "America/Toronto");         // 2026-10-01T04:00:00.000Z: when that seed changes

isDayKey("2026-02-30");                      // false: not a real date
addDays("2026-02-27", 3);                    // "2026-03-02"
daysBetween("2026-01-01", "2026-12-31");     // 364

const DAILY = { from: 1_000_000_000, size: 100_000_000 };
daySeed("2026-10-03", DAILY);                // 1020261003: a day's seed inside a block kept for it
dayOfSeed(1_020_261_003, DAILY);             // "2026-10-03", or null for a seed that names no day
```

日付は `YYYY-MM-DD` で表します。タイムゾーンを指定しない場合は UTC なので、日替わりパズルは世界共通になります。その地域の午前0時に切り替えるには、IANA タイムゾーンを指定してください。現地時刻に24時間を足すのではなく、暦に沿って日数を数えるので、夏時間で1時間増減する日も1日として扱います。

## 書き出しと読み込み

乱数列の位置は、シードと、そこから乱数を引いた回数です。保存に必要なのはこの2つだけで、3つの形式で書き出せます。

```ts
import { counted, fromJSON, fromText, randomAt, shuffled, toCSV, toJSON, toText } from "@johnmorrisdotca/tane";

const random = counted(42);
shuffled(random, [1, 2, 3, 4, 5]);           // four draws
const kept = random.position();              // { seed: 42, draws: 4 }

toText(kept);                                // "tane:1:42:4": one line to paste
fromText("tane:1:42:4");                     // { seed: 42, draws: 4 }

toJSON(kept);                                // the JSON below
fromJSON(toJSON(kept));                      // { seed: 42, draws: 4 }

randomAt(kept.seed, kept.draws)();           // 0.17481389874592423: the fifth number, in one step
toCSV({ seed: 42, draws: 0 }, 2);            // the CSV below
```

```json
{
  "format": 1,
  "generator": "tane 1.4.2",
  "algorithm": "mulberry32",
  "seed": 42,
  "draws": 4,
  "state": 3031295998
}
```

```text
draw,value,state
1,0.6011037519201636,1831565855
2,0.44829055899754167,3663131668
```

| JSON のフィールド | 内容 |
| --- | --- |
| `format` | 1。古い形式の読み込み処理で新しい形式を正しく読めなくなる場合に限り増えます |
| `generator` | 何が書き出したかを人が確認するための情報 |
| `algorithm` | `"mulberry32"` |
| `seed` | 符号なし32ビット整数のシード |
| `draws` | 乱数を引いた回数 |
| `state` | 検証に使う、その位置での生成器の状態 |

**読み込んだ値は検証します。** `fromJSON` と `fromText` は位置か `null` を返します。シードと抽選回数は範囲内の整数で、状態はその2つから求まる値と一致する必要があります。より新しい形式は、推測で読み込まずに拒否します。CSV は RFC 4180 に沿って改行に CRLF を使います。表計算用の書き出し形式で、読み込みには対応していません。
