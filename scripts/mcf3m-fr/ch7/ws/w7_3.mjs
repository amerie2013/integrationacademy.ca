// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/ws/w7_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 7.3 — Rational Exponents (teacher edition).
import { svgT } from "../../ws/figT.mjs";
import { stripSvg, rep, eDoc, P } from "../efig.mjs";
const S = String.raw;
const ST = (rows, title = "", w = 7.6) => svgT(stripSvg(rows, title), w);
const G = (curves, o, w = 5.2) => svgT(eDoc(curves, o), w);

const EXAMPLES = [
  { title: "Racines carrées", q: S`Explique pourquoi $36^{\frac12}=6$ et évalue $121^{\frac12}$.`, fig: G([{ f: (x) => Math.sqrt(x), a: 0, color: "violet" }], { view: { xmin: -5, xmax: 130, ymin: -1, ymax: 13 }, step: { x: 20, y: 2 }, points: [P(36, 6, "(36, 6)"), P(121, 11, "(121, 11)")] }),
    steps: [S`$36^{\frac12}\cdot36^{\frac12}=36^1$, donc $36^{\frac12}$ a pour carré $36$ : $6$.`, S`$121^{\frac12}=\sqrt{121}=11$.`], ans: S`$6$; $11$` },
  { title: "Racine cubique", q: S`Évalue $216^{\frac13}$ et $(-125)^{\frac13}$.`, fig: G([{ f: (x) => Math.cbrt(x), color: "green" }], { view: { xmin: -150, xmax: 230, ymin: -7, ymax: 7 }, step: { x: 50, y: 1 }, points: [P(216, 6, "(216, 6)"), P(-125, -5, "(−125, −5)")] }),
    steps: [S`$6^3=216$: $216^{\frac13}=6$.`, S`$(-5)^3=-125$: $(-125)^{\frac13}=-5$.`], ans: S`$6$; $-5$` },
  { title: "Racine puis puissance", q: S`Évalue $27^{\frac43}$.`, fig: ST([{ label: "∛27", items: ["3"], color: "green" }, { label: "puissance 4", items: rep("3", 4) }]),
    steps: [S`$\sqrt[3]{27}=3$.`, S`$3^4=81$.`], ans: S`$81$` },
  { title: "Racine plus grande", q: S`Évalue $243^{\frac25}$.`, fig: ST([{ label: "⁵√243", items: ["3"], color: "green" }, { label: "carré", items: rep("3", 2) }]),
    steps: [S`$\sqrt[5]{243}=3$ (puisque $3^5=243$).`, S`$3^2=9$.`], ans: S`$9$` },
  { title: "Rationnel négatif", q: S`Évalue $36^{-\frac32}$.`, fig: ST([{ label: "√36", items: ["6"], color: "green" }, { label: "cube", items: rep("6", 3) }, { label: "inverse", items: ["1/216"], color: "red" }]),
    steps: [S`$\frac1{36^{3/2}}$.`, S`$\sqrt{36}=6$, $6^3=216$: $\frac1{216}$.`], ans: S`$\frac1{216}$` },
  { title: "Base fractionnaire", q: S`Évalue $\left(\frac{16}{81}\right)^{\frac34}$.`, fig: ST([{ label: "⁴√(16/81)", items: ["2/3"], color: "green" }, { label: "cube", items: rep("2/3", 3) }]),
    steps: [S`$\sqrt[4]{\frac{16}{81}}=\frac23$.`, S`$\left(\frac23\right)^3=\frac8{27}$.`], ans: S`$\frac8{27}$` },
  { title: "Loi du produit", q: S`Évalue $5^{\frac13}\times5^{\frac53}$.`, fig: ST([{ label: "exposants", items: ["1/3", "+", "5/3", "=", "2"] }]),
    steps: [S`$5^{\frac13+\frac53}=5^2$.`, S`$=25$.`], ans: S`$25$` },
  { title: "Algèbre", q: S`Simplifie $\left(a^{\frac23}b^{\frac14}\right)^{12}$.`, fig: ST([{ label: "a", items: ["2/3", "×", "12", "=", "8"] }, { label: "b", items: ["1/4", "×", "12", "=", "3"], color: "green" }]),
    steps: [S`$a^{\frac23\times12}=a^8$.`, S`$b^{\frac14\times12}=b^3$.`], ans: S`$a^8b^3$` },
  { title: "Aire et côté", q: S`Un carré a une aire de $50$ cm$^2$. Écris son côté sous forme de puissance de $50$ et évalue à deux décimales près. Trouve ensuite sa diagonale.`, fig: G([{ f: (x) => Math.sqrt(x), a: 0, color: "violet" }], { view: { xmin: -2, xmax: 60, ymin: -0.5, ymax: 9 }, step: { x: 10, y: 1 }, points: [P(50, 7.07, "(50, 7.07)")], xlabel: "A", ylabel: "s" }),
    steps: [S`$s=50^{\frac12}\approx7.07$ cm.`, S`Diagonale $=s\sqrt2=(50\cdot2)^{\frac12}=10$ cm.`], ans: S`$\approx7.07$ cm; $10$ cm` },
];

