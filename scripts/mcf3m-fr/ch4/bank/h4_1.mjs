// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/bank/h4_1.mjs — modifier i18n/, pas ce fichier.
// 4.1 Vertex Form and Standard Form — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "4.1 Forme canonique et forme générale";
export const Q = [
  mx(S`Écris $y=-\tfrac14(x+8)^2+3$ sous forme générale.`, "-0.25*x^2-4*x-13", "−¼(x² + 16x + 64) + 3."),
  mx(S`Écris $y=0.2(x-5)^2-1$ sous forme générale.`, "0.2*x^2-2*x+4", "0.2x² − 2x + 5 − 1."),
  num(S`$y=x^2+bx+c$ a pour sommet $(-3,\,2)$. Entre $c$.`, 11, "(x + 3)² + 2 = x² + 6x + 11."),
  num(S`$y=ax^2+bx+c$ a pour sommet $(2,\,-6)$ et coupe l'axe des $y$ en $6$. Entre $a$.`, 3, "4a − 6 = 6."),
  num(S`Pour $y=ax^2+bx+c$ de sommet $(2,\,-6)$, qui coupe l'axe des $y$ en $6$, entre $b$.`, -12, "a = 3: 3(x − 2)² − 6 = 3x² − 12x + 6."),
  num(S`$y=2x^2+bx+3$ passe par $(5,\,3)$. Entre la coordonnée $x$ de son sommet.`, 2.5, "Hauteurs égales en 0 et 5.", null, 1e-9),
  num(S`Pour $y=-4x^2+bx+1$ dont le sommet est en $x=1.5$, entre $b$.`, 12, "b/8 = 1.5."),
  num(S`Une balle : $h=-4.9t^2+29.4t+1.5$. Entre sa hauteur maximale (m, deux décimales).`, 45.6, "Axe t = 3 : −44.1 + 88.2 + 1.5.", planeDoc({ view: { xmin: -0.3, xmax: 6.5, ymin: -2, ymax: 50 }, curves: [{ f: (t) => -4.9 * t * t + 29.4 * t + 1.5, a: 0, b: 6.05, color: "violet" }], step: { x: 1, y: 5 }, xlabel: "t", ylabel: "h" }), 0.01),
  ms(S`Choisis tous les énoncés VRAIS au sujet de $y=3x^2-18x+20$.`, ["son sommet est (3, −7)", "son axe est x = 3", "elle a deux abscisses à l'origine", "son ordonnée à l'origine est −7"], [0, 1, 2], "y(3) = 27 − 54 + 20 = −7; ordonnée à l'origine 20."),
  mc("Quelle équation correspond au graphique?", S`$y=-2x^2+8x-3$`, [S`$y=2x^2-8x+3$`, S`$y=-2x^2-8x-3$`, S`$y=-x^2+4x-3$`], "Sommet (2, 5), ordonnée à l'origine −3 : −2(x − 2)² + 5.", planeDoc({ view: { xmin: -1, xmax: 5, ymin: -5, ymax: 7 }, curves: [{ f: (x) => -2 * x * x + 8 * x - 3, color: "violet" }], points: [{ x: 2, y: 5, label: "(2, 5)", color: "amber" }, { x: 0, y: -3, label: "(0, −3)" }] })),
  mc("La droite pointillée y = 4 coupe la parabole en x = −1 et x = 5. Quel énoncé est nécessairement vrai?", "le sommet est sur x = 2", ["le sommet est (2, 4)", "les zéros sont −1 et 5", "a > 0"], "Des hauteurs égales sont symétriques par rapport à l'axe.", planeDoc({ view: { xmin: -3, xmax: 7, ymin: -6, ymax: 8 }, curves: [{ f: (x) => (x - 2) ** 2 - 5, color: "violet" }], lines: [{ m: 0, b: 4, color: "green", dash: true }], points: [{ x: -1, y: 4, label: "(−1, 4)", color: "amber" }, { x: 5, y: 4, label: "(5, 4)", color: "amber" }] })),
  tf(S`Toute fonction du second degré $y=ax^2+bx+c$ peut s'écrire sous forme canonique.`, true, "Compléter le carré fonctionne toujours."),
  tf(S`Toute fonction du second degré $y=ax^2+bx+c$ peut s'écrire sous forme factorisée sur les entiers.`, false, "e.g. x² + 1."),
  num(S`$y=a(x-h)^2+k$ se développe en $-x^2+6x-4$. Entre $k$.`, 5, "Sommet x = 3 : −9 + 18 − 4."),
  num(S`Le sommet de $y=x^2-2kx+5$ est en $x=4$. Entre la valeur minimale.`, -11, "k = 4: x² − 8x + 5; y(4) = 16 − 32 + 5."),
  num(S`Les paraboles $y=(x-1)^2+3$ et $y=x^2+bx+c$ sont identiques. Entre $b+c$.`, 2, "x² − 2x + 4: −2 + 4."),
  mx(S`Trouve la forme générale de la parabole de sommet $(-2,\,3)$ qui passe par $(0,\,-5)$.`, "-2*x^2-8*x-5", "a(4) + 3 = −5 ⇒ a = −2; −2(x + 2)² + 3."),
  num(S`Pour $y=3x^2+12x+k$, trouve $k$ pour que le sommet soit sur l'axe des $x$.`, 12, "Sommet x = −2 : 12 − 24 + k = 0."),
  mc(S`Quelle méthode donne le sommet de $y=5x^2-20x+3$ sans factoriser complètement?`, "la factorisation partielle : 5x(x − 4) + 3", ["poser y = 0", "lire l'ordonnée à l'origine", "diviser par x"], "Hauteurs égales en 0 et 4."),
  num(S`Une arche $h=-0.05x^2+2x$ (en mètres). Entre sa hauteur maximale.`, 20, "Axe x = 20 : −20 + 40.", planeDoc({ view: { xmin: -2, xmax: 42, ymin: -1, ymax: 24 }, curves: [{ f: (x) => -0.05 * x * x + 2 * x, a: 0, b: 40, color: "violet" }], step: { x: 5, y: 4 } })),
];
