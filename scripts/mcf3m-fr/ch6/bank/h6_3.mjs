// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/bank/h6_3.mjs — modifier i18n/, pas ce fichier.
// 6.3 Vertical Transformations of the Sine Function — 20 hard questions
import { mc, ms, num, tf, sd, P, n2, asd, wave } from "./sk.mjs";
const S = String.raw;

export const TOPIC = "6.3 Les transformations verticales de la fonction sinus";
export const Q = [
  n2(S`Résous $5\sin x+2=4.5$ : entre la plus grande solution dans $0^\circ\le x\le360^\circ$.`, 150, "sin x = 0.5."),
  n2(S`Résous $3\sin x-1=0.2$ : entre la plus petite solution (deux décimales).`, asd(0.4), "sin x = 0.4."),
  n2(S`Résous $-2\sin x+4=5.3$ : entre la plus grande solution dans $0^\circ\le x\le360^\circ$ (deux décimales).`, 360 - asd(0.65), "sin x = −0.65."),
  mc("Le graphique montré est y = a sin x + c. Quelle est l'équation?", S`$y=-3\sin x+2$`, [S`$y=3\sin x+2$`, S`$y=-3\sin x-2$`, S`$y=2\sin x-3$`], "Max. 5 à 270°, min. −1 à 90°.", wave(-3, 0, 2, { points: [P(90, -1, null, "red"), P(270, 5)] })),
  num("Pour le graphique montré (max. 5, min. −1), entre la valeur de y à x = 30°.", 0.5, "−3(0.5) + 2.", wave(-3, 0, 2, { points: [P(30, 0.5, "(30, ?)")] }), 0.001),
  num(S`Pour $y=a\sin x+c$ ($a>0$), l'image est $-7\le y\le3$. Entre $a+c$.`, 3, "a = 5, c = −2; a + c est le max."),
  n2(S`La hauteur d'une bouée est $h=0.6\sin x+1.8$ m. Pendant quelle fraction de chaque cycle est-elle au-dessus de $2.1$ m? Entre la réponse sous forme décimale.`, 1 / 3, "sin x > 0.5 : 120° sur 360°."),
  num(S`Pour quelle valeur de $c$ le graphique de $y=3\sin x+c$ touche-t-il tout juste l'axe des $x$ par le haut?`, 3, "Min. c − 3 = 0."),
  num(S`Pour quelle valeur de $a>0$ le minimum de $y=a\sin x+5$ est-il $-1$?`, 6, "5 − a = −1."),
  ms(S`Choisis tous les énoncés VRAIS pour $y=-4\sin x+1$.`, ["amplitude 4", "max. à 270°", "image −3 ≤ y ≤ 5", "ordonnée à l'origine −3"], [0, 1, 2], "y(0) = 1."),
  tf(S`Les graphiques de $y=2\sin x+1$ et de $y=-2\sin x+1$ se coupent à chaque multiple de $180^\circ$.`, true, "Là où sin x = 0, les deux valent 1."),
  num(S`Combien de points d'intersection $y=2\sin x+1$ et $y=-2\sin x+1$ ont-elles pour $0^\circ\le x\le720^\circ$?`, 5, "0, 180, 360, 540, 720."),
  n2(S`Un siège de roue est à $h=9\sin x+11$ m. Trouve l'angle dans $180^\circ\le x\le270^\circ$ où $h=5$ (deux décimales).`, 180 + asd(6 / 9), "sin x = −2/3."),
  mc(S`$y=a\sin x+c$ a son maximum à $x=270^\circ$. Qu'est-ce qui doit être vrai?`, S`$a<0$`, [S`$a>0$`, S`$c<0$`, S`$c>0$`], "Réflexion."),
  num(S`L'onde $y=a\sin x+c$ passe par $(90,\,-1)$ et $(270,\,11)$. Entre $a$.`, -6, "a + c = −1, −a + c = 11."),
  num(S`Pour l'onde qui passe par $(90,\,-1)$ et $(270,\,11)$, entre $c$.`, 5, "(−1 + 11)/2."),
  mc("Quel graphique est montré?", S`$y=0.5\sin x-1$`, [S`$y=2\sin x-1$`, S`$y=-0.5\sin x-1$`, S`$y=0.5\sin x+1$`], "Max. −0.5 à 90°.", wave(0.5, 0, -1, { sy: 0.5, ymin: -2, ymax: 0.5, points: [P(90, -0.5)] })),
  n2(S`Trouve la longueur totale des valeurs de $x$ dans $0^\circ\le x\le360^\circ$ où $4\sin x+1>3$.`, 120, "sin x > 0.5 sur (30°, 150°)."),
  num(S`L'équation $2\sin x+c=0$ a exactement une solution dans $0^\circ\le x<360^\circ$. Entre le $c$ positif qui donne ce résultat.`, 2, "sin x = −1 seulement à 270°."),
  mc("L'onde montrée est une transformation verticale de y = sin x. Quel énoncé est correct?", "elle est étirée d'un facteur 3 et déplacée de 1 vers le haut", ["elle est déplacée de 1 vers la droite", "elle est réfléchie", "sa période est 120°"], "Max. 4, min. −2.", wave(3, 0, 1, { points: [P(90, 4), P(270, -2, null, "red")] })),
];
