// MAP4C upgrade: merges the live course as it was (base.json, 2026-12-26) with the additions in u1..u4.mjs and
// writes the finished course to out/en.json (lessons, worksheets, assignments, bank). Nothing is uploaded here.
//   node scripts/map4c/build.mjs            check.mjs, ws.mjs and publish.mjs read out/en.json
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { fitSvg } from "../mcf3m/fit.mjs";
import { EX, parts9, body9, problems } from "./ex.mjs";
const D = new URL("./", import.meta.url);
const base = JSON.parse(readFileSync(new URL("base.json", D), "utf8"));
const U = {}; for (const f of ["u1", "u1b", "u2", "u2b", "u3", "u3b", "u4", "u4b"]) if (existsSync(new URL(f + ".mjs", D))) Object.assign(U, Object.values(await import(`./${f}.mjs`))[0]);
const bad = problems.map((x) => "ex/: " + x); const fail = (m) => bad.push(m);
const htmlMath = (s) => s.replace(/\$([^$]+)\$/g, (_, m) => `\\(${m}\\)`).replace(/<(?=[^a-z/])/g, "&lt;");
const wrap = (svg, cap) => { const f = fitSvg(svg), w = f.match(/\swidth="([\d.]+)"/)[1]; return `<div class="fig" style="text-align:center;margin:14px 0;">${f.replace(` width="${w}"`, ` width="${w}" style="display:block;margin:0 auto;max-width:100%;height:auto;"`)}${cap ? `<div style="font-size:13.5px;color:#475569;margin-top:4px;">${htmlMath(cap)}</div>` : ""}</div>`; };
// old text wrote \\$60, which students saw with the backslash; the bank shows money in words (a bare $ would start math)
const undollar = (h) => h.split(/(\\\([\s\S]*?\\\)|data="[^"]*")/).map((p, i) => i % 2 ? p : p.replace(/\\\$/g, "$")).join("");
// lesson hard level (same blocks as the other courses): 2 worked challenges with folded solutions + 3 checked questions
const CH = 'style="border:1.5px solid #fecdd3;background:#fff1f2;border-radius:12px;padding:12px 16px;margin:14px 0;"';
const ans = (a) => typeof a === "number" ? { kind: "number", value: a } : a.frac ? { kind: "number", value: a.frac[0] / a.frac[1], form: "fraction" } : a.choice ? { kind: "choice", options: a.choice.map(htmlMath), correct: a.correct } : { kind: "number", value: a.v, tol: a.tol };
const hardL = (id, [items, qs]) => [{ id: id + "h", type: "html", html: `<div class="lecture-box"><h2>🔴 Hard level</h2>\n  <p>These go beyond the examples: several steps, an unfamiliar setting, or a reason you have to explain. Try each one before you open the solution.</p>\n  ${items.map(([t, q, st, c, f], i) => `<div class="challenge-box" ${CH}><h3>Challenge ${i + 1}: ${t}</h3><p>${htmlMath(q)}</p>${f ? wrap(f, "") : ""}<details><summary><strong>Show solution</strong></summary><div class="solution">${st.map((x, k) => `<div class="step"><strong>Step ${k + 1}:</strong> ${htmlMath(x)}</div>`).join("")}<em>Conclusion: ${htmlMath(c)} ✓</em></div></details></div>`).join("\n")}\n</div>` },
  { id: id + "p", type: "widget", widget: "practice", props: { title: "Hard-level practice", questions: qs.map(([label, prompt, a, hint, solution, final]) => ({ label, prompt: htmlMath(prompt), answer: ans(a), hint, solution: solution.map(htmlMath), final: htmlMath(final) })) } }];
// corrections to the old text (wrong or loose values found while checking)
const FIX = [["3^{1.46}\\approx5.00", "3^{1.46}\\approx4.97,\\ 3^{1.47}\\approx5.03"], ["60+\\tfrac12\\pi(3)^2=60+14.14=74.14", "60+\\tfrac12\\pi(3)^2\\approx60+14.14=74.14"], ["(6,2)=5", "(6,2):\\ 5"]];
const fixT = (h) => FIX.reduce((t, [a, b]) => t.replace(a, b), h);
const out = { course: base.course, lessons: [], worksheets: [], assignments: [], bank: [] };
for (const l of base.lessons.sort((a, b) => a.position - b.position)) {
  const code = l.title.split(" ")[0], u = U[code]; if (!u) continue;
  const blocks = structuredClone(l.blocks).map((b) => b.html ? { ...b, html: fixT(b.html).replace(/\\\(([\s\S]*?)\\\)/g, (m) => m.replace(/<(?![/a-z]+>)/g, "&lt;")) } : b);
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
  const xb = u.w.flatMap(([widget, props, tip], i) => [{ id: `m4c${code.replace(".", "")}t${i}`, type: "html", html: `<div class="lecture-box"><h2>🎛️ Explore it${u.w.length > 1 ? ` (${i + 1})` : ""}</h2><p>${htmlMath(tip)}</p></div>` }, { id: `m4c${code.replace(".", "")}w${i}`, type: "widget", widget, props }]);
  blocks.splice(bi, 1, { ...blocks[bi], html: notes.trimEnd() + "\n</div>" }, ...xb, { id: `m4c${code.replace(".", "")}e`, type: "html", html: `<div class="lecture-box">\n  ${rest}` });
  if (u.hd?.[0].length !== 2 || u.hd[1].length !== 3) fail(`${code}: lesson hard level needs 2 + 3`); else blocks.push(...hardL(`m4c${code.replace(".", "")}`, u.hd));
  out.lessons.push({ id: l.id, title: l.title, blocks: blocks.map((b) => b.type === "html" ? { ...b, html: undollar(b.html).replace(/<svg[\s\S]*?<\/svg>/g, fitSvg) } : b) });
  // ---- worksheet
  const w = base.worksheets.find((x) => x.code === code), c = structuredClone(w.content);
  const fx = (f, i) => { if (typeof f === "string" && /^ex\d$/.test(f)) return u.ex?.[f[2]]?.[0] ?? (fail(`${code}: ws example ${i} -> ${f}`), null); return f; };
  c.examples = c.examples.map((e, i) => { const f = fx(u.wx?.[i + 1], i + 1); if (!f && !/\\plot|\\rtri|\\gtri|tikz/.test(e.body)) fail(`${code}: worksheet example ${i + 1} has no figure`); const { q, plot } = parts9(e.body), full = { ...e, body: EX[code]?.[i] ? body9(q, plot, EX[code][i], "en") : (fail(`${code}: ex ${i + 1} no full solution`), e.body), q, plot }; return f ? { ...full, fig: fitSvg(f) } : full; });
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
    out.bank.push({ id: r.id, topic: l.title, difficulty: r.difficulty, kind: r.kind, prompt: r.prompt, choices: r.choices, answer: r.answer, tolerance: r.tolerance, feedback: r.feedback, fig: m >= 0 ? fitSvg(u.ef[m][1]) : null, isNew: false });
  }
  (u.ef ?? []).forEach(([p], i) => { if (!used.has(i)) fail(`${code}: no easy/medium question starts with "${p}"`); });
  console.log(`${code}: lesson svg ${(JSON.stringify(out.lessons.at(-1).blocks).match(/<svg/g) || []).length}, explorers ${u.w.length}, bank figures ${u.bk.filter((q) => q.fig).length} hard + ${nf} easy/medium`);
}
mkdirSync(new URL("out/", D), { recursive: true });
writeFileSync(new URL("out/en.json", D), JSON.stringify(out));
console.log(bad.length ? `\n${bad.length} PROBLEM(S)\n` + bad.join("\n") : "\nBUILD OK"); process.exitCode = bad.length ? 1 : 0;
