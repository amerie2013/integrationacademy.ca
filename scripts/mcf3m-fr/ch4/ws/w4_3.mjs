// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/ws/w4_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 4.3 — The Quadratic Formula (teacher edition)
import { F, pt } from "../../ws/figT.mjs";
const S = String.raw;
const Z = (f, view, zs, step) => F({ view, curves: [{ f, color: "violet" }], points: zs.map(([x, l]) => ({ x, y: 0, label: l, color: "amber" })), step });

const EXAMPLES = [
  { title: "Racines entières", q: S`Résous $x^2+x-20=0$ avec la formule.`,
    fig: Z((x) => x * x + x - 20, { xmin: -7, xmax: 6, ymin: -22, ymax: 10 }, [[4, "(4, 0)"], [-5, "(−5, 0)"]], { x: 1, y: 4 }),
    steps: [S`$a=1$, $b=1$, $c=-20$; $D=1+80=81$.`, S`$x=\frac{-1\pm9}2$ : $x=4$ ou $x=-5$.`, S`\textbf{Vérifier en factorisant :} $(x+5)(x-4)$ \checkmark`],
    ans: S`$4$, $-5$` },
  { title: "Racines rationnelles", q: S`Résous $6x^2-x-2=0$.`,
    fig: Z((x) => 6 * x * x - x - 2, { xmin: -1.5, xmax: 1.5, ymin: -3, ymax: 6 }, [[2 / 3, "(0.67, 0)"], [-0.5, "(−0.5, 0)"]], { x: 0.5, y: 1 }),
    steps: [S`$D=1+48=49$.`, S`$x=\frac{1\pm7}{12}$ : $\frac23$ ou $-\frac12$.`, S`$D$, un carré parfait $\Rightarrow$ elle se factorise : $(3x-2)(2x+1)$ \checkmark`],
    ans: S`$\frac23$, $-\frac12$` },
  { title: "Des racines irrationnelles", q: S`Résous $x^2-2x-4=0$ de façon exacte, puis avec deux décimales.`,
    fig: Z((x) => x * x - 2 * x - 4, { xmin: -3, xmax: 5, ymin: -6, ymax: 6 }, [[1 + Math.sqrt(5), "(3.24, 0)"], [1 - Math.sqrt(5), "(−1.24, 0)"]], { x: 1, y: 1 }),
    steps: [S`$D=4+16=20$.`, S`$x=\frac{2\pm\sqrt{20}}2=1\pm\sqrt5$.`, S`$\approx3.24$, $-1.24$.`],
    ans: S`$1\pm\sqrt5$` },
  { title: "b négatif", q: S`Résous $3x^2-7x+1=0$ à deux décimales près.`,
    fig: Z((x) => 3 * x * x - 7 * x + 1, { xmin: -1, xmax: 3, ymin: -4, ymax: 6 }, [[(7 + Math.sqrt(37)) / 6, "(2.18, 0)"], [(7 - Math.sqrt(37)) / 6, "(0.15, 0)"]], { x: 1, y: 1 }),
    steps: [S`$-b=7$; $D=49-12=37$.`, S`$x=\frac{7\pm\sqrt{37}}6$.`, S`$\approx2.18$ et $0.15$.`],
    ans: S`$\approx2.18$, $0.15$` },
  { title: "Réécrire", q: S`Résous $2x^2=4x+3$.`,
    fig: Z((x) => 2 * x * x - 4 * x - 3, { xmin: -2, xmax: 4, ymin: -6, ymax: 8 }, [[1 + Math.sqrt(10) / 2, "(2.58, 0)"], [1 - Math.sqrt(10) / 2, "(−0.58, 0)"]], { x: 1, y: 2 }),
    steps: [S`$2x^2-4x-3=0$; $D=16+24=40$.`, S`$x=\frac{4\pm\sqrt{40}}4=1\pm\frac{\sqrt{10}}2$.`, S`$\approx2.58$, $-0.58$.`],
    ans: S`$1\pm\frac{\sqrt{10}}2$` },
  { title: "Aucune racine réelle", q: S`Résous $2x^2+3x+5=0$.`,
    fig: F({ view: { xmin: -3, xmax: 2, ymin: -1, ymax: 10 }, curves: [{ f: (x) => 2 * x * x + 3 * x + 5, color: "violet" }], points: [pt(-0.75, 3.875, null, "amber")] }),
    steps: [S`$D=9-40=-31<0$.`, S`Pas de racine carrée réelle : aucune racine réelle.`, S`Le minimum du graphique, $3.875$, est au-dessus de l'axe \checkmark`],
    ans: S`aucune racine réelle` },
  { title: "Le développement, avec des nombres", q: S`Résous $x^2+6x+2=0$ en complétant le carré, et compare avec la formule.`,
    fig: Z((x) => x * x + 6 * x + 2, { xmin: -7, xmax: 1, ymin: -8, ymax: 4 }, [[-3 + Math.sqrt(7), "(−0.35, 0)"], [-3 - Math.sqrt(7), "(−5.65, 0)"]], { x: 1, y: 1 }),
    steps: [S`$x^2+6x=-2\Rightarrow x^2+6x+9=7\Rightarrow(x+3)^2=7$.`, S`$x=-3\pm\sqrt7$.`, S`\textbf{Formule :} $\frac{-6\pm\sqrt{28}}2=-3\pm\sqrt7$ \checkmark`],
    ans: S`$-3\pm\sqrt7$` },
  { title: "Des décimales dans l'équation", q: S`Résous $0.2x^2-1.5x+2=0$.`,
    fig: Z((x) => 0.2 * x * x - 1.5 * x + 2, { xmin: 0, xmax: 7, ymin: -1, ymax: 2.5 }, [[(7.5 + Math.sqrt(16.25)) / 2, "(5.77, 0)"], [(7.5 - Math.sqrt(16.25)) / 2, "(1.73, 0)"]], { x: 1, y: 0.5 }),
    steps: [S`Multiplie par $10$ : $2x^2-15x+20=0$.`, S`$D=225-160=65$; $x=\frac{15\pm\sqrt{65}}4$.`, S`$\approx5.77$, $1.73$.`],
    ans: S`$\approx5.77$, $1.73$` },
  { title: "Contexte", q: S`Une pierre : $h(t)=-4.9t^2+12t+20$. Quand touche-t-elle le sol?`,
    fig: F({ view: { xmin: -0.3, xmax: 3.8, ymin: -2, ymax: 30 }, curves: [{ f: (t) => -4.9 * t * t + 12 * t + 20, a: 0, b: 3.59, color: "violet" }], points: [pt(3.59, 0, null, "amber")], step: { x: 0.5, y: 5 } }),
    steps: [S`$a=-4.9$, $b=12$, $c=20$; $D=144+392=536$.`, S`$t=\frac{-12\pm23.15}{-9.8}$ : $t\approx3.59$ ou $-1.14$.`, S`On rejette la valeur négative : elle touche le sol après environ $3.59$ s.`],
    ans: S`$\approx3.59$ s` },
];