const PROBLEMS = [
  { level: 1, q: S`Évalue $144^{\frac12}$.`, ans: S`$12$` },
  { level: 1, q: S`Évalue $343^{\frac13}$.`, ans: S`$7$` },
  { level: 1, q: S`Écris $\sqrt[4]{x^3}$ sous forme de puissance de $x$.`, ans: S`$x^{\frac34}$` },
  { level: 2, q: S`Évalue $64^{\frac56}$.`, ans: S`$2^5=32$` },
  { level: 2, q: S`Évalue $100^{-\frac32}$.`, ans: S`$\frac1{1000}$` },
  { level: 2, q: S`Évalue $\left(\frac{8}{125}\right)^{-\frac13}$.`, ans: S`$\frac52$` },
  { level: 2, q: S`Évalue $3^{\frac12}\times3^{\frac32}$.`, ans: S`$9$` },
  { level: 2, q: S`Évalue $(-32)^{\frac35}$.`, ans: S`$(-2)^3=-8$` },
  { level: 3, space: 5, q: S`Évalue $\frac{16^{\frac34}\times4^{-\frac12}}{8^{\frac13}}$.`, ans: S`$\frac{8\times\frac12}{2}=2$` },
  { level: 3, space: 5, q: S`Simplifie $\frac{x^{\frac32}\cdot x^{\frac12}}{x^{-1}}$.`, ans: S`$x^3$` },
  { level: 3, space: 5, q: S`Résous $9^x=243$.`, ans: S`$3^{2x}=3^5$: $x=\frac52$` },
  { level: 3, space: 5, q: S`Un cube a une aire totale de $96$ cm$^2$. Utilise des exposants pour trouver son volume.`, ans: S`face $16$, côté $4$, volume $64$ cm$^3$` },
  { level: 3, space: 5, q: S`Explique pourquoi $(-81)^{\frac14}$ n'est pas un nombre réel alors que $(-27)^{\frac13}$ en est un.`, ans: S`racine paire d'un nombre négatif, par opposition à une racine impaire` },
];

export const WS = {
  code: "7.3",
  title: "Les exposants rationnels",
  bigideas: S`Pour que les lois des exposants soient valables, $b^{\frac1n}$ doit être la racine $n$-ième : $(b^{\frac1n})^n=b$. Alors $b^{\frac mn}=\left(\sqrt[n]b\right)^m$ — le dénominateur est la racine et le numérateur, la puissance. Un exposant rationnel négatif signifie qu'on prend l'inverse. Les racines paires de nombres négatifs ne sont pas réelles.`,
  goals: ["Relier $b^{\\frac1n}$ aux racines.", "Évalue $b^{\\frac mn}$.", "Travailler avec des exposants rationnels négatifs.", "Simplifier à l'aide des lois."],
  curriculum: "B1.3 (approfondissement)",
  vocab: [["$b^{\\frac1n}$", "$\\sqrt[n]b$"], ["$b^{\\frac mn}$", "$(\\sqrt[n]b)^m$"], ["Radical", "une expression avec une racine"], ["Exposant rationnel", "un exposant fractionnaire"]],
  hook: S`Si $9^{x}\times9^{x}=9$, que doit valoir $x$? Que vaut $9^{x}$?`,
  concepts: [
    ["1. Les racines comme puissances", S`$b^{\frac12}=\sqrt b$, $b^{\frac13}=\sqrt[3]b$.
${G([{ f: (x) => Math.sqrt(x), a: 0, color: "violet" }, { f: (x) => Math.cbrt(x), color: "green" }], { view: { xmin: -1, xmax: 30, ymin: -0.5, ymax: 6 }, step: { x: 5, y: 1 }, points: [P(25, 5, "(25, 5)"), P(27, 3, "(27, 3)")] })}`],
    ["2. La racine, puis la puissance", S`$b^{\frac mn}=\left(\sqrt[n]b\right)^m$ garde de petits nombres.`],
  ],
  tips: ["Dénominateur = racine.", "Exposant négatif → l'inverse d'abord.", "Les racines impaires de nombres négatifs sont permises."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
