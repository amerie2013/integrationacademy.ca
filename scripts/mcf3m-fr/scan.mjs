// MCF3M-FR : contrôle de langue — affiche les réponses à trou et cherche des mots anglais restés dans tout le contenu.
//   node scripts/mcf3m-fr/scan.mjs [--fills]
import fs from "fs"; import path from "path"; import { pathToFileURL } from "url";
const D = path.resolve("scripts/mcf3m-fr"), imp = (f) => import(pathToFileURL(path.join(D, f)).href);
const EN = /(?<![\p{L}'’])(the|of|and|with|find|which|when|from|this|that|graph|answer|because|how|what|each|then|between|if|by|to|is|are|not|only|step|show|check|solve|years?|months?|payments?|interest|rate|value|values|height|time|vertex|axis|domain|range|area|width|length|price|slope|zero|zeros|point|points|side|angle|hub|top|bottom|start|end|table|line|curve|true|false|both|now|later|deposit|loan|goal|target|revenue|cost|low|high|right|left|up|down|minutes|hours|days|day|week|water|depth|number|bigger|smaller|people|bacteria|half)(?![\p{L}])/giu;
const OK = new Set(["table", "angle", "bacteria", "points", "point"]);
let hits = 0; const walk = (v, tag, cb) => { if (typeof v === "string") cb(v, tag); else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${tag}[${i}]`, cb)); else if (v && typeof v === "object") for (const k in v) walk(v[k], `${tag}.${k}`, cb); };
const vis = (s, tag) => {
  const t = s.replace(/\[\[\w+\|/g, "[[").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]*>/g, " ").replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$[^$]*\$/g, (m) => " " + [...m.matchAll(/\\(?:text|textbf|mathrm)\{([^{}]*)\}/g)].map((x) => x[1]).join(" ") + " ").replace(/\\includegraphics\[[^\]]*\]\{[^}]*\}/g, " ").replace(/\\[a-zA-Z]+(\{(center|tabular|array|itemize|enumerate|minipage)\})?/g, " ");
  const m = (t.match(EN) ?? []).filter((w) => !OK.has(w.toLowerCase()));
  if (m.length) { hits++; console.log(`${tag}: ${[...new Set(m)].join(",")} :: ${t.trim().replace(/\s+/g, " ").slice(0, 130)}`); }
};
const SKIP = /\.(kind|widget|type|id|color|mode|preset|form|level|answer|accept|variant|initial|show)(\[\d+\])*$/;
for (let c = 1; c <= 8; c++) {
  const ls = (d, re) => fs.readdirSync(path.join(D, d)).filter((f) => re.test(f));
  for (const f of ls(`ch${c}`, /^l\d_\d+\.mjs$/)) walk((await imp(`ch${c}/${f}`)).blocks(), f, (s, t) => { if (!SKIP.test(t)) vis(s, t); });
  walk((await imp(`ch${c}/asg.mjs`)).ASSIGNMENTS, `asg${c}`, vis); walk((await imp(`ch${c}/written.mjs`)).WRITTEN, `written${c}`, (s, t) => { if (!/\.(kind|difficulty)$/.test(t)) vis(s, t); });
  for (const f of ls(`ch${c}/ws`, /^w\d_\d+\.mjs$/)) walk((await imp(`ch${c}/ws/${f}`)).WS, f, vis);
  for (const f of ls(`ch${c}/bank`, /^(em|h)\d_\d+\.mjs$/)) { const M = await imp(`ch${c}/bank/${f}`); for (const [k, S] of [["E", M.E], ["M", M.M], ["H", M.Q]]) for (const [i, q] of (S ?? []).entries()) {
    if (q.kind === "fill_blank" && process.argv.includes("--fills")) console.log(`FILL ${f} ${k}${i + 1}: ${q.prompt} => ${q.answer.join(" | ")}`);
    walk({ prompt: q.prompt, feedback: q.feedback, choices: q.choices?.map((x) => x.text), fig: q.fig }, `${f} ${k}${i + 1}`, vis); } }
}
const { PENDING } = await imp("ws/figT.mjs"); for (const [n, s] of PENDING) vis(s, `wsfig ${n}`);
console.log(`${hits} string(s) with possible English`);
