// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/bank/em3_1.mjs — modifier i18n/, pas ce fichier.
// 3.1 Standard and Factored Forms — 20 easy + 20 medium (features computed from the zeros)
import { mc, ms, num, tf, fill, mx } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const br = (r) => (r === 0 ? "x" : `(x${r < 0 ? "+" : "-"}${Math.abs(r)})`);
const fz = (a, r, s) => `y=${a === 1 ? "" : a === -1 ? "-" : a}${br(r)}${br(s)}`;
const vy = (a, r, s) => { const h = (r + s) / 2; return a * (h - r) * (h - s); };

export const E = [
  num(S`Entre le plus grand zéro de $${fz(1, 4, -6)}$.`, 4, "x − 4 = 0."),
  num(S`Entre le plus petit zéro de $${fz(1, 4, -6)}$.`, -6, "x + 6 = 0."),
  num(S`Entre l'axe de symétrie $x=$ ? de $${fz(1, 2, 8)}$.`, 5, "À mi-chemin entre 2 et 8."),
  num(S`Entre l'axe de symétrie de $${fz(1, -7, 3)}$.`, -2, "(−7 + 3)/2."),
  num(S`Entre la coordonnée $y$ du sommet de $${fz(1, 1, 5)}$.`, vy(1, 1, 5), "Axe x = 3 : (2)(−2)."),
  num(S`Entre la coordonnée $y$ du sommet de $${fz(-1, -2, 4)}$.`, vy(-1, -2, 4), "Axe x = 1 : −(3)(−3)."),
  num(S`Entre la coordonnée $y$ du point où $${fz(1, 3, 5)}$ coupe cet axe.`, 15, "(−3)(−5)."),
  num(S`Entre la coordonnée $y$ du point où $${fz(2, -1, 4)}$ coupe cet axe.`, -8, "2(1)(−4)."),
  mc(S`Est-ce que $${fz(-3, 1, 6)}$ est ouverte vers le haut ou vers le bas?`, "vers le bas", ["vers le haut", "sur le côté", "cela dépend des zéros"], "a = −3 < 0."),
  mc(S`Quels sont les zéros de $y=(x+8)(x-1)$?`, S`$-8$ et $1$`, [S`$8$ et $-1$`, S`$8$ et $1$`, S`$-8$ et $-1$`], "Pose chaque facteur égal à 0."),
  mc(S`Quelle est la forme factorisée de $y=x^2-9x+14$?`, S`$y=(x-2)(x-7)$`, [S`$y=(x+2)(x+7)$`, S`$y=(x-1)(x-14)$`, S`$y=(x-2)(x+7)$`], "Produit 14, somme −9."),
  mc(S`Quelle est la forme générale de $y=(x+3)(x-5)$?`, S`$y=x^2-2x-15$`, [S`$y=x^2+2x-15$`, S`$y=x^2-8x-15$`, S`$y=x^2-15$`], "x² − 5x + 3x − 15."),
  tf(S`L'axe de symétrie est toujours à mi-chemin entre les deux zéros.`, true, "Les paraboles sont symétriques."),
  tf(S`$y=2(x-1)(x-3)$ et $y=(x-1)(x-3)$ ont les mêmes zéros.`, true, "a ne change pas les zéros."),
  tf(S`Les zéros de $y=(x-6)(x+2)$ sont $-6$ et $2$.`, false, "Ce sont 6 et −2."),
  fill(S`Les zéros de $y=(2x-5)(x+1)$ sont $-1$ et ____ (forme décimale).`, ["2.5", "5/2"], "2x − 5 = 0."),
  mc("Quels sont les zéros de la parabole illustrée?", S`$-3$ et $1$`, [S`$3$ et $-1$`, S`$-1$ et $-3$`, S`$0$ et $-3$`], "Lis les abscisses à l'origine.", planeDoc({ view: { xmin: -5, xmax: 3, ymin: -5, ymax: 6 }, curves: [{ f: (x) => (x + 3) * (x - 1), color: "violet" }], points: [{ x: -3, y: 0, label: "(−3, 0)", color: "amber" }, { x: 1, y: 0, label: "(1, 0)", color: "amber" }] })),
  mc("Quelle équation correspond au graphique?", S`$y=-(x-2)(x-6)$`, [S`$y=(x-2)(x-6)$`, S`$y=-(x+2)(x+6)$`, S`$y=(x+2)(x-6)$`], "Zéros 2 et 6; ouverte vers le bas.", planeDoc({ view: { xmin: 0, xmax: 8, ymin: -6, ymax: 6 }, curves: [{ f: (x) => -(x - 2) * (x - 6), color: "violet" }], points: [{ x: 2, y: 0, label: "(2, 0)", color: "amber" }, { x: 6, y: 0, label: "(6, 0)", color: "amber" }] })),
  num(S`Entre la coordonnée $x$ du sommet de $${fz(1, -10, 0)}$.`, -5, "(−10 + 0)/2."),
  num(S`Combien de zéros $y=(x-4)^2$ a-t-elle?`, 1, "Les deux facteurs sont identiques."),
];

