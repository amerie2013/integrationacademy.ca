// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/bank/h2_4.mjs — modifier i18n/, pas ce fichier.
// 2.4 Factoring Complex Trinomials — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { areaBox, planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "2.4 Factoriser des trinômes complexes";
export const Q = [
  mc(S`Factorise $12x^2-x-6$.`, S`$(4x-3)(3x+2)$`, [S`$(4x+3)(3x-2)$`, S`$(6x-3)(2x+2)$`, S`$(12x-1)(x+6)$`], "ac = −72, somme −1 : −9 et 8."),
  mc(S`Factorise $15x^2+14x-8$.`, S`$(5x-2)(3x+4)$`, [S`$(5x+2)(3x-4)$`, S`$(5x+4)(3x-2)$`, S`$(15x-8)(x+1)$`], "ac = −120, somme 14 : 20 et −6."),
  mc(S`Factorise complètement $18x^2-21x-9$.`, S`$3(3x+1)(2x-3)$`, [S`$3(3x-1)(2x+3)$`, S`$(9x+3)(2x-3)$`, S`$3(6x+1)(x-3)$`], "3(6x² − 7x − 3) : −9 et 2."),
  mc(S`Factorise complètement $-10x^2+11x+6$.`, S`$-(5x+2)(2x-3)$`, [S`$-(5x-2)(2x+3)$`, S`$(5x+2)(2x-3)$`, S`$-(10x+3)(x-2)$`], "−(10x² − 11x − 6) : −15 et 4."),
  num(S`Combien d'entiers positifs $b$ rendent $4x^2+bx+3$ factorisable sur les entiers?`, 3, "ac = 12 : sommes 13, 8, 7."),
  num(S`Combien d'entiers $b$ rendent $3x^2+bx-2$ factorisable?`, 4, "ac = −6 : sommes ±5, ±1."),
  num(S`Entre le zéro positif de $6x^2-x-12$ sous forme décimale (deux décimales).`, 1.5, "(2x − 3)(3x + 4).", null, 0.01),
  num(S`Entre la somme des zéros de $8x^2-10x-3$.`, 1.25, "(4x + 1)(2x − 3): −0.25 + 1.5.", null, 0.001),
  mx(S`Factorise $6x^2-13xy+6y^2$ (traite $y$ comme un nombre) et écris-la.`, "(2*x-3*y)*(3*x-2*y)", "ac = 36y², somme −13y : −9y, −4y."),
  num(S`On lance une pierre : $h(t)=-5t^2+18t+8$. Entre le temps (s) auquel elle touche le sol.`, 4, "−(5t + 2)(t − 4).", planeDoc({ view: { xmin: -0.5, xmax: 4.5, ymin: -2, ymax: 26 }, curves: [{ f: (t) => -5 * t * t + 18 * t + 8, a: 0, b: 4, color: "violet" }], step: { x: 0.5, y: 2 }, xlabel: "t (s)", ylabel: "h (m)" })),
  num(S`$(px+1)(2x+q)=6x^2+11x+3$. Entre $q$.`, 3, "2p = 6 ⇒ p = 3; q · 1 = 3 ⇒ q = 3; milieu 3(3)x + 2x = 11x ✓."),
  mc("Le modèle d'aire montre 6x² + 7x − 20. Quels facteurs le complètent?", S`$(3x-4)(2x+5)$`, [S`$(3x+4)(2x-5)$`, S`$(6x-5)(x+4)$`, S`$(3x+5)(2x-4)$`], "Les cases 15x et −8x donnent 7x.", areaBox(["2x", "+5"], ["3x", "−4"], [["6x²", "15x"], ["−8x", "−20"]])),
  mc("La parabole illustrée est y = 3x² − 10x − 8. Quelle factorisation donne ses zéros marqués?", S`$(3x+2)(x-4)$`, [S`$(3x-2)(x+4)$`, S`$(3x+4)(x-2)$`, S`$(x+2)(3x-4)$`], "Zéros −2/3 et 4.", planeDoc({ view: { xmin: -2, xmax: 5.5, ymin: -18, ymax: 12 }, curves: [{ f: (x) => 3 * x * x - 10 * x - 8, color: "violet" }], points: [{ x: -2 / 3, y: 0, label: "(−0.67, 0)", color: "amber" }, { x: 4, y: 0, label: "(4, 0)", color: "amber" }], step: { x: 1, y: 3 } })),
  ms(S`Choisis tous les trinômes qui se factorisent sur les entiers.`, [S`$6x^2+5x+1$`, S`$6x^2+5x+2$`, S`$6x^2+7x+2$`, S`$6x^2-x-2$`], [0, 2, 3], "6x² + 5x + 2 : ac = 12, aucune paire n'a pour somme 5."),
  tf(S`Si $ax^2+bx+c$ se factorise sur les entiers, alors $ax^2-bx+c$ aussi.`, true, "Change le signe des deux nombres de la paire."),
  num(S`Pour quel $k$ est-ce que $(2x-1)$ est un facteur de $2x^2+kx-4$?`, 7, "x = ½ est un zéro : ½ + k/2 − 4 = 0 ⇒ k = 7."),
  mx(S`Factorise complètement $4x^3-4x^2-15x$.`, "x*(2*x-5)*(2*x+3)", "x(4x² − 4x − 15) : −10 et 6."),
  num(S`Un jardin rectangulaire a une aire de $6x^2+19x+10$ m² et une largeur de $(2x+5)$ m. Entre sa longueur lorsque $x=3$.`, 11, "(2x + 5)(3x + 2): 3(3) + 2.", areaBox(["3x", "+2"], ["2x", "+5"], [["6x²", "4x"], ["15x", "10"]])),
  mc(S`Factorise $2(x+1)^2+5(x+1)-3$.`, S`$(2x+1)(x+4)$`, [S`$(2x-1)(x+3)$`, S`$(2x+3)(x-1)$`, S`$(x+1)(2x+5)$`], "u = x + 1: (2u − 1)(u + 3)."),
  num(S`Les zéros de $ax^2+bx+c$ sont $\tfrac12$ et $-3$, et $a=2$. Entre $c$.`, -3, "2(x − ½)(x + 3) = (2x − 1)(x + 3)."),
];
