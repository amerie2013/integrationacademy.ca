// MFM2P upgrade: merges the live course as it was (base.json, 2026-12-25) with the additions in u1..u7.mjs and
// writes the finished course to out/en.json (lessons, worksheets, assignments, bank). Nothing is uploaded here.
//   node scripts/mfm2p/build.mjs            check.mjs, ws.mjs and publish.mjs read out/en.json
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { fitSvg } from "../mcf3m/fit.mjs";
import { EX, parts9, body9, problems } from "./ex.mjs";
const D = new URL("./", import.meta.url);
const base = JSON.parse(readFileSync(new URL("base.json", D), "utf8"));
const U = {}; for (const n of [1, 2, 3, 4, 5, 6, 7]) if (existsSync(new URL(`u${n}.mjs`, D))) Object.assign(U, (await import(`./u${n}.mjs`)).U);
const bad = problems.map((x) => "ex/: " + x); const fail = (m) => bad.push(m);
const htmlMath = (s) => s.replace(/\$([^$]+)\$/g, (_, m) => `\\(${m}\\)`).replace(/<(?=[^a-z/])/g, "&lt;");
const wrap = (svg, cap) => { const f = fitSvg(svg), w = f.match(/\swidth="([\d.]+)"/)[1]; return `<div class="fig" style="text-align:center;margin:14px 0;">${f.replace(` width="${w}"`, ` width="${w}" style="display:block;margin:0 auto;max-width:100%;height:auto;"`)}${cap ? `<div style="font-size:13.5px;color:#475569;margin-top:4px;">${htmlMath(cap)}</div>` : ""}</div>`; };
// old text wrote \\$60, which students saw with the backslash; the bank shows money in words (a bare $ would start math)
const undollar = (h) => h.split(/(\\\([\s\S]*?\\\)|data="[^"]*")/).map((p, i) => i % 2 ? p : p.replace(/\\\$/g, "$")).join("");
const PROMPT = { "Three pens + 2 erasers \\$13; 1 pen + 2 erasers \\$7. Pen costs \\$___.": "Three pens and $2$ erasers cost $13$ dollars; $1$ pen and $2$ erasers cost $7$ dollars. How many dollars does a pen cost?",
  "A box of $25$ dimes and nickels is worth \\$1.85. Find the number of dimes.": "A box of $25$ dimes and nickels is worth $1.85$ dollars. Find the number of dimes.",
  "Coffee \\$3, muffin \\$2 from '3c+2m=13, c+2m=7'. Coffee = \\$___.": "In dollars, coffees cost $c$ and muffins cost $m$: $3c+2m=13$ and $c+2m=7$. How many dollars does a coffee cost?",
  "Adult \\$10, child \\$6, $200$ tickets, \\$1640. One equation is $a+c=200$; the other is:": "Adult tickets cost $10$ dollars and child tickets $6$ dollars. In all, $200$ tickets sell for $1640$ dollars. One equation is $a+c=200$; the other is:",
  "A box of $20$ dimes and quarters is worth \\$3.65. Number of quarters:": "A box of $20$ dimes and quarters is worth $3.65$ dollars. Number of quarters:",
  "Adult \\$10, child \\$6, $200$ tickets, \\$1640. Find the number of adults.": "Adult tickets cost $10$ dollars and child tickets $6$ dollars. In all, $200$ tickets sell for $1640$ dollars. Find the number of adult tickets." };
const out = { course: base.course, lessons: [], worksheets: [], assignments: [], bank: [] };
for (const l of base.lessons.sort((a, b) => a.position - b.position)) {
  const code = l.title.split(" ")[0], u = U[code]; if (!u) continue;
  const blocks = structuredClone(l.blocks);
  // ---- lesson: figures at the end of a notes section, explorers between notes and examples, a figure in each example
  const bi = blocks.findIndex((b) => b.type === "html" && b.html.includes("🔵 Examples")); let h = blocks[bi].html;
  const cut = h.lastIndexOf("<h2", h.indexOf("🔵 Examples")); let notes = h.slice(0, cut), rest = h.slice(cut);
  const secs = notes.split(/(?=<h2)/); // [intro, section 1, …]
  const bySec = {}; for (const [n, svg, cap] of u.see) (bySec[n] ??= []).push(wrap(svg, cap));
  // when the notes are in an earlier block (2.1, 2.3) sections are numbered inside the block that holds the examples
  for (const [n, f] of Object.entries(bySec)) { if (secs[n] === undefined) { fail(`${code}: no notes section ${n} (${secs.length - 1})`); continue; } secs[n] = secs[n].trimEnd() + "\n  " + f.join("\n  ") + "\n  "; }
  notes = secs.join("");
  let k = 0; const seen = new Set();
  rest = rest.replace(/<div class="example-box"[\s\S]*?(?=<div class="example-box"|<h2)/g, (m) => { k++; if (!u.ex?.[k]) { if (!/<iframe|<svg/.test(m)) fail(`${code}: example ${k} has no figure`); return m; } seen.add(k); const [svg, cap] = u.ex[k]; const f = wrap(svg, cap), i = m.indexOf('<div class="solution">'); return i < 0 ? (fail(`${code}: ex ${k} no solution`), m) : m.slice(0, i) + f + "\n    " + m.slice(i); });
  for (const n of Object.keys(u.ex ?? {})) if (!seen.has(+n)) fail(`${code}: no example ${n}`);
  const xb = u.w.flatMap(([widget, props, tip], i) => [{ id: `m2p${code.replace(".", "")}t${i}`, type: "html", html: `<div class="lecture-box"><h2>🎛️ Explore it${u.w.length > 1 ? ` (${i + 1})` : ""}</h2><p>${htmlMath(tip)}</p></div>` }, { id: `m2p${code.replace(".", "")}w${i}`, type: "widget", widget, props }]);
  blocks.splice(bi, 1, { ...blocks[bi], html: notes.trimEnd() + "\n</div>" }, ...xb, { id: `m2p${code.replace(".", "")}e`, type: "html", html: `<div class="lecture-box">\n  ${rest}` });
  out.lessons.push({ id: l.id, title: l.title, blocks: blocks.map((b) => b.type === "html" ? { ...b, html: undollar(b.html).replace('x="66.25" y="-5.149999999999977"', 'x="205" y="88"').replace(/<svg[\s\S]*?<\/svg>/g, fitSvg) } : b) });
  // ---- worksheet
  const w = base.worksheets.find((x) => x.code === code), c = structuredClone(w.content);
  const fx = (f, i) => { if (typeof f === "string" && /^ex\d$/.test(f)) return u.ex?.[f[2]]?.[0] ?? (fail(`${code}: ws example ${i} -> ${f}`), null); return f; };
  c.examples = c.examples.map((e, i) => { const f = fx(u.wx?.[i + 1], i + 1); if (!f && !/\\plot|\\rtri|\\gtri|tikz/.test(e.body)) fail(`${code}: worksheet example ${i + 1} has no figure`); const { q, plot } = parts9(e.body), full = { ...e, body: body9(q, plot, EX[code][i], "en"), q, plot }; return f ? { ...full, fig: fitSvg(f) } : full; });
  c.figs = u.see.map(([, svg, cap]) => ({ svg: fitSvg(svg), cap }));
  c.hardExamples = u.wh.map(([t, q, steps, ans, svg]) => ({ t, q, steps, ans, ...(svg ? { fig: fitSvg(svg) } : {}) }));
  c.hardQuestions = u.wq.map(([ask, ans, sp, svg]) => ({ ask, ans, ws: `${sp}cm`, ...(svg ? { fig: fitSvg(svg) } : {}) }));
  if (u.wh.length !== 2 || u.wq.length !== 5) fail(`${code}: worksheet hard part needs 2 + 5`);
  if (![...u.wh.map((x) => x[4])].every(Boolean)) fail(`${code}: a worksheet hard example has no figure`);
  out.worksheets.push({ id: w.id, code, title: w.title, content: c });
  // ---- assignment: existing 10 questions + Hard Level 11–12
  const a = base.assignments.find((x) => x.title.startsWith(`Assignment ${code} `)), figs = {};
  const last = Math.max(...[...a.description.matchAll(/^(\d+)\./gm)].map((m) => +m[1]));
  if (u.as.length !== 2) fail(`${code}: assignment needs 2 hard questions`);
  const lines = a.description.trimEnd().split("\n"); lines.push("Hard Level");
  u.as.forEach(([q, svg, cap], i) => { figs[`h${i + 1}`] = fitSvg(svg); lines.push(`${last + 1 + i}. ${q} [[h${i + 1}|${cap}]]`); });
  out.assignments.push({ id: a.id, title: a.title, lines, figs });
  // ---- bank: hard rows rewritten in place, figures added to some easy/medium rows
  const rows = base.bank.filter((b) => b.topic === l.title), hard = rows.filter((r) => r.difficulty === "hard").sort((p, q) => p.created_at.localeCompare(q.created_at) || p.id.localeCompare(q.id));
  if (u.bk.length !== 20 || hard.length !== 20) fail(`${code}: hard bank ${u.bk.length} for ${hard.length} rows`);
  if (u.bk.filter((q) => q.fig).length < 4) fail(`${code}: hard bank has ${u.bk.filter((q) => q.fig).length} figures`);
  u.bk.forEach((q, i) => out.bank.push({ id: hard[i].id, topic: l.title, difficulty: "hard", kind: q.kind, prompt: q.prompt, choices: q.choices ?? null, answer: q.answer, tolerance: q.tolerance ?? null, feedback: q.feedback, fig: q.fig ? fitSvg(q.fig) : null, isNew: true }));
  const used = new Set(); let nf = 0;
  for (const r of rows.filter((r) => r.difficulty !== "hard")) {
    const m = (u.ef ?? []).findIndex(([p]) => r.prompt.replace(/\s+/g, "").startsWith(p.replace(/\s+/g, ""))); if (m >= 0) { used.add(m); nf++; }
    out.bank.push({ id: r.id, topic: l.title, difficulty: r.difficulty, kind: r.kind, prompt: PROMPT[r.prompt] ?? r.prompt, choices: r.choices, answer: r.answer, tolerance: r.tolerance, feedback: r.feedback, fig: m >= 0 ? fitSvg(u.ef[m][1]) : null, isNew: false });
  }
  (u.ef ?? []).forEach(([p], i) => { if (!used.has(i)) fail(`${code}: no easy/medium question starts with "${p}"`); });
  console.log(`${code}: lesson svg ${(JSON.stringify(out.lessons.at(-1).blocks).match(/<svg/g) || []).length}, explorers ${u.w.length}, bank figures ${u.bk.filter((q) => q.fig).length} hard + ${nf} easy/medium`);
}
mkdirSync(new URL("out/", D), { recursive: true });
writeFileSync(new URL("out/en.json", D), JSON.stringify(out));
console.log(bad.length ? `\n${bad.length} PROBLEM(S)\n` + bad.join("\n") : "\nBUILD OK"); process.exitCode = bad.length ? 1 : 0;
