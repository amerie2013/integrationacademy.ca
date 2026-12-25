// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/ws/w3_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 3.3 — Solving Quadratic Equations by Factoring (teacher edition)
import { F, pt } from "../../ws/figT.mjs";
const S = String.raw;
const Z = (f, view, zeros, step) => F({ view, curves: [{ f, color: "violet" }], points: zeros.map((z) => pt(z, 0, null, "amber")), step });

const EXAMPLES = [
  { title: "Propriété du produit nul", q: S`Résous $(x-7)(2x+3)=0$.`,
    fig: Z((x) => (x - 7) * (2 * x + 3), { xmin: -3, xmax: 9, ymin: -40, ymax: 20 }, [7, -1.5], { x: 1, y: 10 }),
    steps: [S`\textbf{Règle :} si $ab=0$, alors $a=0$ ou $b=0$.`, S`$x-7=0\Rightarrow x=7$; $2x+3=0\Rightarrow x=-\tfrac32$.`, S`\textbf{Vérifier :} chacune annule un facteur \checkmark`],
    ans: S`$x=7$ ou $x=-\frac32$` },
  { title: "Facteur commun", q: S`Résous $4x^2=20x$.`,
    fig: Z((x) => 4 * x * x - 20 * x, { xmin: -1, xmax: 6, ymin: -28, ymax: 10 }, [0, 5], { x: 1, y: 5 }),
    steps: [S`\textbf{Ne divise pas par $x$.} Réécris : $4x^2-20x=0$.`, S`$4x(x-5)=0\Rightarrow x=0$ ou $x=5$.`, S`\textbf{Vérifier :} $4(25)=100=20(5)$ \checkmark`],
    ans: S`$x=0$ ou $x=5$` },
  { title: "Trinôme simple", q: S`Résous $x^2+3x=28$.`,
    fig: Z((x) => x * x + 3 * x - 28, { xmin: -9, xmax: 6, ymin: -32, ymax: 12 }, [-7, 4], { x: 1, y: 4 }),
    steps: [S`$x^2+3x-28=0$.`, S`$(x+7)(x-4)=0$.`, S`$x=-7$ ou $x=4$. \textbf{Vérifier :} $16+12=28$ \checkmark`],
    ans: S`$x=-7$ ou $x=4$` },
  { title: "Trinôme complexe", q: S`Résous $3x^2-7x=6$.`,
    fig: Z((x) => 3 * x * x - 7 * x - 6, { xmin: -2, xmax: 4, ymin: -12, ymax: 10 }, [3, -2 / 3], { x: 1, y: 2 }),
    steps: [S`$3x^2-7x-6=0$; $ac=-18$, $b=-7$ : $-9$ et $2$.`, S`$3x^2-9x+2x-6=3x(x-3)+2(x-3)=(x-3)(3x+2)$.`, S`$x=3$ ou $x=-\tfrac23$. \textbf{Vérifier :} $27-21=6$ \checkmark`],
    ans: S`$x=3$ ou $x=-\frac23$` },
  { title: "Différence de carrés", q: S`Résous $25x^2-16=0$.`,
    fig: Z((x) => 25 * x * x - 16, { xmin: -1.5, xmax: 1.5, ymin: -18, ymax: 15 }, [0.8, -0.8], { x: 0.5, y: 5 }),
    steps: [S`$(5x-4)(5x+4)=0$.`, S`$x=\pm\tfrac45$.`, S`\textbf{Vérifier :} $25(0.64)=16$ \checkmark`],
    ans: S`$x=\pm0.8$` },
  { title: "Carré parfait", q: S`Résous $9x^2-12x+4=0$.`,
    fig: Z((x) => (3 * x - 2) ** 2, { xmin: -0.5, xmax: 1.8, ymin: -1, ymax: 6 }, [2 / 3], { x: 0.5, y: 1 }),
    steps: [S`$(3x-2)^2=0$.`, S`$x=\tfrac23$ (racine double).`, S`Le graphique touche l'axe en $\tfrac23$ \checkmark`],
    ans: S`$x=\frac23$` },
  { title: "Un produit égal à un nombre", q: S`Résous $(x+1)(x-4)=6$.`,
    fig: F({ view: { xmin: -4, xmax: 7, ymin: -8, ymax: 14 }, curves: [{ f: (x) => (x + 1) * (x - 4), color: "violet" }], lines: [{ m: 0, b: 6, color: "green", dash: true }], points: [pt(5, 6, null, "amber"), pt(-2, 6, null, "amber")], step: { x: 1, y: 2 } }),
    steps: [S`\textbf{Pas zéro à droite :} développe : $x^2-3x-4=6\Rightarrow x^2-3x-10=0$.`, S`$(x-5)(x+2)=0\Rightarrow x=5$ ou $x=-2$.`, S`\textbf{Vérifier :} $(6)(1)=6$ \checkmark; $(-1)(-6)=6$ \checkmark`],
    ans: S`$x=5$ ou $x=-2$` },
  { title: "Éliminer les fractions", q: S`Résous $\tfrac14x^2-x=3$.`,
    fig: Z((x) => x * x / 4 - x - 3, { xmin: -4, xmax: 8, ymin: -5, ymax: 5 }, [6, -2]),
    steps: [S`Multiplie par $4$ : $x^2-4x=12\Rightarrow x^2-4x-12=0$.`, S`$(x-6)(x+2)=0$.`, S`$x=6$ ou $x=-2$. \textbf{Vérifier :} $9-6=3$ \checkmark`],
    ans: S`$x=6$ ou $x=-2$` },
  { title: "Grands coefficients", q: S`Résous $50x^2=35x+15$.`,
    fig: Z((x) => 50 * x * x - 35 * x - 15, { xmin: -0.8, xmax: 1.4, ymin: -25, ymax: 20 }, [1, -0.3], { x: 0.5, y: 5 }),
    steps: [S`$50x^2-35x-15=0\Rightarrow5(10x^2-7x-3)=0$.`, S`$ac=-30$, $b=-7$ : $-10$ et $3$ : $(x-1)(10x+3)=0$.`, S`$x=1$ ou $x=-0.3$. \textbf{Vérifier :} $50=35+15$ \checkmark`],
    ans: S`$x=1$ ou $x=-0.3$` },
];

