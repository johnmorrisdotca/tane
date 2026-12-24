# Contributing

Thank you for helping. Bug reports, ideas, corrections to the Japanese and pull
requests are all welcome.

This first part is the same in every package of the family. It is the master
text kept in
[johnmorrisdotca/.github](https://github.com/johnmorrisdotca/.github/blob/main/CONTRIBUTING.md),
copied unchanged into `scripts/community/CONTRIBUTING.md`, and a test holds
this file to that copy. What is particular to the package follows it, under
the heading "Particular to" and the package's name.

## Before you start

Open an issue first for anything bigger than a typo, so that we can agree on the
shape before you spend time on it. Taking part follows the
[Code of Conduct](CODE_OF_CONDUCT.md); report a security concern privately, as
[SECURITY.md](SECURITY.md) says.

## Making a change

```sh
pnpm install
pnpm check          # format, lint, types, file sizes and tests: the same as CI
pnpm format         # format the code and apply the safe lint fixes
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry
pnpm site           # build the demo into ./site, as GitHub Pages publishes it
```

The package's own further commands (its browser tests, its command line, its
data scripts) are listed under its own heading below.

## House rules, shared by every package of the family

How the code is written, formatted and checked, and why, is in
[CODE-STYLE.md](CODE-STYLE.md), the same text in every package.

- **No runtime dependencies.** Development dependencies are for tests, builds and
  documentation only.
- **The core is pure.** Every function in it returns new values and never
  changes what it was given.
- **Test what you change.** Tests sit beside the code they test. A rule you
  change has a test that would have caught it.
- **At most 500 lines of code a file** under `src/`, not counting blank lines,
  comments, tests or `*.data.ts` data. A file that reaches it is split by what
  it does, never squeezed.
- **Words a person reads come in English and Japanese.** If you cannot write the
  Japanese, say so in the pull request and someone will.
- **Option values and names are kebab case.**
- **Art and sound are CC0 or public domain only**, checked at the source and
  credited. Data and word lists may be under another licence that lets them be
  shipped, with its notice kept in `NOTICE.md`. No GPL or LGPL code.
- **Needs Node 22 or later.**
- **A README table, example or count that a test holds to the code** changes
  together with the code.
- **The page's header, footer and look, and the family's list in the README, come
  from [`@johnmorrisdotca/kazoku-ui`](https://github.com/johnmorrisdotca/kazoku-ui).**
  No copy is kept here. A change to one of them is made there, and reaches this
  package with its next kazoku-ui version. What is the package's own goes in its
  own stylesheet, `demo/<name>.css`, and its page builder, `scripts/site.mjs`.
- **The list of the family in the README is made, not written.**
  `pnpm family:readme` writes it between its markers.
- **The files the packages still share are the same in every one**:
  `scripts/release-notes.mjs`, the files in `scripts/community/`,
  `CODE-STYLE.md`, `scripts/check-size.mjs`, `src/embed-attributes.ts` where the
  package has an element, and `family.test.js` (in `src/`, or in `test/`). Do not
  edit one here. To change one, change it in every repository at once and record
  the new hash in `family.test.js`.
- **The workflows are the family's too.** `ci.yml` runs `pnpm check`, the demo's
  browser tests and the packed package on Linux, macOS and Windows; `pages.yml`
  is the same text in every package. A package adds jobs of its own after those.

## Pull requests

One change per pull request. Say what changed and how you checked it, and add a
line to `CHANGELOG.md` under **Unreleased**: for a change a user would notice,
and for one to the repository alone.

## Releasing

Maintainers bump the version in `package.json` (and in `src/version.ts`, where
the package has one), move *Unreleased* to the new version in `CHANGELOG.md`,
dated, push, wait for CI and tag `vX.Y.Z`, the same as `package.json`'s version.
The Release workflow (`.github/workflows/release.yml`) checks and builds the
package, attaches the tarball to a GitHub release and publishes it to npm by
trusted publishing, with provenance and no token. A version already on npm is
not published again.

## Particular to Tane

### Reporting a bug

Open an issue with the seed, the calls you made, what you expected and what
you got, and where it ran (browser and version, or Node). A seed and three
lines of code are usually the whole bug report.

### Commands and rules

```sh
pnpm check            # lint, types, build, coverage, tarball and source size
TANE_TEST_PORT=8876 pnpm test:demo  # Playwright interactions, screenshots and axe
pnpm test:cli         # the command line, run as a child process
pnpm test:package     # npm pack, install the tarball, import every entry, run the command
TANE_TEST_PORT=8876 pnpm test:frameworks  # framework examples built from the tarball
pnpm site             # builds the demo into ./site
```

- **Never change a seed's numbers.** People store seeds in links, databases
  and saved games, and expect them to replay. The golden values in
  `src/*.test.ts` and the vectors in `docs/spec.md` pin every generator and
  every draw; a change that moves one is a breaking change and needs a new
  function instead.
- **The specification comes first.** `docs/spec.md` says in words what each
  function computes, and `src/spec.test.js` runs a second implementation
  written from those words. A new function that draws is specified there, with
  vectors; `pnpm docs:make` writes them into the document and into
  `docs/spec-vectors.json`.
- **Say how many draws.** Every function that draws documents how many numbers
  it takes, because a caller's next number depends on it. The README's table
  is checked against the code.
- **Stay small.** No dependencies, no DOM in the package, nothing that is not
  about seeded randomness or days.
- **Examples in the README are run by `src/docs.test.js`.** Change a number in
  one and the other has to follow. The framework examples are the components
  `scripts/check-frameworks.mjs` builds, to the letter.
- **Words go in `src/strings.ts`**, in English and Japanese, then
  `pnpm docs:make` to bring `docs/strings-ja.md` up to date. Japanese is plain
  and polite, and uses the words Japanese programmers use: シード, 乱数,
  シャッフル.
- **Every export gets a doc comment**, and a row in the README's API tables. A
  test fails without either.
- **The demo is tested by tapping it.** `e2e/*.demo.mjs` are Playwright tests
  that open the built demo in Chromium and WebKit, at a phone's width by touch
  and at a desktop's by mouse. After every flow they check that nothing is
  wider than the screen, nothing to tap is under 44px, and the page complained
  of nothing. Axe checks the main views, and Chromium compares screenshots in
  the Linux x64 image used by CI. `pnpm exec playwright install chromium webkit`
  fetches the browsers for local interaction and accessibility checks.

## Documentation site

`pnpm docs:check` checks public examples and guide links. `pnpm docs:site` builds the demo, bilingual reference and local search. Keep summaries, parameters, return/refusal meanings and standalone examples with public exports; browser examples use `ts no-run`. Update paired guides in `docs/guides/` and `docs/guides/ja/`, and mark new Japanese for review before release.
