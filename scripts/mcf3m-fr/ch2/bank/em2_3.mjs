// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/bank/em2_3.mjs — modifier i18n/, pas ce fichier.
// 2.3 Factoring Simple Trinomials — 20 easy + 20 medium (choices built from the factors)
import { mc, ms, num, tf, fill, mx } from "../../bank/kit.mjs";
import { areaBox, planeDoc } from "../../figs.mjs";
import { tex } from "./alg.mjs";
const S = String.raw;
const f = (r, s) => `(x${r < 0 ? "-" : "+"}${Math.abs(r)})(x${s < 0 ? "-" : "+"}${Math.abs(s)})`;
/** factor x² + (r+s)x + rs; distractors: wrong signs and a wrong pair */
const fq = (r, s, alt) => mc(S`Factorise $${tex(1, r + s, r * s)}$.`, `$${f(r, s)}$`, [`$${f(-r, -s)}$`, `$${f(r, -s)}$`, `$${f(alt[0], alt[1])}$`], `Produit ${r * s}, somme ${r + s} : ${r} et ${s}.`);

export const E = [
  fq(2, 5, [1, 10]), fq(3, 4, [2, 6]), fq(-2, -7, [-1, -14]), fq(-3, -5, [-1, -15]),
  fq(6, -2, [3, -4]), fq(-6, 2, [-4, 3]), fq(9, -1, [3, -3]), fq(-8, 3, [-6, 4]),
  num(S`Deux nombres ont pour produit $18$ et pour somme $11$. Entre le plus grand.`, 9, "2 et 9."),
  num(S`Deux nombres ont pour produit $-20$ et pour somme $1$. Entre celui qui est positif.`, 5, "5 et −4."),
  num(S`Deux nombres ont pour produit $24$ et pour somme $-10$. Entre le plus petit.`, -6, "−4 et −6."),
  tf(S`$x^2+7x+12=(x+3)(x+4)$.`, true, "3 · 4 = 12, 3 + 4 = 7."),
  tf(S`$x^2+8x+12=(x+3)(x+4)$.`, false, "La somme est 7, pas 8 : (x + 2)(x + 6)."),
  fill(S`$x^2-x-12=(x-4)(x+\square)$. Le nombre manquant est ____.`, ["3"], "−4 · 3 = −12."),
  fill(S`$x^2+10x+16=(x+2)(x+\square)$. Le nombre manquant est ____.`, ["8"], "2 · 8 = 16."),
  mc(S`Si $c>0$ et $b<0$ dans $x^2+bx+c$, quels sont les signes des deux nombres?`, "les deux négatifs", ["les deux positifs", "opposés", "on ne peut pas le savoir"], "Produit +, somme −."),
  mc(S`Si $c<0$ dans $x^2+bx+c$, les deux nombres…`, "sont de signes opposés", ["sont tous deux négatifs", "sont tous deux positifs", "sont égaux"], "Un produit négatif."),
  mc("Le modèle d'aire montre x² + 9x + 20. Quels sont ses facteurs?", S`$(x+4)(x+5)$`, [S`$(x+2)(x+10)$`, S`$(x+1)(x+20)$`, S`$(x+9)(x+20)$`], "Les cases 5x et 4x donnent 9x.", areaBox(["x", "+5"], ["x", "+4"], [["x²", "5x"], ["4x", "20"]])),
  mc("La figure montre le graphique de y = x² − 2x − 8. Quelle forme factorisée correspond à ses abscisses à l'origine?", S`$(x-4)(x+2)$`, [S`$(x+4)(x-2)$`, S`$(x-8)(x+1)$`, S`$(x-4)(x-2)$`], "Zéros 4 et −2.", planeDoc({ view: { xmin: -4, xmax: 6, ymin: -10, ymax: 8 }, curves: [{ f: (x) => x * x - 2 * x - 8, color: "violet" }], points: [{ x: 4, y: 0, label: "(4, 0)", color: "amber" }, { x: -2, y: 0, label: "(−2, 0)", color: "amber" }] })),
  num(S`$x^2+bx+15=(x+3)(x+5)$. Entre $b$.`, 8, "3 + 5."),
];

