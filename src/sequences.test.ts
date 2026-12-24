import { describe, expect, it } from "vitest";

import { dailySeed, daySeed } from "./daily.ts";
import {
  below,
  chance,
  distinctBelow,
  float,
  int,
  normal,
  pick,
  sample,
  shuffled,
  weightedIndex,
  weightedPick,
} from "./draws.ts";
import { deriveSeed, fork, hashSeed, mulberry32, type Random, step } from "./random.ts";
import { toCSV } from "./save.ts";
import { drawSeed, seedFrom } from "./seeds.ts";

// Recorded sequences: games keep seeds and expect the same results for them in every version. Each entry is one
// fingerprint of many results, so a change to any single number, for any of these seeds, shows here.

const SEEDS = [
  0,
  1,
  2,
  42,
  20260930,
  2 ** 31 - 1,
  2 ** 31,
  2 ** 32 - 1,
  2 ** 32,
  2 ** 32 + 1,
  2 ** 53 - 1,
  2 ** 53 + 2,
  -1,
  -1.5,
  1.5,
  Number.NaN,
  Number.POSITIVE_INFINITY,
];
const TEXTS = [
  "",
  " ",
  "a",
  "table",
  "room-7",
  "42",
  " 0042 ",
  "4294967295",
  "4294967296",
  "-1",
  "種",
  "🎲",
  "x".repeat(100_000),
];
const RANGES: [number, number][] = [
  [0, 0],
  [1, 6],
  [-3, 3],
  [0, 9],
  [0, 1000],
  [0, 3 * 2 ** 30 - 1],
  [1, 2 ** 31 - 1],
  [-(2 ** 40), 2 ** 40],
  [-(2 ** 53 - 1), 2 ** 53 - 1],
];
const LENGTHS = [0, 1, 2, 3, 7, 10, 52, 225];
const DRAWS = 200;

const items = (length: number) => Array.from({ length }, (_, i) => i);
const many = <T>(make: () => T, count = DRAWS) => Array.from({ length: count }, make);
const perSeed = (draw: (random: Random) => unknown) => SEEDS.map((seed) => draw(mulberry32(seed)));
const fingerprint = (value: unknown) => hashSeed(JSON.stringify(value));

describe("recorded sequences", () => {
  it("has not moved a number", () => {
    const recorded = {
      mulberry32: perSeed((r) => many(r)),
      step: SEEDS.map((seed) => step(seed)),
      seedFrom: TEXTS.map((text) => [seedFrom(text), hashSeed(text)]),
      deriveSeed: SEEDS.map((seed) => [deriveSeed(seed), deriveSeed(seed, "deck"), deriveSeed(seed, "round", 3)]),
      fork: perSeed((r) => [many(fork(r), 20), r()]),
      below: perSeed((r) => [1, 2, 6, 10, 1000, 3 * 2 ** 30, 2 ** 53 - 1].map((n) => many(() => below(r, n), 20))),
      int: perSeed((r) => RANGES.map(([min, max]) => many(() => int(r, min, max), 50))),
      float: perSeed((r) => many(() => float(r, -10, 10), 20)),
      chance: perSeed((r) => many(() => chance(r, 0.3))),
      pick: perSeed((r) => [1, 3, 10].map((length) => many(() => pick(r, items(length)), 20))),
      shuffled: perSeed((r) => LENGTHS.map((length) => shuffled(r, items(length)))),
      sample: perSeed((r) => LENGTHS.map((length) => [sample(r, items(length), 3), sample(r, items(length), length)])),
      distinctBelow: perSeed((r) => [
        distinctBelow(r, 5, 10),
        distinctBelow(r, 10, 10),
        distinctBelow(r, 4, 225),
        distinctBelow(r, 100, 81),
        distinctBelow(r, 300, 1000),
        distinctBelow(r, 2.5, 10),
        distinctBelow(r, 3, 2.5),
      ]),
      weightedIndex: perSeed((r) => [
        many(() => weightedIndex(r, [1, 2, 3, 4]), 100),
        many(() => weightedIndex(r, [0.1, 0.2, 0.3, 0]), 100),
        weightedIndex(r, [0, 0]),
        weightedIndex(r, []),
      ]),
      weightedPick: perSeed((r) => many(() => weightedPick(r, ["a", "b", "c"], [5, 1, 1]), 50)),
      drawSeed: perSeed((r) => [
        many(() => drawSeed(r), 20),
        many(() => drawSeed(r, { most: 10, reserved: [{ from: 3, size: 2 }] }), 20),
        many(() => drawSeed(r, { reserved: [{ from: 1_000_000_000, size: 100_000_000 }] }), 20),
      ]),
      toCSV: SEEDS.filter(Number.isSafeInteger).map((seed) => toCSV({ seed, draws: 5 }, 20)),
      daily: [dailySeed(new Date("2026-10-01T03:30:00Z")), daySeed("2026-10-01", { from: 0, size: 100_000_000 })],
    };
    expect(
      Object.fromEntries(Object.entries(recorded).map(([name, value]) => [name, fingerprint(value)])),
    ).toMatchInlineSnapshot(`
      {
        "below": 2698937036,
        "chance": 2719811551,
        "daily": 2951570405,
        "deriveSeed": 2565522628,
        "distinctBelow": 1946075649,
        "drawSeed": 3778266082,
        "float": 2110992752,
        "fork": 64268131,
        "int": 2145038133,
        "mulberry32": 3709963948,
        "pick": 1364523526,
        "sample": 1484402994,
        "seedFrom": 3808500755,
        "shuffled": 84443389,
        "step": 4002477772,
        "toCSV": 1540534102,
        "weightedIndex": 2530513559,
        "weightedPick": 1633974058,
      }
    `);
    // normal() goes through the platform's ln and cos, whose last digit may differ, so it is held to eight places.
    expect(fingerprint(perSeed((r) => many(() => normal(r, 10, 2).toFixed(8), 50)))).toMatchInlineSnapshot(`175853965`);
  });
});