const PROBLEMS = [
  { level: 1, q: S`Donne $a$, $b$, $c$ pour $5x^2=3-2x$ après avoir réécrit l'équation.`, ans: S`$5x^2+2x-3=0$: $5,2,-3$` },
  { level: 1, q: S`Résous $x^2-5x+6=0$ avec la formule.`, ans: S`$2$, $3$` },
  { level: 1, q: S`Résous $x^2+4x-1=0$ de façon exacte.`, ans: S`$-2\pm\sqrt5$` },
  { level: 2, q: S`Résous $2x^2+5x-1=0$ à deux décimales près.`, ans: S`$0.19$, $-2.69$` },
  { level: 2, q: S`Résous $3x^2=x+5$ à deux décimales près.`, ans: S`$1.47$, $-1.14$` },
  { level: 2, q: S`Résous $x^2-6x+10=0$.`, ans: S`aucune racine réelle ($D=-4$)` },
  { level: 2, q: S`Résous $4x^2-4x-1=0$ de façon exacte.`, ans: S`$\frac{1\pm\sqrt2}2$` },
  { level: 2, q: S`Résous $0.5x^2-x-3=0$ à deux décimales près.`, ans: S`$3.65$, $-1.65$` },
  { level: 3, space: 5, q: S`$h(t)=-5t^2+18t+4$. Trouve quand l'objet touche le sol, avec deux décimales.`, ans: S`$\approx3.81$ s` },
  { level: 3, space: 5, q: S`Résous $x(x+4)=2(x+6)$ à l'aide de la formule et vérifie en factorisant.`, ans: S`$x^2+2x-12=0$ : $-1\pm\sqrt{13}$ (ne se factorise pas)` },
  { level: 3, space: 5, q: S`Complète le carré dans $ax^2+bx+c=0$ pour établir la formule quadratique. Montre chaque étape.`, ans: S`voir le tableau des notes` },
  { level: 3, space: 5, q: S`Résous $x^2-2x-6=0$ graphiquement (estimation), en complétant le carré et avec la formule. Compare les méthodes.`, fig: F({ view: { xmin: -3, xmax: 5, ymin: -8, ymax: 6 } }), ans: S`$1\pm\sqrt7\approx3.65,-1.65$` },
  { level: 3, space: 5, q: S`La puissance d'un appareil est $P=20I-2.5I^2$. Pour quels courants $P=30$ W?`, ans: S`$I^2-8I+12=0$: $2$ A, $6$ A` },
];

