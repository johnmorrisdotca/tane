/** Reading the command line: which words are options, which are their values and which are items. */

import { fillIn, type TaneStrings } from "./strings.ts";

/** The most numbers one run prints.
 *
 * @example
 * ```ts
 * import { CLI_MAX_COUNT } from "@johnmorrisdotca/tane";
 * console.log(CLI_MAX_COUNT);
 * ```
 */
export const CLI_MAX_COUNT = 10_000;

// Maps, so that a word such as `constructor` is an item and not a name the table happens to have.
const FLAGS_WITH_VALUES = new Map<string, string>(
  Object.entries({
    "-s": "seed",
    "--seed": "seed",
    "-n": "count",
    "--count": "count",
    "--skip": "skip",
    "--int": "int",
    "--sample": "sample",
    "--derive": "derive",
    "--zone": "zone",
    "--at": "at",
    "--lang": "lang",
  }),
);
const FLAGS = new Map<string, string>(
  Object.entries({
    "--shuffle": "shuffle",
    "--pick": "pick",
    "--today": "today",
    "-j": "json",
    "--json": "json",
    "--csv": "csv",
    "--stdin": "stdin",
    "--no-color": "noColour",
    "--no-colour": "noColour",
    "-h": "help",
    "--help": "help",
    "-v": "version",
    "--version": "version",
  }),
);

type Asked = {
  values: Record<string, string>;
  labels: string[];
  flags: Set<string>;
  items: string[];
  wrong: { message: "cliUnknown" | "cliNeeds"; part: string } | null;
};

/** The arguments sorted into options and items. */
export function sortArguments(args: readonly string[]): Asked {
  const asked: Asked = { values: {}, labels: [], flags: new Set(), items: [], wrong: null };
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i] as string;
    const [name, inline] =
      arg.startsWith("--") && arg.includes("=")
        ? [arg.slice(0, arg.indexOf("=")), arg.slice(arg.indexOf("=") + 1)]
        : [arg, undefined];
    if (arg === "--") {
      asked.items.push(...args.slice(i + 1));
      break;
    }
    const key = FLAGS_WITH_VALUES.get(name);
    const flag = inline === undefined ? FLAGS.get(name) : undefined;
    if (key !== undefined) {
      const value = inline ?? args[++i];
      if (value === undefined) {
        asked.wrong ??= { message: "cliNeeds", part: name };
        break;
      }
      if (key === "derive") asked.labels.push(value);
      else asked.values[key] = value;
    } else if (flag !== undefined) asked.flags.add(flag);
    // The first wrong option is the one reported; the rest are still read, so that the report comes in the language asked for.
    else if (arg.startsWith("-") && arg !== "-" && !/^-\d/.test(arg))
      asked.wrong ??= { message: "cliUnknown", part: arg };
    else asked.items.push(arg);
  }
  return asked;
}

/** The number a word writes in digits, when it is from `least` to `most`; null otherwise. */
const wholeNumber = (text: string | undefined, least: number, most: number): number | null =>
  text !== undefined && /^\d{1,16}$/.test(text) && Number(text) >= least && Number(text) <= most ? Number(text) : null;

type Request = {
  job: "--int" | "--shuffle" | "--pick" | "--sample" | null;
  /** How many of `--seed`, `--today` and `--at` were given: none or one. */
  sources: number;
  count: number | null;
  skip: number;
  range: [number, number] | null;
  take: number;
};

/** What the options ask for, or what to say when they ask for two things at once or for something out of range. */
export function readRequest({ values, flags }: Asked, t: TaneStrings): Request | string {
  const clash = (a: string, b: string) => fillIn(t.cliOneJob, { a, b });
  const jobs = [
    values.int !== undefined ? ("--int" as const) : null,
    flags.has("shuffle") ? ("--shuffle" as const) : null,
    flags.has("pick") ? ("--pick" as const) : null,
    values.sample !== undefined ? ("--sample" as const) : null,
  ].filter((job) => job !== null);
  if (jobs.length > 1) return clash(jobs[0] as string, jobs[1] as string);
  const sources = [
    values.seed !== undefined ? "--seed" : null,
    flags.has("today") ? "--today" : null,
    values.at !== undefined ? "--at" : null,
  ].filter((source) => source !== null);
  if (sources.length > 1) return clash(sources[0] as string, sources[1] as string);
  if (values.at !== undefined && values.skip !== undefined) return clash("--at", "--skip");
  if (values.zone !== undefined && sources.length > 0 && !flags.has("today"))
    return clash(sources[0] as string, "--zone");

  let count: number | null = null;
  if (values.count !== undefined) {
    count = wholeNumber(values.count, 1, CLI_MAX_COUNT);
    if (count === null) return fillIn(t.cliCountBad, { most: CLI_MAX_COUNT });
  }
  let skip = 0;
  if (values.skip !== undefined) {
    const read = wholeNumber(values.skip, 0, Number.MAX_SAFE_INTEGER);
    if (read === null) return t.cliSkipBad;
    skip = read;
  }
  let range: [number, number] | null = null;
  if (values.int !== undefined) {
    const read = /^(-?\d{1,15})\.\.(-?\d{1,15})$/.exec(values.int);
    if (read === null || Number(read[1]) > Number(read[2])) return t.cliIntBad;
    range = [Number(read[1]), Number(read[2])];
  }
  let take = 0;
  if (values.sample !== undefined) {
    const read = wholeNumber(values.sample, 1, CLI_MAX_COUNT);
    if (read === null) return t.cliSampleBad;
    take = read;
  }
  return { job: jobs[0] ?? null, sources: sources.length, count, skip, range, take };
}
