// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/bank/h2_5.mjs — modifier i18n/, pas ce fichier.
// 2.5 Factoring Special Quadratics — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { areaBox, planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "2.5 Factoriser des expressions particulières du second degré";
export const Q = [
  mc(S`Factorise complètement $x^4-1$.`, S`$(x-1)(x+1)(x^2+1)$`, [S`$(x^2-1)^2$`, S`$(x-1)^2(x+1)^2$`, S`$(x-1)(x+1)$`], "(x² − 1)(x² + 1)."),
  mc(S`Factorise complètement $16x^4-81$.`, S`$(2x-3)(2x+3)(4x^2+9)$`, [S`$(4x^2-9)^2$`, S`$(2x-3)^2(2x+3)^2$`, S`$(4x-9)(4x+9)$`], "(4x² − 9)(4x² + 9)."),
  mc(S`Factorise $(2x+1)^2-(x-3)^2$.`, S`$(x+4)(3x-2)$`, [S`$(x-4)(3x+2)$`, S`$(x+4)(3x+2)$`, S`$(3x-2)^2$`], "a − b = x + 4; a + b = 3x − 2."),
  mc(S`Factorise complètement $5x^3-20x^2+20x$.`, S`$5x(x-2)^2$`, [S`$5x(x-2)(x+2)$`, S`$5(x-2)^2$`, S`$x(5x-10)^2$`], "5x(x² − 4x + 4)."),
  num(S`$kx^2-28x+49$ est un carré parfait. Entre $k$.`, 4, "−28x = −2(√k x)(7) ⇒ √k = 2."),
  num(S`$x^2+bx+64$ est un carré parfait avec $b<0$. Entre $b$.`, -16, "(x − 8)²."),
  num(S`Calcule $1002^2-998^2$ en factorisant.`, 8000, "4 × 2000."),
  num(S`Calcule $(9.5)(10.5)$ à l'aide d'une différence de carrés.`, 99.75, "10² − 0.5².", null, 1e-9),
  num(S`On enlève un carré de côté $4$ d'un carré de côté $x$. On réarrange le reste en un rectangle dont la largeur dépasse la longueur de $8$ cm. Entre la longueur lorsque $x=9$.`, 5, "(x − 4)(x + 4) : côtés 5 et 13.", areaBox(["x", "+4"], ["x", "−4"], [["x²", "4x"], ["−4x", "−16"]])),
  mx(S`Factorise $x^2-6x+9-y^2$ (groupe les trois premiers termes) et écris-la.`, "(x-3-y)*(x-3+y)", "(x − 3)² − y²."),
  ms(S`Choisis tous les énoncés VRAIS.`, [S`$a^2+b^2$ ne se factorise jamais sur les nombres réels (pour $b\ne0$)`, S`$(a-b)^2=a^2-b^2$`, S`$x^2-2$ se factorise en $(x-\sqrt2)(x+\sqrt2)$ sur les nombres réels`, S`un trinôme carré parfait a exactement un zéro`], [0, 2, 3], "(a − b)² a un terme du milieu."),
  tf(S`Si $y=x^2+bx+c$ touche l'axe des $x$ en exactement un point, alors $x^2+bx+c$ est un carré parfait.`, true, "Un seul zéro (double) r : y = (x − r)²."),
  num(S`$y=x^2-14x+c$ touche l'axe des $x$ en exactement un point. Entre $c$.`, 49, "(x − 7)².", planeDoc({ view: { xmin: 3, xmax: 11, ymin: -1, ymax: 10 }, curves: [{ f: (x) => (x - 7) ** 2, color: "violet" }], points: [{ x: 7, y: 0, label: "(7, 0)", color: "amber" }] })),
  mc("Le graphique montre y = 4x² − 25. Quelle forme factorisée donne ses zéros?", S`$(2x-5)(2x+5)$`, [S`$(4x-5)(x+5)$`, S`$(2x-5)^2$`, S`$(x-5)(x+5)$`], "Zéros ±2.5.", planeDoc({ view: { xmin: -4, xmax: 4, ymin: -27, ymax: 15 }, curves: [{ f: (x) => 4 * x * x - 25, color: "violet" }], points: [{ x: 2.5, y: 0, label: "(2.5, 0)", color: "amber" }, { x: -2.5, y: 0, label: "(−2.5, 0)", color: "amber" }], step: { x: 1, y: 5 } })),
  mc("Quel graphique illustré est le carré parfait y = x² − 6x + 9?", "le bleu, qui touche (3, 0)", ["le violet, qui coupe l'axe en ±3", "le rouge, au-dessus de l'axe", "aucune d'elles"], "Un carré parfait touche l'axe une seule fois.", planeDoc({ view: { xmin: -5, xmax: 6, ymin: -10, ymax: 16 }, curves: [{ f: (x) => x * x - 9, color: "violet" }, { f: (x) => (x - 3) ** 2, color: "blue" }, { f: (x) => x * x + 4, color: "red" }], step: { x: 1, y: 2 } })),
  num(S`Pour quel $k$ positif les zéros de $x^2-k$ sont-ils $\pm6$?`, 36, "k = 6²."),
  mc(S`Factorise complètement $-12x^2+3$.`, S`$-3(2x-1)(2x+1)$`, [S`$3(2x-1)(2x+1)$`, S`$-3(2x-1)^2$`, S`$-(12x-3)(x+1)$`], "−3(4x² − 1)."),
  num(S`L'aire d'un carré est $x^2+16x+64$ cm². Entre la longueur de son côté lorsque $x=7$.`, 15, "(x + 8)² : côté x + 8."),
  num(S`Deux nombres diffèrent de $10$ et leurs carrés diffèrent de $200$. Entre le plus grand nombre.`, 15, "a² − b² = (a − b)(a + b) = 10(a + b) = 200 ⇒ a + b = 20."),
  mx(S`Factorise complètement $x^4-8x^2+16$ et écris-la.`, "(x-2)^2*(x+2)^2", "(x² − 4)² = ((x − 2)(x + 2))²."),
];
