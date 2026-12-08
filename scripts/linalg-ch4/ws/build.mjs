// LINALG1 chapter 3 worksheets — ONE PDF per topic: teacher notes with figures, worked examples,
// three-level practice with writing space, and the full answer key at the end.
//   node scripts/linalg-ch4/ws/build.mjs 6.1 6.2      -> compile only (PDFs in ws/out/, nothing uploaded)
//   node scripts/linalg-ch4/ws/build.mjs --all --apply  -> compile, upload, update the worksheets rows
// On --apply the single PDF replaces {code}_worksheet.pdf and answers_url is cleared (the key is inside).
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { pathToFileURL } from "url";

const HERE = path.resolve("scripts/linalg-ch4/ws");
const OUT = path.join(HERE, "out");
const BIN = "C:\\Users\\am778\\tools\\tectonic\\tectonic.exe";
const CID = "ecde4f8f-5ccf-410d-a70a-a71a89847088";
const APPLY = process.argv.includes("--apply");
let codes = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (process.argv.includes("--all")) codes = ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7"];

const esc = (s) => String(s).replace(/&/g, "\\&");
const PRE = String.raw`\documentclass[11pt]{article}
\usepackage[letterpaper,top=2.1cm,bottom=1.9cm,left=1.6cm,right=1.6cm,headheight=28pt,footskip=24pt]{geometry}
\usepackage{amsmath,amssymb,cancel}
\usepackage[T1]{fontenc}\usepackage[utf8]{inputenc}\usepackage{lmodern}
\usepackage{xcolor}\usepackage[most]{tcolorbox}\usepackage{enumitem}\usepackage{multicol}\usepackage{array}\usepackage{booktabs}\usepackage{fancyhdr}
\usepackage{graphicx}\usepackage{tikz}\usetikzlibrary{calc,decorations.pathreplacing,arrows.meta}
\usepackage{pgfplots}\pgfplotsset{compat=1.18}\usepackage{needspace}
\definecolor{titleblue}{HTML}{1D4ED8}\definecolor{iagreen}{HTML}{14653B}\definecolor{keygray}{HTML}{475569}\definecolor{keybg}{HTML}{F1F5F9}
\definecolor{tipred}{HTML}{B91C1C}\definecolor{hookviolet}{HTML}{6D28D9}
\definecolor{lv1}{HTML}{15803D}\definecolor{lv2}{HTML}{B45309}\definecolor{lv3}{HTML}{7C2D12}
\definecolor{ex0}{HTML}{2563A0}\definecolor{ex1}{HTML}{3B7D3B}\definecolor{ex2}{HTML}{8A5A00}\definecolor{ex3}{HTML}{A3327A}\definecolor{ex4}{HTML}{6D28A3}\definecolor{ex5}{HTML}{0E7490}\definecolor{ex6}{HTML}{9A3412}\definecolor{ex7}{HTML}{15803D}\definecolor{ex8}{HTML}{1D4ED8}
\pagestyle{fancy}\fancyhf{}
\fancyhead[L]{\footnotesize NAME: \underline{\hspace{3.4cm}}}
\fancyhead[C]{\textbf{Integration Academy}\\[-2pt]{\scriptsize Math Simplified \textperiodcentered{} Success Amplified}}
\fancyfoot[L]{\scriptsize IntegrationAcademy.ca}\fancyfoot[C]{\scriptsize\thepage}
\renewcommand{\headrulewidth}{1.2pt}\renewcommand{\footrulewidth}{0.4pt}
\setlength{\parindent}{0pt}\setlength{\parskip}{4pt}\renewcommand{\arraystretch}{1.45}
\newtcolorbox{ideabox}{colframe=titleblue,colback=titleblue!6,coltitle=white,colbacktitle=titleblue,fonttitle=\bfseries,title={The Big Ideas},arc=3pt,breakable,boxrule=1.2pt}
\newtcolorbox{goalbox}{colframe=iagreen,colback=iagreen!5,coltitle=white,colbacktitle=iagreen,fonttitle=\bfseries,title={Learning Goals \& Curriculum},arc=3pt,breakable,boxrule=1.2pt}
\newtcolorbox{hookbox}{colframe=hookviolet,colback=hookviolet!5,coltitle=white,colbacktitle=hookviolet,fonttitle=\bfseries,title={Think First},arc=3pt,breakable,boxrule=1.2pt}
\newtcolorbox{conceptbox}[1]{colframe=iagreen,colback=white,coltitle=white,colbacktitle=iagreen,fonttitle=\bfseries,title={#1},arc=3pt,breakable,boxrule=1pt}
\newtcolorbox{tipbox}{colframe=tipred,colback=tipred!4,coltitle=white,colbacktitle=tipred,fonttitle=\bfseries,title={Common Mistakes to Avoid},arc=3pt,breakable,boxrule=1pt}
\newtcolorbox{example}[2]{colframe=#1,colback=#1!6,coltitle=white,colbacktitle=#1,fonttitle=\bfseries,title={#2},arc=3pt,breakable,boxrule=1pt}
\newtcolorbox{qbox}[2]{colframe=#1,colback=white,coltitle=white,colbacktitle=#1,fonttitle=\bfseries,title={#2},arc=3pt,boxrule=0.9pt}
\newtcolorbox{recapbox}[1]{colframe=keygray,colback=keybg,coltitle=white,colbacktitle=keygray,fonttitle=\bfseries,title={#1},arc=3pt,boxrule=0.8pt}
\newtcolorbox{keyitem}[1]{colframe=keygray,colback=keybg,coltitle=white,colbacktitle=keygray,fonttitle=\bfseries,title={#1},arc=3pt,breakable,boxrule=0.8pt}
\newtcolorbox{defbox}[1]{colframe=titleblue,colback=titleblue!4,coltitle=white,colbacktitle=titleblue,fonttitle=\bfseries\small,title={Definition --- #1},arc=2pt,boxrule=0.8pt,left=4pt,right=4pt,top=2pt,bottom=2pt}
\newtcolorbox{thmbox}[1]{colframe=hookviolet,colback=hookviolet!4,coltitle=white,colbacktitle=hookviolet,fonttitle=\bfseries\small,title={Theorem --- #1},arc=2pt,boxrule=0.8pt,left=4pt,right=4pt,top=2pt,bottom=2pt}
\newtcolorbox{sumbox}{colframe=iagreen,colback=iagreen!4,coltitle=white,colbacktitle=iagreen,fonttitle=\bfseries,title={Key Facts at a Glance},arc=3pt,breakable,boxrule=1.2pt}
\newcommand{\pf}[1]{\par\smallskip{\small\textit{Proof.} #1\hfill$\square$}\par}
\newcommand{\sech}[1]{\par\vspace{8pt}{\Large\bfseries\color{iagreen}#1}\par\nobreak\vspace{2pt}{\color{black!20}\hrule height1pt}\vspace{6pt}}
\newcommand{\workspace}[1]{\par\vspace{3pt}\fcolorbox{black!30}{white}{\begin{minipage}[t][#1][t]{\dimexpr\linewidth-2\fboxsep\relax}\ \end{minipage}}\par}
\newcommand{\step}[2]{\par\noindent\abovedisplayskip=4pt\belowdisplayskip=4pt\abovedisplayshortskip=2pt\belowdisplayshortskip=3pt\textbf{Step #1.}\ #2}
`;

