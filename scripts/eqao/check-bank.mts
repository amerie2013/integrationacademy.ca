// Checks every EQAO template many times: options, answers, LaTeX, stray values,
// solutions, and the blueprint / no-repeat rules of the simulated test.
//   node scripts/eqao/check-bank.mts [drawsPerTemplate] [--samples out.html]
// Runs on plain Node by transpiling lib/ into a temp folder.
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { dirname, join } from "path";
import { fileURLToPath, pathToFileURL } from "url";
import ts from "typescript";
import katex from "katex";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const N = Number(process.argv[2]) || 200;
const dir = mkdtempSync(join(tmpdir(), "eqao-"));
mkdirSync(join(dir, "eqaoBank"));
writeFileSync(join(dir, "package.json"), '{"type":"module"}');
const files = ["eqao.ts", "eqaoGen.ts", "eqaoFigures.ts", ...readdirSync(join(root, "lib/eqaoBank")).map((f) => "eqaoBank/" + f)];
for (const f of files) {
  const js = ts.transpileModule(readFileSync(join(root, "lib", f), "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  writeFileSync(join(dir, f.replace(/\.ts$/, ".js")), js.replace(/(from ")(\.[^"]+)"/g, '$1$2.js"'));
}
const G = await import(pathToFileURL(join(dir, "eqaoGen.js")).href);

const problems = new Map<string, string>();
const flag = (id: string, msg: string) => { const k = id + " | " + msg.split(":")[0].slice(0, 60); if (!problems.has(k)) problems.set(k, msg); }; // one example per template and kind of problem
const texOk = new Set<string>();
function text(id: string, s: string, where: string) {
  if (typeof s !== "string") return flag(id, `${where} is not text`);
  if (/undefined|NaN|Infinity|\[object/.test(s)) flag(id, `${where}: ${s}`);
  if (/\d\.\d{7,}/.test(s)) flag(id, `${where} long decimal: ${s}`);
  const noCode = s.replace(/```[\s\S]*?```/g, "");
  if ((noCode.match(/\$/g) ?? []).length % 2) flag(id, `${where} unbalanced $: ${s}`);
  if (/(^|[^\d.\\])1[xyaf](?![a-z])/.test(noCode) && /\$[^$]*(^|[^\d.\\])1[xya](?![a-z])[^$]*\$/.test(noCode)) flag(id, `${where} coefficient 1: ${s}`);
  if (/\+ -|\+ 0(?![.\d])|- -|--/.test(noCode.replace(/\+\(-/g, ""))) flag(id, `${where} sign style: ${s}`);
  for (const m of noCode.match(/\$[^$]+\$/g) ?? []) {
    if (texOk.has(m)) continue;
    try { katex.renderToString(m.slice(1, -1).replace(/¤/g, "\\$"), { throwOnError: true, strict: false }); texOk.add(m); } catch (e: any) { flag(id, `${where} KaTeX: ${m} ${e.message}`); }
  }
}

const samples: any[] = [];
const ids = new Set<string>();
for (const t of G.TEMPLATES) {
  if (ids.has(t.id)) flag(t.id, "duplicate template id");
  ids.add(t.id);
  const distinct = new Set<string>();
  for (let i = 0; i < N; i++) {
    let q: any;
    try { q = G.make(t); } catch (e: any) { flag(t.id, "throws " + e.message); break; }
    distinct.add(q.prompt + JSON.stringify(q.choices ?? "") + (q.figure?.svg ?? ""));
    text(t.id, q.prompt, "prompt");
    if (!q.feedback) flag(t.id, "no solution"); else text(t.id, q.feedback, "solution");
    if (q.figure && /undefined|NaN|Infinity/.test(q.figure.svg)) flag(t.id, "bad figure");
    if (q.kind === "multiple_choice" || q.kind === "multiple_select") {
      const c = q.choices.map((x: any) => x.text), a = [q.answer].flat();
      c.forEach((x: string) => text(t.id, x, "choice"));
      if (c.length < 4 || new Set(c).size !== c.length) flag(t.id, "options not 4 distinct: " + c.join(" | "));
      if (!a.length || a.some((x: string) => !q.choices.find((y: any) => y.id === x))) flag(t.id, "answer missing");
      if (q.kind === "multiple_select" && a.length !== 2 && /TWO/.test(q.prompt)) flag(t.id, "not two answers");
    } else if (q.kind === "numeric") {
      if (!Number.isFinite(q.answer)) flag(t.id, "answer " + q.answer);
      if (q.answer < 0 && !/Solve|value of|slope|intercept|number line|Evaluate/i.test(q.prompt)) flag(t.id, "negative answer " + q.answer);
      if (String(q.answer).length > 9) flag(t.id, "long answer " + q.answer);
      const dec = (String(q.answer).split(".")[1] ?? "").length;
      if (dec > 2 && !q.tolerance) flag(t.id, "unrounded answer " + q.answer);
    } else if (q.kind === "matching") {
      const lists = q.choices.options ?? [q.choices.right];
      lists.flat().forEach((x: string) => text(t.id, x, "option"));
      for (const l of lists) if (new Set(l).size !== l.length || l.length < 2) flag(t.id, "bad option list " + l.join(" | "));
      q.answer.forEach((a: number, j: number) => { if (!(a >= 0 && a < (q.choices.options ? lists[j] : lists[0]).length)) flag(t.id, "answer index"); });
      if (q.choices.left && new Set(q.answer).size !== q.answer.length) flag(t.id, "two items share one tile");
      if (q.choices.options && q.choices.stem.match(/\{\d\}/g).length !== lists.length) flag(t.id, "slots ≠ lists");
    }
    if (i === 0) samples.push(q);
  }
  if (distinct.size < Math.min(3, N) && !["d_scatter"].includes(t.id)) flag(t.id, `only ${distinct.size} versions`);
}

// blueprint and repeats over whole simulated tests
const want: Record<string, number> = { number: 10, algebra: 18, data: 8, geometry_measurement: 8, financial_literacy: 6 };
function exam(kind: "standard" | "challenge", seen: any) {
  const used = new Set<string>(), qs: any[] = [];
  for (let s = 0; s < 2; s++) for (const st of [1, 2]) qs.push(...G.generateStage(st, kind === "challenge" ? "challenge" : st === 1 ? "medium" : "higher", used, seen));
  return qs;
}
const overlap: Record<string, number[]> = {};
for (const kind of ["standard", "challenge"] as const) {
  overlap[kind] = [0, 0];
  for (let k = 0; k < 30; k++) {
    const seen = new Map(), a = exam(kind, seen);
    G.markSeen(seen, a.map((q) => q.templateId));
    const b = exam(kind, seen), A = new Set(a.map((q) => q.templateId));
    G.markSeen(seen, b.map((q) => q.templateId));
    for (const e of [a, b]) {
      if (e.length !== 54) flag("exam", "length " + e.length);
      if (new Set(e.map((q) => q.templateId)).size !== e.length) flag("exam", "repeat inside one test");
      for (const s in want) { const n = e.filter((q) => q.strand === s && !q.field).length; if (n !== want[s]) flag("exam", `${s} ${n}`); }
    }
    overlap[kind][0] += b.filter((q) => A.has(q.templateId)).length / 30;
    overlap[kind][1] += a.filter((q) => q.difficulty === "hard").length / 30;
  }
}

const S = Object.keys(want), D = ["easy", "medium", "hard"];
console.log(`templates: ${G.TEMPLATES.length}`);
for (const s of S) console.log("  " + s.padEnd(22) + D.map((d) => `${d} ${G.templateCount(s, d)}`).join("   "));
for (const k in overlap) console.log(`${k} test: ${overlap[k][1].toFixed(1)} hard of 54; question types repeated in a second test: ${overlap[k][0].toFixed(1)}`);
const out = process.argv.indexOf("--samples");
if (out > 0) writeFileSync(process.argv[out + 1], JSON.stringify(samples, null, 1));
rmSync(dir, { recursive: true, force: true });
console.log(problems.size ? `\n${problems.size} PROBLEMS` : `\nOK — ${N} draws per template`);
for (const [k, m] of [...problems].slice(0, 80)) console.log(` ✗ ${k.split(" | ")[0]} — ${m.slice(0, 220)}`);
process.exit(problems.size ? 1 : 0);
