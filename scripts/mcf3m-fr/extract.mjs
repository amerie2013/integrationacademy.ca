// MCF3M-FR — shared extractor: finds every student-visible string of the English MCF3M sources (scripts/mcf3m) and
// protects formulas (\(..\), \[..\], $..$) and ${...} code as ⟦n⟧, so a translation can never change the mathematics.
//   node scripts/mcf3m-fr/extract.mjs           -> writes i18n/en-ch<N>.txt ("id<TAB>text") and prints sizes
import ts from "typescript";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
export const EN = path.resolve("scripts/mcf3m"), FR = path.resolve("scripts/mcf3m-fr");
export const filesOf = (ch) => {
  const out = [];
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { if (!["out", "backup"].includes(e.name)) walk(p); } else if (/\.mjs$/.test(e.name)) out.push(p); } };
  walk(path.join(EN, `ch${ch}`));
  const rank = (p) => { const b = path.basename(p); const m = b.match(/^(l|w|em|h)\d+_(\d+)/); return m ? [Number(m[2]), "l w em h".split(" ").indexOf(m[1])] : [99, 0]; };
  return out.sort((a, b) => { const x = rank(a), y = rank(b); return x[0] - y[0] || x[1] - y[1] || (a < b ? -1 : 1); });
};
const SKIP_PROPS = new Set(["color", "kind", "code", "widget", "id", "ID", "icon", "side", "anchor", "dash", "fill", "stroke", "curriculumCode", "type", "align", "at", "pos"]);
const COLORS = new Set("violet gray grey amber blue green red teal orange pink purple black white slate emerald rose sky indigo cyan dashed solid middle start end left right above below top bottom easy medium hard true false yes no left right".split(" "));
const MATH = /\\{1,2}\([\s\S]*?\\{1,2}\)|\\{1,2}\[[\s\S]*?\\{1,2}\]|\$[^$]+\$/g;
const TEXTY = /\\(?:text|textbf|mathrm|textit)\{[^{}]*[A-Za-z]{3,}[^{}]*\}/;
/** raw source text of a literal → { text with ⟦n⟧, parts[] } ; exprs are already ⟦En⟧ */
export function protect(raw) {
  const parts = [];
  const text = raw.replace(MATH, (m) => { if (TEXTY.test(m)) return m; parts.push(m); return `⟦${parts.length}⟧`; });
  return { text, parts };
}
const TWO = "is of to in so or if no at by an as be it up on do we my me go".split(" ");
/** a real word: 3+ letters (not a function name or unit) or a common two-letter English word */
const visible = (t) => (t.replace(/⟦\w+⟧/g, " ").replace(/<[^>]*>/g, " ").replace(/&\w+;/g, " ").replace(/\\[a-zA-Z]+/g, " ").match(/(?<![A-Za-z0-9])[A-Za-z]{2,}(?![A-Za-z0-9])/g) ?? []).some((w) => (w.length > 2 && !/^(sin|cos|tan|abc|ABC|DEF|PQR|XYZ|ABD|ACD|BCD|xmin|xmax|CAST|SOH|CAH|TOA|SSS|SAS|ASA|AAS)$/.test(w)) || TWO.includes(w.toLowerCase()));
/** list of { start, end, raw, text, parts, exprs } for one source file (positions are of the literal's inside) */
export function literals(file) {
  const src = fs.readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  const out = [];
  const add = (n, start, end, exprs = []) => {
    let raw = "", pos = start;
    exprs.forEach(([a, b], i) => { raw += src.slice(pos, a) + `⟦E${i + 1}⟧`; pos = b; });
    raw += src.slice(pos, end);
    const { text, parts } = protect(raw);
    if (!visible(text)) return;
    const p = n.parent;
    if (ts.isPropertyAssignment(p) && p.initializer === n && SKIP_PROPS.has(p.name.text)) return;
    if (!/\s/.test(text.trim()) && COLORS.has(text.trim())) return;
    out.push({ start, end, raw, text, parts, exprs: exprs.map(([a, b]) => src.slice(a, b)), quote: src[n.getStart()], node: n });
  };
  const visit = (n) => {
    if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) return;
    if (ts.isElementAccessExpression(n)) { visit(n.expression); return; }
    if (ts.isCallExpression(n) && n.expression.getText() === "widget") { n.arguments.slice(1).forEach(visit); return; }
    if (ts.isBinaryExpression(n) && /^[=!]==?$/.test(n.operatorToken.getText())) return;
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) { if (!(ts.isPropertyAssignment(n.parent) && n.parent.name === n)) add(n, n.getStart() + 1, n.end - 1); return; }
    if (ts.isTemplateExpression(n)) {
      const ex = n.templateSpans.map((s) => [src.lastIndexOf("${", s.expression.getStart()), s.literal.getStart() + 1]);
      add(n, n.getStart() + 1, n.end - 1, ex);
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return { src, list: out };
}
/** unique texts of a chapter in reading order */
export function unique(ch) { const seen = new Map(); for (const f of filesOf(ch)) for (const l of literals(f).list) if (!seen.has(l.text)) seen.set(l.text, path.relative(EN, f).replace(/\\/g, "/")); return seen; }
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let tot = 0; const all = new Set(); let nn = 0;
  for (let ch = 1; ch <= 8; ch++) {
    const u = unique(ch); let s = "", last = "", i = 0, c = 0;
    for (const [t, f] of u) { if (all.has(t)) continue; i++; if (f !== last) { s += `#### ${f}\n`; last = f; } s += `${i}|${t.replace(/\r?\n/g, "⏎")}\n`; c += t.length; all.add(t); }
    fs.writeFileSync(path.join(FR, "i18n", `en-ch${ch}.txt`), s); tot += c; nn += i; console.log(ch, i, "strings", c, "new chars");
  }
  console.log("total", nn, "strings", tot, "chars");
}