/** Multi-part problems: start each "(a)", "(b)", … that begins a new source line on its own line. */
const partLines = (q) => clean(q).replace(/\n(?=\([a-z]\))/g, "\\par\\smallskip ");
/** Plain-text safety: a bare % would start a LaTeX comment; → is not in the font. */
const clean = (s) => String(s).replace(/(?<!\\)%/g, "\\%").replace(/→/g, "$\\to$");

/** text (solution or work space) on the left, the figure on the right */
const sideBySide = (left, fig, w) => String.raw`\par\smallskip\noindent\begin{minipage}[t]{${w}\linewidth}\vspace{0pt}${left}\end{minipage}\hfill\begin{minipage}[t]{${(0.98 - w).toFixed(2)}\linewidth}\vspace{0pt}${fig}\end{minipage}\par`;
/** a solution that shows whole matrices runs full width under the question and figure, so it can break across pages */
const isLong = (e) => e.steps.filter((s) => String(s).includes("\\[")).length >= 2 || e.steps.some((s) => String(s).includes("\\begin{array}"));
const stepsOf = (e) => e.steps.map((s, k) => String.raw`\step{${k + 1}}{${clean(s)}}`).join("\n");

function texDoc(t) {
  const goals = t.goals.map((g) => String.raw`\item ${g}`).join("\n");
  const vocab = t.vocab?.length ? String.raw`\par\smallskip\textbf{Key vocabulary}\\[2pt]\begin{tabular}{@{}>{\bfseries}p{3.4cm}p{13.4cm}@{}}${t.vocab.map(([w, m]) => `${w} & ${m}\\\\`).join("\n")}\end{tabular}` : "";
  // a concept is { h, lead, fig, w, body }: the lead paragraph sits beside its figure, the rest runs full width
  const concepts = t.concepts.map((c) => String.raw`\begin{conceptbox}{${c.h}}
${c.fig ? sideBySide(c.lead, c.fig, c.w ?? 0.56) : c.lead}
${c.body ? String.raw`\par\smallskip ` + c.body : ""}
\end{conceptbox}`).join("\n");
  const summary = t.summary?.length ? String.raw`\begin{sumbox}
\begin{itemize}[leftmargin=*,itemsep=2pt]
${t.summary.map((x) => String.raw`\item ${x}`).join("\n")}
\end{itemize}
\end{sumbox}` : "";
  const tips = t.tips.map((x) => String.raw`\item ${x}`).join("\n");
  // keep each example's question with the start of its solution and figure
  const examples = t.examples.map((e, i) => String.raw`\needspace{${e.fig ? 8 : 5}cm}\begin{example}{ex${i % 9}}{Example ${i + 1} --- ${e.title}}
${isLong(e) ? (e.fig ? sideBySide(clean(e.q), e.fig, 0.53) : clean(e.q)) + String.raw`
\par\smallskip\textbf{\textit{Solution.}}\par\nopagebreak
${stepsOf(e)}` : clean(e.q) + "\n" + (e.fig ? sideBySide(String.raw`\textbf{\textit{Solution.}}\par\nopagebreak
${stepsOf(e)}`, e.fig, 0.53) : String.raw`\par\smallskip\textbf{\textit{Solution.}}\par\nopagebreak
${stepsOf(e)}`)}
\par\nopagebreak\smallskip\colorbox{white}{\textbf{Answer:} ${clean(e.ans)}}
\end{example}`).join("\n");
  const LV = { 1: ["lv1", "Level 1 --- Knowledge \\& Understanding"], 2: ["lv2", "Level 2 --- Application"], 3: ["lv3", "Level 3 --- Hard: Thinking \\& Problem Solving"] };
  let n = 0;
  const practice = [1, 2, 3].map((lv) => {
    const ps = t.problems.filter((p) => p.level === lv);
    if (!ps.length) return "";
    return String.raw`\par\needspace{9cm}\medskip{\large\bfseries\color{${LV[lv][0]}}${LV[lv][1]}}\par\smallskip
` + ps.map((p) => { n++; return String.raw`\begin{qbox}{${LV[lv][0]}}{Problem ${n}}
${partLines(p.q)}
${p.fig ? sideBySide(String.raw`\workspace{${Math.max(p.space ?? 3.2, 5.6)}cm}`, p.fig, 0.55) : String.raw`\workspace{${p.space ?? 3.2}cm}`}
\end{qbox}`; }).join("\n");
  }).join("\n");
  // Last page: compact two-column question recap and answer key (one line or so per problem).
  const ordered = [1, 2, 3].flatMap((lv) => t.problems.filter((p) => p.level === lv));
  const list = (items) => String.raw`\begin{multicols}{2}\small
\begin{enumerate}[leftmargin=*,itemsep=4pt,label=\arabic*.]
${items.map((s) => String.raw`\item ${clean(s)}`).join("\n")}
\end{enumerate}
\end{multicols}`;
  const key = String.raw`\begin{recapbox}{Question Recap}
${list(ordered.map((p) => p.q))}
\end{recapbox}
\begin{recapbox}{$\checkmark$\ Answer Key}
${list(ordered.map((p) => p.ans))}
\end{recapbox}`; // practice problems get the answer key; Level 3 problems with `sol` also get a full worked solution
  const sols = ordered.map((p, i) => (p.sol && p.level === 3 ? String.raw`\begin{example}{lv3}{Problem ${i + 1} --- full solution}
${p.sol.map((s, k) => String.raw`\step{${k + 1}}{${clean(s)}}`).join("\n")}
\par\nopagebreak\smallskip\noindent\textbf{Answer:} ${clean(p.ans)}\par
\end{example}` : "")).filter(Boolean).join("\n");

  return PRE + String.raw`\fancyhead[R]{\footnotesize LINALG1 \textperiodcentered{} ${t.code}}
\begin{document}
\begin{center}
{\LARGE\bfseries\color{titleblue}Worksheet ${t.code} --- ${esc(t.title)}}\\[2pt]
{\small Linear Algebra I (University) \textperiodcentered{} Chapter 4: Span, Linear Independence and Bases \textperiodcentered{} Complete notes, worked examples, practice and answer key}
\end{center}
\begin{ideabox}
${t.bigideas}
\end{ideabox}
\begin{goalbox}
\begin{itemize}[leftmargin=*,itemsep=1pt]
${goals}
\end{itemize}
{\small\textbf{Course outcomes:} ${t.curriculum}}
${vocab}
\end{goalbox}
\begin{hookbox}
${t.hook}
\end{hookbox}

\sech{The Topic, Explained}
These notes are complete: everything needed for the examples and the practice is here, so the worksheet can be used on its own.
${concepts}
${summary}
\begin{tipbox}
\begin{itemize}[leftmargin=*,itemsep=2pt]
${tips}
\end{itemize}
\end{tipbox}

\needspace{12cm}\sech{Worked Examples}
${examples}

\clearpage
\sech{Practice --- ${t.code} ${esc(t.title)}}
Show your reasoning clearly in the space provided. Level 1 checks the skills, Level 2 applies them, and Level 3 is the hard part: multi-step problems that ask you to think and explain.
${practice}

\clearpage
\sech{Question Recap \& Answer Key}
${key}
${sols ? String.raw`\clearpage
\sech{Level 3 --- Full Solutions}
Every hard problem worked in full, in matrix form. Try each one first.
${sols}` : ""}
\end{document}
`;
}

