// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/bank/em5_1.mjs — modifier i18n/, pas ce fichier.
// 5.1 The Primary Trigonometric Ratios — 20 easy + 20 medium (values computed)
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { n2, sin, cos, tan, asin, acos, atan, rightD } from "./trig.mjs";
const S = String.raw;

export const E = [
  mc(S`Dans un triangle rectangle, quel rapport est $\frac{\text{opposé}}{\text{hypoténuse}}$?`, "le sinus", ["le cosinus", "la tangente", "aucun"], "SOH."),
  mc(S`Quel rapport est $\frac{\text{adjacent}}{\text{hypoténuse}}$?`, "le cosinus", ["le sinus", "la tangente", "aucun"], "CAH."),
  mc(S`Quel rapport est $\frac{\text{opposé}}{\text{adjacent}}$?`, "la tangente", ["le sinus", "le cosinus", "aucun"], "TOA."),
  num(S`Dans un triangle rectangle $3$-$4$-$5$, entre $\sin A$, où $A$ est opposé au côté $3$.`, 0.6, "3/5.", null, 1e-9),
  num(S`Dans un triangle $5$-$12$-$13$, entre $\tan A$, où $A$ est opposé à $12$ (forme décimale, deux décimales).`, 2.4, "12/5.", null, 0.011),
  n2(S`Évalue $\sin40^\circ$.`, sin(40), "Calculatrice en degrés."),
  n2(S`Évalue $\cos25^\circ$.`, cos(25), "Mode degrés."),
  n2(S`Évalue $\tan55^\circ$.`, tan(55), "Mode degrés."),
  n2(S`Trouve $\theta$ si $\sin\theta=0.5$.`, 30, "sin⁻¹ 0.5."),
  n2(S`Trouve $\theta$ si $\tan\theta=1$.`, 45, "tan⁻¹ 1."),
  n2(S`Hypoténuse $10$, angle $30^\circ$ : trouve le côté opposé.`, 10 * sin(30), "10 sin 30°."),
  n2(S`Hypoténuse $12$, angle $40^\circ$ : trouve le côté adjacent.`, 12 * cos(40), "12 cos 40°."),
  n2(S`Adjacent $8$, angle $35^\circ$ : trouve le côté opposé.`, 8 * tan(35), "8 tan 35°."),
  n2(S`Opposé $6$, adjacent $9$ : trouve l'angle.`, atan(6 / 9), "tan⁻¹(6/9)."),
  tf("L'hypoténuse est toujours le côté le plus long d'un triangle rectangle.", true, "Elle fait face à l'angle de 90°."),
  tf(S`$\sin\theta$ peut être supérieur à $1$ dans un triangle rectangle.`, false, "opp < hyp."),
  fill("Un angle mesuré vers le haut à partir de l'horizontale est un angle d'____.", ["élévation", "elevation"], "Élévation."),
  fill("Un angle mesuré vers le bas à partir de l'horizontale est un angle de ____.", ["dépression", "depression"], "Dépression."),
  mc("Dans le triangle illustré, quel côté est opposé à l'angle θ?", "le côté vertical", ["le côté horizontal", "le côté oblique", "aucun"], "Il fait face à θ.", rightD(8, 6, ["θ", "", ""], [[4, -0.7, "8"], [8.7, 3, "6"]])),
  n2("Dans le triangle illustré, trouve θ.", atan(6 / 8), "tan θ = 6/8.", rightD(8, 6, ["θ", "", ""], [[4, -0.7, "8"], [8.7, 3, "6"]])),
];