export const M = [
  num(S`Entre la coordonnée $y$ du sommet de $${fz(2, -3, 5)}$.`, vy(2, -3, 5), "Axe x = 1 : 2(4)(−4)."),
  num(S`Entre la coordonnée $y$ du sommet de $${fz(-0.5, 0, 8)}$.`, vy(-0.5, 0, 8), "Axe x = 4 : −0.5(4)(−4).", null, 1e-9),
  num(S`Entre l'axe de symétrie de $y=(3x-6)(x+4)$.`, -1, "Zéros 2 et −4."),
  num(S`Entre le plus grand zéro de $y=-2x^2+8x+10$.`, 5, "−2(x − 5)(x + 1)."),
  num(S`Entre la coordonnée $y$ du sommet de $y=x^2-8x+12$ (factorise d'abord).`, -4, "(x − 2)(x − 6); axe 4 : (2)(−2)."),
  mx(S`Une parabole a pour zéros $-1$ et $7$, et $a=1$. Écris sa forme générale.`, "x^2-6*x-7", "(x + 1)(x − 7)."),
  mx(S`Écris la forme générale de $y=-3(x-2)(x+2)$.`, "-3*x^2+12", "−3(x² − 4)."),
  num(S`Une parabole a pour zéros $2$ et $8$ et passe par $(5,\,-18)$. Entre $a$.`, 2, "−18 = a(3)(−3)."),
  num(S`Une parabole a pour zéros $-4$ et $0$ et passe par $(-2,\,12)$. Entre $a$.`, -3, "12 = a(2)(−2)."),
  num(S`Une parabole a pour zéros $1$ et $5$ et coupe l'axe des $y$ en $10$. Entre $a$.`, 2, "10 = a(−1)(−5)."),
  mc(S`Quelle forme montre le plus directement l'intersection avec l'axe des $y$?`, "la forme générale", ["la forme factorisée", "la forme canonique", "aucun"], "c est l'ordonnée à l'origine."),
  mc(S`Quelle forme montre le plus directement les zéros?`, "la forme factorisée", ["la forme générale", "la forme canonique", "aucun"], "a(x − r)(x − s)."),
  ms(S`Choisis toutes les équations dont les zéros sont $3$ et $-1$.`, [S`$y=(x-3)(x+1)$`, S`$y=-4(x-3)(x+1)$`, S`$y=x^2-2x-3$`, S`$y=(x+3)(x-1)$`], [0, 1, 2], "x² − 2x − 3 = (x − 3)(x + 1)."),
  tf(S`Le sommet de $y=(x-1)(x-9)$ est $(5,\,-16)$.`, true, "(4)(−4) = −16."),
  tf(S`Si les zéros d'une parabole sont $-6$ et $2$, son axe est $x=-4$.`, false, "(−6 + 2)/2 = −2."),
  fill(S`$y=(x-r)(x+2)$ a pour axe $x=3$. Alors $r=$ ____.`, ["8"], "(r − 2)/2 = 3."),
  mc("La parabole illustrée passe par (0, 8). Quelle est son équation?", S`$y=2(x-1)(x-4)$`, [S`$y=(x-1)(x-4)$`, S`$y=-2(x-1)(x-4)$`, S`$y=2(x+1)(x+4)$`], "a(−1)(−4) = 8 ⇒ a = 2.", planeDoc({ view: { xmin: -1, xmax: 6, ymin: -6, ymax: 10 }, curves: [{ f: (x) => 2 * (x - 1) * (x - 4), color: "violet" }], points: [{ x: 1, y: 0, label: "(1, 0)", color: "amber" }, { x: 4, y: 0, label: "(4, 0)", color: "amber" }, { x: 0, y: 8, label: "(0, 8)", color: "blue" }] })),
  mc("Les pieds de l'arche illustrée sont en 0 et 10 et son sommet est (5, 10). Quelle équation convient?", S`$y=-0.4x(x-10)$`, [S`$y=0.4x(x-10)$`, S`$y=-x(x-10)$`, S`$y=-0.4(x-5)(x+5)$`], "10 = a(5)(−5).", planeDoc({ view: { xmin: -1, xmax: 11, ymin: -1, ymax: 12 }, curves: [{ f: (x) => -0.4 * x * (x - 10), a: 0, b: 10, color: "violet" }], points: [{ x: 5, y: 10, label: "(5, 10)", color: "amber" }] })),
  num(S`Pour $y=(2x+1)(x-3)$, entre la coordonnée $x$ du sommet.`, 1.25, "Zéros −0.5 et 3.", null, 1e-9),
  num(S`Une parabole a pour sommet $(3,\,-8)$ et l'un de ses zéros est $1$. Entre l'autre zéro.`, 5, "Symétrie par rapport à x = 3."),
];
