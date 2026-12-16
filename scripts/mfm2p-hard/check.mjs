// Check the MFM2P Hard levels: structure, KaTeX, arithmetic in every "a = b" span, answer specs vs final lines,
// and overlap with the topic's own lesson, worksheet (scripts/mfm2p-worksheets/<code>.tex) and bank.
//   node scripts/mfm2p-hard/check.mjs [1 2 …]
import { createRequire } from "module";
import { pathToFileURL, fileURLToPath } from "url";
import { dirname, join } from "path";
import { readFileSync, existsSync } from "fs";
import { createClient } from "@supabase/supabase-js";
import { checkAnswer } from "../../lib/answerCheck.ts";

const DIR = dirname(fileURLToPath(import.meta.url));
const katex = createRequire(import.meta.url)("katex");
const chs = process.argv.slice(2).filter((a) => /^\d$/.test(a)).map(Number);
let bad = 0, eqChecked = 0;
const fail = (m) => { bad++; console.log("  FAIL:", m); };

function evalMath(src) {
  let s = src.replace(/\\(?:,|;|:|!|quad|qquad)|\\ /g, "").replace(/\\left|\\right/g, "").replace(/−/g, "-").replace(/(\d+(?:\.\d+)?)\s*\\%/g, "($1/100)").replace(/\\(?:text|mathrm)\{\s*\}/g, "").replace(/\\\$/g, "");
  if (/\\(approx|ne|neq|le|ge|lt|gt|text|sqrt|pi|ldots|dots|infty|in|mathbb|circ|angle|overline|subset|Rightarrow|to|pm|sin|cos|tan)|[<>≈≠≤≥:]/.test(s)) return NaN;
  s = s.replace(/(\d+)\s*\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, "($1+$2/$3)");
  for (let i = 0; i < 12; i++) s = s.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))");
  s = s.replace(/\\times|\\cdot/g, "*").replace(/\\div/g, "/");
  s = s.replace(/\^\{([^{}]*)\}/g, "**($1)").replace(/\^(-?\d+)/g, "**($1)");
  s = s.replace(/(^|[^\d)\w.])-(\d+(?:\.\d+)?)\*\*/g, "$1(-1)*($2)**");
  s = s.replace(/(\d|\))\s*\(/g, "$1*(").replace(/\)\s*(\d)/g, ")*$1");
  s = s.replace(/(\d)\s+(\d)/g, "$1$2");
  if (/[a-zA-Z\\{}_&|]/.test(s)) return NaN;
  try { const v = Function(`"use strict"; return (${s});`)(); return typeof v === "number" && Number.isFinite(v) ? v : NaN; } catch { return NaN; }
}
function checkEqualities(label, span) {
  if (!span.includes("=")) return;
  const stmts = span.split(/,(?![^()]*\))|\\Rightarrow|\\quad|\\text\{ and \}|\\\\/);
  if (stmts.length > 1) { stmts.forEach((st) => checkEqualities(label, st)); return; }
  const parts = span.split(/(?<![<>!])=(?!=)/).map((p) => p.trim().replace(/^&|&$/g, ""));
  if (parts.length < 2) return;
  const vals = parts.map((p) => evalMath(p.replace(/[,.;]+$/, "")));
  const ok = vals.filter((v) => !Number.isNaN(v));
  if (ok.length < 2) return;
  eqChecked++;
  if (ok.some((v) => Math.abs(v - ok[0]) > 1e-6 * Math.max(1, Math.abs(ok[0])))) fail(`${label}: "${span.slice(0, 90)}" -> ${vals.join(" | ")}`);
}
const RE = /\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g;
const spans = (s) => [...String(s).matchAll(RE)].map((m) => (m[1] ?? m[2] ?? "").trim());
const norm = (s) => s.replace(/\\[dt]frac/g, "\\frac").replace(/\\left|\\right|\\,|\\\$|\s+/g, "").replace(/−/g, "-");
function mathCheck(label, s) {
  for (const body of spans(s)) {
    try { katex.renderToString(body, { throwOnError: true, strict: "ignore" }); } catch (e) { fail(`${label} katex: ${body.slice(0, 70)} -> ${e.message.slice(0, 70)}`); }
    checkEqualities(label, body);
  }
}

// other material for this topic, to keep the Hard level's numbers original
const env = {};
for (const line of readFileSync(join(DIR, "..", "..", ".env.local"), "utf8").split("\n")) { const m = line.match(/^([A-Z0-9_]+)=(.*)$/); if (m) env[m[1]] = m[2].trim(); }
const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const cid = (await db.from("courses").select("id").eq("code", "MFM2P").single()).data.id;
const { data: lessons } = await db.from("lessons").select("id, title, blocks").eq("course_id", cid);
const { data: bank } = await db.from("bank_questions").select("lesson_id, prompt").eq("course_id", cid);
const isHard = (b) => (b.type === "html" && /🔴 Hard level/.test(b.html)) || (b.type === "widget" && b.props?.title === "Hard-level practice");
const dollar = (t) => [...String(t).matchAll(/\$([^$]+)\$/g)].map((m) => m[1]);

