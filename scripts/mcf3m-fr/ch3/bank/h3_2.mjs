// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/bank/h3_2.mjs — modifier i18n/, pas ce fichier.
// 3.2 Solving Quadratic Equations by Graphing — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "3.2 Résoudre des équations du second degré graphiquement";
export const Q = [
  num(S`Combien d'entiers $k$ tels que $0\le k\le20$ donnent deux racines réelles à $x^2-8x+k=0$?`, 16, "y = x² − 8x a pour minimum −16; il faut k < 16 : k = 0…15."),
  num(S`Pour quel $k$ l'équation $x^2+10x+k=0$ a-t-elle exactement une racine?`, 25, "(x + 5)²."),
  num(S`$h(t)=-5t^2+40t+5$. Pendant combien de secondes l'objet est-il à plus de $65$ m?`, 4, "t² − 8t + 12 = 0: t = 2, 6."),
  num(S`Estime la plus grande racine de $2x^2-4x-3=0$ à une décimale près.`, 2.6, "x = 1 + √2.5 ≈ 2.58.", planeDoc({ view: { xmin: -2, xmax: 4, ymin: -6, ymax: 8 }, curves: [{ f: (x) => 2 * x * x - 4 * x - 3, color: "violet" }], step: { x: 0.5, y: 1 } }), 0.06),
  num(S`Les graphiques de $y=x^2-2$ et $y=-x^2+6$ se coupent en $x=\pm a$. Entre $a$.`, 2, "2x² = 8.", planeDoc({ view: { xmin: -4, xmax: 4, ymin: -4, ymax: 8 }, curves: [{ f: (x) => x * x - 2, color: "violet" }, { f: (x) => -x * x + 6, color: "blue" }] })),
  num(S`Les graphiques de $y=x^2-2$ et $y=-x^2+6$ se coupent en deux points. Entre leur coordonnée $y$ commune.`, 2, "x = ±2: y = 2."),
  mc("Le graphique montre y = f(x). Pour quelle valeur de k l'équation f(x) = k a-t-elle exactement une solution?", S`$k=-4$`, [S`$k=0$`, S`$k=4$`, S`$k=-5$`], "Seulement à la hauteur du sommet.", planeDoc({ view: { xmin: -2, xmax: 6, ymin: -6, ymax: 6 }, curves: [{ f: (x) => (x - 2) ** 2 - 4, color: "violet" }], points: [{ x: 2, y: -4, label: "(2, −4)", color: "amber" }] })),
  mc("Le graphique montre y = f(x) (ouverte vers le bas, sommet (1, 5)). Combien de solutions f(x) = 6 a-t-elle?", "aucun", ["une", "deux", "une infinité"], "6 est au-dessus du maximum.", planeDoc({ view: { xmin: -3, xmax: 5, ymin: -4, ymax: 8 }, curves: [{ f: (x) => -((x - 1) ** 2) + 5, color: "violet" }], lines: [{ m: 0, b: 6, color: "red", dash: true }], points: [{ x: 1, y: 5, label: "(1, 5)", color: "amber" }] })),
  ms(S`Choisis toutes les valeurs de $k$ pour lesquelles $-(x-3)^2+k=0$ a deux racines réelles.`, ["k = 4", "k = 0", "k = −2", "k = 0.5", "k = 9"], [0, 3, 4], "Il faut k > 0."),
  tf(S`Si $f(x)=0$ a pour racines $-3$ et $7$, alors $f(x+1)=0$ a pour racines $-4$ et $6$.`, true, "Le graphique se déplace de 1 vers la gauche."),
  num(S`$f(x)=0$ a pour racines $-3$ et $7$. Entre la plus grande racine de $f(x-2)=0$.`, 9, "Déplacement de 2 vers la droite."),
  num(S`Une plongeuse : $H(t)=-5t^2+5t+10$. Entre le temps (s) auquel elle repasse, en descendant, à la hauteur du tremplin de $10$ m.`, 1, "−5t² + 5t = 0: t = 0, 1."),
  num(S`Pour $H(t)=-5t^2+5t+10$, entre le temps (s) à la hauteur maximale.`, 0.5, "À mi-chemin entre 0 et 1.", null, 1e-9),
  mc(S`$y=a(x-h)^2+k$ avec $a>0$ et $k=0$. Combien y a-t-il de racines réelles?`, "une", ["deux", "aucun", "cela dépend de h"], "Le sommet est sur l'axe."),
  num(S`Pour quel $b>0$ l'équation $x^2+bx+9=0$ a-t-elle exactement une racine?`, 6, "(x + 3)²."),
  num(S`L'équation $x^2+2x+c=0$ a pour racines $1$ et $r$. Entre $r$.`, -3, "Symétrie par rapport à x = −1."),
  mc("La figure montre les graphiques de y = x² − 3 et y = 2x. Résous x² − 3 = 2x.", S`$x=-1$ ou $x=3$`, [S`$x=1$ ou $x=-3$`, S`$x=3$ seulement`, S`$x=-3$ ou $x=6$`], "x² − 2x − 3 = 0.", planeDoc({ view: { xmin: -3, xmax: 5, ymin: -5, ymax: 10 }, curves: [{ f: (x) => x * x - 3, color: "violet" }], lines: [{ m: 2, b: 0, color: "blue" }], points: [{ x: -1, y: -2, label: "(−1, −2)", color: "amber" }, { x: 3, y: 6, label: "(3, 6)", color: "amber" }] })),
  num(S`Une fusée : $h(t)=-4.9t^2+49t$. Entre le temps (s) auquel sa hauteur est maximale.`, 5, "Zéros 0 et 10."),
  num(S`Pour $h(t)=-5t^2+25t$, entre la durée (s) de l'intervalle où $h>20$.`, 3, "t² − 5t + 4 = 0: t = 1, 4."),
  tf(S`Si $f(x)=k$ n'a aucune solution pour $k=3$, elle ne peut avoir de solution pour aucun $k>3$ lorsque la parabole est ouverte vers le bas.`, true, "Un k plus grand est encore plus loin au-dessus du maximum."),
];
