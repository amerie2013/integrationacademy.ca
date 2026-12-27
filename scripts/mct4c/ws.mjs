// MCT4C worksheets: same look as scripts/mct4c-worksheets, plus figures and the hard part. Reads out/en.json (or fr.json).
//   node scripts/mct4c/ws.mjs 1.1 1.2 [--fr]   compile only -> out/ws/<code>.pdf (out/ws-fr/…); no codes = all 30, six at a time
// publish.mjs uploads the PDFs. Examples 1–9 get their solutions from ex/.
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url"; import { execFile } from "child_process"; import sharp from "sharp"; import { createHash } from "crypto";
const D = path.dirname(fileURLToPath(import.meta.url)), FR = process.argv.includes("--fr"), OUT = path.join(D, "out", FR ? "ws-fr" : "ws");
const BIN = "C:\\Users\\am778\\tools\\tectonic\\tectonic.exe", src = JSON.parse(fs.readFileSync(path.join(D, "out", FR ? "fr.json" : "en.json"), "utf8"));
const codes = process.argv.slice(2).filter((a) => !a.startsWith("--")), list = src.worksheets.filter((w) => !codes.length || codes.includes(w.code));
const L = FR ? { ws: "Fiche d'exercices", grade: "12\\textsuperscript{e} année, cours précollégial (MCT4C-FR)", unit: "Module", course: "MCT4C-FR", name: "NOM :", slogan: "Math Simplified \\textperiodcentered{} Success Amplified", ideas: "Les idées essentielles", learn: "Comprendre l'idée", see: "Voir l'idée", ex: "Exemple", exs: "Exemples résolus", sol: "Solution.", hx: "Exemples difficiles", hxs: "Niveau difficile : exemples résolus", step: "Étape", ans: "Réponse", turn: "À toi de jouer : montre ta démarche", show: "Pour chaque question, montre clairement toutes les étapes dans l'espace prévu.", q: "Question", ch: "Défi", hard: "Niveau difficile", hardp: "Ces questions demandent plusieurs étapes. Fais un plan, montre chaque étape et vérifie ta réponse.", rk: "Rappel des questions et corrigé", recap: "Rappel des questions", key: "Corrigé" }
  : { ws: "Worksheet", grade: "Grade 12 College (MCT4C)", unit: "Unit", course: "MCT4C", name: "NAME:", slogan: "Math Simplified \\textperiodcentered{} Success Amplified", ideas: "The Big Ideas", learn: "Getting the Idea", see: "See the Idea", ex: "Example", exs: "Worked Examples", sol: "Solution.", hx: "Hard Example", hxs: "Hard Level: Worked Examples", step: "Step", ans: "Answer", turn: "Your Turn --- Show Your Work", show: "For each question, show all steps clearly in the space provided.", q: "Question", ch: "Challenge", hard: "Hard Level", hardp: "These questions take several steps. Make a plan, show each step and check your answer.", rk: "Question Recap \\& Answer Key", recap: "Question Recap", key: "Answer Key" };
const COLON = FR ? " :" : ":";
let pre = fs.readFileSync(path.join(D, "../mct4c-worksheets/_preamble.tex"), "utf8").replace(/\r/g, "").replace("\\usepackage{tikz}", "\\usepackage{tikz}\\usepackage{graphicx}\\usepackage{needspace}\\usepackage{newunicodechar}")
  .replace("NAME:", () => L.name).replace("title={The Big Ideas}", () => `title={${L.ideas}}`).replace("title={Concept Boost}", () => `title={${L.learn}}`).replace("{Question Recap}", () => `{${L.recap}}`).replace("\\ Answer Key", () => `\\ ${L.key}`).replace("\\textbf{Solution.}", () => `\\textbf{${L.sol}}`);
