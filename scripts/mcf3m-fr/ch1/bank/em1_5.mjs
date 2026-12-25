// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/em1_5.mjs — modifier i18n/, pas ce fichier.
// 1.5 Transformations of Quadratic Functions — 20 easy + 20 medium
import { mc, ms, num, tf, fill, mx } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const P0 = { f: (x) => x * x, color: "gray" };

export const E = [
  mc(S`Comment $y=x^2+6$ se compare-t-elle à $y=x^2$?`, "6 unités vers le haut", ["6 unités vers le bas", "6 unités vers la droite", "6 unités vers la gauche"], "k = 6."),
  mc(S`Comment $y=x^2-2$ se compare-t-elle à $y=x^2$?`, "2 unités vers le bas", ["2 unités vers le haut", "2 unités vers la gauche", "2 unités vers la droite"], "k = −2."),
  mc(S`Comment $y=(x-5)^2$ se compare-t-elle à $y=x^2$?`, "5 unités vers la droite", ["5 unités vers la gauche", "5 unités vers le haut", "5 unités vers le bas"], "Sommet là où x − 5 = 0."),
  mc(S`Comment $y=(x+1)^2$ se compare-t-elle à $y=x^2$?`, "1 unité vers la gauche", ["1 unité vers la droite", "1 unité vers le haut", "1 unité vers le bas"], "Sommet là où x + 1 = 0."),
  mc(S`Comment $y=4x^2$ se compare-t-elle à $y=x^2$?`, "étirement vertical de facteur 4", ["compression verticale de facteur 4", "4 unités vers le haut", "4 unités vers la droite"], "|a| > 1."),
  mc(S`Comment $y=\tfrac13x^2$ se compare-t-elle à $y=x^2$?`, S`compression verticale de facteur $\frac13$`, ["étirement vertical de facteur 3", "3 unités vers le bas", "réflexion"], "0 < a < 1."),
  mc(S`Comment $y=-x^2$ se compare-t-elle à $y=x^2$?`, "réflexion par rapport à l'axe des x", ["1 unité vers le bas", "réflexion par rapport à l'axe des y", "1 unité vers la gauche"], "a = −1."),
  num(S`Entre la coordonnée $y$ du sommet de $y=x^2-9$.`, -9, "Sommet (0, −9)."),
  num(S`Entre la coordonnée $x$ du sommet de $y=(x+7)^2$.`, -7, "x + 7 = 0."),
  num(S`Le point $(2,\,4)$ de $y=x^2$ est transformé par $y=x^2+3$. Entre la nouvelle coordonnée $y$.`, 7, "Ajoute 3."),
  num(S`Le point $(2,\,4)$ de $y=x^2$ est transformé par $y=(x-3)^2$. Entre la nouvelle coordonnée $x$.`, 5, "Ajoute 3 à x."),
  num(S`Le point $(1,\,1)$ de $y=x^2$ est transformé par $y=-5x^2$. Entre la nouvelle coordonnée $y$.`, -5, "Multiplie par −5."),
  tf(S`$y=0.25x^2$ est plus large que $y=x^2$.`, true, "Compression de facteur 0.25."),
  tf(S`$y=-x^2$ a le même sommet que $y=x^2$.`, true, "(0, 0) est inchangé."),
  tf(S`$y=(x+2)^2$ déplace $y=x^2$ de deux unités vers la droite.`, false, "Elle se déplace de 2 vers la gauche."),
  fill(S`L'axe de symétrie de $y=(x-4)^2$ est $x=$ ____.`, ["4"], "x = h."),
  mx(S`Écris l'équation de $y=x^2$ après une translation de 8 unités vers le haut.`, "x^2+8", "k = 8."),
  mx(S`Écris l'équation de $y=x^2$ après une translation de 3 unités vers la gauche.`, "(x+3)^2", "h = −3."),
  mc("La parabole rouge est une translation de y = x² (gris). Quelle équation convient?", S`$y=x^2-3$`, [S`$y=x^2+3$`, S`$y=(x-3)^2$`, S`$y=(x+3)^2$`], "Sommet (0, −3).", planeDoc({ view: { xmin: -4, xmax: 4, ymin: -4, ymax: 6 }, curves: [P0, { f: (x) => x * x - 3, color: "red" }] })),
  mc("La courbe rouge est y = x² (gris) déplacée horizontalement. Quelle équation convient?", S`$y=(x-2)^2$`, [S`$y=(x+2)^2$`, S`$y=x^2-2$`, S`$y=x^2+2$`], "Sommet (2, 0).", planeDoc({ view: { xmin: -3, xmax: 5, ymin: -1, ymax: 7 }, curves: [P0, { f: (x) => (x - 2) ** 2, color: "red" }] })),
];

