// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/bank/h6_4.mjs — modifier i18n/, pas ce fichier.
// 6.4 Horizontal Translations of the Sine Function — 20 hard questions
import { mc, ms, num, tf, sd, P, n2, asd, wave } from "./sk.mjs";
const S = String.raw;

export const TOPIC = "6.4 Les translations horizontales de la fonction sinus";
export const Q = [
  n2(S`Résous $\sin(x-25^\circ)=0.3$ : entre la plus grande solution dans $0^\circ\le x\le360^\circ$ (deux décimales).`, 25 + 180 - asd(0.3), "x − 25 = 180 − 17.46."),
  n2(S`Résous $2\sin(x+40^\circ)=-1$ : entre la plus petite solution dans $0^\circ\le x\le360^\circ$.`, 170, "x + 40 = 210 ou 330 → 170 ou 290."),
  num(S`Une onde a un min. $(75,\,-6)$ et le max. suivant $(255,\,2)$. Pour $y=a\sin(x-d)+c$ avec $a>0$, entre $d$.`, 165, "Max. de sin à 90 → 255 : d = 165."),
  num(S`Pour cette onde, entre $a\cdot c$.`, -8, "a = 4, c = −2."),
  mc("Quelle équation correspond au graphique montré?", S`$y=-3\sin(x-30^\circ)+1$`, [S`$y=3\sin(x-30^\circ)+1$`, S`$y=-3\sin(x+30^\circ)+1$`, S`$y=3\sin(x-120^\circ)-1$`], "Min. (120, −2), max. (300, 4).", wave(-3, 30, 1, { xmax: 420, points: [P(120, -2, null, "red"), P(300, 4)] })),
  num("Pour le graphique montré, entre y à x = 210°.", 1, "−3 sin 180° + 1.", wave(-3, 30, 1, { xmax: 420, points: [P(210, 1, "(210, ?)")] })),
  n2(S`Une personne monte à bord en bas : $h=12\sin(x-90^\circ)+14$. Entre $h$ après $x=250^\circ$.`, 12 * sd(160) + 14, "12 sin 160° + 14.", wave(12, 90, 14, { ymin: 0, ymax: 28, sy: 4, xlabel: "x (°)", ylabel: "h (m)", points: [P(0, 2), P(180, 26)] })),
  num(S`Pour cette personne, entre l'angle dans $0^\circ\le x\le360^\circ$ où la hauteur est de $20$ m pour la première fois.`, 120, "sin(x − 90) = 0.5 → x − 90 = 30."),
  ms(S`Choisis toutes les équations qui ont le même graphique que $y=\sin(x-60^\circ)$.`, [S`$y=\sin(x+300^\circ)$`, S`$y=-\sin(x+120^\circ)$`, S`$y=\sin(x-420^\circ)$`, S`$y=\sin(x+60^\circ)$`], [0, 1, 2], "Les translations diffèrent de 360°, ou c'est une translation de 180° avec une réflexion."),
  tf(S`Pour tout $d$, $y=\sin(x-d)$ et $y=\sin(x-d-180^\circ)$ sont des réflexions l'une de l'autre par rapport à l'axe des $x$.`, true, "sin(θ − 180°) = −sin θ."),
  n2(S`$y=\sin(x-d)$ passe par $(100,\,1)$ avec $0^\circ\le d<360^\circ$. Entre $d$.`, 10, "100 − d = 90."),
  num(S`$y=a\sin(x-d)+c$ a un max. $(50,\,9)$ et un min. $(230,\,-3)$, $a>0$. Entre $a+c+d$.`, -31, "a = 6, c = 3, d = −40."),
  mc(S`Deux personnes sur la même roue sont à un quart de tour l'une de l'autre. Si l'une a $h=8\sin(x-90^\circ)+10$, l'autre pourrait avoir …`, S`$h=8\sin x+10$`, [S`$h=8\sin(x-90^\circ)+18$`, S`$h=2\sin(x-90^\circ)+10$`, S`$h=8\sin(x-90^\circ)+2$`], "Décalage de 90°."),
  n2(S`Trouve la longueur totale des intervalles de $x$ dans $0^\circ\le x\le360^\circ$ où $\sin(x-45^\circ)>0$.`, 180, "La moitié de chaque cycle."),
  num(S`Combien de solutions $\sin(x+15^\circ)=0.99$ a-t-elle pour $0^\circ\le x\le720^\circ$?`, 4, "Deux par cycle."),
  n2(S`Résous $4\sin(x-70^\circ)+1=-1$ : entre la plus grande solution dans $0^\circ\le x\le360^\circ$.`, 280, "sin(x − 70°) = −0.5 : x − 70 = −30 ou 210, donc x = 40° ou 280°."),
  mc("Le graphique montre y = sin(x − d) + c. Quelles sont les valeurs?", "d = −30°, c = 2", ["d = 30°, c = 2", "d = −30°, c = −2", "d = 60°, c = 2"], "Max. (60, 3).", wave(1, -30, 2, { xmin: -90, xmax: 360, ymin: 0, ymax: 4, points: [P(60, 3)] })),
  num(S`Trouve le plus petit $x$ positif où $y=2\sin(x-120^\circ)$ atteint son minimum.`, 30, "x − 120 = −90."),
  n2(S`Deux ondes : $y=\sin x$ et $y=\sin(x-90^\circ)$. Trouve le premier $x$ positif où elles sont égales.`, 135, "À mi-chemin : sin 135° = sin 45°."),
  tf(S`$y=3\sin(x-90^\circ)+3$ ne descend jamais sous $0$.`, true, "Min. 3 − 3 = 0."),
];
