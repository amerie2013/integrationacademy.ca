// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/bank/em3_3.mjs — modifier i18n/, pas ce fichier.
// 3.3 Solving Quadratic Equations by Factoring — 20 easy + 20 medium (equations built from the roots)
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const tx = (b, c) => `x^2${b === 0 ? "" : b < 0 ? `-${b === -1 ? "" : -b}x` : `+${b === 1 ? "" : b}x`}${c === 0 ? "" : c < 0 ? `-${-c}` : `+${c}`}`;
/** x² − (r+s)x + rs = 0 ; ask for the larger or smaller root */
const big = (r, s) => num(S`Résous $${tx(-(r + s), r * s)}=0$ et entre la plus grande racine.`, Math.max(r, s), `(x ${r < 0 ? "+" : "−"} ${Math.abs(r)})(x ${s < 0 ? "+" : "−"} ${Math.abs(s)}) = 0.`);
const small = (r, s) => num(S`Résous $${tx(-(r + s), r * s)}=0$ et entre la plus petite racine.`, Math.min(r, s), `(x ${r < 0 ? "+" : "−"} ${Math.abs(r)})(x ${s < 0 ? "+" : "−"} ${Math.abs(s)}) = 0.`);

export const E = [
  num(S`Résous $(x-9)(x+1)=0$; entre la racine positive.`, 9, "x − 9 = 0."),
  num(S`Résous $(x+4)(x+7)=0$; entre la plus grande racine.`, -4, "−4 > −7."),
  num(S`Résous $x(x-12)=0$; entre la racine non nulle.`, 12, "x − 12 = 0."),
  num(S`Résous $x^2+9x=0$; entre la racine non nulle.`, -9, "x(x + 9) = 0."),
  big(3, 5), big(-2, 6), small(-4, 1), small(-8, -1), big(7, -3), small(2, 9),
  mc(S`Quelle est la première étape pour résoudre $x^2=6x$?`, S`réécrire sous la forme $x^2-6x=0$`, ["diviser les deux membres par x", "prendre la racine carrée", "additionner 6x"], "Ne divise jamais par x."),
  mc(S`Résous $x^2=6x$.`, S`$x=0$ ou $x=6$`, [S`$x=6$ seulement`, S`$x=0$ seulement`, S`$x=\pm6$`], "x(x − 6) = 0."),
  tf(S`Si $(x-2)(x-5)=0$, alors $x=2$ ou $x=5$.`, true, "Propriété du produit nul."),
  tf(S`Si $(x-2)(x-5)=4$, alors $x-2=4$ ou $x-5=4$.`, false, "Fonctionne seulement pour un produit égal à 0."),
  fill(S`Si $ab=0$, alors $a=0$ ou $b=$ ____.`, ["0"], "Propriété du produit nul."),
  num(S`Résous $x^2-49=0$; entre la racine positive.`, 7, "(x − 7)(x + 7)."),
  num(S`Résous $x^2+10x+25=0$.`, -5, "(x + 5)²."),
  num(S`Résous $3x^2-27=0$; entre la racine négative.`, -3, "3(x² − 9)."),
  mc("La figure montre le graphique de y = x² − 2x − 15. Quelle factorisation donne ses racines?", S`$(x-5)(x+3)=0$`, [S`$(x+5)(x-3)=0$`, S`$(x-15)(x+1)=0$`, S`$(x-5)(x-3)=0$`], "Racines 5 et −3.", planeDoc({ view: { xmin: -5, xmax: 7, ymin: -18, ymax: 10 }, curves: [{ f: (x) => x * x - 2 * x - 15, color: "violet" }], points: [{ x: 5, y: 0, label: "(5, 0)", color: "amber" }, { x: -3, y: 0, label: "(−3, 0)", color: "amber" }], step: { x: 1, y: 4 } })),
  mc("La figure montre le graphique de y = x² + 4x. Quelles sont les racines de x² + 4x = 0?", S`$0$ et $-4$`, [S`$0$ et $4$`, S`$-4$ seulement`, S`$-2$ et $-4$`], "x(x + 4) = 0.", planeDoc({ view: { xmin: -6, xmax: 2, ymin: -5, ymax: 6 }, curves: [{ f: (x) => x * x + 4 * x, color: "violet" }], points: [{ x: 0, y: 0, label: "(0, 0)", color: "amber" }, { x: -4, y: 0, label: "(−4, 0)", color: "amber" }] })),
];

