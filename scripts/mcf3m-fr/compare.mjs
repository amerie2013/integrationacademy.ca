// MCF3M-FR : compare chaque leçon, question, devoir, question écrite et fiche au cours anglais —
// mêmes figures (géométrie), mêmes formules, mêmes réponses, mêmes réglages de widgets; seul le texte peut différer.
//   node scripts/mcf3m-fr/compare.mjs [chapters]
import fs from "fs"; import path from "path"; import { pathToFileURL } from "url";
const R = path.resolve("scripts"), imp = (r, f) => import(pathToFileURL(path.join(R, r, f)).href);
const only = process.argv.slice(2).filter((a) => /^[1-8]$/.test(a)); let bad = 0, n = 0, letters = 0;
const fail = (m) => { bad++; if (bad < 80) console.log("DIFF", m); };
const geo = (s) => s.replace(/>([^<>]*)<\/(text|tspan|title)>/g, "></$2>").replace(/\s+/g, " ");
const svgs = (s) => s.match(/<svg[\s\S]*?<\/svg>/g) ?? [];
const maths = (s) => (s.replace(/<svg[\s\S]*?<\/svg>/g, "").match(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$[^$]+\$/g) ?? []).map((m) => m.replace(/\\(text|textbf|mathrm)\{[^{}]*\}/g, "T").replace(/(?<![A-Za-z\\{])[RI](?=\s*[=:]|_[fg]|\$)/g, "@")).sort();
const cmpStr = (a, b, t) => {
  const A = svgs(a), B = svgs(b); if (A.length !== B.length) return fail(`${t}: ${A.length} vs ${B.length} figures`);
  A.forEach((x, i) => { if (geo(x) !== geo(B[i])) { const p = geo(x), q = geo(B[i]); let k = 0; while (p[k] === q[k]) k++; fail(`${t}: figure ${i + 1} geometry …${p.slice(Math.max(0, k - 30), k + 40)} ≠ ${q.slice(k, k + 40)}`); } });
  const ma = maths(a), mb = maths(b); if (ma.join("\n") !== mb.join("\n")) { const x = ma.find((m) => !mb.includes(m)), y = mb.find((m) => !ma.includes(m)); fail(`${t}: math ${x} ≠ ${y}`); }
};
const TEXTKEY = /\.(html|label|title|prompt|hint|final|solution|lines|options|goals|steps|q|ans|a|text|feedback|bigideas|hook|concepts|tips|vocab|curriculum|topic|fig|figs|choices|accept|code|unit)\b/;
function cmp(a, b, t) {
  if (typeof a !== typeof b) return fail(`${t}: type`);
  if (typeof a === "string") { n++; if (a !== b) { if (!TEXTKEY.test(t.slice(t.indexOf(" ")))) fail(`${t}: setting "${a.slice(0, 60)}" ≠ "${b.slice(0, 60)}"`); cmpStr(a, b, t); } return; }
  if (Array.isArray(a)) { if (a.length !== b.length) return fail(`${t}: length ${a.length} ≠ ${b.length}`); return a.forEach((x, i) => cmp(x, b[i], `${t}[${i}]`)); }
  if (a && typeof a === "object") { for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { if (k === "accept" || k === "id" || k === "letters") continue; else if (!(k in a) || !(k in b)) fail(`${t}.${k} missing`); else cmp(a[k], b[k], `${t}.${k}`); } return; }
  n++; if (a !== b && !(Number.isNaN(a) && Number.isNaN(b))) fail(`${t}: ${a} ≠ ${b}`);
}
for (const c of only.length ? only : "12345678") {
  const ls = (d, re) => fs.readdirSync(path.join(R, "mcf3m", d)).filter((f) => re.test(f)), both = (f) => Promise.all([imp("mcf3m", f), imp("mcf3m-fr", f)]);
  for (const f of ls(`ch${c}`, /^l\d_\d+\.mjs$/)) { const [e, r] = await both(`ch${c}/${f}`); cmp(e.blocks(), r.blocks(), `${f} `); }
  { const [e, r] = await both(`ch${c}/asg.mjs`); cmp(e.ASSIGNMENTS, r.ASSIGNMENTS, `asg${c} `); }
  { const [e, r] = await both(`ch${c}/written.mjs`); cmp(e.WRITTEN, r.WRITTEN, `written${c} `); }
  for (const f of ls(`ch${c}/ws`, /^w\d_\d+\.mjs$/)) { const [e, r] = await both(`ch${c}/ws/${f}`); cmp(strip(e.WS), strip(r.WS), `${f} `); }
  for (const f of ls(`ch${c}/bank`, /^(em|h)\d_\d+\.mjs$/)) { const [e, r] = await both(`ch${c}/bank/${f}`); for (const k of ["E", "M", "Q"]) (e[k] ?? []).forEach((q, i) => { const p = r[k][i], t = `${f} ${k}${i + 1} `;
    const { choices: c1, answer: a1, ...x } = q, { choices: c2, answer: a2, ...y } = p; cmp(x, y, t);
    if (q.kind === "multiple_choice") { cmpStr(c1.find((o) => o.id === a1).text, c2.find((o) => o.id === a2).text, t + "correct"); cmpStr(c1.map((o) => o.text).sort().join(" "), c2.map((o) => o.text).sort().join(" "), t + "choices"); }
    else if (q.kind === "fill_blank") { for (const v of a1) if (!a2.includes(v)) fail(`${t}: "${v}" not accepted`); } else { cmp(c1 ?? null, c2 ?? null, t + ".choices"); cmp(a1, a2, t + ".answerkey"); }
    letters++; }); }
}
/** worksheet figures are PNG names (hash of the SVG, so they differ when a label is French): keep only their size */
function strip(o) { return JSON.parse(JSON.stringify(o).replace(/f[0-9a-f]{12}\.png/g, "F.png")); }
console.log(`${n} values compared, ${letters} bank questions; ${bad} difference(s)`); process.exit(bad ? 1 : 0);
