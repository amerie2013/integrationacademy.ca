// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/ws/w7_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 7.4 — Exponential Functions and Their Graphs (teacher edition).
import { svgT } from "../../ws/figT.mjs";
import { eDoc, P } from "../efig.mjs";
const S = String.raw;
const G = (curves, o, w = 5.2) => svgT(eDoc(curves, o), w);
const V = { view: { xmin: -3, xmax: 3, ymin: -1, ymax: 17 }, step: { x: 1, y: 2 } };

const EXAMPLES = [
  { title: "Graphique de croissance", q: S`Fais une table de valeurs pour $y=4^x$, $-2\le x\le2$, trace le graphique et donne ses propriétés.`, fig: G([(x) => 4 ** x], { ...V, points: [P(-1, 0.25, "(−1, 1/4)"), P(0, 1, "(0, 1)"), P(1, 4, "(1, 4)"), P(2, 16, "(2, 16)")] }),
    steps: [S`$y=\frac1{16},\ \frac14,\ 1,\ 4,\ 16$.`, S`Domaine : tous les $x$ réels; image $y>0$; coordonnée $y$ à l'origine $1$; asymptote $y=0$; croissante.`], ans: S`image $y>0$, asymptote $y=0$, croissante` },
  { title: "Graphique de décroissance", q: S`Trace $y=\left(\frac13\right)^x$, $-2\le x\le2$.`, fig: G([(x) => (1 / 3) ** x], { view: { xmin: -2.5, xmax: 3, ymin: -1, ymax: 10 }, step: { x: 1, y: 1 }, points: [P(-2, 9, "(−2, 9)"), P(0, 1, "(0, 1)"), P(2, 0.11, "(2, 1/9)")] }),
    steps: [S`$y=9,\ 3,\ 1,\ \frac13,\ \frac19$.`, S`Décroissante; image $y>0$; asymptote $y=0$ à droite.`], ans: S`décroissante, coordonnée $y$ à l'origine $1$` },
  { title: "Réflexions", q: S`Compare $y=1.25^x$ et $y=0.8^x$.`, fig: G([{ f: (x) => 1.25 ** x, color: "violet" }, { f: (x) => 0.8 ** x, color: "green" }], { view: { xmin: -6, xmax: 6, ymin: -0.5, ymax: 4 }, step: { x: 1, y: 0.5 }, points: [P(0, 1, "(0, 1)")] }),
    steps: [S`$0.8=\frac45=1.25^{-1}$, donc $0.8^x=1.25^{-x}$.`, S`Les graphiques sont des réflexions par rapport à l'axe des $y$; les deux passent par $(0,1)$.`], ans: S`images miroirs par rapport à l'axe des $y$` },
  { title: "Classer des tables", q: S`Classe ($x=0..3$) : D : $5,10,20,40$; E : $4,7,12,19$; F : $10,7,4,1$.`, fig: G([{ f: (x) => 5 * 2 ** x, color: "violet" }, { f: (x) => x * x + 2 * x + 4, color: "amber" }, { f: (x) => 10 - 3 * x, color: "green" }], { view: { xmin: 0, xmax: 3.2, ymin: 0, ymax: 42 }, step: { x: 1, y: 5 } }),
    steps: [S`D : rapports $2$ : exponentielle.`, S`E : différences $3,5,7$, deuxièmes différences $2$ : du second degré.`, S`F : différences $-3$ : affine.`], ans: S`D exponentielle, E du second degré, F affine` },
  { title: "Valeur initiale", q: S`Trace $y=3(2)^x$ et trouve sa coordonnée $y$ à l'origine et la valeur à $x=4$.`, fig: G([(x) => 3 * 2 ** x], { view: { xmin: -2, xmax: 4.3, ymin: -2, ymax: 52 }, step: { x: 1, y: 5 }, points: [P(0, 3, "(0, 3)"), P(4, 48, "(4, 48)")] }),
    steps: [S`Coordonnée $y$ à l'origine $3$.`, S`$3(2)^4=48$.`], ans: S`$3$; $48$` },
  { title: "Décroissance avec a", q: S`Trace $y=2(0.5)^x$; trouve la valeur à $x=-3$ et à $x=3$.`, fig: G([(x) => 2 * 0.5 ** x], { view: { xmin: -3.5, xmax: 4, ymin: -1, ymax: 18 }, step: { x: 1, y: 2 }, points: [P(-3, 16, "(−3, 16)"), P(3, 0.25, "(3, 1/4)")] }),
    steps: [S`$2(0.5)^{-3}=2(8)=16$.`, S`$2(0.5)^3=\frac14$.`], ans: S`$16$; $\frac14$` },
  { title: "Trouver l'équation", q: S`Une fonction exponentielle $y=a\cdot b^x$ passe par $(0,\,5)$ et $(1,\,15)$. Trouve-la, ainsi que $y(3)$.`, fig: G([(x) => 5 * 3 ** x], { view: { xmin: -1, xmax: 3.2, ymin: -5, ymax: 140 }, step: { x: 1, y: 20 }, points: [P(0, 5, "(0, 5)"), P(1, 15, "(1, 15)"), P(3, 135, "(3, 135)")] }),
    steps: [S`$a=5$; $b=\frac{15}5=3$.`, S`$y=5(3)^x$; $y(3)=135$.`], ans: S`$y=5(3)^x$; $135$` },
  { title: "Exponentielle ou cubique", q: S`Compare $y=3^x$ et $y=x^3$ pour $x=0,1,\dots,5$.`, fig: G([{ f: (x) => 3 ** x, color: "violet" }, { f: (x) => x ** 3, color: "green" }], { view: { xmin: 0, xmax: 5, ymin: 0, ymax: 250 }, step: { x: 1, y: 25 }, points: [P(3, 27, "(3, 27)")] }),
    steps: [S`$3^x$: $1,3,9,27,81,243$; $x^3$: $0,1,8,27,64,125$.`, S`Égales à $x=3$; $3^x$ prend ensuite de l'avance.`], ans: S`égales à $x=3$; $3^x$ plus grande pour $x>3$` },
  { title: "Résoudre à partir d'un graphique", q: S`Utilise le graphique de $y=2^x$ pour résoudre $2^x=32$ et $2^x=\frac14$.`, fig: G([(x) => 2 ** x], { view: { xmin: -3, xmax: 5.5, ymin: -2, ymax: 34 }, step: { x: 1, y: 4 }, lines: [{ m: 0, b: 32, color: "green", dash: true }], points: [P(5, 32, "(5, 32)"), P(-2, 0.25, "(−2, 1/4)")] }),
    steps: [S`$32=2^5$: $x=5$.`, S`$\frac14=2^{-2}$: $x=-2$.`], ans: S`$x=5$; $x=-2$` },
];

