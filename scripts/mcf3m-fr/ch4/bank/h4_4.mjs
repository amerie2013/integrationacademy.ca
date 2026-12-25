// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/bank/h4_4.mjs — modifier i18n/, pas ce fichier.
// 4.4 The Discriminant and the Number of Roots — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "4.4 Le discriminant et le nombre de racines";
export const Q = [
  num(S`Pour quel $k>0$ la droite $y=kx$ est-elle tangente à $y=x^2+9$?`, 6, "x² − kx + 9 = 0: k² = 36.", planeDoc({ view: { xmin: -1, xmax: 6, ymin: -1, ymax: 24 }, curves: [{ f: (x) => x * x + 9, color: "violet" }], lines: [{ m: 6, b: 0, color: "blue" }], points: [{ x: 3, y: 18, label: "(3, 18)", color: "amber" }], step: { x: 1, y: 3 } })),
  num(S`Pour quel $b$ la droite $y=4x+b$ est-elle tangente à $y=x^2$?`, -4, "x² − 4x − b = 0: 16 + 4b = 0."),
  num(S`Pour combien d'entiers $k$ l'équation $x^2+kx+4=0$ n'a-t-elle aucune racine réelle?`, 7, "k² < 16 ⇒ −4 < k < 4: −3 … 3."),
  num(S`Pour $kx^2-6x+1=0$ sans racine réelle, entre le plus petit entier $k$.`, 10, "36 − 4k < 0 ⇒ k > 9."),
  num(S`$h(t)=-4.9t^2+19.6t+1$. Entre le plus grand nombre entier de mètres que $h$ atteint.`, 20, "Maximum à t = 2 : 20.6 m; D est négatif pour 21 m."),
  num(S`Pour quel $c$ l'équation $2x^2-8x+c=0$ a-t-elle exactement une racine?`, 8, "64 − 8c = 0."),
  num(S`L'équation $x^2+(k-2)x+1=0$ a une seule racine. Entre la valeur positive de $k$.`, 4, "(k − 2)² − 4 = 0 ⇒ k − 2 = ±2."),
  ms(S`Choisis toutes les valeurs de $k$ pour lesquelles $x^2-2kx+k+6=0$ a exactement une racine.`, ["k = 3", "k = −2", "k = 2", "k = −3"], [0, 1], "4k² − 4(k + 6) = 0 ⇒ k² − k − 6 = 0 ⇒ k = 3, −2."),
  mc("Le graphique montre y = ax² + bx + c avec a > 0 et le sommet sous l'axe des x. Qu'est-ce qui est nécessairement vrai?", S`$D>0$`, [S`$D=0$`, S`$D<0$`, S`$c>0$`], "Elle coupe l'axe deux fois.", planeDoc({ view: { xmin: -2, xmax: 5, ymin: -5, ymax: 6 }, curves: [{ f: (x) => (x - 1.5) ** 2 - 3, color: "violet" }] })),
  mc("La figure montre la hauteur d'une balle h(t) = −5t² + 20t et la droite h = 25. Utilise D pour expliquer.", "D = 400 − 500 < 0 : elle n'atteint jamais 25 m", ["D = 0 : elle atteint tout juste 25 m", "D > 0 : elle passe à 25 m deux fois", "on ne peut pas utiliser D"], "La hauteur maximale est de 20 m.", planeDoc({ view: { xmin: -0.3, xmax: 4.5, ymin: -2, ymax: 28 }, curves: [{ f: (t) => -5 * t * t + 20 * t, a: 0, b: 4, color: "violet" }], lines: [{ m: 0, b: 25, color: "red", dash: true }], step: { x: 0.5, y: 5 } })),
  tf(S`$x^2+bx-5=0$ a deux racines réelles pour chaque $b$ réel.`, true, "D = b² + 20 > 0."),
  tf(S`Si $D$ est un carré parfait, les racines sont nécessairement entières.`, false, "Elles sont rationnelles, p. ex. 2x² − x − 1 = 0 : 1 et −½."),
  num(S`Pour quel $m$ la droite $y=mx+1$ coupe-t-elle $y=x^2+2$ exactement une fois, avec $m>0$?`, 2, "x² − mx + 1 = 0: m² = 4."),
  num(S`Pour $y=x^2-6x+k$, le sommet est sur l'axe des $x$. Entre $k$.`, 9, "D = 0."),
  num(S`Pour quelle valeur de $k$ l'équation $3x^2+kx+3=0$ a-t-elle une seule racine, avec $k<0$?`, -6, "k² = 36."),
  num(S`Entre le discriminant de $\tfrac12x^2-3x+4=0$.`, 1, "9 − 8."),
  mc(S`Pour quelles valeurs de $k$ l'équation $x^2+kx+k=0$ n'a-t-elle aucune racine réelle?`, S`$0<k<4$`, [S`$k<0$ ou $k>4$`, S`$k=0$ ou $k=4$`, S`$k>4$`], "k² − 4k < 0 ⇒ k(k − 4) < 0."),
  num(S`Un rectangle a un périmètre de $20$ m. Quelle est la plus grande aire $A$ pour laquelle $x(10-x)=A$ a une solution réelle?`, 25, "x² − 10x + A = 0: 100 − 4A ≥ 0."),
  mc("La figure montre trois paraboles y = x² + 4x + c pour c = 2, 4, 6. Laquelle a D = 0?", "c = 4", ["c = 2", "c = 6", "aucun"], "16 − 4c = 0.", planeDoc({ view: { xmin: -5, xmax: 1, ymin: -3, ymax: 8 }, curves: [{ f: (x) => x * x + 4 * x + 2, color: "violet" }, { f: (x) => x * x + 4 * x + 4, color: "blue" }, { f: (x) => x * x + 4 * x + 6, color: "red" }] })),
  num(S`Pour $P=24I-1.5I^2$, entre la plus grande puissance $P_0$ pour laquelle $P=P_0$ a une solution.`, 96, "1.5I² − 24I + P₀ = 0: 576 − 6P₀ ≥ 0."),
];
