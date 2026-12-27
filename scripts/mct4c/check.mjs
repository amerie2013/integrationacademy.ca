// node scripts/mct4c/check.mjs [1 2 …] — checks out/en.json: KaTeX, arithmetic in every "a = b" span, solutions substituted back into
// "Solve …" questions, bank specs, duplicate prompts, and overlap between lesson, worksheet, assignment and bank.
import { createRequire } from "module"; import { readFileSync } from "fs";
const katex = createRequire(import.meta.url)("katex");
const fr = process.argv.includes("--fr"), D = JSON.parse(readFileSync(new URL(`out/${fr ? "fr" : "en"}.json`, import.meta.url), "utf8"));
const chs = process.argv.slice(2).filter((a) => /^\d$/.test(a)); const inCh = (c) => !chs.length || chs.includes(c[0]);
let bad = 0, eq = 0, sub = 0; const fail = (m) => { bad++; console.log("FAIL", m); };
export function ev(src, vars = {}) {
  let s = src.replace(/\\(?:,|;|:|!|quad|qquad)|\\ /g, "").replace(/\\left|\\right/g, "").replace(/−/g, "-").replace(/\\pi/g, "(3.141592653589793)").replace(/\^\{\\circ\}|\^\\circ/g, "").replace(/(\d+(?:\.\d+)?)\s*\\%/g, "($1/100)").replace(/\\text\{\s*[a-z]+\s*\}(\^\d)?$/g, "").replace(/\{,\}/g, "");
  s = s.replace(/\\(sin|cos|tan)(\^\{-1\})?\s*(\(([^()]*)\)|(\d+(?:\.\d+)?))/g, (_, f, inv, a, b, c) => inv ? `(Math.a${f}(${b ?? c})*57.29577951308232)` : `(Math.${f}((${b ?? c})/57.29577951308232))`);
  s = s.replace(/(?<![a-zA-Z\\{])e(?=\^|$|\s*[=+*])/g, "(2.718281828459045)");
  for (let i = 0; i < 4; i++) s = s.replace(/\\sqrt\[(\d+)\]\{([^{}]*)\}/g, "(($2)**(1/$1))");
  const ARG = "(\\(2\\.718281828459045\\)(?:\\^(?:\\{[^{}]*\\}|\\d))?|\\([^()]*(?:\\([^()]*\\)[^()]*)*\\)|\\\\[dt]?frac\\{[^{}]*\\}\\{[^{}]*\\}|\\\\[dt]?frac\\d\\d|\\d[\\d.]*(?:\\^(?:\\{[^{}]*\\}|\\d))?|[a-zA-Z](?:\\^(?:\\{[^{}]*\\}|\\d))?)";
  s = s.replace(new RegExp("\\\\log_(?:\\{([^{}]+)\\}|([\\da-z]))\\s*" + ARG, "g"), (_, b, c, x) => `(Math.log(${x})/Math.log(${b ?? c}))`).replace(new RegExp("\\\\log\\s*" + ARG, "g"), "(Math.log($1)/Math.log(10))").replace(new RegExp("\\\\ln\\s*" + ARG, "g"), "(Math.log($1))");
  for (let i = 0; i < 6; i++) s = s.replace(/\\sqrt\{([^{}]*)\}/g, "Math.sqrt($1)").replace(/(^|[^\w.)])(\d+)\s*\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, "$1($2+$3/$4)").replace(/\\[dt]?frac\s*(\d)(\d)/g, "($1/$2)").replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))");
  if (/\\(?!times|cdot|div|sqrt)/.test(s)) return NaN;
  s = s.replace(/\\times|\\cdot/g, "*").replace(/\\div/g, "/").replace(/\^\{([^{}]*)\}/g, "**($1)").replace(/\^(-?\d+)/g, "**($1)").replace(/\^(?=[a-zA-Z(])/g, "**");
  for (const [k, v] of Object.entries(vars)) s = s.replace(new RegExp(`(?<![A-Za-z.])${k}(?![A-Za-z(.])|(?<=[\\d)])${k}(?![A-Za-z.])|(?<![A-Za-z.])${k}(?=\\()`, "g"), `(${v})`);
  s = s.replace(/(^|[(=*/+\-])\s*-\s*(\([^()]*\)|\d+(?:\.\d+)?)\s*\*\*/g, "$1(-1)*$2**");
  s = s.replace(/(\d|\))\s*(?=\(|Math)/g, (m, a) => a + "*").replace(/\)\s*(?=\d)/g, ")*").replace(/a\*(sin|cos|tan)/g, "a$1").replace(/(\d)\s+(?=\d{3}\b)/g, "$1");
  if (/[a-zA-Z\\{}_&|<>≈]/.test(s.replace(/Math\.(sqrt|log|a?sin|a?cos|a?tan)/g, ""))) return NaN;
  try { const v = Function(`"use strict";return (${s});`)(); return Number.isFinite(v) ? v : NaN; } catch { return NaN; }
}
const FALSE_OK = new Set(["\\dfrac{\\log 80}{\\log 8}=\\log 10=1", "\\dfrac{\\log 20}{\\log 3}=\\log\\tfrac{20}{3}"]); // statements meant to be false
const close = (a, b, t = 1e-6) => Math.abs(a - b) <= t * Math.max(1, Math.abs(a), Math.abs(b));
function chain(L, span) {
  for (const st of span.split(/,(?!\d{3})(?![^()]*\))|\\Rightarrow|\\quad|\\to|\\ne|\\text\{[^}]*(?:and|et|or|ou)[^}]*\}/)) {
    if (FALSE_OK.has(st.trim())) continue;
    const parts = st.split(/((?<![<>!])=|\\approx)/); let prev = NaN;
    for (let i = 0; i < parts.length; i += 2) { const v = ev(parts[i].replace(/[,.;]+$/, "")); if (Number.isNaN(v)) { continue; } if (!Number.isNaN(prev)) { eq++; const ap = i && parts.slice(0, i).includes("\\approx"); const dec = (parts[i].match(/\.(\d+)/)?.[1] ?? "").length; if (ap ? Math.abs(v - prev) > Math.max(0.6 * 10 ** -dec, 0.004 * Math.abs(v)) : !close(v, prev)) fail(`${L}: "${st.slice(0, 90)}" ${prev} vs ${v}`); } if (Number.isNaN(prev) || !st.includes("\\approx")) prev = v; else prev = v; }
  }
}
const spansL = (s) => [...String(s).matchAll(/\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g)].map((m) => (m[1] ?? m[2]).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"));
const spansD = (s) => [...String(s ?? "").replace(/\\\$/g, "").matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);
function texts(L, s, kind = "D", arith = true) {
  if (s == null) return; s = String(s);
  if (/>undefined<|"undefined|undefined"|NaN|\[object/.test(s)) fail(`${L}: undefined/NaN in "${s.slice(0, 60)}"`);
  if (kind === "D" && (s.replace(/\\\$/g, "").match(/\$/g) || []).length % 2) fail(`${L}: odd $ in "${s.slice(0, 70)}"`);
  for (const m of kind === "D" ? spansD(s) : spansL(s)) { try { katex.renderToString(m, { throwOnError: true, strict: "ignore" }); } catch (e) { fail(`${L}: KaTeX "${m.slice(0, 60)}" ${e.message.slice(0, 60)}`); } if (arith) chain(L, m); }
}
const eqVal = (L, q, val, tol) => { // substitute the value into the single equation of a "Solve" prompt
  const s = spansD(q).filter((x) => x.includes("=")); if (!s.length) return; const [l, r] = s[0].split("="); const vs = [...new Set(s[0].replace(/\\[a-z]+/gi, "").match(/[a-z]/g) ?? [])]; if (vs.length !== 1) return;
  const a = ev(l.replaceAll("[", "(").replaceAll("]", ")"), { [vs[0]]: val }), b = ev(r, { [vs[0]]: val }); if (Number.isNaN(a) || Number.isNaN(b)) { console.log(`  note ${L}: could not test "${s[0]}"`); return; } sub++; if (!close(a, b) && !(tol && Math.abs(a - b) <= 0.012 * Math.max(Math.abs(b), 10))) fail(`${L}: ${vs[0]}=${val} does not satisfy ${s[0]} (${a} vs ${b})`); };
const norm = (s) => s.replace(/\\[dt]frac/g, "\\frac").replace(/\\left|\\right|\\,|\\ |\s+|[.,]$/g, "").replace(/−/g, "-");
const keyspans = (arr) => new Set(arr.map(norm).filter((s) => s.length > 6 && /\d/.test(s) && /[-+=/^]|frac/.test(s)));
for (const l of D.lessons) {
  const code = l.title.split(" ")[0]; if (!inCh(code)) continue; const nb = bad;
  const isH = (b) => /🔴/.test(b.html ?? "") || b.props?.title === "Hard-level practice" || b.props?.title === "Pratique : niveau difficile";
  for (const b of l.blocks) { if (b.type === "html") { texts(`${code} lesson`, b.html, "L"); const o = (b.html.match(/<div/g) || []).length, c = (b.html.match(/<\/div>/g) || []).length; if (o !== c) fail(`${code}: ${o} <div> vs ${c} </div> in block ${b.id}`); } else if (b.widget === "practice") b.props.questions.forEach((q, i) => [q.prompt, q.hint, q.final, ...q.solution, ...(q.answer.options ?? [])].forEach((s) => texts(`${code} practice ${i + 1}`, s, "L"))); }
  const w = D.worksheets.find((x) => x.code === code).content;
  w.hardExamples.forEach((e, i) => { [e.t, e.q, ...e.steps, e.ans].forEach((s) => texts(`${code} ws hard ex ${i + 1}`, s)); });
  w.hardQuestions.forEach((e, i) => { [e.ask, e.ans].forEach((s) => texts(`${code} ws hard Q${i + 1}`, s)); const v = e.ans.match(/^\$[a-z]=(-?[\d.]+)\$$/); if (/^Solve|^Résous/.test(e.ask) && v) eqVal(`${code} ws Q${i + 1}`, e.ask, +v[1]); });
  const as = D.assignments.find((x) => x.lines && x.title.includes(` ${code} `)); as.lines.forEach((s) => texts(`${code} asg`, s));
  const bk = D.bank.filter((b) => b.topic === l.title), hb = bk.filter((b) => b.difficulty === "hard");
  hb.forEach((q, i) => {
    const L = `${code} bank H${i + 1}`; [q.prompt, q.feedback, ...(Array.isArray(q.choices) ? q.choices.map((c) => c.text) : [])].forEach((s) => texts(L, s));
    if (/\\\$|\*\*/.test(q.prompt + q.feedback)) fail(`${L}: escaped dollar or markdown`);
    if (!q.feedback) fail(`${L}: no feedback`);
    if (q.kind === "multiple_choice" && (new Set(q.choices.map((c) => c.text)).size !== 4 || !q.choices.some((c) => c.id === q.answer))) fail(`${L}: bad choices`);
    if (q.kind === "numeric") { if (!Number.isFinite(q.answer)) fail(`${L}: answer`); if (/^Solve \$|^Résous \$/.test(q.prompt) && !/then find|puis/.test(q.prompt)) eqVal(L, q.prompt, q.answer, q.tolerance);
      if (!fr) { const nums = [...q.feedback.matchAll(/-?\d+(?:\.\d+)?/g)].map((m) => +m[0]); if (!nums.some((n) => Math.abs(n - q.answer) < 1e-9)) console.log(`  note ${L}: answer ${q.answer} not in feedback "${q.feedback.slice(0, 90)}"`); } }
  });
  const pr = bk.map((q) => q.prompt.replace(/\s+/g, "")); const dup = hb.filter((q, i) => pr.filter((p) => p === q.prompt.replace(/\s+/g, "")).length > 1 && !/^Match|^Order|^Which|^Associe|^Quel/.test(q.prompt)); if (dup.length) fail(`${code}: repeated prompt "${dup[0].prompt.slice(0, 60)}"`);
  if (!fr) { // no shared examples between the new material and everything else
    const lesson = keyspans(l.blocks.flatMap((b) => b.html ? spansL(b.html.replace(/<div class="fig"[\s\S]*?<\/div>(<\/div>)?/g, "")) : (b.props?.questions ?? []).flatMap((q) => spansL(q.prompt))));
    const S = { lesson, "old worksheet": keyspans([...w.examples.map((e) => e.body.split("\\soln")[0]), ...w.questions.map((q) => q.ask)].flatMap(spansD)), "ws hard": keyspans([...w.hardExamples.map((e) => e.q), ...w.hardQuestions.map((e) => e.ask)].flatMap(spansD)), asg: keyspans(as.lines.flatMap(spansD)), "bank easy/medium": keyspans(bk.filter((b) => b.difficulty !== "hard").flatMap((q) => spansD(q.prompt))), "bank hard": keyspans(hb.flatMap((q) => spansD(q.prompt))) };
    const common = /^(y=mx\+b|y=kx|y=a\(x-.\)\^2\+k|y=ax\^2.*|[A-Z]+=[^\d]*|[A-Za-z]=(\\pi|2\\pi|2\(|\\frac)[^=]*)$/;
    for (const [a, b] of [["ws hard", "lesson"], ["ws hard", "old worksheet"], ["ws hard", "asg"], ["ws hard", "bank hard"], ["ws hard", "bank easy/medium"], ["bank hard", "lesson"], ["bank hard", "old worksheet"], ["bank hard", "bank easy/medium"], ["bank hard", "asg"]]) { const hit = [...S[a]].filter((s) => S[b].has(s) && !common.test(s)); if (hit.length) console.log(`  shared ${code} ${a} / ${b}: ${hit.join("   ")}`); }
  }
  console.log(`${code} ${bad === nb ? "ok" : `${bad - nb} problem(s)`}`);
}
console.log(`\n${eq} equalities, ${sub} solutions substituted; ${bad ? bad + " PROBLEM(S)" : "ALL CHECKS PASSED"}`); process.exitCode = bad ? 1 : 0;
