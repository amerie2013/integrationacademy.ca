// MCV4U-FR: shared code for bringing the French worked examples in line with the current English ones.
// The English example block is copied into the French file; every string that a student reads is replaced by its
// French version. Strings are found with the parser, never with regular expressions, so formulas and figure code are untouched.
import fs from "fs";
import { parse } from "acorn";
import { execFileSync } from "child_process";

export const CH = { 1: 6, 2: 7, 3: 7, 4: 5, 5: 6, 6: 6, 7: 7, 8: 7 };
/** [English file, French file] for all lessons and worksheets */
export const FILES = Object.entries(CH).flatMap(([n, k]) => [
  ...Array.from({ length: k }, (_, i) => [`scripts/mcv4u-ch${n}/l${n}_${i + 1}.mjs`, `scripts/mcv4u-fr-ch${n}/l${n}_${i + 1}.mjs`]),
  ...Array.from({ length: k - 1 }, (_, i) => [`scripts/mcv4u-ch${n}/ws/w${n}_${i + 1}.mjs`, `scripts/mcv4u-fr-ch${n}/ws/w${n}_${i + 1}.mjs`]),
]);
export const read = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
export const readAt = (rev, f) => execFileSync("git", ["show", `${rev}:${f}`], { maxBuffer: 1e8 }).toString().replace(/\r\n/g, "\n");
const kids = (n) => Object.entries(n).flatMap(([k, v]) => (k === "type" || k === "start" || k === "end" ? [] : Array.isArray(v) ? v.filter((x) => x?.type) : v?.type ? [v] : []));
export const ast = (s) => parse(s, { ecmaVersion: "latest", sourceType: "module" });
export function find(n, f) { if (f(n)) return n; for (const k of kids(n)) { const r = find(k, f); if (r) return r; } return null; }
/** the array of worked examples: examples([...]) in a lesson, const EXAMPLES = [...] in a worksheet */
export function block(src) {
  const t = ast(src);
  const c = find(t, (n) => (n.type === "CallExpression" && n.callee.name === "examples") || (n.type === "VariableDeclarator" && n.id.name === "EXAMPLES"));
  return c && (c.arguments ? c.arguments[0] : c.init);
}
const SKIP = new Set(["color", "anchor", "kind", "dash", "pos", "at", "side", "style", "type", "id", "stroke", "fill"]);
/** every string in the tree, in order: {start, end, text, parts} — ${…} parts are kept in `parts` and shown as ⟪n⟫ */
export function strings(src, node, out = []) {
  if (node.type === "Property") { if (SKIP.has(node.key.name)) return out; return strings(src, node.value, out); }
  if (node.type === "ImportDeclaration") return out;
  if (node.type === "Literal" && typeof node.value === "string") out.push({ start: node.start, end: node.end, tpl: false, body: src.slice(node.start + 1, node.end - 1), node });
  else if (node.type === "TaggedTemplateExpression" || node.type === "TemplateLiteral") {
    const q = node.quasi ?? node;
    out.push({ start: q.start, end: q.end, tpl: true, raw: !!node.quasi, body: src.slice(q.start + 1, q.end - 1), node: q });
    for (const e of q.expressions) strings(src, e, out);
  } else for (const k of kids(node)) strings(src, k, out);
  return out;
}
/** split a string into text and protected pieces (formulas, ${…}, HTML tags); key = text with ⟦n⟧ */
export function mask(s, ws) {
  const P = []; let o = "", i = 0;
  const put = (j) => { if (j <= i) throw new Error("unclosed formula: " + s); P.push(s.slice(i, j)); o += `⟦${P.length}⟧`; i = j; };
  while (i < s.length) {
    if (s.startsWith("${", i)) { let d = 1, k = i + 2; while (d) { if (s[k] === "{") d++; if (s[k] === "}") d--; k++; } put(k); }
    else if (/^\\{1,2}\(/.test(s.slice(i, i + 3))) { const e = s.startsWith("\\\\(", i) ? "\\\\)" : "\\)"; put(s.indexOf(e, i) + e.length); }
    else if (s[i] === "\\" && s[i + 1] === "$") { o += "\\$"; i += 2; }
    else if (ws && s[i] === "$" && s.indexOf("$", i + 1) > 0) { put(s.indexOf("$", i + 1) + 1); }
    else if (s.startsWith("\\[", i)) { put(s.indexOf("\\]", i) + 2); }
    else o += s[i++];
  }
  return { key: o, parts: P };
}
export const hasWords = (key) => /[A-Za-zé]{2,}/.test(key.replace(/⟦\d+⟧/g, " ").replace(/\\(?:textbf|textit|emph|checkmark|quad|par|smallskip|medskip|noindent|\\)|<\/?[a-z]+[^>]*>|&[a-z]+;/g, " ").replace(/\b(sin|cos|tan|ln|log|lim|cm|km|mm|kg|min|max|cos²|sin²|dx|dy|dt|dne|xy|yz|xz|AB|BC|AC|OA|OB|OP|PQ|QR|PR|AD|CD|mL|kPa|SSS|SAS)\b/g, " "));
/** short figure labels that follow a fixed pattern; null when the string needs a real translation */
export function auto(k) {
  const t = k.trim(); let m;
  if (/\\(text|textbf)/.test(t) === false && !/[A-Za-z]{4,}/.test(t.replace(/\\\w+/g, "").replace(/⟦\d+⟧/g, "")) && /^[\\\-−+0-9(]|^[a-zA-Z]{1,2}[′″]?(\(|\s?=)|^y = /.test(t) && !/\b(the|is|at|to|of|for|down|up|in|on)\b/.test(t)) return k;
  if ((m = k.match(/^(secant|tangent|normal): slope (.*)$/s))) return `${{ secant: "sécante", tangent: "tangente", normal: "normale" }[m[1]]} : pente ${m[2]}`;
  if ((m = k.match(/^slope ([^a-z]*|[≈−]? ?[\d./−a-z²π√ ]{1,16})$/s)) && !/day|cos/.test(k)) return `pente ${m[1]}`;
  if ((m = k.match(/^tangent (y = .*)$/))) return `tangente ${m[1]}`;
  if ((m = k.match(/^(hole|corner|vertex) (.*)$/s)) && !/ (is|at|where|of) /.test(k)) return `${{ hole: "trou", corner: "point anguleux", vertex: "sommet" }[m[1]]} ${m[2]}`;
  return null;
}
