#!/usr/bin/env node
// The command line: `tane`. All of it is `runCli`, a pure function in the
// package; these lines hand it the real process.
import { readFileSync } from "node:fs";
import process from "node:process";

import { runCli } from "../dist/cli.js";

const args = process.argv.slice(2);
let stdin;
if (args.includes("--stdin")) {
  try {
    stdin = readFileSync(0, "utf8");
  } catch {
    // Nothing was piped in: no lines to read.
    stdin = "";
  }
}
const result = runCli(args, {
  env: process.env,
  stdin,
  colour: process.stdout.isTTY === true,
  locale: Intl.DateTimeFormat().resolvedOptions().locale,
});
// A reader that has had enough (`tane -n 10000 | head -1`) closes the pipe: that is not a fault.
// A shell's pipe gives EPIPE. A pipe that another program opened may give either of the others.
process.stdout.on("error", (error) => {
  if (!["EPIPE", "ENOTCONN", "ECONNRESET"].includes(error.code)) throw error;
});
if (result.out !== "") process.stdout.write(result.out);
if (result.err !== "") process.stderr.write(result.err);
process.exitCode = result.code;
