import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

/** The project guide's Architecture tree names every source file, and nothing that is not one, so it cannot fall behind the code. */
describe("the project guide's Architecture", () => {
  it("names exactly the files under src/", () => {
    const guide = readFileSync("docs/guides/project-details.md", "utf8");
    const section = guide.slice(guide.indexOf("## Architecture"));
    const tree = section.slice(section.indexOf("```text"), section.indexOf("```", section.indexOf("```text") + 7));
    const named = [...tree.matchAll(/[├└]── ([\w.-]+\.(?:ts|tsx|js|mjs))\b/g)].map((match) => match[1]).sort();
    const files = readdirSync("src", { recursive: true })
      .filter((path) => /\.(ts|tsx|js|mjs)$/.test(path) && !/\.(test|fixture)\./.test(path))
      .map((path) => path.split(/[\\/]/).at(-1))
      .sort();
    expect(named).toEqual(files);
  });
});

it("keeps TypeScript checking on and requires descriptions for expected errors", () => {
  for (const path of readdirSync("src", { recursive: true }).filter((file) => /\.tsx?$/.test(file))) {
    const source = readFileSync(`src/${path}`, "utf8");
    const directives = source.matchAll(/^\s*(?:\/\/|\/\*|\*)\s*@ts-(nocheck|expect-error)\b([^\r\n]*)/gm);
    for (const [, directive, comment] of directives) {
      expect(directive, path).toBe("expect-error");
      const explanation = comment
        .replace(/\*\/\s*$/, "")
        .trim()
        .replace(/^:\s*/, "");
      expect(explanation.length, path).toBeGreaterThanOrEqual(3);
    }
  }
});
