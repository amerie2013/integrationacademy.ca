// MCF3M-FR — builds the French chapter sources from the English ones (scripts/mcf3m/ch<N>) and i18n/fr-ch*.txt.
// Only text is replaced: formulas and code are locked placeholders (see extract.mjs), so the mathematics is identical.
//   node scripts/mcf3m-fr/gen.mjs --check   -> report missing / broken translations only
//   node scripts/mcf3m-fr/gen.mjs           -> write scripts/mcf3m-fr/ch<N>/** (generated files: edit i18n, not them)
import ts from "typescript";
import fs from "fs";
import path from "path";
import { filesOf, literals, EN, FR } from "./extract.mjs";
const I18N = path.join(FR, "i18n");
const read = (re) => fs.readdirSync(I18N).filter((f) => re.test(f)).sort();
const D = new Map();
let bad = 0; const fail = (m) => { bad++; if (bad <= 60) console.log("FAIL", m); };
const marks = (s) => (s.match(/⟦\w+⟧/g) ?? []).sort().join();
const tags = (s) => (s.match(/<\/?[a-z]+/g) ?? []).sort().join();
const AUTO = { and: "et", or: "ou", so: "donc", gives: "donne", with: "avec", for: "pour" };
/** strings made only of formulas and connectors translate themselves */
const auto = (t) => { const w = t.replace(/⟦\w+⟧/g, " ").replace(/\\[a-zA-Z]+/g, " ").match(/[A-Za-zÀ-ÿ]+/g) ?? []; return w.every((x) => AUTO[x]) ? t.replace(/(\\[a-zA-Z]+)|\b(and|or|so|gives|with|for)\b/g, (m, c) => c ?? AUTO[m]) : null; };
const missing = {};
for (let ch = 1; ch <= 8; ch++) {
  const en = new Map(fs.readFileSync(path.join(I18N, `en-ch${ch}.txt`), "utf8").split("\n").filter((l) => /^\d+\|/.test(l)).map((l) => [Number(l.slice(0, l.indexOf("|"))), l.slice(l.indexOf("|") + 1)]));
  const fr = new Map();
  for (const f of read(new RegExp(`^fr-ch${ch}[-.]`))) for (const l of fs.readFileSync(path.join(I18N, f), "utf8").split(/\r?\n/)) { if (!l.trim()) continue; const m = l.match(/^(\d+)\|(.*)$/); if (!m) { fail(`${f}: bad line ${l.slice(0, 50)}`); continue; } if (fr.has(Number(m[1]))) fail(`${f}: ${m[1]} twice`); fr.set(Number(m[1]), m[2]); }
  for (const [i, t] of en) {
    const v = fr.get(i) ?? auto(t);
    if (v == null) { (missing[ch] ??= []).push(i); continue; }
    if (marks(v) !== marks(t)) fail(`ch${ch} ${i}: placeholders ${marks(t)} -> ${marks(v)} :: ${v.slice(0, 90)}`);
    if (tags(v) !== tags(t)) fail(`ch${ch} ${i}: tags differ :: ${v.slice(0, 90)}`);
    if ((v.match(/⏎/g) ?? []).length !== (t.match(/⏎/g) ?? []).length) fail(`ch${ch} ${i}: line breaks differ`);
    // plain-text numbers must survive too (order may change); number words may become digits only on purpose
    const nums = (s) => (s.replace(/⟦\w+⟧/g, "").match(/\d+(?:\.\d+)?/g) ?? []).sort().join(" ");
    if (nums(v) !== nums(t)) fail(`ch${ch} ${i}: numbers ${nums(t)} -> ${nums(v)} :: ${v.slice(0, 90)}`);
    D.set(t.replace(/⏎/g, "\n"), v.replace(/⏎/g, "\n"));
  }
  for (const i of fr.keys()) if (!en.has(i)) fail(`ch${ch}: no English string ${i}`);
}
for (const [c, l] of Object.entries(missing)) console.log(`ch${c}: ${l.length} missing: ${l.slice(0, 30).join(" ")}${l.length > 30 ? " …" : ""}`);
console.log(`${D.size} translated, ${bad} problem(s)`);
if (process.argv.includes("--check") || bad) process.exit(bad ? 1 : 0);

const HOOKS = fs.existsSync(path.join(FR, "hooks.mjs")) ? (await import("./hooks.mjs")) : {};
const only = process.argv.slice(2).filter((a) => /^[1-8]$/.test(a)).map(Number);
let files = 0;
for (const ch of only.length ? only : [1, 2, 3, 4, 5, 6, 7, 8]) {
  if (missing[ch]?.length) { console.log(`ch${ch} skipped (missing strings)`); continue; }
  for (const f of filesOf(ch)) {
    const { src, list } = literals(f);
    let out = src;
    const build = (l) => {
      let v = D.get(l.text.replace(/\r/g, ""));
      if (v == null) throw new Error(`${f}: no translation for ${l.text.slice(0, 80)}`);
      if (l.quote === "`") v = v.replace(/`/g, "\\`"); else v = v.split(l.quote).join("\\" + l.quote);
      v = v.replace(/⟦E(\d+)⟧/g, (_, n) => sub(l, Number(n) - 1)).replace(/⟦(\d+)⟧/g, (_, n) => l.parts[n - 1].replace(/⟦E(\d+)⟧/g, (_, k) => sub(l, Number(k) - 1)));
      // typed word answers: the French word first, the English one still accepted
      const p = l.node.parent, call = ts.isArrayLiteralExpression(p) ? p.parent : p;
      if (l.quote === '"' && ts.isCallExpression(call) && ((call.expression.getText() === "fill" && call.arguments[1] === p) || (call.expression.getText() === "txt" && p === call)) && v !== l.raw) v = `${v}", "${l.raw}`;
      return v;
    };
    // literals nested inside ${...} of a template are rebuilt with their parent
    const kids = (l) => list.filter((k) => k !== l && k.start > l.start && k.end <= l.end);
    const top = (arr) => arr.filter((k) => !arr.some((o) => o !== k && o.start < k.start && o.end >= k.end));
    const splice = (text, base, arr) => top(arr).sort((a, b) => b.start - a.start).reduce((s, k) => s.slice(0, k.start - base) + build(k) + s.slice(k.end - base), text);
    function sub(l, n) {
      const ts0 = l.node.templateSpans[n], a = src.lastIndexOf("${", ts0.expression.getStart()), b = ts0.literal.getStart() + 1;
      return splice(src.slice(a, b), a, kids(l).filter((k) => k.start >= a && k.end <= b));
    }
    out = splice(src, 0, list);
    const rel = path.relative(EN, f).replace(/\\/g, "/");
    if (HOOKS.file) out = HOOKS.file(rel, out);
    const to = path.join(FR, rel);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, `// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/${rel} — modifier i18n/, pas ce fichier.\n` + out);
    files++;
  }
}
console.log(`${files} files written`);
