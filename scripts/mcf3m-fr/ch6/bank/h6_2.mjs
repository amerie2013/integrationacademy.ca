// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/bank/h6_2.mjs — modifier i18n/, pas ce fichier.
// 6.2 The Sine Function — 20 hard questions
import { mc, ms, num, tf, sd, cd, P, n2, asd, wave, sDoc } from "./sk.mjs";
const S = String.raw;
const W = (o) => wave(1, 0, 0, { sy: 0.5, ...o });
const circ = (R, ang) => sDoc([], { base: false, view: { xmin: -R * 1.3, xmax: R * 1.3, ymin: -R * 1.3, ymax: R * 1.3 }, step: { x: R / 2, y: R / 2 },
  segs: [{ pts: Array.from({ length: 73 }, (_, i) => [R * cd(i * 5), R * sd(i * 5)]), color: "gray" }, { pts: [[0, 0], [R * cd(ang), R * sd(ang)]], color: "violet" }, { pts: [[R * cd(ang), 0], [R * cd(ang), R * sd(ang)]], color: "red" }] });

export const TOPIC = "6.2 La fonction sinus";
export const Q = [
  n2(S`On fait tourner un rayon de $25$ cm de $205^\circ$. Entre la coordonnée $y$ de son extrémité.`, 25 * sd(205), "25 sin 205° = −25 sin 25°.", circ(25, 205)),
  n2(S`Résous $\sin x=-0.15$ : entre la somme des deux solutions dans $0^\circ\le x\le360^\circ$.`, 540, "(180 + a) + (360 − a) = 540."),
  num(S`Résous $\sin x=0.5$ pour $0^\circ\le x\le720^\circ$. Entre la plus grande solution.`, 510, "150 + 360."),
  num(S`Combien de solutions $\sin x=-0.9$ a-t-elle pour $-360^\circ\le x\le360^\circ$?`, 4, "Deux par cycle."),
  n2(S`Un repère sur une roue de rayon $7$ m part à la hauteur du moyeu et tourne de $1000^\circ$. À quelle distance au-dessus (+) ou au-dessous (−) du moyeu est-il?`, 7 * sd(1000), "1000 − 720 = 280."),
  n2(S`Entre $\sin x$ si le rayon $13$ se termine en $(-5,\,-12)$.`, -12 / 13, "y/r."),
  mc(S`Si $\sin x=0.6$ et $90^\circ<x<180^\circ$, alors $x\approx$ …`, S`$143.13^\circ$`, [S`$36.87^\circ$`, S`$216.87^\circ$`, S`$323.13^\circ$`], "180 − 36.87."),
  ms(S`Choisis tous les énoncés VRAIS au sujet de $y=\sin x$.`, ["elle est périodique, de période 360°", "ses zéros sont espacés de 180°", "sa valeur maximale est 360", "sin(x + 180°) = −sin x"], [0, 1, 3], "La valeur max. est 1."),
  tf(S`$\sin x=\sin(x+720^\circ)$ pour tout $x$.`, true, "Deux périodes."),
  mc("Quel point marqué sur le graphique vérifie sin x = sin 20°?", "x = 160°", ["x = 200°", "x = 340°", "x = 110°"], "180 − 20.", W({ points: [P(160, 0.34, "160°"), P(200, -0.34, "200°", "red"), P(340, -0.34, "340°", "red")] })),
  n2(S`Résous $\sin x=0.82$; entre la solution située entre $360^\circ$ et $540^\circ$.`, 360 + asd(0.82), "Ajoute 360 à la solution aiguë."),
  n2(S`Une manivelle de $1.2$ m tourne à partir de l'horizontale. Trouve la hauteur de son extrémité au-dessus de l'axe de rotation après $125^\circ$.`, 1.2 * sd(125), "1.2 sin 125°.", circ(1.2, 125)),
  num(S`Pendant combien de degrés de chaque tour a-t-on $\sin x\ge0.5$?`, 120, "De 30° à 150°."),
  n2(S`Entre $\sin(-765^\circ)$ (deux décimales).`, sd(-765), "−765 + 1080 = 315."),
  mc(S`Quel est le plus petit $x$ positif tel que $\sin x=-\tfrac12$?`, S`$210^\circ$`, [S`$330^\circ$`, S`$150^\circ$`, S`$30^\circ$`], "180 + 30."),
  n2(S`Un siège d'une roue de rayon $9$ m est à une hauteur de $-4.5$ m par rapport au moyeu, plus bas et à droite de celui-ci. Trouve l'angle de rotation à partir de la position à droite, à la hauteur du moyeu.`, 330, "sin x = −0.5, quatrième quadrant."),
  num("Le graphique montre y = sin x avec deux points marqués à la hauteur 0.8. Entre la distance qui les sépare (deux décimales).", Math.round((180 - 2 * asd(0.8)) * 100) / 100, "(180 − a) − a.", W({ lines: [{ m: 0, b: 0.8, color: "green", dash: true }], points: [P(53.13, 0.8, false), P(126.87, 0.8, false)] }), 0.011),
  tf(S`Si $0^\circ<x<90^\circ$, alors $\sin x<\sin(x+90^\circ)$ toujours.`, false, "e.g. x = 60°: sin 60 > sin 150."),
  n2(S`$\sin\theta=\frac{5}{13}$ avec $90^\circ<\theta<180^\circ$. Entre $\theta$ (deux décimales).`, 180 - asd(5 / 13), "180 − sin⁻¹(5/13)."),
  num(S`Combien de fois $y=\sin x$ coupe-t-elle la droite $y=0.2$ pour $0^\circ\le x\le1800^\circ$?`, 10, "Cinq cycles, deux fois chacun."),
];