export const M = [
  fq(-9, 4, [-12, 3]), fq(12, -3, [9, -4]), fq(-5, -9, [-3, -15]), fq(7, -8, [4, -14]),
  mc(S`Factorise complètement $2x^2-6x-56$.`, S`$2(x-7)(x+4)$`, [S`$2(x+7)(x-4)$`, S`$(2x-7)(x+4)$`, S`$2(x-14)(x+2)$`], "2(x² − 3x − 28)."),
  mc(S`Factorise complètement $5x^2+25x+30$.`, S`$5(x+2)(x+3)$`, [S`$5(x+1)(x+6)$`, S`$(5x+10)(x+3)$`, S`$5(x+5)(x+6)$`], "5(x² + 5x + 6)."),
  mc(S`Factorise complètement $-x^2+x+20$.`, S`$-(x-5)(x+4)$`, [S`$-(x+5)(x-4)$`, S`$(x-5)(x+4)$`, S`$-(x-10)(x+2)$`], "−(x² − x − 20)."),
  mc(S`Factorise complètement $x^3-7x^2+10x$.`, S`$x(x-2)(x-5)$`, [S`$x(x+2)(x+5)$`, S`$x(x-1)(x-10)$`, S`$(x-2)(x-5)$`], "x(x² − 7x + 10)."),
  mc(S`Quel trinôme ne se factorise pas sur les entiers?`, S`$x^2+3x+5$`, [S`$x^2+6x+5$`, S`$x^2-4x-5$`, S`$x^2+4x-5$`], "Les paires de 5 ont pour somme ±6 ou ±4."),
  num(S`Entre la coordonnée $x$ positive du point où $y=x^2+2x-35$ coupe cet axe.`, 5, "(x + 7)(x − 5)."),
  num(S`Entre la coordonnée $x$ négative du point où $y=x^2-5x-24$ coupe cet axe.`, -3, "(x − 8)(x + 3)."),
  num(S`Combien de valeurs entières de $b$ rendent $x^2+bx+10$ factorisable?`, 4, "Paires (1,10), (2,5) et leurs opposés : b = ±11, ±7."),
  ms(S`Choisis toutes les valeurs de $b$ qui rendent $x^2+bx-12$ factorisable sur les entiers.`, ["1", "4", "−11", "5", "−1"], [0, 1, 2, 4], "Sommes des paires de −12 : ±1, ±4, ±11."),
  tf(S`$x^2-14x+49=(x-7)^2$.`, true, "−7 · −7 = 49, somme −14."),
  fill(S`$x^2+bx+18=(x+2)(x+9)$, donc $b=$ ____.`, ["11"], "2 + 9."),
  mx(S`Factorise $x^2-12x+32$ et écris le résultat.`, "(x-4)*(x-8)", "−4 et −8."),
  num(S`Un rectangle a une aire de $x^2+11x+30$ et un côté de $x+5$. Entre l'autre côté lorsque $x=4$.`, 10, "(x + 5)(x + 6)."),
  mc("Le modèle d'aire montre un trinôme. Lequel est-ce, sous forme factorisée?", S`$(x-3)(x+7)$`, [S`$(x+3)(x-7)$`, S`$(x-3)(x-7)$`, S`$(x+3)(x+7)$`], "Cases 7x et −3x : x² + 4x − 21.", areaBox(["x", "+7"], ["x", "−3"], [["x²", "7x"], ["−3x", "−21"]])),
  mc("La parabole illustrée a pour zéros −6 et 1. Quelle est son équation?", S`$y=x^2+5x-6$`, [S`$y=x^2-5x-6$`, S`$y=x^2+5x+6$`, S`$y=x^2-7x+6$`], "(x + 6)(x − 1).", planeDoc({ view: { xmin: -8, xmax: 3, ymin: -14, ymax: 8 }, curves: [{ f: (x) => x * x + 5 * x - 6, color: "violet" }], points: [{ x: -6, y: 0, label: "(−6, 0)", color: "amber" }, { x: 1, y: 0, label: "(1, 0)", color: "amber" }], step: { x: 1, y: 2 } })),
  num(S`Factorise $x^2+x-6$ et entre sa valeur en $x=22$.`, 500, "(x + 3)(x − 2) = 25 · 20."),
];