export const WS = {
  code: "4.3",
  title: "La formule quadratique",
  bigideas: S`Compléter le carré dans $ax^2+bx+c=0$ donne la formule quadratique $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$, qui résout toute équation du second degré. Réécris sous la forme $=0$, lis $a,b,c$ avec leurs signes, simplifie d'abord le discriminant, et donne des racines exactes ou décimales selon le besoin. Comparée à la factorisation et au graphique, elle est plus lente, mais elle fonctionne toujours.`,
  goals: ["Suivre le développement de la formule.", "Utiliser la formule avec des réponses exactes et décimales.", "Réécrire et déterminer les coefficients.", "Comparer des stratégies de résolution."],
  curriculum: "A1.6, A1.8",
  vocab: [["Formule quadratique", "$x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$"], ["Discriminant", "$b^2-4ac$"], ["Racine exacte", "avec un radical"], ["Racine approchée", "valeur décimale arrondie"]],
  hook: S`Essaie de factoriser $x^2-4x+1$. Pourquoi est-ce impossible? Y a-t-il quand même une solution? Regarde son graphique.`,
  concepts: [
    ["1. Développement", S`\begin{center}\begin{tabular}{@{}ll@{}}$ax^2+bx+c=0$ & diviser par $a$, déplacer $\frac ca$\\ $x^2+\frac bax=-\frac ca$ & additionner $\frac{b^2}{4a^2}$\\ $\left(x+\frac b{2a}\right)^2=\frac{b^2-4ac}{4a^2}$ & prendre la racine carrée\\ $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$ & \end{tabular}\end{center}`],
    ["2. L'utiliser", S`Réécris; note $a,b,c$; calcule $D$; substitue; simplifie les radicaux; arrondis au besoin; rejette les racines impossibles en contexte.
${Z((x) => x * x - 4 * x + 1, { xmin: -1, xmax: 5, ymin: -4, ymax: 6 }, [[2 + Math.sqrt(3), "(3.73, 0)"], [2 - Math.sqrt(3), "(0.27, 0)"]])}`],
    ["3. Choisir une méthode", S`Factorisation : rapide si elle fonctionne. Graphique : montre l'allure, donne des estimations. Formule : fonctionne toujours, exacte.`],
  ],
  tips: ["Mettez des parenthèses pour les valeurs négatives.", "Divisez TOUT le numérateur par $2a$.", "Calculez d'abord $D$."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