const { hard } = await import(pathToFileURL(join(DIR, "lib.mjs")).href);
for (const ch of chs.length ? chs : [1, 2, 3, 4, 5, 6, 7]) {
  const file = join(DIR, `ch${ch}.mjs`);
  if (!existsSync(file)) { console.log(`(ch${ch}.mjs not written yet)`); continue; }
  const { H } = await import(pathToFileURL(file).href);
  for (const [code, [items, qs]] of Object.entries(H)) {
    const l = lessons.find((x) => x.title.startsWith(code + " "));
    console.log(`${code} ${l ? l.title.slice(code.length + 1) : "!! NO LESSON"}`);
    if (!l) { bad++; continue; }
    let blocks;
    try { blocks = hard(items, qs); } catch (e) { fail(e.message); continue; }
    const html = blocks[0].html, prac = blocks[1].props.questions;
    if ((html.match(/<svg/g) || []).length < 1) fail("no figure in the challenges");
    if (/\bNaN\b|\bundefined\b|\$\{/.test(html)) fail("text contains NaN / undefined / ${");
    mathCheck("challenges", html);
    for (const [i, qq] of prac.entries()) {
      const L = `Q${i + 1}`;
      for (const s of [qq.prompt, qq.hint, qq.final, ...qq.solution, ...(qq.answer.options ?? [])]) mathCheck(L, s);
      const a = qq.answer;
      if (a.kind === "number") {
        const fv = evalMath(spans(qq.final)[0] ?? qq.final);
        if (!Number.isNaN(fv)) { eqChecked++; if (Math.abs(fv - a.value) > 1e-6 * Math.max(1, Math.abs(a.value))) fail(`${L}: spec ${a.value} but final shows ${fv}`); }
        let typed = String(+a.value.toFixed(10));
        if (a.form === "fraction" && !Number.isInteger(a.value)) { const d = Array.from({ length: 2000 }, (_, k) => k + 1).find((k) => Math.abs(a.value * k - Math.round(a.value * k)) < 1e-9); if (d) typed = `${Math.round(a.value * d)}/${d}`; }
        if (!checkAnswer(a, typed)) fail(`${L}: checker rejects its own value ${typed}`);
      } else if (a.kind === "choice") {
        if (!(a.correct >= 0 && a.correct < a.options.length) || new Set(a.options).size !== a.options.length) fail(`${L}: bad choice spec`);
      } else if (a.kind === "expr") {
        if (!checkAnswer(a, a.value)) fail(`${L}: expression spec rejects itself (${a.value})`);
        const fin = spans(qq.final)[0];
        if (fin && !checkAnswer({ ...a, simplified: false, factored: false }, fin.replace(/^[a-zA-Z]\s*=\s*/, "").replace(/\\left|\\right/g, "").replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)"))) fail(`${L}: final ${fin} is not equivalent to ${a.value}`);
      }
    }
    // overlap
    const mine = new Set([...spans(html), ...prac.flatMap((qq) => spans(qq.prompt))].map(norm).filter((s) => { const core = s.replace(/\^(\{[^}]*\}|\\?\w+)/g, ""); return s.length > 5 && /\d/.test(core) && core.length > 4; }));
    const lessonHtml = (l.blocks || []).filter((b) => b.type === "html" && !isHard(b)).map((b) => b.html).join(" ");
    const ws = existsSync(`scripts/mfm2p-worksheets/${code}.tex`) ? readFileSync(`scripts/mfm2p-worksheets/${code}.tex`, "utf8") : "";
    const others = { lesson: new Set(spans(lessonHtml).map(norm)), worksheet: new Set(dollar(ws).map(norm)), bank: new Set((bank || []).filter((b) => b.lesson_id === l.id).flatMap((b) => [...dollar(b.prompt), ...spans(b.prompt)]).map(norm)) };
    for (const [k, set] of Object.entries(others)) { const hit = [...mine].filter((s) => set.has(s)); if (hit.length) fail(`shares with ${k}: ${hit.join("  ")}`); }
  }
}
console.log(`\narithmetic equalities verified: ${eqChecked}`);
console.log(bad ? `${bad} PROBLEM(S)` : "ALL CHECKS PASSED");
process.exitCode = bad ? 1 : 0;
