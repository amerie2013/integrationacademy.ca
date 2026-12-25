// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/bank/em6_3.mjs — modifier i18n/, pas ce fichier.
// 6.3 Vertical Transformations of the Sine Function — 20 easy + 20 medium
import { mc, ms, num, tf, fill, sd, P, n2, wave } from "./sk.mjs";
const S = String.raw;

export const E = [
  num(S`Entre l'amplitude de $y=7\sin x$.`, 7, "|a|."),
  num(S`Entre l'amplitude de $y=-2.5\sin x$.`, 2.5, "|a|.", null, 0.001),
  num(S`L'axe de $y=\sin x+6$ est $y=k$. Entre $k$.`, 6, "c."),
  num(S`L'axe de $y=4\sin x-5$ est $y=k$. Entre $k$.`, -5, "c."),
  num(S`Entre la valeur maximale de $y=3\sin x+4$.`, 7, "4 + 3."),
  num(S`Entre la valeur minimale de $y=3\sin x+4$.`, 1, "4 − 3."),
  num(S`Entre la valeur maximale de $y=-6\sin x+1$.`, 7, "1 + 6."),
  num(S`Entre $y$ à $x=90^\circ$ pour $y=5\sin x-2$.`, 3, "5 − 2."),
  num(S`Entre $y$ à $x=270^\circ$ pour $y=5\sin x-2$.`, -7, "−5 − 2."),
  num(S`Entre $y$ à $x=180^\circ$ pour $y=-4\sin x+9$.`, 9, "sin 180° = 0."),
  mc(S`Quel est l'effet du signe négatif dans $y=-\sin x$?`, "réfléchit l'onde par rapport à l'axe des x", ["la déplace de 1 vers le bas", "la déplace vers la gauche", "réduit la période de moitié"], "a < 0."),
  mc(S`$y=\sin x+5$ est $y=\sin x$ …`, "déplacée de 5 vers le haut", ["déplacée de 5 vers la droite", "étirée d'un facteur 5", "déplacée de 5 vers le bas"], "c = 5."),
  tf(S`$y=a\sin x+c$ a une période de $360^\circ$ pour tout $a\ne0$ et tout $c$.`, true, "a et c changent seulement les valeurs de y."),
  tf(S`L'amplitude de $y=-8\sin x$ est $-8$.`, false, "C'est 8."),
  fill(S`Les points clés se transforment selon $(x,\,y)\to(x,\ \square\,y+c)$. La lettre manquante est ____.`, ["a"], "Multiplie par a."),
  mc("Le graphique montré est y = a sin x. Quelle est la valeur de a?", "2", ["−2", "1", "4"], "Sommet de 2 à 90°.", wave(2, 0, 0, { points: [P(90, 2)] })),
  num("Le graphique montré est y = sin x + c. Entre c.", -1, "Axe y = −1.", wave(1, 0, -1, { lines: [{ m: 0, b: -1, color: "green", dash: true }] })),
  mc(S`Laquelle a pour image $-2\le y\le6$?`, S`$y=4\sin x+2$`, [S`$y=2\sin x+4$`, S`$y=6\sin x-2$`, S`$y=8\sin x$`], "Axe 2, amplitude 4."),
  num(S`Le point $(90,\,1)$ devient $(90,\,y)$ sur $y=-3\sin x+5$. Entre $y$.`, 2, "−3 + 5."),
  num(S`Entre max − min pour $y=4.5\sin x+1$.`, 9, "2 × 4.5."),
];

