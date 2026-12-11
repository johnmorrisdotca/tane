# Agents: tane

- **Ports.** Only 8875 to 8899 (this repo's block): 8875 demo and dev server, 8876 browser tests, 8877 pictures, 8878 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
