// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/bank/em6_2.mjs — modifier i18n/, pas ce fichier.
// 6.2 The Sine Function — 20 easy + 20 medium
import { mc, ms, num, tf, fill, sd, cd, P, n2, asd, wave, sDoc } from "./sk.mjs";
const S = String.raw;
const W = (o) => wave(1, 0, 0, { sy: 0.5, ...o });
const circ = (R, ang) => sDoc([], { base: false, view: { xmin: -R * 1.3, xmax: R * 1.3, ymin: -R * 1.3, ymax: R * 1.3 }, step: { x: R / 2, y: R / 2 },
  segs: [{ pts: Array.from({ length: 73 }, (_, i) => [R * cd(i * 5), R * sd(i * 5)]), color: "gray" }, { pts: [[0, 0], [R * cd(ang), R * sd(ang)]], color: "violet" }, { pts: [[R * cd(ang), 0], [R * cd(ang), R * sd(ang)]], color: "red" }] });

export const E = [
  num(S`Entre $\sin90^\circ$.`, 1, "Sommet de l'onde."),
  num(S`Entre $\sin180^\circ$.`, 0, "Un zéro."),
  num(S`Entre $\sin360^\circ$.`, 0, "Fin d'un cycle."),
  n2(S`Entre $\sin135^\circ$ (deux décimales).`, sd(135), "Même valeur que sin 45°."),
  n2(S`Entre $\sin250^\circ$ (deux décimales).`, sd(250), "Sous l'axe."),
  num(S`Entre la période de $y=\sin x$ en degrés.`, 360, "Un tour."),
  num(S`Entre l'amplitude de $y=\sin x$.`, 1, "Max. 1, min. −1."),
  mc(S`L'image de $y=\sin x$ est …`, S`$-1\le y\le1$`, [S`$0\le y\le1$`, S`$-360\le y\le360$`, "tous les nombres réels"], "Amplitude 1 autour de y = 0."),
  mc(S`Pour $0^\circ<x<360^\circ$, $\sin x$ est négatif quand …`, S`$180^\circ<x<360^\circ$`, [S`$0^\circ<x<180^\circ$`, S`$90^\circ<x<270^\circ$`, "jamais"], "Sous l'axe des x."),
  tf(S`$\sin x$ peut être supérieur à $1$.`, false, "y ≤ r."),
  tf(S`$\sin(180^\circ-x)=\sin x$.`, true, "Des points symétriques ont la même hauteur."),
  fill(S`Pour un rayon $r$ après rotation, d'extrémité $(x_P,\,y_P)$, $\sin x=\frac{\square}{r}$. Écris le numérateur (un seul symbole).`, ["y", "y_P", "yP"], "Hauteur sur rayon."),
  num(S`Combien de points maximums $y=\sin x$ a-t-elle pour $0^\circ\le x\le720^\circ$?`, 2, "À 90° et 450°."),
  mc("Sur le graphique montré, où est le minimum?", S`$(270,\,-1)$`, [S`$(90,\,-1)$`, S`$(180,\,0)$`, S`$(360,\,-1)$`], "Fond du creux.", W({})),
  num("Pour le graphique montré, entre l'abscisse à l'origine située entre 0° et 360° (pas aux extrémités).", 180, "Zéro du milieu.", W({})),
  n2(S`On fait tourner un rayon de $4$ de $30^\circ$. Entre la coordonnée $y$ de son extrémité.`, 2, "4 sin 30°."),
  n2(S`Entre $\sin(-90^\circ)$.`, -1, "Quart de tour dans le sens horaire."),
  num(S`Résous $\sin x=1$ pour $0^\circ\le x\le360^\circ$.`, 90, "En haut seulement."),
  num(S`Résous $\sin x=-1$ pour $0^\circ\le x\le360^\circ$.`, 270, "En bas seulement."),
  n2(S`Entre $\sin400^\circ$ (deux décimales).`, sd(40), "400 − 360 = 40."),
];

