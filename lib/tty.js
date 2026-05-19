// Minimal color helper. Falls back to plain text if stdout isn't a TTY
// (so output stays clean in CI, file redirects, and piped contexts).
const isTTY = process.stdout.isTTY && process.env.NO_COLOR !== "1";

const wrap = (open, close) => (s) =>
  isTTY ? `\x1b[${open}m${s}\x1b[${close}m` : String(s);

export const c = {
  bold: wrap(1, 22),
  dim: wrap(2, 22),
  red: wrap(31, 39),
  green: wrap(32, 39),
  yellow: wrap(33, 39),
  cyan: wrap(36, 39),
  accent: wrap(38, 39), // generic, terminal-defined
};