pre = pre.replace(/(newtcolorbox\{qbox\}[^\n]*?),breakable/, "$1");
pre += String.raw`\definecolor{hardred}{HTML}{9F1239}
\newtcolorbox{seebox}{colframe=titleblue,colback=white,coltitle=white,colbacktitle=titleblue,fonttitle=\bfseries,title={${L.see}},arc=3pt,breakable,boxrule=1.2pt}
\newtcolorbox{hbox}[1]{colframe=hardred,colback=hardred!4,coltitle=white,colbacktitle=hardred,fonttitle=\bfseries,title={#1},arc=3pt,boxrule=1.1pt}
`.replaceAll("{hbox}", "{hardbox}");
const UNI = { "−": "$-$", "×": "$\\times$", "÷": "$\\div$", "≈": "$\\approx$", "°": "\\ensuremath{^\\circ}", "≤": "$\\le$", "≥": "$\\ge$", "π": "$\\pi$", "θ": "$\\theta$", "²": "\\textsuperscript{2}", "³": "\\textsuperscript{3}", "½": "$\\tfrac12$", "→": "$\\to$", "✓": "$\\checkmark$", "…": "\\ldots{}", "œ": "\\oe{}", "—": "---", "–": "--", "“": "\\textquotedblleft{}", "”": "\\textquotedblright{}", "’": "'", "·": "$\\cdot$", "≠": "$\\ne$", "∠": "$\\angle$", "△": "$\\triangle$", "«": "\\guillemotleft{}", "»": "\\guillemotright{}", "\u00a0": "~", "\u202f": "\\," };
// outside math only: math uses commands already
const tx = (s) => String(s).split(/((?<!\\)\$(?:\\.|[^$\\])*\$)/).map((p, i) => i % 2 ? p.replace(/%/g, (m, k) => p[k - 1] === "\\" ? "%" : "\\%").replace(/°/g, "^\\circ ").replace(/−/g, "-").replace(/\u00a0/g, "~") : p.replace(/(?<!\\)%/g, "\\%").replace(/(?<!\\)&(?!\w*;)/g, "\\&").replace(/[«»−×÷≈°≤≥πθ²³½→✓…œ—–“”’·≠∠△\u00a0\u202f]/g, (c) => UNI[c])).join("");
const parts = (s) => tx(s).replace(/\s(?=\([b-e]\)\s)/g, "\\par\\smallskip ");
let files = [];
async function png(code, id, svg) { const name = `${code.replace(".", "_")}_${id}.png`; await sharp(Buffer.from(svg), { density: 260 }).png({ compressionLevel: 9 }).toFile(path.join(OUT, name)); return name; }
const wOf = (svg) => +svg.match(/\swidth="([\d.]+)"/)[1], hOf = (svg) => +svg.match(/\sheight="([\d.]+)"/)[1];
/** natural size 1 px = 0.0185 cm, never wider than `max` cm nor taller than 6.6 cm */
const size = (svg, max) => { const w = wOf(svg), h = hOf(svg); return Math.min(max, w * 0.0185, (6.6 / h) * w).toFixed(2); };
const SEEK = FR ? { 1.1: 0.8, 2.2: 0.52, 2.8: 0.72, 3.1: 0.72, 3.5: 0.86 } : { 1.1: 0.82, 2.2: 0.66, 2.8: 0.86 };
const inc = (n, cm) => `\\includegraphics[width=${cm}cm]{${n}}`;
const side = (l, r, cm) => `\\par\\smallskip\\noindent\\begin{minipage}[t]{\\dimexpr\\linewidth-${(+cm + 0.5).toFixed(2)}cm}\\vspace{0pt}${l}\\end{minipage}\\hfill\\begin{minipage}[t]{${cm}cm}\\vspace{0pt}${r}\\end{minipage}\\par`;
async function doc(w) {
  const c = w.content, code = w.code;
  // smaller figures where "See the Idea" would run one line over the first page
  const see = [], SK = SEEK[code] ?? 1; for (const [i, f] of c.figs.entries()) see.push(`\\begin{center}${inc(await png(code, "n" + i, f.svg), (size(f.svg, 15.5) * SK).toFixed(2))}\\\\[2pt]{\\small ${tx(f.cap)}}\\end{center}`);
  const ex = []; for (const [i, e] of c.examples.entries()) {
    let body = tx(e.body); if (e.plot && !e.fig) body = side(tx(e.body.slice(0, e.body.length - e.plot.length)), `\\resizebox{6.4cm}{!}{\\begin{minipage}{8.7cm}${tx(e.plot)}\\end{minipage}}`, 6.4); const fig = e.fig ? await png(code, "e" + i, e.fig) : null; let b = body;
    if (fig) { const tall = hOf(e.fig) / wOf(e.fig) > 0.45, cm = size(e.fig, tall ? 6.8 : 9.5); b = +cm <= 7 ? side(body, inc(fig, cm), cm) : `${body.replace("\\soln", `\\begin{center}${inc(fig, size(e.fig, 14))}\\end{center}\\soln`)}`; }
    ex.push(`\\begin{example}{ex${i % 9}}{${L.ex} ${i + 1} --- ${tx(e.t)}}\n${b}\n\\end{example}`); }
  const hx = []; for (const [i, e] of c.hardExamples.entries()) {
    const steps = `\\textbf{\\textit{${L.sol}}}` + e.steps.map((s, k) => `\\par\\smallskip\\textbf{${L.step} ${k + 1}.}\\ ${tx(s)}`).join("\n"), fig = e.fig ? await png(code, "h" + i, e.fig) : null, cm = fig && size(e.fig, 9.5);
    hx.push(`\\begin{hardbox}{${L.hx.replace(/s( |$)/g, "$1")} ${i + 1} --- ${tx(e.t)}}\n${parts(e.q)}\n${!fig ? "\\par\\smallskip " + steps : +cm <= 7.2 ? side(steps, inc(fig, cm), cm) : `\\begin{center}${inc(fig, size(e.fig, 14))}\\end{center}\n${steps}`}\n\\par\\smallskip\\colorbox{white}{\\parbox{0.96\\linewidth}{\\textbf{${L.ans}${COLON}} ${tx(e.ans)}}}\n\\end{hardbox}`); }
  const GRID = fs.readFileSync(path.join(D, "../mct4c-worksheets/build.mjs"), "utf8").match(/const GRID = `([\s\S]*?)`;/)[1].replace(/\\\\/g, "\\");
  const qs = c.questions.map((q, i) => `\\begin{qbox}{${L.q} ${i + 1}${q.challenge ? ` --- ${L.ch}` : ""}}\n${tx(q.ask)}${q.grid ? "\n" + GRID : `\\workspace{${q.ws || "2.4cm"}}`}\n\\end{qbox}`);
  const n0 = c.questions.length, hq = []; for (const [i, q] of c.hardQuestions.entries()) {
    const fig = q.fig ? await png(code, "q" + i, q.fig) : null; let b = parts(q.ask);
    if (fig) { const cm = size(q.fig, 8.5), h = (hOf(q.fig) / wOf(q.fig)) * cm; b += +cm <= 8 ? side(`\\workspace{${Math.max(parseFloat(q.ws), h - 0.2).toFixed(1)}cm}`, inc(fig, cm), cm) : `\\begin{center}${inc(fig, cm)}\\end{center}\\workspace{${q.ws}}`; } else b += `\\workspace{${q.ws}}`;
    hq.push(`\\begin{hardbox}{${L.q} ${n0 + 1 + i}}\n${b}\n\\end{hardbox}`); }
  const all = [...c.questions.map((q) => q.ask), ...c.hardQuestions.map((q) => q.ask)], ans = [...c.answers, ...c.hardQuestions.map((q) => q.ans)];
  const en = (xs) => `\\begin{multicols}{2}\\small\\begin{enumerate}[leftmargin=*,itemsep=3pt]\n${xs.map((x) => `\\item ${tx(x)}`).join("\n")}\n\\end{enumerate}\\end{multicols}`;
  return `\\documentclass[11pt]{article}\n${pre}\n\\fancyhead[R]{\\footnotesize ${L.course} \\textperiodcentered{} ${code}}\n\\begin{document}
\\begin{center}{\\LARGE\\bfseries\\color{titleblue}${L.ws} ${code} --- ${tx(c.title ?? w.title)}}\\\\[2pt]{\\small ${L.grade} \\textperiodcentered{} ${L.unit} ${tx(c.unit)}}\\end{center}
\\begin{ideabox}\n${c.intro ? tx(c.intro) + "\n" : ""}\\begin{itemize}[leftmargin=*,itemsep=2pt]\n${c.ideas.map((x) => "\\item " + tx(x)).join("\n")}\n\\end{itemize}\\end{ideabox}
${c.learn?.length ? `\\begin{learnbox}\n${c.learn.map(([h, b]) => `\\lh{${tx(h)}}${tx(b)}`).join("\n")}\n\\end{learnbox}` : ""}
\\begin{seebox}\n${see.join("\n")}\n\\end{seebox}
\\needspace{9cm}\\sech{${L.exs}}\n${ex.join("\n\n")}
\\needspace{9cm}\\sech{${L.hxs}}\n${hx.join("\n\n")}
\\clearpage\\sech{${L.turn}}\n${L.show}\n\n${qs.join("\n\n")}
\\needspace{8cm}\\sech{${L.hard}}\n${L.hardp}\n\n${hq.join("\n\n")}
\\clearpage\\sech{${L.rk}}
\\begin{recapbox}${en(all)}\\end{recapbox}
\\begin{keybox}${en(ans)}\\end{keybox}
\\end{document}\n`;
}
fs.mkdirSync(OUT, { recursive: true });
let bad = 0; const queue = [...list], t0 = Date.now();
await Promise.all(Array.from({ length: 6 }, async () => { for (let w; (w = queue.shift());) {
  const tex = (await doc(w)) + "% figures " + createHash("sha1").update(JSON.stringify([w.content.figs, ...["examples", "hardExamples", "hardQuestions"].map((k) => w.content[k].map((e) => e.fig))])).digest("hex") + "\n", T = path.join(OUT, w.code + ".tex"), LG = path.join(OUT, w.code + ".log");
  const fresh = fs.existsSync(T) && fs.readFileSync(T, "utf8") === tex && fs.existsSync(LG) && /Output written/.test(fs.readFileSync(LG, "latin1")); fs.writeFileSync(T, tex);
  await new Promise((res) => (fresh ? (a, b, c, f) => f(null) : execFile)(BIN, ["-X", "compile", w.code + ".tex", "--outdir", ".", "--keep-logs", "--reruns", "0"], { cwd: OUT, maxBuffer: 1e8 }, (e, so, se) => {
    const log = fs.existsSync(path.join(OUT, w.code + ".log")) ? fs.readFileSync(path.join(OUT, w.code + ".log"), "latin1") : "";
    if (e) { bad++; console.log(`FAIL ${w.code}: ` + (se || e.message).split("\n").filter((l) => /error/i.test(l)).slice(0, 5).join(" | ")); return res(); }
    const pages = log.match(/Output written on .*?\((\d+) page/)?.[1], miss = [...new Set(log.match(/Missing character: [^\n]*/g) ?? [])], over = [...log.matchAll(/Overfull \\hbox \(([\d.]+)pt too wide\)[^\n]*/g)].filter((m) => +m[1] > 12);
    if (miss.length || over.length) bad++;
    console.log(`${w.code}: ${pages} pages, ${Math.round(fs.statSync(path.join(OUT, w.code + ".pdf")).size / 1024)} KB${miss.length ? " MISSING " + miss.slice(0, 3).join("; ") : ""}${over.length ? " OVERFULL " + over.map((m) => m[0]).slice(0, 3).join("; ") : ""}`); res();
  })); } }));
console.log(`${list.length} worksheets, ${bad} with problems, ${Math.round((Date.now() - t0) / 1000)} s`); process.exitCode = bad ? 1 : 0;
