// node test/run.js
Object.assign(globalThis,
  require("../snippets/find-invoice-date.js"),
  require("../snippets/find-invoice-number.js"),
  require("../snippets/clean-file-name.js"),
  require("../snippets/score-match.js"));
const { CASES } = require("./cases.js");

let failed = 0;
for (const [name, fn, expected] of CASES) {
  let actual;
  try { actual = fn(); } catch (e) { actual = "threw " + e.message; }
  const ok = actual === expected;
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : `\n     expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`}`);
}
console.log(`\n${CASES.length - failed}/${CASES.length} passed`);
process.exit(failed ? 1 : 0);
