// MCV4U-FR vs MCV4U (sources): same figures, same formulas, no English left, valid KaTeX, no figure label cut off.
//   node scripts/mcv4u-fr/sync-check.mjs [chapter…]
import path from "path"; import { pathToFileURL } from "url"; import { createRequire } from "module";
import { FILES } from "./sync-lib.mjs"; import { fitSvg } from "../mcf3m/fit.mjs";
const katex = createRequire(import.meta.url)("katex");
const only = process.argv.slice(2), imp = (f) => import(pathToFileURL(path.resolve(f)).href);
const strs = (o, a = []) => { if (typeof o === "string") a.push(o); else if (o && typeof o === "object") Object.values(o).forEach((v) => strs(v, a)); return a; };
const SV = /<svg[\s\S]*?<\/svg>/g, noText = (s) => s.replace(/<text[\s\S]*?<\/text>/g, "").replace(/<rect[^>]*>/g, ""), EN = /\b(the|and|with|which|slope|tangent line|Check|Rule|Find|Step|Answer|from|at|so|is|are|where|of|to|both|each|height|positive|zero at|line|secant|point is|not|table|below|corner|hole|years|rises|falls)\b/;
let bad = 0, figs = 0, math = 0, cutE = 0, cutF = 0; const say = (...m) => { bad++; if (bad < 60) console.log(...m); };
for (const [e, f] of FILES) {
  const c = e.match(/ch(\d)/)[1], ws = e.includes("/ws/"); if (only.length && !only.includes(c)) continue;
  const E = await imp(e), F = await imp(f), get = (M) => (ws ? strs(M.WS.examples) : strs(M.blocks()));
  let A = get(E), B = get(F), sa, sb;
  if (ws) { const P = (await imp(`scripts/mcv4u-ch${c}/ws/figT.mjs`)).PENDING, g = (X) => (X.join("\n").match(/f[0-9a-f]{12}\.png/g) ?? []).map((n) => P.get(n)); sa = g(A); sb = g(B); }
  else { sa = A.join("\n").match(SV) ?? []; sb = B.join("\n").match(SV) ?? []; }
  if (sa.length !== sb.length) say(f, "figures", sa.length, sb.length);
  sb.forEach((s, i) => { figs++; if (noText(s) !== noText(sa[i] ?? "")) { const d = noText(s).length - noText(sa[i] ?? "").length; say(f, `figure ${i + 1} drawing differs (${d})`); } if (fitSvg(s) !== s) cutF++; if (sa[i] && fitSvg(sa[i]) !== sa[i]) cutE++;
    for (const m of s.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)) if (EN.test(m[1])) say(f, "English in figure:", m[1]); });
  const X = (L) => L.join("\n").replace(SV, " "), a = X(A), b = X(B), M = (s) => ws ? s.match(/(?<!\\)\$[^$]+\$/g) ?? [] : s.match(/\\\([\s\S]*?\\\)/g) ?? [];
  const ex = (s) => ws ? s : s; const ma = M(ex(a)), mb = M(ex(b)); math += mb.length;
  for (const m of new Set(mb)) try { katex.renderToString(ws ? m.slice(1, -1) : m.slice(2, -2), { throwOnError: true, strict: "ignore" }); } catch (err) { say(f, "KaTeX", m, err.message.slice(0, 80)); }
  const n = (L) => L.map((x) => x.replace(/\\text\{[^}]*\}/g, "")).sort(), na = n(ma), nb = n(mb), left = [...na]; const extra = nb.filter((x) => { const i = left.indexOf(x); if (i >= 0) { left.splice(i, 1); return false; } return true; });
  if (ws ? left.length || extra.length : Math.abs(na.length - nb.length) > 2) say(f, `formulas ${na.length}/${nb.length}`, left.slice(0, 3), extra.slice(0, 3));
  const plain = b.replace(ws ? /(?<!\\)\$[^$]+\$/g : /\\\([\s\S]*?\\\)/g, " ").replace(/<[^>]+>|\\begin\{[^}]*\}|\\end\{[^}]*\}/g, " "); for (const m of plain.matchAll(new RegExp(`.{0,40}${EN.source}.{0,40}`, "g"))) if (!/\bpoint (the)|de to\b/.test(m[0])) say(f, "English:", m[0].trim());
  if (/undefined|NaN|⟦|⟧|§\d/.test(b)) say(f, "undefined/NaN/marker");
}
console.log({ figs, math, bad, cutOffFrench: cutF, cutOffEnglish: cutE }); process.exitCode = bad ? 1 : 0;
