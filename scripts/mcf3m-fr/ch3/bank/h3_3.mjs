// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/bank/h3_3.mjs — modifier i18n/, pas ce fichier.
// 3.3 Solving Quadratic Equations by Factoring — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "3.3 Résoudre des équations du second degré en factorisant";
export const Q = [
  num(S`Résous $100x^2=115x+35$; entre la racine positive.`, 1.4, "5(20x² − 23x − 7) = 5(5x − 7)(4x + 1).", planeDoc({ view: { xmin: -1, xmax: 2, ymin: -70, ymax: 40 }, curves: [{ f: (x) => 100 * x * x - 115 * x - 35, color: "violet" }], step: { x: 0.5, y: 10 } }), 1e-9),
  num(S`Résous $6x^2=7x+20$; entre la racine positive.`, 2.5, "(2x − 5)(3x + 4).", null, 1e-9),
  num(S`Résous $(2x+1)(x-2)=x+4$; entre la racine positive.`, 3, "2x² − 3x − 2 = x + 4 ⇒ 2x² − 4x − 6 = 0 ⇒ 2(x − 3)(x + 1) = 0."),
  num(S`Résous $x^4-10x^2+9=0$; entre la plus grande des racines.`, 3, "(x² − 1)(x² − 9).", planeDoc({ view: { xmin: -4, xmax: 4, ymin: -18, ymax: 12 }, curves: [{ f: (x) => x ** 4 - 10 * x * x + 9, color: "violet" }], step: { x: 1, y: 3 } })),
  num(S`Résous $(x+2)^2-7(x+2)+12=0$; entre la plus grande racine.`, 2, "u = x + 2: (u − 3)(u − 4) ⇒ x = 1, 2."),
  num(S`Une racine de $2x^2+bx-12=0$ est $4$. Entre l'autre racine.`, -1.5, "32 + 4b − 12 = 0 ⇒ b = −5; (2x + 3)(x − 4).", null, 1e-9),
  num(S`Pour quel $k$ est-ce que $x=-2$ est une racine de $3x^2+kx-10=0$?`, 1, "12 − 2k − 10 = 0."),
  num(S`Résous $\tfrac13x^2+\tfrac23x=5$; entre la racine positive.`, 3, "x² + 2x − 15 = 0."),
  ms(S`Choisis toutes les racines de $2x^3-8x^2-10x=0$.`, ["0", "5", "−1", "1", "−5"], [0, 1, 2], "2x(x² − 4x − 5) = 2x(x − 5)(x + 1)."),
  mc(S`Quelle équation a pour racines $\tfrac23$ et $-\tfrac52$?`, S`$6x^2+11x-10=0$`, [S`$6x^2-11x-10=0$`, S`$6x^2+11x+10=0$`, S`$x^2+11x-10=0$`], "(3x − 2)(2x + 5) = 6x² + 11x − 10."),
  tf(S`On peut résoudre $x^2+9=0$ en factorisant sur les nombres réels.`, false, "Une somme de carrés n'a ni facteurs réels ni racines réelles."),
  num(S`Le produit de deux entiers consécutifs dépasse le plus petit de $64$. Entre le plus petit entier, s'il est positif.`, 8, "n(n + 1) = n + 64 ⇒ n² = 64 ⇒ n = 8 (positif)."),
  num(S`Résous $x^2-6x=-9$.`, 3, "(x − 3)² = 0."),
  num(S`Résous $25x^2+10x+1=0$ (forme décimale).`, -0.2, "(5x + 1)².", null, 1e-9),
  mc("La figure montre le graphique de y = 3x² + 5x − 2. Quel énoncé est vrai?", S`ses racines sont $\tfrac13$ et $-2$`, [S`ses racines sont $-\tfrac13$ et $2$`, S`ses racines sont $3$ et $-2$`, S`elle n'a aucune racine réelle`], "(3x − 1)(x + 2).", planeDoc({ view: { xmin: -3, xmax: 1.5, ymin: -5, ymax: 8 }, curves: [{ f: (x) => 3 * x * x + 5 * x - 2, color: "violet" }], points: [{ x: 1 / 3, y: 0, label: "(0.33, 0)", color: "amber" }, { x: -2, y: 0, label: "(−2, 0)", color: "amber" }], step: { x: 0.5, y: 1 } })),
  mc("La figure montre le graphique de y = x² − x et la droite y = 2x + 4. Résous x² − x = 2x + 4.", S`$x=-1$ ou $x=4$`, [S`$x=1$ ou $x=-4$`, S`$x=0$ ou $x=1$`, S`$x=4$ seulement`], "x² − 3x − 4 = 0.", planeDoc({ view: { xmin: -3, xmax: 6, ymin: -2, ymax: 14 }, curves: [{ f: (x) => x * x - x, color: "violet" }], lines: [{ m: 2, b: 4, color: "blue" }], points: [{ x: -1, y: 2, label: "(−1, 2)", color: "amber" }, { x: 4, y: 12, label: "(4, 12)", color: "amber" }], step: { x: 1, y: 2 } })),
  num(S`Résous $(3x-1)^2=(x+5)^2$; entre la racine positive.`, 3, "(3x − 1 − x − 5)(3x − 1 + x + 5) = (2x − 6)(4x + 4)."),
  num(S`Résous $(3x-1)^2=(x+5)^2$; entre la racine négative.`, -1, "4x + 4 = 0."),
  num(S`Résous $x(2x-3)=2(x+6)$; entre la racine positive.`, 4, "2x² − 5x − 12 = (2x + 3)(x − 4)."),
  mc(S`On résout une équation du second degré $ax^2+bx+c=0$ ($a\ne0$) en factorisant. Quel est le plus grand nombre possible de racines réelles distinctes?`, "2", ["1", "3", "4"], "Une équation du second degré a au plus deux racines."),
];
