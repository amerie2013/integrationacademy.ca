// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/em1_6.mjs — modifier i18n/, pas ce fichier.
// 1.6 Graphing Quadratics in Vertex Form — 20 easy + 20 medium
import { mc, ms, num, tf, fill, mx } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const E = [
  mc(S`Quel est le sommet de $y=3(x-2)^2+5$?`, S`$(2,\,5)$`, [S`$(-2,\,5)$`, S`$(2,\,-5)$`, S`$(3,\,5)$`], "(h, k)."),
  mc(S`Quel est le sommet de $y=-(x+4)^2-1$?`, S`$(-4,\,-1)$`, [S`$(4,\,-1)$`, S`$(-4,\,1)$`, S`$(4,\,1)$`], "x + 4 = 0."),
  num(S`Entre l'axe de symétrie $x=\ ?$ de $y=2(x-9)^2$.`, 9, "x = h."),
  mc(S`Est-ce que $y=-0.5(x-1)^2+3$ est ouverte vers le haut ou vers le bas?`, "vers le bas", ["vers le haut", "ni l'une ni l'autre", "les deux"], "a < 0."),
  mc(S`Quel est le facteur d'étirement de $y=-4(x+1)^2$?`, "4", ["−4", "1", "¼"], "|a|."),
  mc(S`Quelle est l'image de $y=2(x+3)^2-8$?`, S`$y\ge-8$`, [S`$y\le-8$`, S`$y\ge-3$`, S`$y\ge8$`], "Ouverte vers le haut, k = −8."),
  mc(S`Quelle est l'image de $y=-(x-6)^2+10$?`, S`$y\le10$`, [S`$y\ge10$`, S`$y\le6$`, S`$y\ge6$`], "Ouverte vers le bas, k = 10."),
  num(S`En combien de points l'axe des $x$ est-il coupé par $y=(x-1)^2+4$?`, 0, "Ouverte vers le haut à partir d'un point au-dessus de l'axe."),
  num(S`En combien de points l'axe des $x$ est-il coupé par $y=-2(x+3)^2+8$?`, 2, "Ouverte vers le bas à partir d'un point au-dessus de l'axe."),
  num(S`En combien de points l'axe des $x$ est-il coupé par $y=5(x-2)^2$?`, 1, "Sommet sur l'axe."),
  num(S`Entre la coordonnée $y$ du point où $y=(x-3)^2-4$ coupe cet axe.`, 5, "9 − 4."),
  num(S`Entre la coordonnée $y$ du point où $y=-2(x+1)^2+7$ coupe cet axe.`, 5, "−2 + 7."),
  tf(S`Le sommet de $y=a(x-h)^2+k$ est $(h,\,k)$.`, true, "Forme canonique."),
  tf(S`$y=4(x+5)^2-1$ a son sommet en $(5,\,-1)$.`, false, "Sommet (−5, −1)."),
  fill(S`Pour $y=2(x-1)^2+3$, la règle de transformation est $(x,\,y)\to(x+1,\ \square y+3)$. Le nombre manquant est ____.`, ["2"], "Multiplie y par a."),
  num(S`Avec $y=(x-2)^2+1$, le point $(1,\,1)$ de $y=x^2$ a pour image $(3,\,q)$. Entre $q$.`, 2, "1 + 1."),
  mc("Le graphique montre une parabole. Quelle est sa forme canonique?", S`$y=(x-1)^2-4$`, [S`$y=(x+1)^2-4$`, S`$y=(x-1)^2+4$`, S`$y=-(x-1)^2-4$`], "Sommet (1, −4), ouverte vers le haut avec a = 1.", planeDoc({ view: { xmin: -3, xmax: 5, ymin: -5, ymax: 5 }, curves: [{ f: (x) => (x - 1) ** 2 - 4, color: "violet" }], points: [{ x: 1, y: -4, label: "(1, −4)", color: "amber" }, { x: 3, y: 0, label: "(3, 0)" }] })),
  mc("Le graphique montre une parabole ouverte vers le bas. Quel est son sommet?", S`$(-2,\,3)$`, [S`$(2,\,3)$`, S`$(-2,\,-3)$`, S`$(3,\,-2)$`], "Lis le point le plus haut.", planeDoc({ view: { xmin: -6, xmax: 2, ymin: -4, ymax: 5 }, curves: [{ f: (x) => -((x + 2) ** 2) + 3, color: "violet" }], points: [{ x: -2, y: 3, label: "(−2, 3)", color: "amber" }] })),
  mc(S`Quelle équation a pour sommet $(4,\,-2)$ et représente une parabole ouverte vers le bas?`, S`$y=-3(x-4)^2-2$`, [S`$y=3(x-4)^2-2$`, S`$y=-3(x+4)^2-2$`, S`$y=-3(x-4)^2+2$`], "a < 0, h = 4, k = −2."),
  mc(S`Quelle transformation applique-t-on en PREMIER, dans l'ordre habituel, pour $y=2(x-1)^2+5$?`, "l'étirement vertical de facteur 2", ["la translation de 1 vers la droite", "la translation de 5 vers le haut", "une réflexion"], "Étirement et réflexion, puis translations."),
];

