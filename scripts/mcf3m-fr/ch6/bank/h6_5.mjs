// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/bank/h6_5.mjs — modifier i18n/, pas ce fichier.
// 6.5 Sinusoidal Models — 20 hard questions
import { mc, ms, num, tf, sd, cd, P, n2, tgraph } from "./sk.mjs";
const S = String.raw;
const wheel = (r, hub, T) => (t) => hub - r * cd((360 * t) / T);
const tide = (t) => 3.5 * sd(30 * (t - 2)) + 6;

export const TOPIC = "6.5 Les modèles sinusoïdaux";
export const Q = [
  num(S`Roue : rayon $16$ m, moyeu à $18$ m, $96$ s par tour, départ en bas. Pendant combien de secondes par tour une personne est-elle au-dessus de $26$ m?`, 32, "26 est à 8 au-dessus du moyeu (la moitié du rayon) : 120° du tour.", tgraph(wheel(16, 18, 96), { xmin: 0, xmax: 96, ymin: 0, ymax: 36 }, { x: 12, y: 4 }, { xlabel: "t (s)", ylabel: "h (m)", lines: [{ m: 0, b: 26, color: "green", dash: true }] })),
  n2(S`Même roue : entre la hauteur à $t=20$ s (deux décimales).`, wheel(16, 18, 96)(20), "75° après le bas."),
  num(S`$d(t)=3.5\sin(30(t-2))+6$. Entre le moment de la première marée haute après $t=0$ (h).`, 5, "30(t − 2) = 90."),
  num(S`Pour cette marée, entre le moment de la première marée basse après $t=0$ (h).`, 11, "30(t − 2) = 270."),
  num(S`Pour cette marée, un bateau a besoin de $d\ge7.75$ m. Entre la durée du premier intervalle sûr (h).`, 4, "sin ≥ 0.5 : t de 3 à 7.", tgraph(tide, { xmin: 0, xmax: 24, ymin: 0, ymax: 11 }, { x: 2, y: 1 }, { xlabel: "t (h)", ylabel: "d (m)", lines: [{ m: 0, b: 7.75, color: "green", dash: true }] })),
  n2(S`Les roues A (rayon $9$, moyeu $11$, $45$ s) et B (rayon $12$, moyeu $14$, $60$ s) ont toutes deux un départ en bas à $t=0$. Entre la hauteur sur B moins celle sur A à $t=15$ s.`, wheel(12, 14, 60)(15) - wheel(9, 11, 45)(15), "A: 120° → 15.5; B: 90° → 14."),
  mc("Le graphique montre un modèle. Quel énoncé convient?", "période 8 s, amplitude 5, axe 12", ["période 4 s, amplitude 10, axe 12", "période 8 s, amplitude 17, axe 7", "période 16 s, amplitude 5, axe 12"], "Sommets à 2 et 10.", tgraph((t) => 5 * sd(45 * t) + 12, { xmin: 0, xmax: 16, ymin: 0, ymax: 18 }, { x: 2, y: 2 })),
  num("Pour le modèle montré (y = 5 sin(45t) + 12), entre le premier t > 0 où y = 9.5.", Math.round((210 / 45) * 100) / 100, "sin(45t) = −0.5 → 45t = 210.", tgraph((t) => 5 * sd(45 * t) + 12, { xmin: 0, xmax: 16, ymin: 0, ymax: 18 }, { x: 2, y: 2 }, { lines: [{ m: 0, b: 9.5, color: "green", dash: true }] }), 0.011),
  n2(S`Un pendule : $x(t)=22\sin(150t)$ cm. Entre la période (s).`, 2.4, "360/150."),
  n2(S`Pour ce pendule, entre $x(1)$ (cm).`, 22 * sd(150), "22 sin 150°."),
  ms("On remplace une roue de rayon 10 m, de moyeu 12 m, à 50 s par tour, par une roue de rayon 10 m, de moyeu 15 m, à 40 s par tour. Choisis tous les énoncés VRAIS.", ["le max. passe de 22 à 25 m", "l'amplitude ne change pas", "la période diminue de 10 s", "le min. reste 2 m"], [0, 1, 2], "Le min. devient 5 m."),
  tf(S`Si un modèle de marée est $d(t)=a\sin(kt)+c$ et que la Lune cause une marée haute toutes les $12.4$ h, alors $k=\frac{360}{12.4}$.`, true, "Période 360/k."),
  n2(S`Entre $k$ pour une marée de période $12.4$ h (deux décimales).`, 360 / 12.4, "360/12.4."),
  num(S`Une roue tourne à $1.5$ tr/min. De combien de degrés tourne-t-elle en $10$ s?`, 90, "Période de 40 s : un quart de tour."),
  n2(S`Un siège part à la hauteur du moyeu en montant, sur une roue de rayon $14$ m, moyeu à $16$ m, $56$ s par tour. Entre sa hauteur à $t=7$ s (deux décimales).`, 16 + 14 * sd(45), "45° au-dessus de la hauteur du moyeu."),
  mc(S`$T(m)=a\sin(30(m-4))+c$ avec un maximum de $24$ °C en juillet et un minimum de $-6$ °C en janvier. Quelles sont les valeurs?`, S`$a=15,\ c=9$`, [S`$a=30,\ c=9$`, S`$a=15,\ c=-6$`, S`$a=9,\ c=15$`], "La moitié de l'étendue; la moyenne."),
  num(S`Pour ce modèle de température, entre $T(5)$ (°C, deux décimales).`, Math.round((15 * sd(30) + 9) * 100) / 100, "15 sin 30° + 9.", null, 0.011),
  n2(S`Clarté : $D(n)=4\sin\left(\tfrac{360}{365}(n-80)\right)+12.2$ h. Entre la durée du jour le plus long.`, 16.2, "12.2 + 4."),
  num("Le graphique montre une personne qui N'EST PAS montée à bord en bas. À quel moment est-elle en haut pour la première fois?", 5, "Sommet à t = 5.", tgraph((t) => 9 - 7 * cd(18 * (t + 5)), { xmin: 0, xmax: 40, ymin: 0, ymax: 18 }, { x: 5, y: 2 }, { xlabel: "t (s)", ylabel: "h (m)", points: [P(5, 16)] })),
  num(S`Une roue de rayon $8$ m, avec un moyeu à $10$ m, fait un tour toutes les $48$ s. Pendant combien de secondes par tour la personne est-elle au-dessous de $6$ m?`, 16, "6 est à 4 au-dessous du moyeu : à moins de 60° du bas."),
];