/** Plain-text content for the worksheets.content column (the admin "regenerate" path). */
const plain = (s) => String(s).replace(/\\begin\{center\}[\s\S]*?\\end\{center\}/g, "").replace(/\\textbf\{([^{}]*)\}/g, "$1").replace(/\\emph\{([^{}]*)\}/g, "$1").replace(/\\(par|smallskip|medskip|noindent)\b/g, " ").replace(/\s+/g, " ").trim();
function contentOf(t) {
  let n = 0;
  return {
    grade: "LINALG1", title: t.title, intro: plain(t.bigideas),
    lesson: t.concepts.map((c) => [c.h, plain(c.lead + " " + (c.body ?? ""))]),
    examples: t.examples.map((e, i) => [`Example ${i + 1}: ${e.title}`, plain(e.q), plain(e.steps.join(" ")) + " Answer: " + plain(e.ans)]),
    questions: [1, 2, 3].flatMap((lv) => t.problems.filter((p) => p.level === lv)).map((p) => [`Problem ${++n}`, plain(p.q), plain(p.ans)]),
  };
}

fs.mkdirSync(OUT, { recursive: true });
let sb = null;
if (APPLY) {
  const { createClient } = await import("@supabase/supabase-js");
  const env = {};
  for (const line of fs.readFileSync(".env.local", "utf8").split("\n")) { const m = line.match(/^([A-Z0-9_]+)=(.*)$/); if (m) env[m[1]] = m[2].trim(); }
  sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
}
for (const code of codes) {
  const file = path.join(HERE, `w${code.replace(".", "_")}.mjs`);
  if (!fs.existsSync(file)) { console.log(`skip ${code}: no ${path.basename(file)}`); continue; }
  const t = (await import(pathToFileURL(file).href)).WS;
  // render the figures used by this worksheet (figs6 SVG -> PNG next to the .tex)
  const { PENDING } = await import(pathToFileURL(path.join(HERE, "figT.mjs")).href);
  const sharp = (await import("sharp")).default;
  for (const [name, svg] of PENDING) if (!fs.existsSync(path.join(OUT, name))) await sharp(Buffer.from(svg), { density: 300 }).png().toFile(path.join(OUT, name));
  if (t.examples.length !== 9) throw new Error(`${code}: need 9 examples (has ${t.examples.length})`);
  if (t.problems.length !== 13 || [[1, 3], [2, 5], [3, 5]].some(([lv, k]) => t.problems.filter((p) => p.level === lv).length !== k)) throw new Error(`${code}: need 13 problems (3 + 5 + 5 by level)`);
  // figures: the notes, the examples and the practice all need pictures
  const nf = (xs) => xs.filter((x) => x.fig).length;
  if (nf(t.concepts) < 5 || nf(t.examples) < 7 || nf(t.problems) < 4) throw new Error(`${code}: too few figures (notes ${nf(t.concepts)}/5, examples ${nf(t.examples)}/7, problems ${nf(t.problems)}/4)`);
  const name = `ws_${code}`;
  fs.writeFileSync(path.join(OUT, name + ".tex"), texDoc(t).replace(/“/g, "\\textquotedblleft{}").replace(/”/g, "\\textquotedblright{}").replace(/’/g, "'").replace(/§/g, "\\S{}").replace(/ā/g, "\\={a}").replace(/ī/g, "\\={\\i}").replace(/è/g, "\\`{e}").replace(/−/g, "{\\ensuremath{-}}").replace(/…/g, "\\ldots{}").replace(/✓/g, "\\ensuremath{\\checkmark}").replace(/ˣ/g, "\\textsuperscript{x}").replace(/ⁿ/g, "\\textsuperscript{n}").replace(/²/g, "\\textsuperscript{2}").replace(/³/g, "\\textsuperscript{3}").replace(/⁴/g, "\\textsuperscript{4}").replace(/⁵/g, "\\textsuperscript{5}").replace(/≈/g, "\\ensuremath{\\approx}").replace(/—/g, "---").replace(/–/g, "--").replace(/°/g, "\\ensuremath{^\\circ}").replace(/≤/g, "\\ensuremath{\\le}").replace(/≥/g, "\\ensuremath{\\ge}").replace(/⟂/g, "\\ensuremath{\\perp}").replace(/½/g, "\\ensuremath{\\tfrac12}").replace(/×/g, "\\ensuremath{\\times}").replace(/÷/g, "\\ensuremath{\\div}").replace(/→/g, "\\ensuremath{\\to}").replace(/Δ/g, "\\ensuremath{\\Delta}").replace(/≠/g, "\\ensuremath{\\ne}").replace(/π/g, "\\ensuremath{\\pi}").replace(/∠/g, "\\ensuremath{\\angle}").replace(/△/g, "\\ensuremath{\\triangle}").replace(/⅓/g, "\\ensuremath{\\tfrac13}").replace(/√/g, "\\ensuremath{\\surd}").replace(/Ś/g, "\\'{S}").replace(/⁻¹/g, "\\textsuperscript{\\ensuremath{-1}}").replace(/ℝ/g, "\\ensuremath{\\mathbb{R}}").replace(/‖/g, "\\ensuremath{\\|}").replace(/⊥/g, "\\ensuremath{\\perp}").replace(/∈/g, "\\ensuremath{\\in}").replace(/₁/g, "\\ensuremath{_1}").replace(/₂/g, "\\ensuremath{_2}").replace(/₃/g, "\\ensuremath{_3}").replace(/ᵢ/g, "\\ensuremath{_i}").replace(/ₙ/g, "\\ensuremath{_n}").replace(/ₖ/g, "\\ensuremath{_k}").replace(/Ω/g, "\\ensuremath{\\Omega}").replace(/±/g, "\\ensuremath{\\pm}").replace(/∞/g, "\\ensuremath{\\infty}").replace(/⁶/g, "\\textsuperscript{6}").replace(/θ/g, "\\ensuremath{\\theta}").replace(/⁰/g, "\\textsuperscript{0}").replace(/·/g, "\\ensuremath{\\cdot}").replace(/↔/g, "\\ensuremath{\\leftrightarrow}").replace(/⇔/g, "\\ensuremath{\\Leftrightarrow}").replace(/⇒/g, "\\ensuremath{\\Rightarrow}").replace(/ω/g, "\\ensuremath{\\omega}").replace(/∝/g, "\\ensuremath{\\propto}").replace(/ᵉ/g, "\\textsuperscript{e}").replace(/ʰ/g, "\\textsuperscript{h}").replace(/₀/g, "\\ensuremath{_0}").replace(/″/g, "\\ensuremath{''}").replace(/′/g, "\\ensuremath{'}").replace(/\\lt(?![a-zA-Z])/g, "<").replace(/\\gt(?![a-zA-Z])/g, ">"));
  try { execFileSync(BIN, ["-X", "compile", name + ".tex", "--outdir", "."], { cwd: OUT, stdio: "pipe" }); }
  catch (e) { console.error(`COMPILE FAIL ${code}:\n` + (e.stderr?.toString() || e.message).split("\n").filter((l) => /error|!|Undefined/i.test(l)).slice(0, 8).join("\n")); process.exit(1); }
  const pdf = fs.readFileSync(path.join(OUT, name + ".pdf"));
  const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`✓ ${code} ${t.title}: ${pages} pages, ${Math.round(pdf.length / 1024)} KB  (${path.join(OUT, name + ".pdf")})`);
  if (!APPLY) continue;
  const B = sb.storage.from("worksheets");
  const up = await B.upload(`${CID}/${code}_worksheet.pdf`, pdf, { upsert: true, contentType: "application/pdf" });
  if (up.error) throw up.error;
  const url = B.getPublicUrl(`${CID}/${code}_worksheet.pdf`).data.publicUrl;
  const row = { worksheet_url: url, worksheet_name: `${code}_worksheet.pdf`, answers_url: null, answers_name: null, content: contentOf(t), title: t.title };
  const { data: have, error: e1 } = await sb.from("worksheets").select("id").eq("course_id", CID).eq("code", code);
  if (e1) throw e1;
  // new worksheets have no row yet: insert at position chapter·1000 + lesson number
  const r = have.length
    ? await sb.from("worksheets").update(row).eq("course_id", CID).eq("code", code)
    : await sb.from("worksheets").insert({ ...row, course_id: CID, code, position: Number(code.split(".")[0]) * 1000 + Number(code.split(".")[1]), published: true });
  if (r.error) throw r.error;
  console.log(`  uploaded and ${have.length ? "linked" : "INSERTED as a new worksheet row"} (answer key is inside the same PDF)`);
}
