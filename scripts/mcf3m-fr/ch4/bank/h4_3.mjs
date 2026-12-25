// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/bank/h4_3.mjs — modifier i18n/, pas ce fichier.
// 4.3 The Quadratic Formula — 20 hard questions (values computed)
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const r2 = (v) => Math.round(v * 100) / 100;

export const TOPIC = "4.3 La formule quadratique";
export const Q = [
  num(S`Résous $0.3x^2-1.2x-2=0$; entre la racine positive (deux décimales).`, r2((1.2 + Math.sqrt(1.44 + 2.4)) / 0.6), "D = 1.44 + 2.4 = 3.84.", null, 0.011),
  num(S`Résous $(2x-1)(x+3)=4$; entre la racine positive (deux décimales).`, r2((-5 + Math.sqrt(81)) / 4), "2x² + 5x − 7 = 0: D = 81 ⇒ x = 1.", null, 0.011),
  num(S`Résous $x^2+6x+4=0$; entre la plus grande racine (deux décimales).`, r2(-3 + Math.sqrt(5)), "−3 ± √5.", null, 0.011),
  num(S`Les racines de $x^2+bx+c=0$ sont $2\pm\sqrt5$. Entre $c$.`, -1, "(2 + √5)(2 − √5) = 4 − 5."),
  num(S`Les racines de $x^2+bx+c=0$ sont $2\pm\sqrt5$. Entre $b$.`, -4, "Somme des racines 4 = −b."),
  num(S`$h(t)=-5t^2+18t+2$. Entre le temps d'arrivée au sol (deux décimales).`, r2((18 + Math.sqrt(364)) / 10), "D = 324 + 40.", planeDoc({ view: { xmin: -0.3, xmax: 4.2, ymin: -1, ymax: 20 }, curves: [{ f: (t) => -5 * t * t + 18 * t + 2, a: 0, b: 3.71, color: "violet" }], step: { x: 0.5, y: 2 }, xlabel: "t", ylabel: "h" }), 0.011),
  num(S`Pour $h(t)=-5t^2+18t+2$, entre le premier temps (deux décimales) où $h=15$.`, r2((18 - Math.sqrt(64)) / 10), "−5t² + 18t − 13 = 0: D = 324 − 260 = 64.", null, 0.011),
  num(S`$P=24I-1.5I^2$. Entre le plus petit courant (A) pour lequel $P=60$ W (deux décimales).`, r2((24 - Math.sqrt(576 - 360)) / 3), "1.5I² − 24I + 60 = 0: D = 576 − 360 = 216.", planeDoc({ view: { xmin: -1, xmax: 17, ymin: -5, ymax: 105 }, curves: [{ f: (i) => 24 * i - 1.5 * i * i, a: 0, b: 16, color: "violet" }], lines: [{ m: 0, b: 60, color: "green", dash: true }], step: { x: 2, y: 10 }, xlabel: "I", ylabel: "P" }), 0.011),
  num(S`La longueur d'un rectangle dépasse sa largeur de $3$ m et son aire est de $20$ m². Entre la largeur (deux décimales).`, r2((-3 + Math.sqrt(89)) / 2), "w² + 3w − 20 = 0.", null, 0.011),
  num(S`Les cathètes d'un triangle rectangle sont $x$ et $x+2$; son hypoténuse est $6$. Entre $x$ (deux décimales).`, r2((-2 + Math.sqrt(4 + 64)) / 2), "2x² + 4x − 32 = 0 ⇒ x² + 2x − 16 = 0.", null, 0.011),
  ms(S`Choisis tous les énoncés vrais pour $3x^2-5x-1=0$.`, [S`$D=37$`, S`les racines sont $\frac{5\pm\sqrt{37}}6$`, "les racines sont rationnelles", "une racine est négative"], [0, 1, 3], "√37 est irrationnel; (5 − 6.08)/6 < 0."),
  mc(S`Quelle est la forme simplifiée de $\frac{6\pm\sqrt{48}}{6}$?`, S`$1\pm\frac{2\sqrt3}3$`, [S`$1\pm\sqrt8$`, S`$6\pm4\sqrt3$`, S`$1\pm4\sqrt3$`], "√48 = 4√3; divise chaque terme par 6."),
  mc("Le graphique montre y = x² + x − 3 et y = 2x. Où se coupent-elles (deux décimales)?", S`$x\approx2.30$ et $x\approx-1.30$`, [S`$x\approx1.30$ et $x\approx-2.30$`, S`$x=3$ et $x=-1$`, "elles ne se coupent pas"], "x² − x − 3 = 0.", planeDoc({ view: { xmin: -3, xmax: 4, ymin: -5, ymax: 10 }, curves: [{ f: (x) => x * x + x - 3, color: "violet" }], lines: [{ m: 2, b: 0, color: "blue" }], step: { x: 1, y: 2 } })),
  mc("Le graphique montre y = −2x² + 3x + 4. Quels sont ses zéros (deux décimales)?", S`$2.35$ et $-0.85$`, [S`$0.85$ et $-2.35$`, S`$2$ et $-1$`, S`$3$ et $-1$`], "(−3 ± √41)/(−4).", planeDoc({ view: { xmin: -2, xmax: 3.5, ymin: -4, ymax: 6 }, curves: [{ f: (x) => -2 * x * x + 3 * x + 4, color: "violet" }], step: { x: 1, y: 1 } })),
  tf(S`Si $a$ et $c$ sont de signes opposés, $ax^2+bx+c=0$ a toujours deux racines réelles.`, true, "−4ac > 0, donc D > 0."),
  num(S`Résous $\tfrac{x^2}{4}-x-2=0$; entre la plus grande racine (deux décimales).`, r2(2 + Math.sqrt(12)), "x² − 4x − 8 = 0: 2 ± √12.", null, 0.011),
  num(S`Le produit de deux nombres positifs qui diffèrent de 1 est $10$. Entre le plus petit (deux décimales).`, r2((-1 + Math.sqrt(41)) / 2), "n² + n − 10 = 0.", null, 0.011),
  num(S`Pour $2x^2+kx-3=0$, une racine est $1.5$. Entre l'autre racine.`, -1, "k : 4.5 + 1.5k − 3 = 0 ⇒ k = −1; produit des racines −1.5."),
  tf(S`$x=\frac{-b}{2a}$ est la moyenne des deux racines données par la formule.`, true, "Les parties ± s'annulent."),
  num(S`On lance une balle d'une hauteur de $1.5$ m : $h=-4.9t^2+12t+1.5$. Entre son temps d'arrivée au sol (deux décimales).`, r2((12 + Math.sqrt(144 + 29.4)) / 9.8), "D = 144 + 29.4.", null, 0.011),
];