export const M = [
  n2(S`On fait tourner un rayon de $9$ de $160^\circ$. Entre la coordonnée $y$ de son extrémité.`, 9 * sd(160), "9 sin 160° = 9 sin 20°.", circ(9, 160)),
  n2(S`On fait tourner un rayon de $9$ de $160^\circ$. Entre la coordonnée $x$ de son extrémité.`, 9 * cd(160), "À gauche de l'origine.", circ(9, 160)),
  n2(S`Résous $\sin x=0.35$ : entre la plus grande solution dans $0^\circ\le x\le360^\circ$.`, 180 - asd(0.35), "180° − sin⁻¹ 0.35."),
  n2(S`Résous $\sin x=-0.55$ : entre la plus petite solution dans $0^\circ\le x\le360^\circ$.`, 180 + asd(0.55), "180° + angle associé."),
  n2(S`Résous $\sin x=-0.55$ : entre la plus grande solution dans $0^\circ\le x\le360^\circ$.`, 360 - asd(0.55), "360° − angle associé."),
  num(S`Combien de solutions $\sin x=0.7$ a-t-elle pour $0^\circ\le x\le1080^\circ$?`, 6, "Deux par cycle, trois cycles."),
  num(S`Combien de zéros $y=\sin x$ a-t-elle pour $-360^\circ\le x\le360^\circ$?`, 5, "−360, −180, 0, 180, 360."),
  n2(S`Sachant que $\sin35^\circ\approx0.57$, entre $\sin215^\circ$.`, -0.57, "180 + 35 : négatif."),
  n2(S`Sachant que $\sin35^\circ\approx0.57$, entre $\sin145^\circ$.`, 0.57, "180 − 35."),
  n2(S`Entre $\sin(-30^\circ)$.`, -0.5, "Même valeur que sin 330°."),
  ms(S`Choisis tous les angles pour lesquels $\sin x=\sin70^\circ$.`, [S`$110^\circ$`, S`$250^\circ$`, S`$430^\circ$`, S`$290^\circ$`, S`$-250^\circ$`], [0, 2, 4], "180 − 70, 70 + 360, 110 − 360."),
  tf(S`$\sin x$ est croissante sur $270^\circ<x<450^\circ$.`, true, "Elle monte du creux jusqu'au sommet suivant."),
  mc(S`Quel angle a le même sinus que $310^\circ$?`, S`$230^\circ$`, [S`$50^\circ$`, S`$130^\circ$`, S`$310^\circ-180^\circ$`], "Les deux ont un angle associé de 50° sous l'axe."),
  mc("L'onde montrée est y = sin x. À quel point marqué a-t-on sin x ≈ −0.71?", "x = 225°", ["x = 135°", "x = 45°", "x = 90°"], "Sous l'axe, angle associé de 45°.", W({ points: [P(45, 0.71, false), P(135, 0.71, false), P(225, -0.71, "225°", "red")] })),
  n2("À l'aide du graphique montré, entre sin 315° (deux décimales).", sd(315), "Angle associé de 45°, négatif.", W({ points: [P(315, -0.71, "315°", "red")] })),
  fill(S`Si $\sin x=k>0$ a pour solution $x_1$ (aigu), l'autre solution dans $0^\circ$–$360^\circ$ est $\square^\circ-x_1$. Le nombre est ____.`, ["180"], "Symétrie par rapport à 90°."),
  n2(S`Une roue de rayon $11$ m tourne à partir de la hauteur du moyeu. À quelle distance au-dessous du moyeu un repère est-il après $200^\circ$ (nombre positif)?`, -11 * sd(200), "11 sin 20°."),
  num(S`Pour quel angle dans $0^\circ\le x\le360^\circ$ $\sin x$ est-il maximal?`, 90, "En haut."),
  n2(S`Entre $\sin(-200^\circ)$ (deux décimales).`, sd(-200), "−200 + 360 = 160."),
  num(S`L'onde $y=\sin x$ va de son max. au zéro suivant. Sur combien de degrés?`, 90, "De 90° à 180°."),
];