export const M = [
  n2(S`Hypoténuse $25$, angle $62^\circ$ : trouve le côté opposé.`, 25 * sin(62), "sin."),
  n2(S`Côté opposé $11$ et angle $28^\circ$ : trouve l'hypoténuse.`, 11 / sin(28), "11 / sin 28°."),
  n2(S`Adjacent $14$ et angle $50^\circ$ : trouve l'hypoténuse.`, 14 / cos(50), "14 / cos 50°."),
  n2(S`Opposé $9$ et angle $33^\circ$ : trouve le côté adjacent.`, 9 / tan(33), "9 / tan 33°."),
  n2(S`Adjacent $7$, hypoténuse $16$ : trouve l'angle.`, acos(7 / 16), "cos⁻¹(7/16)."),
  n2(S`Opposé $12$, hypoténuse $19$ : trouve l'angle.`, asin(12 / 19), "sin⁻¹(12/19)."),
  n2(S`À $70$ m de distance, l'angle d'élévation du haut d'une falaise est de $26^\circ$. Trouve la hauteur de la falaise.`, 70 * tan(26), "70 tan 26°."),
  n2(S`Du haut d'une tour de $35$ m, l'angle de dépression d'un chien est de $22^\circ$. À quelle distance de la base est le chien?`, 35 / tan(22), "35 / tan 22°."),
  n2(S`Une échelle de $9$ m forme un angle de $68^\circ$ avec le sol. À quelle hauteur arrive-t-elle?`, 9 * sin(68), "9 sin 68°."),
  n2(S`Une route s'élève de $8$ m sur une distance horizontale de $150$ m. Trouve son angle d'inclinaison.`, atan(8 / 150), "tan⁻¹."),
  n2(S`La corde d'un cerf-volant mesure $60$ m et le cerf-volant est à $45$ m de hauteur. Trouve l'angle de la corde avec le sol.`, asin(45 / 60), "sin⁻¹(45/60)."),
  n2(S`L'ombre d'un élève de $1.6$ m mesure $2.4$ m. Trouve l'angle d'élévation du soleil.`, atan(1.6 / 2.4), "tan⁻¹(1.6/2.4)."),
  ms(S`Choisis tous les énoncés VRAIS pour un triangle rectangle d'angle aigu $A$.`, [S`$\sin A=\cos(90^\circ-A)$`, S`$\tan A=\frac{\sin A}{\cos A}$`, S`$\sin A+\cos A=1$`, S`$\sin A<1$`], [0, 1, 3], "sin A + cos A > 1 en général."),
  tf(S`Si $\tan A=1$, le triangle rectangle est isocèle.`, true, "opp = adj."),
  mc("Le schéma montre une rampe. Quelle équation donne sa longueur L?", S`$\sin10^\circ=\frac{0.6}{L}$`, [S`$\cos10^\circ=\frac{0.6}{L}$`, S`$\tan10^\circ=\frac{L}{0.6}$`, S`$\sin10^\circ=\frac{L}{0.6}$`], "L'élévation est le côté opposé; L est l'hypoténuse.", rightD(3.4, 0.6, ["10°", "", ""], [[1.7, -0.3, ""], [3.6, 0.3, "0.6"], [1.4, 0.5, "L"]])),
  n2("À l'aide du schéma de la rampe (élévation 0.6 m à 10°), trouve L.", 0.6 / sin(10), "0.6 / sin 10°.", rightD(3.4, 0.6, ["10°", "", ""], [[3.6, 0.3, "0.6"], [1.4, 0.5, "L"]])),
  n2(S`Résous : hypoténuse $20$, angle $47^\circ$. Entre le côté adjacent à $47^\circ$.`, 20 * cos(47), "20 cos 47°."),
  n2(S`D'un avion à $1500$ m d'altitude, l'angle de dépression d'un aéroport est de $9^\circ$. Quelle est la distance au sol?`, 1500 / tan(9), "1500 / tan 9°."),
  fill(S`L'autre angle aigu d'un triangle rectangle qui a un angle de $37^\circ$ mesure ____°.`, ["53"], "90 − 37."),
  n2(S`Une glissoire mesure $4$ m et forme un angle de $35^\circ$ avec le sol. À quelle hauteur est son sommet?`, 4 * sin(35), "4 sin 35°."),
];
