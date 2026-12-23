// Typeset formulas: reads [[display, tex], ...] as JSON on standard input, writes the HTML of each as a JSON list.
import katex from "katex";
import { readFileSync } from "node:fs";
const bad = [];
const out = JSON.parse(readFileSync(0, "utf8")).map(([display, tex]) => {
  try {
    return katex.renderToString(tex, { displayMode: display, throwOnError: true, output: "html", strict: false });
  } catch (e) {
    bad.push(`${tex}\n    ${e.message}`);
    return "";
  }
});
if (bad.length) {
  console.error("These formulas do not typeset:\n  " + bad.join("\n  "));
  process.exit(1);
}
process.stdout.write(JSON.stringify(out));
