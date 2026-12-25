// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/bank/h4_2.mjs — modifier i18n/, pas ce fichier.
// 4.2 Completing the Square — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "4.2 Compléter le carré";
export const Q = [
  mx(S`Écris $y=0.75x^2-6x+5$ sous forme canonique.`, "0.75*(x-4)^2-7", "0.75(x² − 8x + 16 − 16) + 5 = 0.75(x − 4)² − 12 + 5."),
  mx(S`Écris $y=-\tfrac13x^2+4x-5$ sous forme canonique.`, "-(x-6)^2/3+7", "−⅓(x² − 12x + 36 − 36) − 5 = −⅓(x − 6)² + 12 − 5."),
  num(S`Entre la valeur minimale de $y=x^2+7x+10$ (forme décimale).`, -2.25, "(x + 3.5)² − 12.25 + 10.", null, 1e-9),
  num(S`Entre la valeur maximale de $y=-2x^2+6x+1$ (forme décimale).`, 5.5, "−2(x − 1.5)² + 4.5 + 1.", null, 1e-9),
  num(S`Pour $y=3x^2-12x+c$, le minimum est $2$. Entre $c$.`, 14, "3(x − 2)² + c − 12."),
  num(S`Pour $y=ax^2+8x+3$, le sommet est en $x=-2$. Entre la valeur minimale.`, -5, "a = 2: 2(x + 2)² − 5."),
  num(S`Une balle : $h=-5t^2+15t+1$. Entre la hauteur maximale (forme décimale).`, 12.25, "−5(t − 1.5)² + 11.25 + 1.", planeDoc({ view: { xmin: -0.3, xmax: 3.3, ymin: -1, ymax: 14 }, curves: [{ f: (t) => -5 * t * t + 15 * t + 1, a: 0, b: 3.06, color: "violet" }], step: { x: 0.5, y: 2 }, xlabel: "t", ylabel: "h" }), 1e-9),
  num(S`Une clôture de $60$ m ferme trois côtés d'un enclos contre un mur : $A=-2x^2+60x$. Entre l'aire maximale.`, 450, "−2(x − 15)² + 450.", planeDoc({ view: { xmin: -1, xmax: 31, ymin: -10, ymax: 500 }, curves: [{ f: (x) => -2 * x * x + 60 * x, a: 0, b: 30, color: "violet" }], step: { x: 5, y: 50 } })),
  ms(S`Choisis toutes les étapes correctes pour compléter le carré de $2x^2+6x+1$.`, [S`$2(x^2+3x)+1$`, S`$2(x^2+3x+2.25-2.25)+1$`, S`$2(x+1.5)^2-4.5+1$`, S`$2(x+3)^2-17$`], [0, 1, 2], "Forme canonique 2(x + 1.5)² − 3.5."),
  mc("Quelle équation correspond au graphique?", S`$y=0.5(x+2)^2-4$`, [S`$y=0.5(x-2)^2-4$`, S`$y=2(x+2)^2-4$`, S`$y=0.5(x+2)^2+4$`], "Sommet (−2, −4), passe par (2, 4).", planeDoc({ view: { xmin: -7, xmax: 3, ymin: -5, ymax: 6 }, curves: [{ f: (x) => 0.5 * (x + 2) ** 2 - 4, color: "violet" }], points: [{ x: -2, y: -4, label: "(−2, −4)", color: "amber" }, { x: 2, y: 4, label: "(2, 4)" }] })),
  mc("Le graphique montre y = −3x² − 6x + 1. Quel est son sommet?", S`$(-1,\,4)$`, [S`$(1,\,4)$`, S`$(-1,\,1)$`, S`$(-1,\,-2)$`], "−3(x + 1)² + 3 + 1.", planeDoc({ view: { xmin: -4, xmax: 2, ymin: -6, ymax: 6 }, curves: [{ f: (x) => -3 * x * x - 6 * x + 1, color: "violet" }], points: [{ x: -1, y: 4, label: "(−1, 4)", color: "amber" }] })),
  tf(S`Après avoir complété le carré, $x^2+bx+c=\left(x+\frac b2\right)^2+c-\frac{b^2}4$.`, true, "Additionne et soustrais (b/2)²."),
  num(S`Pour $y=x^2-kx+20$ avec $k>0$, le minimum est $11$. Entre $k$.`, 6, "20 − k²/4 = 11 ⇒ k² = 36."),
  num(S`La somme de deux nombres est $18$. Complète le carré pour trouver leur produit maximal.`, 81, "n(18 − n) = −(n − 9)² + 81."),
  num(S`$C=0.5x^2-20x+300$. Entre le coût minimal.`, 100, "0.5(x − 20)² − 200 + 300."),
  mx(S`Écris $y=2x^2+5x-3$ sous forme canonique.`, "2*(x+1.25)^2-6.125", "2(x² + 2.5x + 1.5625 − 1.5625) − 3."),
  num(S`Pour $y=-x^2+bx-7$ de valeur maximale $2$, avec $b>0$, entre $b$.`, 6, "−7 + b²/4 = 2."),
  tf(S`Compléter le carré de $4x^2+8x+9$ montre que le graphique ne coupe pas l'axe des $x$.`, true, "4(x + 1)² + 5 > 0."),
  num(S`Pour $P=30I-2.5I^2$, entre la valeur maximale.`, 90, "−2.5(I − 6)² + 90."),
  num(S`La parabole $y=x^2+6x+k$ touche l'axe des $x$. Entre $k$.`, 9, "(x + 3)² + k − 9 avec un minimum de 0."),
];
