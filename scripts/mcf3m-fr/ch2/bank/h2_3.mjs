// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/bank/h2_3.mjs — modifier i18n/, pas ce fichier.
// 2.3 Factoring Simple Trinomials — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { areaBox, planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "2.3 Factoriser des trinômes simples";
export const Q = [
  mc(S`Factorise complètement $3x^3+6x^2-72x$.`, S`$3x(x+6)(x-4)$`, [S`$3x(x-6)(x+4)$`, S`$3(x+6)(x-4)$`, S`$x(3x+18)(x-4)$`], "3x(x² + 2x − 24)."),
  mc(S`Factorise complètement $-2x^2+16x-30$.`, S`$-2(x-3)(x-5)$`, [S`$-2(x+3)(x+5)$`, S`$2(x-3)(x-5)$`, S`$-2(x-15)(x-1)$`], "−2(x² − 8x + 15)."),
  mc(S`Factorise $x^4-11x^2+18$.`, S`$(x^2-2)(x^2-9)$`, [S`$(x^2+2)(x^2+9)$`, S`$(x^2-3)(x^2-6)$`, S`$(x-2)(x-9)$`], "Pose u = x² : u² − 11u + 18."),
  mc(S`Factorise complètement $x^4-10x^2+9$.`, S`$(x-1)(x+1)(x-3)(x+3)$`, [S`$(x^2-1)(x^2-9)$`, S`$(x-1)(x-9)$`, S`$(x-3)^2(x+1)^2$`], "(x² − 1)(x² − 9), puis deux différences de carrés."),
  num(S`Combien d'entiers $b$ rendent $x^2+bx-30$ factorisable?`, 8, "Paires (1,−30),(−1,30),(2,−15),(−2,15),(3,−10),(−3,10),(5,−6),(−5,6)."),
  num(S`Entre le plus grand entier $b$ pour lequel $x^2+bx+36$ se factorise sur les entiers.`, 37, "1 · 36."),
  num(S`$x^2+bx+c$ a pour zéros $-3$ et $8$. Entre $c$.`, -24, "(x + 3)(x − 8)."),
  num(S`$x^2+bx+c$ a pour zéros $-3$ et $8$. Entre $b$.`, -5, "−(−3 + 8)."),
  num(S`$P(x)=-x^2+18x-72$ (en milliers de dollars). Entre le plus grand seuil de rentabilité.`, 12, "−(x − 6)(x − 12)."),
  num(S`Pour $P(x)=-x^2+18x-72$, entre le profit maximal (en milliers de dollars).`, 9, "Sommet en x = 9 : −81 + 162 − 72.", planeDoc({ view: { xmin: 3, xmax: 15, ymin: -10, ymax: 12 }, curves: [{ f: (x) => -x * x + 18 * x - 72, color: "violet" }], points: [{ x: 6, y: 0, label: "(6, 0)", color: "amber" }, { x: 12, y: 0, label: "(12, 0)", color: "amber" }], step: { x: 1, y: 2 } })),
  mx(S`Factorise $x^2+2xy-15y^2$ (traite $y$ comme un nombre) et écris le résultat.`, "(x+5*y)*(x-3*y)", "Produit −15y², somme 2y : 5y et −3y."),
  num(S`Factorise $x^2-x-2$ et évalue-la en $x=1002$.`, 1003000, "(x − 2)(x + 1) = 1000 · 1003."),
  ms(S`Choisis tous les énoncés VRAIS au sujet de $y=x^2-6x-16$.`, ["elle se factorise en (x − 8)(x + 2)", "ses zéros sont 8 et −2", "son ordonnée à l'origine est 16", "son axe de symétrie est x = 3"], [0, 1, 3], "Ordonnée à l'origine −16; axe à mi-chemin entre 8 et −2."),
  tf(S`Si $x^2+bx+c=(x+r)(x+s)$ et si $c$ est premier, alors $b=\pm(c+1)$.`, true, "Les seules paires sont ±1 et ±c."),
  mc("La figure montre les abscisses à l'origine de la parabole. De quel trinôme s'agit-il (coefficient dominant 1)?", S`$x^2-x-20$`, [S`$x^2+x-20$`, S`$x^2-9x+20$`, S`$x^2-20$`], "(x − 5)(x + 4).", planeDoc({ view: { xmin: -6, xmax: 7, ymin: -24, ymax: 10 }, curves: [{ f: (x) => x * x - x - 20, color: "violet" }], points: [{ x: 5, y: 0, label: "(5, 0)", color: "amber" }, { x: -4, y: 0, label: "(−4, 0)", color: "amber" }], step: { x: 1, y: 4 } })),
  mc("Le modèle d'aire est complet. Quelle forme factorisée montre-t-il?", S`$(x-6)(x-2)$`, [S`$(x+6)(x+2)$`, S`$(x-6)(x+2)$`, S`$(x-4)(x-3)$`], "Cases −2x, −6x et +12 : x² − 8x + 12.", areaBox(["x", "−2"], ["x", "−6"], [["x²", "−2x"], ["−6x", "+12"]])),
  num(S`Un rectangle a une aire de $x^2+3x-40$ m² et un côté de $(x-5)$ m. Entre l'autre côté (m) lorsque $x=9$.`, 17, "x² + 3x − 40 = (x − 5)(x + 8); x + 8 = 17.", areaBox(["x", "+8"], ["x", "−5"], [["x²", "8x"], ["−5x", "−40"]])),
  num(S`Pour quel $k$ est-ce que $(x-4)$ est un facteur de $x^2+kx-28$?`, 3, "x = 4 doit être un zéro : 16 + 4k − 28 = 0 ⇒ k = 3."),
  mc(S`Factorise complètement $(x+1)^2-3(x+1)-10$.`, S`$(x-4)(x+3)$`, [S`$(x-5)(x+2)$`, S`$(x+6)(x-1)$`, S`$(x-4)(x-3)$`], "Pose u = x + 1 : (u − 5)(u + 2)."),
  num(S`Le produit de deux entiers consécutifs est $132$. Entre le plus petit entier positif.`, 11, "x² + x − 132 = (x + 12)(x − 11)."),
];
