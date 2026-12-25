// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/bank/h4_5.mjs — modifier i18n/, pas ce fichier.
// 4.5 Maximum and Minimum Problems — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "4.5 Problèmes de maximum et de minimum";
export const Q = [
  num(S`Un centre d'entraînement a $500$ membres à $40$ dollars par mois. Chaque hausse de $2$ dollars lui fait perdre $10$ membres. Entre le meilleur prix mensuel.`, 70, "(40 + 2x)(500 − 10x) : zéros −20, 50 ⇒ x = 15 : 40 + 30."),
  num(S`Pour le centre d'entraînement ci-dessus, entre le revenu mensuel maximal.`, 24500, "70 × 350."),
  num(S`Un théâtre vend $400$ places à $30$ dollars; chaque baisse de $1.50$ en fait vendre $40$ de plus. Entre le meilleur prix (en dollars).`, 22.5, "(30 − 1.5x)(400 + 40x) : zéros 20, −10 ⇒ x = 5.", null, 1e-9),
  num(S`$300$ m de clôture entourent un rectangle séparé en trois enclos égaux par deux clôtures parallèles à la largeur. Entre l'aire totale maximale.`, 2812.5, "4w + 2l = 300: A = w(150 − 2w), w = 37.5.", planeDoc({ view: { xmin: -2, xmax: 77, ymin: -100, ymax: 3100 }, curves: [{ f: (w) => w * (150 - 2 * w), a: 0, b: 75, color: "violet" }], step: { x: 10, y: 500 } }), 1e-9),
  num(S`Une fenêtre est un rectangle de largeur $2x$, de hauteur $y$ et de périmètre $12$ m (sans arche au-dessus). L'aire est $A=2x(6-2x)$. Entre l'aire maximale.`, 9, "Zéros 0, 3 : x = 1.5 : 3 × 3."),
  num(S`$h(t)=-4.9t^2+14.7t+10$. Entre la hauteur maximale (deux décimales).`, 21.03, "t = 1.5: −11.025 + 22.05 + 10.", planeDoc({ view: { xmin: -0.3, xmax: 4.2, ymin: -1, ymax: 24 }, curves: [{ f: (t) => -4.9 * t * t + 14.7 * t + 10, a: 0, b: 3.6, color: "violet" }], step: { x: 0.5, y: 2 }, xlabel: "t", ylabel: "h" }), 0.011),
  num(S`La somme de deux nombres positifs est $30$. Entre la valeur maximale du produit de l'un et du double de l'autre.`, 450, "2x(30 − x): x = 15."),
  num(S`La somme de deux nombres est $20$. Entre le minimum de la somme de leurs carrés.`, 200, "x² + (20 − x)² = 2(x − 10)² + 200."),
  num(S`$C=3x^2-90x+800$ (en dollars, $x$ articles). Entre le coût minimal.`, 125, "x = 15: 675 − 1350 + 800."),
  num(S`Un rectangle est inscrit sous la droite $y=12-3x$, avec un coin à l'origine. Entre son aire maximale.`, 12, "A = x(12 − 3x): x = 2, A = 12."),
  ms(S`Choisis tous les énoncés VRAIS au sujet de $P=36I-4I^2$.`, ["maximum à I = 4.5", "puissance maximale 81", "P = 0 à I = 9", "P est la plus grande à I = 9"], [0, 1, 2], "Zéros 0 et 9."),
  mc("Le graphique montre le profit P(x) (en milliers de dollars). Quel est le profit maximal?", "18 mille dollars", ["7 mille dollars", "4 mille dollars", "10 mille dollars"], "Sommet (7, 18).", planeDoc({ view: { xmin: 0, xmax: 14, ymin: -25, ymax: 22 }, curves: [{ f: (x) => -2 * x * x + 28 * x - 80, color: "violet" }], points: [{ x: 7, y: 18, label: "(7, 18)", color: "amber" }], step: { x: 1, y: 5 } })),
  mc("La figure montre l'aire d'un enclos contre un mur, mais les règlements limitent x à au plus 10 m. Quelle est la plus grande aire permise?", "400 m² à x = 10", ["450 m² à x = 15", "300 m² à x = 5", "0 m²"], "A = x(60 − 2x) augmente jusqu'à x = 15.", planeDoc({ view: { xmin: -1, xmax: 31, ymin: -10, ymax: 500 }, curves: [{ f: (x) => x * (60 - 2 * x), a: 0, b: 30, color: "violet" }], vlines: [{ x: 10, color: "red", dash: true }], points: [{ x: 10, y: 400, label: "(10, 400)", color: "amber" }], step: { x: 5, y: 50 } })),
  tf(S`Si les zéros d'un modèle de revenu sont $-25$ et $15$, le meilleur changement de prix est une baisse.`, true, "Sommet en x = −5."),
  num(S`$R=(25+x)(300-20x)$. Entre le meilleur prix (en dollars).`, 20, "Zéros −25, 15 ⇒ x = −5."),
  num(S`Le maximum d'une balle est de $30$ m à $t=2$ s, et on l'a lancée d'une hauteur de $10$ m. Entre $a$ dans $h=a(t-2)^2+30$.`, -5, "10 = 4a + 30."),
  num(S`Pour $h=-5(t-2)^2+30$, entre le temps d'arrivée au sol (deux décimales).`, 2 + Math.sqrt(6), "(t − 2)² = 6.", null, 0.011),
  num(S`L'aire d'un rectangle est $A=x(18-x)$. Entre le périmètre du rectangle d'aire maximale.`, 36, "x = 9 : un carré de 9 × 9."),
  num(S`On clôture un terrain rectangulaire le long d'une route sur trois côtés (pas du côté de la route) avec $120$ m de clôture. Entre l'aire maximale (m²).`, 1800, "A = x(120 − 2x) : zéros 0, 60 ⇒ x = 30 : 30 × 60."),
  num(S`Deux nombres diffèrent de $14$. Entre le minimum de leur produit.`, -49, "n(n + 14) = (n + 7)² − 49."),
];
