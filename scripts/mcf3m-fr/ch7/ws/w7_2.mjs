// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/ws/w7_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 7.2 — Zero and Negative Exponents (teacher edition).
import { svgT } from "../../ws/figT.mjs";
import { stripSvg, rep, eDoc, P } from "../efig.mjs";
const S = String.raw;
const ST = (rows, title = "", w = 7.6) => svgT(stripSvg(rows, title), w);
const G = (curves, o, w = 5.2) => svgT(eDoc(curves, o), w);

const EXAMPLES = [
  { title: "La régularité", q: S`Poursuis la régularité $3^3=27$, $3^2=9$, $3^1=3$ jusqu'à $3^{-2}$.`, fig: G([(x) => 3 ** x], { view: { xmin: -2.5, xmax: 3.3, ymin: -1, ymax: 28 }, step: { x: 1, y: 3 }, points: [P(-2, 0.11, "(−2, 1/9)"), P(-1, 0.33, "(−1, 1/3)"), P(0, 1, "(0, 1)"), P(3, 27, "(3, 27)")] }),
    steps: [S`Chaque pas vers le bas divise par $3$.`, S`$3^0=1$, $3^{-1}=\frac13$, $3^{-2}=\frac19$.`], ans: S`$1,\ \frac13,\ \frac19$` },
  { title: "Exposants nuls", q: S`Évalue $8^0$, $(-6)^0$, $-6^0$ et $4\cdot5^0$.`, fig: ST([{ label: "(−6)⁰", items: ["1"], color: "green" }, { label: "−6⁰", items: ["−", "1"], color: "red" }, { label: "4 · 5⁰", items: ["4", "·", "1"] }]),
    steps: [S`$8^0=1$; $(-6)^0=1$.`, S`$-6^0=-(6^0)=-1$.`, S`$4\cdot5^0=4\cdot1=4$.`], ans: S`$1,\ 1,\ -1,\ 4$` },
  { title: "Un exposant négatif", q: S`Évalue $6^{-2}$.`, fig: ST([{ label: "6⁻²", items: ["1", "/", "6", "6"], colors: ["green", "green", "violet", "violet"] }]),
    steps: [S`$6^{-2}=\frac1{6^2}$.`, S`$=\frac1{36}$.`], ans: S`$\frac1{36}$` },
  { title: "Les parenthèses comptent", q: S`Évalue $(-2)^{-4}$ et $-2^{-4}$.`, fig: ST([{ label: "(−2)⁻⁴", items: ["1/16"], color: "green" }, { label: "−2⁻⁴", items: ["−1/16"], color: "red" }]),
    steps: [S`$(-2)^{-4}=\frac1{(-2)^4}=\frac1{16}$.`, S`$-2^{-4}=-\frac1{2^4}=-\frac1{16}$.`], ans: S`$\frac1{16}$; $-\frac1{16}$` },
  { title: "Base fractionnaire", q: S`Évalue $\left(\frac34\right)^{-3}$.`, fig: ST([{ label: "renverser", items: ["4/3"], color: "violet" }, { label: "cube", items: ["4/3", "4/3", "4/3"], color: "green" }]),
    steps: [S`Renverse : $\left(\frac43\right)^3$.`, S`$=\frac{64}{27}$.`], ans: S`$\frac{64}{27}$` },
  { title: "Somme d'inverses", q: S`Évalue $2^{-1}+4^{-1}$.`, fig: ST([{ label: "2⁻¹ + 4⁻¹", items: ["1/2", "+", "1/4"] }, { label: "=", items: ["3/4"], color: "green" }]),
    steps: [S`$\frac12+\frac14$.`, S`$=\frac34$.`], ans: S`$\frac34$` },
  { title: "Loi du produit", q: S`Évalue $7^{-3}\times7^{5}$.`, fig: ST([{ label: "exposants", items: ["−3", "+", "5", "=", "2"] }]),
    steps: [S`$7^{-3+5}=7^2$.`, S`$=49$.`], ans: S`$49$` },
  { title: "Puissance d'une puissance", q: S`Évalue $(10^{-2})^{-3}$.`, fig: ST([{ label: "exposants", items: ["−2", "×", "−3", "=", "6"] }]),
    steps: [S`$10^{(-2)(-3)}=10^6$.`, S`$=1\,000\,000$.`], ans: S`$10^6$` },
  { title: "Algèbre", q: S`Simplifie $\frac{a^{-4}b^{3}}{a^{2}b^{-2}}$ avec des exposants positifs.`, fig: ST([{ label: "a: −4 − 2", items: rep("1/a", 6), color: "green" }, { label: "b: 3 − (−2)", items: rep("b", 5) }]),
    steps: [S`$a^{-4-2}=a^{-6}$.`, S`$b^{3+2}=b^5$.`, S`$\frac{b^5}{a^6}$.`], ans: S`$\frac{b^5}{a^6}$` },
];

