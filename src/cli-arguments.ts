/** Reading the command line: which words are options, which are their values and which are items. */

const FLAGS_WITH_VALUES: Record<string, string> = {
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
};
const FLAGS: Record<string, string> = {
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
};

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
    if (Object.hasOwn(FLAGS_WITH_VALUES, name)) {
      const value = inline ?? args[++i];
      if (value === undefined) {
        asked.wrong ??= { message: "cliNeeds", part: name };
        break;
      }
      const key = FLAGS_WITH_VALUES[name] as string;
      if (key === "derive") asked.labels.push(value);
      else asked.values[key] = value;
    } else if (Object.hasOwn(FLAGS, name) && inline === undefined) asked.flags.add(FLAGS[name] as string);
    // The first wrong option is the one reported; the rest are still read, so that the report comes in the language asked for.
    else if (arg.startsWith("-") && arg !== "-" && !/^-\d/.test(arg))
      asked.wrong ??= { message: "cliUnknown", part: arg };
    else asked.items.push(arg);
  }
  return asked;
}

/** The number a word writes in digits, when it is from `least` to `most`; null otherwise. */
export const wholeNumber = (text: string | undefined, least: number, most: number): number | null =>
  text !== undefined && /^\d{1,16}$/.test(text) && Number(text) >= least && Number(text) <= most ? Number(text) : null;
