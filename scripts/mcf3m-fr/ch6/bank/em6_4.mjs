// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/bank/em6_4.mjs — modifier i18n/, pas ce fichier.
// 6.4 Horizontal Translations of the Sine Function — 20 easy + 20 medium
import { mc, ms, num, tf, fill, sd, P, n2, wave } from "./sk.mjs";
const S = String.raw;

export const E = [
  mc(S`$y=\sin(x-35^\circ)$ est $y=\sin x$ déplacée de …`, "35° vers la droite", ["35° vers la gauche", "35 vers le haut", "35 vers le bas"], "x − d : droite."),
  mc(S`$y=\sin(x+80^\circ)$ est $y=\sin x$ déplacée de …`, "80° vers la gauche", ["80° vers la droite", "80 vers le haut", "80 vers le bas"], "x + d : gauche."),
  num(S`Écris $y=\sin(x+25^\circ)$ sous la forme $y=\sin(x-d)$. Entre $d$.`, -25, "x + 25 = x − (−25)."),
  num(S`Entre la coordonnée $x$ du maximum de $y=\sin(x-50^\circ)$ dans $0^\circ\le x\le360^\circ$.`, 140, "90 + 50."),
  num(S`Entre la coordonnée $x$ du minimum de $y=\sin(x-50^\circ)$ dans $0^\circ\le x\le360^\circ$.`, 320, "270 + 50."),
  num(S`Entre la coordonnée $x$ du maximum de $y=\sin(x+20^\circ)$ dans $0^\circ\le x\le360^\circ$.`, 70, "90 − 20."),
  num(S`Entre le premier zéro positif de $y=\sin(x-100^\circ)$.`, 100, "0 + 100."),
  num(S`Entre l'amplitude de $y=6\sin(x-15^\circ)+2$.`, 6, "|a|."),
  num(S`L'axe de $y=6\sin(x-15^\circ)+2$ est $y=k$. Entre $k$.`, 2, "c."),
  num(S`Entre la période de $y=\sin(x-75^\circ)$ en degrés.`, 360, "d ne la change pas."),
  tf(S`Le déphasage change l'amplitude.`, false, "Seule la position change."),
  tf(S`$y=\sin(x-360^\circ)$ a le même graphique que $y=\sin x$.`, true, "Une période complète."),
  fill(S`Selon $y=a\sin(x-d)+c$, le point $(x,\,y)$ devient $(x+\square,\ ay+c)$. La lettre manquante est ____.`, ["d"], "Ajoute d à x."),
  mc("Le graphique montré est y = sin(x − d). Quelle est la valeur de d?", "45°", ["−45°", "90°", "135°"], "Le max. est passé de 90° à 135°.", wave(1, 45, 0, { xmax: 450, sy: 0.5, points: [P(135, 1)] })),
  num("Le graphique montré est y = sin(x − d) avec son max. à x = 30°. Entre d.", -60, "30 − 90.", wave(1, -60, 0, { xmin: -90, xmax: 360, sy: 0.5, points: [P(30, 1)] })),
  num(S`Le point $(90,\,1)$ de $y=\sin x$ devient quel $x$ sur $y=\sin(x-40^\circ)$?`, 130, "90 + 40."),
  num(S`Entre $y$ à $x=40^\circ$ pour $y=\sin(x-40^\circ)$.`, 0, "sin 0° = 0."),
  num(S`Entre la valeur maximale de $y=2\sin(x-65^\circ)-3$.`, -1, "−3 + 2."),
  mc(S`Quelle équation déplace $y=\sin x$ de $70^\circ$ vers la gauche?`, S`$y=\sin(x+70^\circ)$`, [S`$y=\sin(x-70^\circ)$`, S`$y=\sin x+70$`, S`$y=\sin x-70$`], "Plus à l'intérieur : gauche."),
  num(S`Entre $y$ à $x=120^\circ$ pour $y=\sin(x-30^\circ)$.`, 1, "sin 90°."),
];