export const M = [
  num(S`Résous $2x^2+5x-3=0$; entre la racine positive (forme décimale).`, 0.5, "(2x − 1)(x + 3).", null, 1e-9),
  num(S`Résous $3x^2-10x+8=0$; entre la plus grande racine.`, 2, "(3x − 4)(x − 2)."),
  num(S`Résous $4x^2-25=0$; entre la racine positive (forme décimale).`, 2.5, "(2x − 5)(2x + 5).", null, 1e-9),
  num(S`Résous $x^2+2x=24$; entre la racine positive.`, 4, "x² + 2x − 24 = (x + 6)(x − 4)."),
  num(S`Résous $x(x+5)=36$; entre la racine positive.`, 4, "x² + 5x − 36 = (x + 9)(x − 4)."),
  num(S`Résous $(x-2)(x+1)=10$; entre la racine positive.`, 4, "x² − x − 12 = 0."),
  num(S`Résous $5x^2=20x$; entre la racine non nulle.`, 4, "5x(x − 4) = 0."),
  num(S`Résous $\tfrac12x^2-2x=6$; entre la racine positive.`, 6, "x² − 4x − 12 = 0."),
  num(S`Résous $6x^2+x-1=0$; entre la racine positive (forme décimale, deux décimales).`, 0.33, "(3x − 1)(2x + 1).", null, 0.01),
  num(S`Résous $9x^2-6x+1=0$ (forme décimale, deux décimales).`, 0.33, "(3x − 1)².", null, 0.01),
  ms(S`Choisis toutes les racines de $x^3-9x=0$.`, ["0", "3", "−3", "9", "−9"], [0, 1, 2], "x(x − 3)(x + 3)."),
  tf(S`$x=-\tfrac32$ est une racine de $2x^2+x-3=0$.`, true, "(2x + 3)(x − 1): 2(2.25) − 1.5 − 3 = 0."),
  mc(S`Quelle équation a pour racines $4$ et $-\tfrac12$?`, S`$(x-4)(2x+1)=0$`, [S`$(x+4)(2x-1)=0$`, S`$(x-4)(x+2)=0$`, S`$(x-4)(2x-1)=0$`], "2x + 1 = 0 en −½."),
  fill(S`Une racine de $x^2+bx-20=0$ est $5$, donc $b=$ ____.`, ["-1", "−1"], "25 + 5b − 20 = 0."),
  num(S`Une racine de $x^2-x-30=0$ est $6$. Entre l'autre.`, -5, "(x − 6)(x + 5)."),
  mc(S`Un élève résout $x^2=4x$ en divisant par $x$ et obtient $x=4$. Qu'est-ce qui ne va pas?`, S`la racine $x=0$ est perdue`, ["rien", "x = 4 n'est pas une racine", "x² = 4x n'a aucune racine"], "x(x − 4) = 0 donne 0 et 4."),
  mc("La figure montre le graphique de y = 2x² − 3x − 2. Quelles sont ses racines?", S`$2$ et $-\tfrac12$`, [S`$-2$ et $\tfrac12$`, S`$2$ et $-2$`, S`$1$ et $-2$`], "(2x + 1)(x − 2).", planeDoc({ view: { xmin: -2, xmax: 4, ymin: -4, ymax: 8 }, curves: [{ f: (x) => 2 * x * x - 3 * x - 2, color: "violet" }], points: [{ x: 2, y: 0, label: "(2, 0)", color: "amber" }, { x: -0.5, y: 0, label: "(−0.5, 0)", color: "amber" }] })),
  mc("La figure montre le graphique de y = (x − 1)(x − 5) et la droite y = 5. Résous (x − 1)(x − 5) = 5.", S`$x=0$ ou $x=6$`, [S`$x=1$ ou $x=5$`, S`$x=6$ seulement`, S`$x=2$ ou $x=4$`], "x² − 6x + 5 = 5 ⇒ x(x − 6) = 0.", planeDoc({ view: { xmin: -1, xmax: 7, ymin: -5, ymax: 8 }, curves: [{ f: (x) => (x - 1) * (x - 5), color: "violet" }], lines: [{ m: 0, b: 5, color: "green", dash: true }], points: [{ x: 0, y: 5, label: "(0, 5)", color: "amber" }, { x: 6, y: 5, label: "(6, 5)", color: "amber" }] })),
  num(S`Résous $x^2-14x+48=0$; entre la somme des racines.`, 14, "(x − 6)(x − 8)."),
  num(S`Résous $x^2-14x+48=0$; entre le produit des racines.`, 48, "6 · 8."),
];