export const M = [
  mc(S`Une onde sinusoïdale a un max. de $9$ à $90^\circ$ et un min. de $-1$. Son équation est …`, S`$y=5\sin x+4$`, [S`$y=-5\sin x+4$`, S`$y=4\sin x+5$`, S`$y=10\sin x-1$`], "Axe 4, amplitude 5, sans réflexion."),
  mc(S`Une onde sinusoïdale a un min. de $-8$ à $90^\circ$ et un max. de $2$. Son équation est …`, S`$y=-5\sin x-3$`, [S`$y=5\sin x-3$`, S`$y=-3\sin x+5$`, S`$y=-5\sin x+3$`], "Axe −3, avec réflexion."),
  num(S`$y=a\sin x+c$ a un max. de $12$, un min. de $4$, $a>0$. Entre $a$.`, 4, "(12 − 4)/2."),
  num(S`$y=a\sin x+c$ a un max. de $12$, un min. de $4$. Entre $c$.`, 8, "(12 + 4)/2."),
  num(S`Résous $3\sin x+2=5$ pour $0^\circ\le x\le360^\circ$.`, 90, "sin x = 1."),
  num(S`Résous $2\sin x-1=0$ : entre la plus grande solution dans $0^\circ\le x\le360^\circ$.`, 150, "sin x = 0.5."),
  num(S`Résous $-4\sin x+3=5$ : entre la plus petite solution dans $0^\circ\le x\le360^\circ$.`, 210, "sin x = −0.5."),
  n2(S`Entre $y$ à $x=60^\circ$ pour $y=6\sin x+1$ (deux décimales).`, 6 * sd(60) + 1, "6(0.866) + 1."),
  n2(S`Entre $y$ à $x=330^\circ$ pour $y=-2\sin x+3$.`, -2 * sd(330) + 3, "−2(−0.5) + 3."),
  ms(S`Choisis toutes les équations dont le graphique est entièrement au-dessus de l'axe des $x$.`, [S`$y=2\sin x+3$`, S`$y=3\sin x+2$`, S`$y=-\sin x+1.5$`, S`$y=0.5\sin x+0.4$`], [0, 2], "Il faut c > |a|."),
  tf(S`$y=-2\sin x+5$ et $y=2\sin x+5$ ont la même image.`, true, "Les deux : 3 ≤ y ≤ 7."),
  mc("Le graphique montré a pour équation …", S`$y=-2\sin x+1$`, [S`$y=2\sin x+1$`, S`$y=-2\sin x-1$`, S`$y=\sin x+2$`], "Min. à 90°, axe 1, amplitude 2.", wave(-2, 0, 1, { points: [P(90, -1, null, "red"), P(270, 3)] })),
  num("Pour le graphique montré (y = 1.5 sin x + 2.5), entre le minimum.", 1, "2.5 − 1.5.", wave(1.5, 0, 2.5, { ymin: 0, ymax: 5 })),
  n2(S`La hauteur d'une pale est $h=2.4\sin x+3$ m. Entre la hauteur à $x=225^\circ$.`, 2.4 * sd(225) + 3, "2.4 sin 225° + 3."),
  num(S`Pour $h=2.4\sin x+3$, quelle est la hauteur minimale?`, 0.6, "3 − 2.4.", null, 0.001),
  mc(S`Quelle transformation change $y=\sin x$ en $y=0.25\sin x-4$?`, "compression verticale d'un facteur 0.25, puis translation de 4 vers le bas", ["translation de 4 vers le bas, puis compression d'un facteur 4", "étirement d'un facteur 4, puis translation de 4 vers le haut", "translation de 4 vers la droite"], "a = 0.25, c = −4."),
  fill(S`Pour $y=a\sin x+c$, la valeur maximale est $c+|\square|$. La lettre manquante est ____.`, ["a"], "Amplitude."),
  num(S`$y=a\sin x+c$ passe par $(90,\,10)$ et $(270,\,2)$. Entre $a$.`, 4, "a + c = 10, −a + c = 2."),
  num(S`Pour cette même onde, entre $c$.`, 6, "Additionne les équations."),
  num(S`Combien de solutions $5\sin x+5=10$ a-t-elle pour $0^\circ\le x\le720^\circ$?`, 2, "sin x = 1 à 90°, 450°."),
];