const PROBLEMS = [
  { level: 1, q: S`Donne la coordonnée $y$ à l'origine et l'asymptote de $y=9^x$.`, ans: S`$1$; $y=0$` },
  { level: 1, q: S`$y=0.35^x$ est-elle croissante ou décroissante?`, ans: S`décroissante` },
  { level: 1, q: S`Évalue $y=6(2)^x$ en $x=3$.`, ans: S`$48$` },
  { level: 2, q: S`Classe la table $x=0..3$ : $y=2,\ 6,\ 18,\ 54$.`, ans: S`exponentielle, rapport $3$` },
  { level: 2, q: S`Classe la table $x=0..3$ : $y=1,\ 4,\ 9,\ 16$.`, ans: S`second degré` },
  { level: 2, q: S`Fais une table de valeurs pour $y=\left(\frac14\right)^x$, $x=-2..2$.`, ans: S`$16,4,1,\frac14,\frac1{16}$` },
  { level: 2, q: S`Donne l'image de $y=7(1.5)^x$ et sa coordonnée $y$ à l'origine.`, ans: S`$y>0$; $7$` },
  { level: 2, q: S`Résous $3^x=\frac1{27}$.`, ans: S`$x=-3$` },
  { level: 3, space: 5, q: S`$y=a\cdot b^x$ passe par $(0,\,80)$ et $(2,\,20)$. Trouve $a$, $b$ et $y(3)$.`, ans: S`$a=80$, $b=\frac12$, $y(3)=10$` },
  { level: 3, space: 5, q: S`$y=a\cdot b^x$ passe par $(1,\,12)$ et $(3,\,108)$. Trouve $a$ et $b$.`, ans: S`$b=3$, $a=4$` },
  { level: 3, space: 5, q: S`Pour quel $x$ entier $2^x$ dépasse-t-elle $x^4$ pour la première fois, avec $x>2$? Utilise une table.`, ans: S`égales à $16$; $2^{17}>17^4$ : $x=17$` },
  { level: 3, space: 5, q: S`Explique pourquoi $y=1^x$ n'est pas appelée une fonction exponentielle.`, ans: S`$1^x=1$ : une droite horizontale, rapport constant de $1$` },
  { level: 3, space: 5, q: S`Esquisse $y=2^x$ et $y=-2^x$. Décris le lien entre elles et donne l'image de chacune.`, ans: S`réflexion par rapport à l'axe des $x$; $y>0$ et $y<0$` },
];

export const WS = {
  code: "7.4",
  title: "Les fonctions exponentielles et leurs graphiques",
  bigideas: S`Une fonction exponentielle $y=a\cdot b^x$ ($b>0$, $b\ne1$) multiplie $y$ par $b$ à chaque pas de $1$ en $x$. Si $b>1$, elle est croissante (croissance); si $0<b<1$, elle est décroissante (décroissance). Toute fonction $y=b^x$ a pour domaine tous les réels, pour image $y>0$, pour coordonnée $y$ à l'origine $1$ et pour asymptote $y=0$; $a$ est la coordonnée $y$ à l'origine. Tables : différences constantes — affine; deuxièmes différences constantes — du second degré; rapports constants — exponentielle.`,
  goals: ["Tracer $y=b^x$.", "Donner les propriétés clés.", "Interpréter $a$.", "Classer des relations à partir de tables."],
  curriculum: "B1.1, B1.2, B1.4",
  vocab: [["Fonction exponentielle", "$y=a\\cdot b^x$"], ["Asymptote", "$y=0$"], ["Rapport commun", "$\\frac{y_{n+1}}{y_n}$ constant"], ["Valeur initiale", "$a$"]],
  hook: S`Un grain de riz sur la première case d'un échiquier, deux sur la deuxième, quatre sur la troisième\dots{} Combien y en a-t-il sur la case $64$?`,
  concepts: [
    ["1. Croissance et décroissance", S`$b>1$ monte, $0<b<1$ descend; les deux passent par $(0,1)$ et ne touchent jamais $y=0$.
${G([{ f: (x) => 3 ** x, color: "violet" }, { f: (x) => (1 / 3) ** x, color: "green" }], { view: { xmin: -3, xmax: 3, ymin: -1, ymax: 10 }, step: { x: 1, y: 1 }, points: [P(0, 1, "(0, 1)")] })}`],
    ["2. Reconnaître à partir d'une table", S`Pas égaux en $x$ : vérifie les différences, puis les deuxièmes différences, puis les rapports.`],
  ],
  tips: ["$2^x\\ne2x$.", "L'image est $y>0$.", "Utilise les rapports seulement avec des pas égaux en $x$."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
