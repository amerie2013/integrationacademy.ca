// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/bank/h3_1.mjs — modifier i18n/, pas ce fichier.
// 3.1 Standard and Factored Forms — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "3.1 Forme générale et forme factorisée";
export const Q = [
  mx(S`Une parabole a pour zéros $-5$ et $3$ et une valeur maximale de $8$. Écris son équation sous forme générale.`, "-0.5*x^2-x+7.5", "a(4)(−4) = 8 ⇒ a = −½; −½(x² + 2x − 15)."),
  num(S`Une parabole a pour zéros $-2$ et $6$ et coupe l'axe des $y$ en $-24$. Entre la coordonnée $y$ de son sommet.`, -32, "a(2)(−6) = −24 ⇒ a = 2; sommet en x = 2 : 2(4)(−4)."),
  num(S`Une parabole a pour sommet $(-1,\,12)$ et l'un de ses zéros est $x=1$. Entre la coordonnée $y$ du point où elle coupe cet axe.`, 9, "Zéros 1 et −3 (symétrie). a(−1 − 1)(−1 + 3) = 12 ⇒ a = −3; y(0) = −3(−1)(3) = 9."),
  num(S`$y=a(x-r)(x-s)$ a pour sommet $(4,\,-18)$ et pour zéro $1$. Entre $a$.`, 2, "Zéros 1 et 7 : a(3)(−3) = −18."),
  num(S`Pour $y=-2x^2+12x+14$, entre le plus grand zéro.`, 7, "−2(x² − 6x − 7) = −2(x − 7)(x + 1)."),
  num(S`Pour $y=-2x^2+12x+14$, entre la valeur maximale.`, 32, "Axe x = 3 : −2(−4)(4)."),
  num(S`Pour $y=(3x-2)(x+4)$, entre la coordonnée $y$ du sommet avec deux décimales.`, -16.33, "Axe x = −5/3 : (−7)(7/3) = −49/3.", null, 0.01),
  mc(S`Quelle parabole a pour zéros $\tfrac12$ et $-3$?`, S`$y=(2x-1)(x+3)$`, [S`$y=(2x+1)(x-3)$`, S`$y=(x-2)(x+3)$`, S`$y=(x-\tfrac12)(x-3)$`], "2x − 1 = 0 en ½."),
  ms(S`Choisis tous les énoncés VRAIS au sujet de $y=-\tfrac13(x+3)(x-9)$.`, [S`ses zéros sont $-3$ et $9$`, S`son sommet est $(3,\,12)$`, S`elle coupe l'axe des $y$ en $-9$`, S`elle est ouverte vers le haut`], [0, 1], "Sommet : −⅓(6)(−6) = 12; ordonnée à l'origine −⅓(3)(−9) = 9."),
  tf(S`Deux paraboles qui ont les mêmes zéros et la même intersection avec l'axe des $y$ sont identiques.`, true, "L'ordonnée à l'origine a·r·s fixe a."),
  mc("Le graphique montre une parabole qui passe par les points marqués. Quelle est son équation?", S`$y=-\tfrac12(x+2)(x-4)$`, [S`$y=\tfrac12(x+2)(x-4)$`, S`$y=-(x+2)(x-4)$`, S`$y=-\tfrac12(x-2)(x+4)$`], "Zéros −2, 4; y(0) = 4 ⇒ a(2)(−4) = 4.", planeDoc({ view: { xmin: -4, xmax: 6, ymin: -4, ymax: 6 }, curves: [{ f: (x) => -0.5 * (x + 2) * (x - 4), color: "violet" }], points: [{ x: -2, y: 0, label: "(−2, 0)", color: "amber" }, { x: 4, y: 0, label: "(4, 0)", color: "amber" }, { x: 0, y: 4, label: "(0, 4)", color: "blue" }] })),
  num(S`Une arche de $16$ m de largeur à la base mesure $12$ m de hauteur. Entre sa hauteur à $4$ m d'un pied.`, 9, "h = ax(x − 16), a(8)(−8) = 12 ⇒ a = −3/16; h(4) = −3/16(4)(−12).", planeDoc({ view: { xmin: -1, xmax: 17, ymin: -1, ymax: 14 }, curves: [{ f: (x) => (-3 / 16) * x * (x - 16), a: 0, b: 16, color: "violet" }], points: [{ x: 8, y: 12, label: "(8, 12)", color: "amber" }], step: { x: 2, y: 2 } })),
  num(S`La hauteur d'une balle est $h=-5(t+1)(t-5)$. Entre sa hauteur maximale.`, 45, "Axe t = 2 : −5(3)(−3).", planeDoc({ view: { xmin: -0.5, xmax: 5.5, ymin: -3, ymax: 50 }, curves: [{ f: (t) => -5 * (t + 1) * (t - 5), a: 0, b: 5, color: "violet" }], step: { x: 1, y: 5 }, xlabel: "t", ylabel: "h" })),
  mc("Quel graphique correspond à y = 2(x + 1)(x − 3) : le violet, le bleu ou le rouge?", "violet", ["blue", "red", "aucun"], "Zéros −1 et 3, ouverte vers le haut, ordonnée à l'origine −6.", planeDoc({ view: { xmin: -3, xmax: 5, ymin: -10, ymax: 10 }, curves: [{ f: (x) => 2 * (x + 1) * (x - 3), color: "violet" }, { f: (x) => -2 * (x + 1) * (x - 3), color: "blue" }, { f: (x) => 2 * (x - 1) * (x + 3), color: "red" }], step: { x: 1, y: 2 } })),
  num(S`Pour quel $k$ l'axe de $y=(x-k)(x+6)$ est-il $x=-1$?`, 4, "(k − 6)/2 = −1."),
  num(S`$y=a(x-2)(x-10)$ a pour sommet $(6,\,8)$. Entre $a$.`, -0.5, "a(4)(−4) = 8.", null, 1e-9),
  mx(S`Écris la forme factorisée de $y=4x^2-4x-24$.`, "4*(x-3)*(x+2)", "4(x² − x − 6)."),
  num(S`Les zéros de $y=x^2+bx+c$ sont $-7$ et $2$. Entre $b+c$.`, -9, "(x + 7)(x − 2) = x² + 5x − 14."),
  num(S`Une parabole a pour zéros $0$ et $12$ et passe par $(3,\,54)$. Entre sa valeur maximale.`, 72, "54 = a(3)(−9) ⇒ a = −2; sommet en 6 : −2(6)(−6)."),
  mc(S`Une parabole a pour zéros $r$ et $s$, avec $r+s=10$ et $rs=21$. Quelle est son équation si $a=1$?`, S`$y=x^2-10x+21$`, [S`$y=x^2+10x+21$`, S`$y=x^2-21x+10$`, S`$y=x^2+10x-21$`], "(x − r)(x − s) = x² − (r + s)x + rs."),
];
