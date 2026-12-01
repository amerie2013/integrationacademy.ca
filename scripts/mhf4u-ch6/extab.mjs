// Column tables for MHF4U chapter 6 worked examples, laid out the way students write them by hand:
//   x | y = log₂x  ‖  x + 3 | y + 1
// head = column headings, rows = cell rows, split = how many columns belong to the original function (those headings
// are blue; the image columns after them are violet and set off by a double rule). Cells may hold math.
// mt = HTML for lessons (\( \) math); mtT = LaTeX tabular for worksheets ($ $ math).
const B = "border:1px solid #cbd5e1;padding:4px 12px;text-align:center;";
export const mt = (head, rows, split = head.length) =>
  `<div style="overflow-x:auto;margin:8px 0;"><table style="border-collapse:collapse;background:#fff;">` +
  `<tr>${head.map((h, j) => `<th style="${B}background:${j < split ? "#eff6ff" : "#f5f3ff"};${j === split ? "border-left:3px double #64748b;" : ""}">${h}</th>`).join("")}</tr>` +
  rows.map((r) => `<tr>${r.map((c, j) => `<td style="${B}${j === split ? "border-left:3px double #64748b;" : ""}">${c}</td>`).join("")}</tr>`).join("") +
  `</table></div>`;
export const mtT = (head, rows, split = head.length) => {
  const cols = head.map((_, j) => (j === split ? "||c" : "|c")).join("") + "|";
  return String.raw`\par\smallskip{\small\renewcommand{\arraystretch}{1.5}\begin{tabular}{${cols}}\hline ${head.map((h) => String.raw`\textbf{${h}}`).join(" & ")} \\ \hline\hline ${rows.map((r) => r.join(" & ") + String.raw` \\ \hline`).join(" ")}\end{tabular}}\par\smallskip `;
};
