// MCV4U-FR: copies the current English worked examples into the French lessons and worksheets, in French.
//   node scripts/mcv4u-fr/sync-apply.mjs          -> dry run (reports missing translations and missing helpers)
//   node scripts/mcv4u-fr/sync-apply.mjs --write  -> rewrites the example blocks of scripts/mcv4u-fr-ch*/l*.mjs and ws/w*.mjs
// Translations: i18n/fr-*.txt (id|text, ids from i18n/todo.json; §n = nth formula, *bold*) and i18n/tm.json (earlier French).
import fs from "fs";
import { FILES, read, block, strings, mask, hasWords, auto, ast } from "./sync-lib.mjs";
const D = "scripts/mcv4u-fr/i18n/", WRITE = process.argv.includes("--write");
const J = (f) => JSON.parse(fs.readFileSync(D + f, "utf8"));
const todo = J("todo.json"), tm = J("tm.json"), byId = {}, bad = [];
for (const f of fs.readdirSync(D).filter((x) => /^fr-\d+\.txt$/.test(x)).sort()) for (const l of read(D + f).split("\n")) { const m = l.match(/^(\d+)\|(.*)$/); if (m) byId[m[1]] = m[2]; else if (l.trim()) bad.push(f + ": " + l); }
const NB = "\u00a0", typo = (s) => s.replace(/ ([:%»])/g, NB + "$1").replace(/« /g, "«" + NB);
const fr = {};
for (const [k, { id }] of Object.entries(todo)) {
  let t = byId[id]; if (t === undefined) { bad.push(`no translation ${id}`); continue; }
  if (t.startsWith("@")) { fr[k] = t.slice(1).split("@").reduce((s, p) => { const [a, b] = p.split("=>"); if (!s.includes(a)) bad.push(`${id}: ${a}`); return s.split(a).join(b); }, k); continue; }
  const html = k.startsWith("<b>"), tex = k.startsWith("\\textbf{");
  if (/^\*/.test(t) !== (html || tex)) bad.push(`${id} bold: ${t}`);
  t = t.replace(/^\*(.+?)\*/, (_, b) => (html ? `<b>${b}</b>` : `\\textbf{${b}}`));
  if (/\\checkmark/.test(k)) t = t.replace(/✓/g, "\\checkmark"); else if ((k.match(/✓/g) ?? []).length !== (t.match(/✓/g) ?? []).length) bad.push(`${id} ✓`);
  if ((k.match(/\\checkmark|✓/g) ?? []).length !== (t.match(/\\checkmark|✓/g) ?? []).length) bad.push(`${id} check marks`);
  const P = (s, r) => [...s.matchAll(r)].map((m) => +m[1]).sort((a, b) => a - b).join();
  if (P(k, /⟦(\d+)⟧/g) !== P(t, /§(\d+)/g)) bad.push(`${id} pieces ${P(k, /⟦(\d+)⟧/g)} / ${P(t, /§(\d+)/g)}`);
  const nums = (s) => (s.replace(/⟦\d+⟧|§\d+|\d+(?=e\b)|\d+(?=(st|th)\b)/g, "").match(/\d+(\.\d+)?/g) ?? []).sort().join();
  const OK = [42, 452, 638, 1496, 1541, 1734, 1744, 1753, 1763, 1773, 1800, 1846, 1994]; // half scale = échelle 1/2, "neither", etc.: read and confirmed
  if (!OK.includes(id) && nums(k) !== nums(t)) bad.push(`${id} numbers: ${nums(k)} / ${nums(t)}`);
  if (html !== k.includes("</b>") || (k.match(/<\/?(em|b)>|\\emph|\\textbf/g) ?? []).length !== (t.match(/<\/?(em|b)>|\\emph|\\textbf/g) ?? []).length) bad.push(`${id} tags`);
  fr[k] = k.match(/^\s*/)[0] + typo(t.trim()).replace(/§(\d+)/g, "⟦$1⟧") + k.match(/\s*$/)[0];
}
const MATH = [["\\text{outer}", "\\text{ext.}"], ["\\text{inside}", "\\text{intérieur}"], ["\\text{tiny number}", "\\text{nombre minuscule}"]];
/** French source of an English node */
function tr(src, node, ws, miss) {
  const S = strings(src, node), inner = (a, b) => { // source of [a, b) with every string inside translated
    let o = "", p = a;
    for (const x of S.filter((x) => x.start >= a && x.end <= b && !S.some((y) => y !== x && y.start >= a && y.end <= b && y.start <= x.start && y.end >= x.end))) { o += src.slice(p, x.start) + one(x); p = x.end; }
    return o + src.slice(p, b);
  };
  const one = (x) => {
    const q = src[x.start], m = mask(x.body, ws);
    // ${…} pieces may hold strings of their own
    let off = x.start + 1; const parts = m.parts.map((p) => { const i = src.indexOf(p, off); off = i + p.length; return p.includes("${") ? (p.startsWith("${") ? inner(i, i + p.length) : p.replace(/\$\{/, "${")) : p; }).map((p) => MATH.reduce((s, [a, b]) => s.split(a).join(b), p));
    if (!hasWords(m.key)) return q + (parts.length ? m.key.replace(/⟦(\d+)⟧/g, (_, i) => parts[i - 1]) : m.key) + q;
    let t = fr[m.key] ?? tm[m.key] ?? (tm["=" + x.body] !== undefined ? null : auto(m.key));
    if (t === null) return q + tm["=" + x.body] + q;
    if (t === undefined) { miss.push(m.key); return q + x.body + q; }
    return q + t.replace(/⟦(\d+)⟧/g, (_, i) => parts[i - 1]) + q;
  };
  return inner(node.start, node.end);
}
const ids = (n, set = new Set()) => { if (n.type === "Identifier") set.add(n.name); for (const [k, v] of Object.entries(n)) if (!["type", "start", "end"].includes(k) && !(n.type === "Property" && k === "key") && !(n.type === "MemberExpression" && k === "property" && !n.computed)) for (const x of [].concat(v)) if (x?.type) ids(x, set); return set; };
const top = (t) => { const m = new Map(); for (const n of t.body) { const d = n.declaration ?? n; if (n.type === "ImportDeclaration") n.specifiers.forEach((s) => m.set(s.local.name, n)); else if (d.declarations) d.declarations.forEach((x) => m.set(x.id.name, d)); else if (d.id) m.set(d.id.name, d); } return m; };
const MAPIMP = (from, n, ws) => /csign/.test(from) ? (ws ? "../../mcv4u-fr-ch3/csign.mjs" : "../mcv4u-fr-ch3/csign.mjs") : /vecfig/.test(from) ? (ws ? `../../mcv4u-ch${n}/vecfig.mjs` : `../mcv4u-ch${n}/vecfig.mjs`) : /mhf4u-ch2\/sign/.test(from) ? from.replace("mhf4u-ch2", "mhf4u-fr-ch2") : from;
let changed = 0;
for (const [en, f] of FILES) {
  const ws = en.includes("/ws/"), n = en.match(/ch(\d)/)[1], A = read(en), B = read(f), a = block(A), b = block(B), miss = [];
  const code = tr(A, a, ws, miss); if (miss.length) bad.push(`${en}: ${miss.length} untranslated: ${miss.slice(0, 3).join(" || ")}`);
  const need = [...ids(a)], TA = top(ast(A)), TB = top(ast(B)), add = {}; let decl = "";
  for (const x of need) if (TA.has(x) && !TB.has(x)) { const d = TA.get(x); if (d.type === "ImportDeclaration") (add[MAPIMP(d.source.value, n, ws)] ??= []).push(x); else { const D2 = tr(A, d, ws, miss); if (!decl.includes(D2)) decl += D2 + "\n"; console.log("copied helper", en, x); for (const y of ids(d)) if (TA.has(y) && !TB.has(y) && !need.includes(y)) bad.push(`${en}: helper ${x} needs ${y}`); } }
  for (const x of need) if (TA.has(x) && TB.has(x) && TA.get(x).type !== "ImportDeclaration" && TB.get(x).type !== "ImportDeclaration" && x !== "EXAMPLES") { const g = (s, d) => s.slice(d.start, d.end).replace(/\s+/g, " "); const u = g(A, TA.get(x)), v = g(B, TB.get(x)); if (u !== v) bad.push(`${en}: helper ${x} differs:\n    ${u.slice(0, 300)}\n    ${v.slice(0, 300)}`); }
  let out = B.slice(0, b.start) + code + B.slice(b.end);
  const imps = Object.entries(add).map(([s, v]) => `import { ${v.join(", ")} } from "${s}";\n`).join("");
  const last = ast(B).body.filter((x) => x.type === "ImportDeclaration").at(-1).end + 1;
  if (decl) { const at = out.indexOf(ws ? "const EXAMPLES" : "export const blocks"); if (at < 0) bad.push(f + ": no place for helper"); out = out.slice(0, at) + decl + out.slice(at); }
  out = out.slice(0, last) + imps + out.slice(last);
  try { ast(out); } catch (e) { bad.push(`${f}: ${e.message}`); }
  if (out !== B) { changed++; if (WRITE) fs.writeFileSync(f, out); }
}
console.log(bad.join("\n")); console.log({ problems: bad.length, changed, written: WRITE });
if (bad.length) process.exitCode = 1;