export const M = [
  num(S`Entre la coordonnée $x$ du max. de $y=-\sin(x-20^\circ)$ dans $0^\circ\le x\le360^\circ$.`, 290, "270 + 20 (réflexion)."),
  num(S`Entre la valeur min. de $y=-3\sin(x+40^\circ)+5$.`, 2, "5 − 3."),
  mc(S`Une onde a un max. $(160,\,7)$ et un min. $-1$. Quelle équation convient ($a>0$)?`, S`$y=4\sin(x-70^\circ)+3$`, [S`$y=4\sin(x+70^\circ)+3$`, S`$y=3\sin(x-70^\circ)+4$`, S`$y=4\sin(x-160^\circ)+3$`], "a = 4, c = 3, d = 160 − 90."),
  num(S`Une onde $y=a\sin(x-d)+c$ ($a>0$) a un max. $(200,\,10)$ et un min. $2$. Entre $d$.`, 110, "200 − 90."),
  num(S`Pour cette onde, entre $c$.`, 6, "(10 + 2)/2."),
  n2(S`Entre $y$ à $x=0$ pour $y=4\sin(x-30^\circ)+1$.`, 4 * sd(-30) + 1, "4(−0.5) + 1."),
  n2(S`Entre $y$ à $x=100^\circ$ pour $y=2\sin(x+50^\circ)$.`, 2 * sd(150), "2 sin 150°."),
  num(S`Résous $\sin(x-20^\circ)=1$ pour $0^\circ\le x\le360^\circ$.`, 110, "x − 20 = 90."),
  num(S`Résous $\sin(x+30^\circ)=0.5$ : entre la plus petite solution positive.`, 120, "x + 30 = 30 ou 150 → x = 0 ou 120; la plus petite positive est 120."),
  ms(S`Choisis toutes les équations qui ont un maximum à $x=150^\circ$.`, [S`$y=\sin(x-60^\circ)$`, S`$y=\sin(x+300^\circ)$`, S`$y=-\sin(x+120^\circ)$`, S`$y=\sin(x-150^\circ)$`], [0, 1, 2], "Vérifie que x − d = 90 (ou 270 s'il y a une réflexion)."),
  tf(S`$y=\sin(x+90^\circ)$ a un maximum à $x=0$.`, true, "sin 90° = 1."),
  mc("Le graphique montré a pour équation …", S`$y=2\sin(x-60^\circ)+1$`, [S`$y=2\sin(x+60^\circ)+1$`, S`$y=\sin(x-60^\circ)+2$`, S`$y=2\sin(x-150^\circ)+1$`], "Max. (150, 3), axe 1.", wave(2, 60, 1, { xmax: 450, points: [P(150, 3)] })),
  num("Pour le graphique montré, entre l'abscisse du minimum dans 0° ≤ x ≤ 360°.", 330, "270 + 60.", wave(2, 60, 1, { xmax: 450, points: [P(330, -1, null, "red")] })),
  fill(S`Pour $a>0$, le déphasage est $d=x_{\max}-\square^\circ$. Le nombre est ____.`, ["90"], "Le max. de sin x est à 90°."),
  num(S`Une personne monte à bord en bas d'une roue : $h=r\sin(x-d)+\text{moyeu}$. Entre le plus petit $d$ positif.`, 90, "Un min. à x = 0 exige x − d = −90."),
  n2(S`Entre $h$ à $x=60^\circ$ pour $h=5\sin(x-90^\circ)+7$.`, 5 * sd(-30) + 7, "5 sin(−30°) + 7."),
  mc(S`Lequel est le même graphique que $y=\sin(x-270^\circ)$?`, S`$y=\sin(x+90^\circ)$`, [S`$y=\sin(x-90^\circ)$`, S`$y=\sin(x+270^\circ)$`, S`$y=-\sin(x+90^\circ)$`], "−270 + 360 = 90 vers la gauche."),
  num(S`Pour $y=\sin(x-d)$, le zéro à $x=0$ passe à $x=55^\circ$. Entre $d$.`, 55, "55 vers la droite."),
  n2(S`Résous $3\sin(x-10^\circ)+2=3.5$ : entre la plus grande solution dans $0^\circ\le x\le360^\circ$.`, 160, "sin(x − 10) = 0.5 → x − 10 = 150."),
  num(S`Entre max − min pour $y=-1.5\sin(x-45^\circ)+8$.`, 3, "2 × 1.5."),
];
