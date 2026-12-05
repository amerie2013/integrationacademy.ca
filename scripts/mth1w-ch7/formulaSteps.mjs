// "Define everything, then use the whole formula" solution layout for chapter 7 examples.
//   Step 1  Define: every quantity named with its value (rates as decimals, time in years).
//   Step 2  Formula: the whole formula written once, the values substituted all at once, then one
//           simplification per line down to the result (each line keeps "A =" on the left).
//   Step 3+ Answer / interpret, when the question asks for more than the formula gives.
// Every string is valid in both KaTeX (lessons) and LaTeX (worksheets): math uses \( \) and \[ \],
// money signs stay inside math, and % is always written \%.

/** "html" for lessons, "tex" for worksheets. */
export function formulaSteps(kind) {
  const b = (t) => (kind === "tex" ? String.raw`\textbf{${t}}` : `<b>${t}</b>`);
  /** defs: [[symbol, value, note?], ...] → "P = 2000 (principal), r = 3.6% = 0.036, …" */
  const define = (defs, lead = "Define the variables:") =>
    `${b(lead)} ` + defs.map(([s, v, note]) => String.raw`\(${s}=${v}\)` + (note ? ` (${note})` : "")).join(", ") + ".";
  /** lines: the formula first, then each substitution / simplification, e.g. ["A", "P(1+r)^t"], ["A", "2000(1.05)^3"], ["A", "\\approx", "2315.25"] */
  const work = (lead, lines) =>
    `${b(lead)}` + String.raw`\[\begin{aligned}` +
    lines.map(([lhs, rel, rhs]) => (rhs === undefined ? `${lhs}&=${rel}` : `${lhs}&${rel}${rhs}`)).join(String.raw`\\`) +
    String.raw`\end{aligned}\]`;
  const say = (lead, text) => `${b(lead)} ${text}`;
  return { define, work, say, b };
}