export const M = [
  num(S`Une parabole a pour sommet $(1,\,-3)$ et passe par $(3,\,5)$. Entre $a$.`, 2, "5 = 4a − 3."),
  num(S`Une parabole a pour sommet $(-2,\,6)$ et passe par $(0,\,-2)$. Entre $a$.`, -2, "−2 = 4a + 6."),
  mx(S`Écris la forme canonique de la parabole de sommet $(3,\,1)$ qui passe par $(4,\,-1)$.`, "-2*(x-3)^2+1", "a(1)² + 1 = −1 ⇒ a = −2."),
  mx(S`Écris la forme canonique de la parabole de sommet $(-1,\,-5)$ qui passe par $(1,\,3)$.`, "2*(x+1)^2-5", "4a − 5 = 3 ⇒ a = 2."),
  num(S`Avec $y=-2(x+3)^2+4$, le point $(2,\,4)$ de $y=x^2$ a pour image $(p,\,q)$. Entre $q$.`, -4, "−2(4) + 4."),
  num(S`Avec $y=-2(x+3)^2+4$, le point $(2,\,4)$ a pour image $(p,\,q)$. Entre $p$.`, -1, "2 − 3."),
  num(S`Entre la plus grande coordonnée $x$ des points où $y=(x-2)^2-9$ coupe cet axe.`, 5, "x − 2 = ±3."),
  num(S`Entre la plus petite coordonnée $x$ des points où $y=-(x+1)^2+16$ coupe cet axe.`, -5, "(x + 1)² = 16 ⇒ x = 3 ou −5."),
  num(S`$y=a(x-4)^2+k$ coupe l'axe des $x$ en $1$ et $7$. Entre l'axe de symétrie.`, 4, "À mi-chemin."),
  num(S`Trouve $k$ pour que $y=3(x-2)^2+k$ passe par $(0,\,5)$.`, -7, "12 + k = 5."),
  ms(S`Choisis toutes les équations dont la courbe coupe l'axe des $x$ en exactement deux points.`, [S`$y=2(x-1)^2-3$`, S`$y=-(x+2)^2-1$`, S`$y=-4(x-3)^2+1$`, S`$y=(x+5)^2$`, S`$y=0.1x^2+2$`], [0, 2], "a et k de signes contraires."),
  mc(S`À l'aide de la régularité des pas, éloigne-toi de 2 vers la droite à partir du sommet de $y=3(x-1)^2+2$. De combien montes-tu?`, "12", ["6", "4", "9"], "4a = 12."),
  mc("La parabole illustrée passe par les points marqués. Quelle équation convient?", S`$y=\tfrac12(x-2)^2-2$`, [S`$y=2(x-2)^2-2$`, S`$y=\tfrac12(x+2)^2-2$`, S`$y=(x-2)^2-2$`], "Sommet (2, −2); (4, 0) : 4a − 2 = 0 ⇒ a = ½.", planeDoc({ view: { xmin: -2, xmax: 6, ymin: -3, ymax: 5 }, curves: [{ f: (x) => 0.5 * (x - 2) ** 2 - 2, color: "violet" }], points: [{ x: 2, y: -2, label: "(2, −2)", color: "amber" }, { x: 4, y: 0, label: "(4, 0)" }, { x: 0, y: 0, label: "(0, 0)" }] })),
  mc("L'arche illustrée est une parabole. Quelle équation convient?", S`$y=-\tfrac14(x-4)^2+4$`, [S`$y=-\tfrac14(x+4)^2+4$`, S`$y=-4(x-4)^2+4$`, S`$y=\tfrac14(x-4)^2+4$`], "Sommet (4, 4); (0, 0) : 16a + 4 = 0.", planeDoc({ view: { xmin: -1, xmax: 9, ymin: -1, ymax: 6 }, curves: [{ f: (x) => -0.25 * (x - 4) ** 2 + 4, a: 0, b: 8, color: "violet" }], points: [{ x: 0, y: 0, label: "(0, 0)" }, { x: 8, y: 0, label: "(8, 0)" }, { x: 4, y: 4, label: "(4, 4)", color: "amber" }] })),
  tf(S`$y=2(x-1)^2+3$ revient à déplacer d'abord $y=x^2$, puis à étirer d'un facteur 2.`, false, "Étirer après avoir déplacé doublerait aussi le 3."),
  num(S`Une arche $h(x)=-0.2(x-10)^2+20$ m. Entre sa hauteur à $5$ m du centre.`, 15, "−0.2(25) + 20."),
  num(S`Une arche $h(x)=-0.2(x-10)^2+20$ m. Entre sa largeur au niveau du sol.`, 20, "(x − 10)² = 100 ⇒ x = 0, 20."),
  fill(S`L'image de $y=-\tfrac13(x+8)^2+2$ est $y\le$ ____.`, ["2"], "Ouverte vers le bas, k = 2."),
  num(S`On lance une balle à partir de $(0,\,1.5)$ et elle atteint une hauteur maximale de $6.5$ m à $x=5$ m. Entre $a$ dans $y=a(x-5)^2+6.5$.`, -0.2, "1.5 = 25a + 6.5.", null, 1e-9),
  mc(S`Quelle équation a pour image $y\ge-1$ et pour axe $x=-3$?`, S`$y=2(x+3)^2-1$`, [S`$y=2(x-3)^2-1$`, S`$y=-2(x+3)^2-1$`, S`$y=2(x+1)^2-3$`], "Ouverte vers le haut, de sommet (−3, −1)."),
];