const PROBLEMS = [
  { level: 1, q: S`Évalue $12^0$ et $-12^0$.`, ans: S`$1$; $-1$` },
  { level: 1, q: S`Évalue $4^{-3}$.`, ans: S`$\frac1{64}$` },
  { level: 1, q: S`Évalue $\left(\frac15\right)^{-2}$.`, ans: S`$25$` },
  { level: 2, q: S`Évalue $(-3)^{-2}$ et $-3^{-2}$.`, ans: S`$\frac19$; $-\frac19$` },
  { level: 2, q: S`Évalue $\left(\frac25\right)^{-3}$.`, ans: S`$\frac{125}8$` },
  { level: 2, q: S`Évalue $5^{-4}\times5^{6}$.`, ans: S`$25$` },
  { level: 2, q: S`Évalue $3^{-1}+6^{-1}$.`, ans: S`$\frac12$` },
  { level: 2, q: S`Simplifie $x^{-5}\cdot x^{2}$ avec un exposant positif.`, ans: S`$\frac1{x^3}$` },
  { level: 3, space: 5, q: S`Évalue $\frac{2^{-3}\times2^{7}}{2^{-2}}$.`, ans: S`$2^6=64$` },
  { level: 3, space: 5, q: S`Simplifie $\left(\frac{3x^{-2}}{y^{3}}\right)^{-2}$.`, ans: S`$\frac{x^4y^6}9$` },
  { level: 3, space: 5, q: S`Évalue $\left(4^{-1}-5^{-1}\right)^{-1}$.`, ans: S`$\left(\frac1{20}\right)^{-1}=20$` },
  { level: 3, space: 5, q: S`Trouve $n$ si $\frac{1}{8}\times2^{n}=2^{5}$.`, ans: S`$2^{-3+n}=2^5$: $n=8$` },
  { level: 3, space: 5, q: S`Explique, à l'aide de la loi du quotient, pourquoi $0^0$ n'est pas défini alors que $5^0=1$.`, ans: S`$\frac{0^n}{0^n}=\frac00$ n'est pas défini` },
];

export const WS = {
  code: "7.2",
  title: "Les exposants nuls et négatifs",
  bigideas: S`Pour que les lois des exposants continuent de fonctionner, $b^0=1$ et $b^{-n}=\frac1{b^n}$ pour $b\ne0$. Un exposant négatif signifie inverse, et non une valeur négative. Pour les fractions, $\left(\frac ab\right)^{-n}=\left(\frac ba\right)^n$. Toutes les lois de la leçon 7.1 s'appliquent encore; écris les réponses finales avec des exposants positifs.`,
  goals: ["Expliquer $b^0=1$ et $b^{-n}=\\frac1{b^n}$.", "Évaluer des puissances à exposants entiers.", "Appliquer les lois avec des exposants négatifs.", "Simplifier des expressions algébriques."],
  curriculum: "B1.3",
  vocab: [["Exposant zéro", "$b^0=1$"], ["Exposant négatif", "$b^{-n}=\\frac1{b^n}$"], ["Inverse", "$\\frac1x$; renverse une fraction"], ["Forme positive", "aucun exposant négatif"]],
  hook: S`$\frac{5^2}{5^2}=1$ et $\frac{5^2}{5^2}=5^0$. Que doit valoir $5^0$?`,
  concepts: [
    ["1. La régularité", S`Diminuer l'exposant de un divise par la base.
${G([(x) => 2 ** x], { view: { xmin: -3.5, xmax: 3.5, ymin: -0.5, ymax: 9 }, points: [P(-2, 0.25, "(−2, 1/4)"), P(0, 1, "(0, 1)"), P(3, 8, "(3, 8)")] })}`],
    ["2. Utiliser les lois", S`$b^{-m}b^{n}=b^{n-m}$, $(b^{-m})^{-n}=b^{mn}$.`],
  ],
  tips: ["Exposant négatif → inverse.", "Renverse les fractions.", "Vérifie les parenthèses avec les bases négatives."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