export const M = [
  num(S`$y=ax^2$ passe par $(2,\,-12)$. Entre $a$.`, -3, "−12 = 4a."),
  num(S`$y=ax^2$ passe par $(4,\,8)$. Entre $a$.`, 0.5, "8 = 16a.", null, 1e-9),
  num(S`$y=x^2+k$ passe par $(3,\,4)$. Entre $k$.`, -5, "9 + k = 4."),
  num(S`$y=(x-h)^2$ passe par $(1,\,16)$ et $h>0$. Entre $h$.`, 5, "1 − h = ±4 ⇒ h = 5 ou −3."),
  mc(S`Laquelle décrit $y=-\tfrac12x^2$?`, "compression de facteur ½ et réflexion par rapport à l'axe des x", ["étirement de facteur 2 et réflexion", "½ unité vers le bas", "réflexion par rapport à l'axe des y"], "a = −½."),
  mc(S`Avec $y=3x^2$, quel point est l'image de $(-2,\,4)$?`, S`$(-2,\,12)$`, [S`$(-6,\,4)$`, S`$(-2,\,7)$`, S`$(-6,\,12)$`], "Seul y est multiplié."),
  mc(S`Avec $y=(x+4)^2$, quel point est l'image de $(1,\,1)$?`, S`$(-3,\,1)$`, [S`$(5,\,1)$`, S`$(1,\,5)$`, S`$(1,\,-3)$`], "Soustrais 4 de x."),
  num(S`En combien de points l'axe des $x$ est-il coupé par $y=x^2+5$?`, 0, "Minimum 5 > 0."),
  num(S`En combien de points l'axe des $x$ est-il coupé par $y=(x-3)^2$?`, 1, "Sommet sur l'axe des x."),
  num(S`Entre la coordonnée $x$ positive du point où $y=x^2-49$ coupe cet axe.`, 7, "x² = 49."),
  ms(S`Choisis toutes les équations dont le graphique est plus étroit que $y=x^2$.`, [S`$y=2x^2$`, S`$y=-3x^2$`, S`$y=0.9x^2$`, S`$y=-\tfrac12x^2$`, S`$y=1.5x^2$`], [0, 1, 4], "|a| > 1."),
  mc("La parabole rouge a pour sommet (0, 0) et passe par (1, 3). Quelle équation convient?", S`$y=3x^2$`, [S`$y=x^2+3$`, S`$y=\tfrac13x^2$`, S`$y=(x-3)^2$`], "a(1)² = 3.", planeDoc({ view: { xmin: -3, xmax: 3, ymin: -1, ymax: 10 }, curves: [P0, { f: (x) => 3 * x * x, color: "red" }], points: [{ x: 1, y: 3, label: "(1, 3)", color: "red" }] })),
  mc("La parabole rouge est ouverte vers le bas, de sommet (0, 0), et passe par (2, −2). Quelle équation convient?", S`$y=-\tfrac12x^2$`, [S`$y=-2x^2$`, S`$y=x^2-2$`, S`$y=-(x-2)^2$`], "4a = −2.", planeDoc({ view: { xmin: -4, xmax: 4, ymin: -6, ymax: 3 }, curves: [{ f: (x) => -0.5 * x * x, color: "red" }], points: [{ x: 2, y: -2, label: "(2, −2)", color: "red" }] })),
  tf(S`$y=x^2-4$ et $y=(x-4)^2$ sont le même graphique.`, false, "Sommets (0, −4) et (4, 0)."),
  tf(S`L'image de $y=-6x^2$ est $y\le0$.`, true, "Ouverte vers le bas à partir de (0, 0)."),
  num(S`Le sommet de $y=x^2$ est déplacé en $(0,\,-11)$. Entre $k$.`, -11, "y = x² − 11."),
  mx(S`Écris l'équation de $y=x^2$ étirée d'un facteur $5$ et réfléchie par rapport à l'axe des $x$.`, "-5*x^2", "a = −5."),
  mx(S`Écris l'équation de $y=x^2$ après une translation de 6 unités vers la droite.`, "(x-6)^2", "h = 6."),
  fill(S`Dans $y=(x-h)^2$, le sommet est en $(\square,\,0)$. Écris la lettre manquante.`, ["h"], "x − h = 0 ⇒ x = h."),
  num(S`Avec $y=x^2-8$, les points $(\pm a,\,0)$ sont sur l'axe des $x$, avec $a>0$. Entre $a^2$.`, 8, "x² = 8."),
];