const PROBLEMS = [
  { level: 1, q: S`Résous $(x+9)(x-2)=0$.`, ans: S`$-9$, $2$` },
  { level: 1, q: S`Résous $x^2-8x=0$.`, ans: S`$0$, $8$` },
  { level: 1, q: S`Résous $x^2+11x+30=0$.`, ans: S`$-5$, $-6$` },
  { level: 2, q: S`Résous $x^2=5x+24$.`, ans: S`$8$, $-3$` },
  { level: 2, q: S`Résous $2x^2+7x+3=0$.`, ans: S`$-\frac12$, $-3$` },
  { level: 2, q: S`Résous $16x^2=9$.`, ans: S`$\pm\frac34$` },
  { level: 2, q: S`Résous $x(x-5)=14$.`, ans: S`$7$, $-2$` },
  { level: 2, q: S`Résous $4x^2+4x+1=0$.`, ans: S`$-\frac12$` },
  { level: 3, space: 5, q: S`Résous $6x^2=x+15$.`, ans: S`$\frac53$, $-\frac32$` },
  { level: 3, space: 5, q: S`Résous $\frac12x^2+x=12$.`, ans: S`$4$, $-6$` },
  { level: 3, space: 5, q: S`Une racine de $x^2+bx-36=0$ est $4$. Trouve $b$ et l'autre racine.`, ans: S`$b=5$; $-9$` },
  { level: 3, space: 5, q: S`Résous $x^4-5x^2+4=0$ et esquisse $y=x^4-5x^2+4$ pour montrer les racines.`, fig: F({ view: { xmin: -3, xmax: 3, ymin: -3, ymax: 6 } }), ans: S`$\pm1$, $\pm2$` },
  { level: 3, space: 5, q: S`Un élève résout $x^2=7x$ en divisant par $x$ et obtient $x=7$. Explique l'erreur et résous correctement.`, ans: S`la division fait perdre $x=0$; $x(x-7)=0$ : $0$, $7$` },
];

export const WS = {
  code: "3.3",
  title: "Résoudre des équations du second degré en factorisant",
  bigideas: S`Si un produit est égal à zéro, l'un de ses facteurs doit être nul. Pour résoudre une équation du second degré, réécris-la donc sous la forme $ax^2+bx+c=0$, factorise complètement le membre de gauche et pose chaque facteur égal à zéro. Les racines sont les points d'intersection du graphique avec l'axe des $x$, et il faut vérifier chaque racine dans l'équation de départ.`,
  goals: ["Utiliser la propriété du produit nul.", "Réécrire et factoriser avant de résoudre.", "Résoudre avec chaque type de factorisation.", "Vérifier les racines."],
  curriculum: "A1.4, A1.5, A1.8",
  vocab: [["Propriété du produit nul", "$ab=0\\Rightarrow a=0$ ou $b=0$"], ["Racine", "solution"], ["Racine double", "une racine répétée"], ["Vérifier", "substituer dans l'équation de départ"]],
  hook: S`Si $a\times b=0$, que peux-tu dire de $a$ et de $b$? Si $a\times b=12$, peux-tu dire la même chose?`,
  concepts: [
    ["1. La méthode", S`(1) Réécris pour qu'un membre soit $0$. (2) Factorise complètement. (3) Pose chaque facteur contenant une variable égal à $0$. (4) Résous. (5) Vérifie.
${Z((x) => x * x - x - 12, { xmin: -5, xmax: 6, ymin: -14, ymax: 8 }, [-3, 4], { x: 1, y: 2 })}`],
    ["2. Pièges", S`Ne divise jamais par $x$ (on perd une racine). Il faut d'abord développer et réécrire un produit égal à un nombre non nul. Les facteurs constants ne sont jamais nuls.`],
  ],
  tips: ["Exigez l'étape de vérification chaque fois.", "Montrez le graphique en parallèle pour relier les racines et les points d'intersection.", "Utilisez l'exemple $100x^2=115x+35$ du programme comme défi de classe."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
