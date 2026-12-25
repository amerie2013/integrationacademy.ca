// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/h1_6.mjs — modifier i18n/, pas ce fichier.
// 1.6 Graphing Quadratics in Vertex Form — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "1.6 Tracer une parabole à partir de la forme canonique";
export const Q = [
  mx(S`Une parabole coupe l'axe des $x$ en $-1$ et $7$ et a une valeur maximale de $8$. Écris-la sous forme canonique.`, "-0.5*(x-3)^2+8", "Axe x = 3; 16a + 8 = 0 ⇒ a = −½."),
  mx(S`Une parabole a pour sommet $(2,\,-9)$ et coupe l'axe des $y$ en $3$. Écris-la sous forme canonique.`, "3*(x-2)^2-9", "4a − 9 = 3 ⇒ a = 3."),
  num(S`$y=a(x-1)^2+k$ passe par $(3,\,1)$ et $(4,\,6)$. Entre $a$.`, 1, "4a + k = 1 et 9a + k = 6 ⇒ 5a = 5."),
  num(S`$y=a(x-1)^2+k$ passe par $(3,\,1)$ et $(4,\,6)$. Entre $k$.`, -3, "4(1) + k = 1."),
  num(S`Pour $y=2(x-3)^2+k$, trouve $k$ pour que $x=1$ soit sur l'axe des $x$.`, -8, "2(4) + k = 0."),
  num(S`Un tunnel est une arche parabolique de $16$ m de largeur et de $8$ m de hauteur. Entre la hauteur (m) à $2$ m d'un bord.`, 3.5, "h = −⅛(x − 8)² + 8; en x = 2 : −36/8 + 8 = 3.5.", planeDoc({ view: { xmin: -1, xmax: 17, ymin: -1, ymax: 10 }, curves: [{ f: (x) => -((x - 8) ** 2) / 8 + 8, a: 0, b: 16, color: "violet" }], points: [{ x: 0, y: 0, label: "(0, 0)" }, { x: 16, y: 0, label: "(16, 0)" }, { x: 8, y: 8, label: "(8, 8)", color: "amber" }], step: { x: 2, y: 1 } }), 1e-9),
  mc(S`Un camion de $3$ m de largeur et de $7$ m de hauteur passe au centre du tunnel $h=-\tfrac18(x-8)^2+8$. Peut-il passer?`, "oui : la hauteur à 1.5 m du centre est d'environ 7.72 m", ["non : le tunnel n'a que 7 m de hauteur aux bords du camion", "non : le camion est trop large", "oui : le tunnel a 8 m de hauteur partout"], "En x = 9.5 : −(2.25)/8 + 8 ≈ 7.72 > 7."),
  num(S`On lance une balle de $2$ m et elle atteint $12$ m après un déplacement horizontal de $5$ m. Avec $h=a(x-5)^2+12$, entre $a$.`, -0.4, "2 = 25a + 12.", null, 1e-9),
  num(S`Pour la balle $h=-0.4(x-5)^2+12$, entre la distance horizontale à laquelle elle touche le sol, avec deux décimales.`, 10.48, "(x − 5)² = 30 ⇒ x = 5 + √30.", planeDoc({ view: { xmin: -0.5, xmax: 12, ymin: -1, ymax: 14 }, curves: [{ f: (x) => -0.4 * (x - 5) ** 2 + 12, a: 0, b: 5 + Math.sqrt(30), color: "violet" }], points: [{ x: 0, y: 2, label: "(0, 2)" }, { x: 5, y: 12, label: "(5, 12)", color: "amber" }], step: { x: 1, y: 2 } }), 0.01),
  ms(S`Choisis tous les énoncés VRAIS au sujet de $y=-\tfrac12(x+4)^2+2$.`, ["ses abscisses à l'origine sont −6 et −2", "son ordonnée à l'origine est −6", "c'est l'image de y = x² après une compression, une réflexion, un déplacement de 4 vers la gauche et de 2 vers le haut", "son image est y ≥ 2"], [0, 1, 2], "(x + 4)² = 4 ⇒ x = −2, −6; y(0) = −8 + 2 = −6; image y ≤ 2."),
  mc("La parabole de la figure a le sommet et le point marqués. Quelle équation convient?", S`$y=-3(x+1)^2+5$`, [S`$y=3(x+1)^2+5$`, S`$y=-3(x-1)^2+5$`, S`$y=-(x+1)^2+5$`], "Sommet (−1, 5); (0, 2) : a + 5 = 2 ⇒ a = −3.", planeDoc({ view: { xmin: -4, xmax: 2, ymin: -3, ymax: 6 }, curves: [{ f: (x) => -3 * (x + 1) ** 2 + 5, color: "violet" }], points: [{ x: -1, y: 5, label: "(−1, 5)", color: "amber" }, { x: 0, y: 2, label: "(0, 2)" }] })),
  mc("Quelle équation a produit le graphique rouge à partir de y = x² (gris)?", S`$y=2(x-3)^2-4$`, [S`$y=2(x+3)^2-4$`, S`$y=\tfrac12(x-3)^2-4$`, S`$y=(x-3)^2-4$`], "Sommet (3, −4); (4, −2) : a + (−4) = −2 ⇒ a = 2.", planeDoc({ view: { xmin: -2, xmax: 6, ymin: -5, ymax: 6 }, curves: [{ f: (x) => x * x, color: "gray" }, { f: (x) => 2 * (x - 3) ** 2 - 4, color: "red" }], points: [{ x: 3, y: -4, label: "(3, −4)", color: "amber" }, { x: 4, y: -2, label: "(4, −2)", color: "red" }] })),
  num(S`L'image de $(-2,\,4)$ avec $y=a(x-h)^2+k$ est $(1,\,-5)$, et le sommet est $(3,\,7)$. Entre $a$.`, -3, "4a + 7 = −5."),
  num(S`Deux paraboles $y=(x-2)^2+1$ et $y=-(x-4)^2+k$ se touchent en exactement un point. Entre $k$.`, 3, "(x − 2)² + 1 + (x − 4)² − k = 0 ⇒ 2x² − 12x + 21 − k = 0; une seule racine lorsque 144 = 8(21 − k) ⇒ k = 3."),
  num(S`Le câble d'un pont suspendu $y=0.01(x-50)^2+5$ (m) est accroché entre des tours situées en $x=0$ et $x=100$. Entre la hauteur des tours.`, 30, "0.01(2500) + 5."),
  tf(S`Si $a$ et $k$ sont de même signe, $y=a(x-h)^2+k$ ne coupe pas l'axe des $x$.`, true, "Le sommet est du côté de l'axe dont la parabole s'éloigne."),
  num(S`Pour $y=a(x+2)^2-6$, trouve $a$ pour que la courbe coupe l'axe des $x$ en $1$ et $-5$.`, 0.6666666667, "9a − 6 = 0 ⇒ a = ⅔.", null, 0.001),
  num(S`Le jet d'une fontaine quitte la buse au niveau du sol, monte à $3.2$ m et retombe à $8$ m de là. Entre la hauteur (m) à $2$ m de la buse.`, 2.4, "h = −0.2(x − 4)² + 3.2; en x = 2 : −0.8 + 3.2.", null, 1e-9),
  mc(S`Quel changement à $y=2(x-1)^2-8$ élimine les deux points d'intersection avec l'axe des $x$?`, "remplacer −8 par +8", ["remplacer 2 par 3", "remplacer (x − 1) par (x + 1)", "remplacer 2 par 0.5"], "Alors a et k sont tous deux positifs."),
  num(S`$y=a(x-h)^2+k$ coupe l'axe des $x$ aux mêmes points que $y=(x-1)(x-5)$ et la valeur de $y$ à son sommet est $8$. Entre $a$.`, -2, "Axe x = 3; 4a + 8 = 0."),
];
