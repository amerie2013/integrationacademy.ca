// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/bank/em5_3.mjs — modifier i18n/, pas ce fichier.
// 5.3 The Sine Law — 20 easy + 20 medium (values computed)
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { n2, sin, cos, asin, side, sasD } from "./trig.mjs";
const S = String.raw;
const tri = (A, B, c) => { const C = 180 - A - B; return sasD(side(c, C, B), c, A); };

export const E = [
  mc(S`Laquelle est la loi des sinus?`, S`$\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}$`, [S`$a^2=b^2+c^2-2bc\cos A$`, S`$\frac{\sin a}A=\frac{\sin b}B$`, S`$a\sin A=b\sin B$`], "Chaque côté divisé par le sinus de son angle opposé."),
  mc(S`Quels renseignements permettent de trouver un côté avec la loi des sinus?`, "deux angles et un côté", ["trois côtés", "deux côtés et l'angle compris entre eux", "un seul côté"], "Il faut une paire complète."),
  num(S`$A=40^\circ$, $B=75^\circ$. Entre $C$.`, 65, "180 − 40 − 75."),
  n2(S`$A=30^\circ$, $B=70^\circ$, $a=8$. Trouve $b$.`, side(8, 30, 70), "b = 8 sin 70°/sin 30°."),
  n2(S`$A=50^\circ$, $B=60^\circ$, $a=10$. Trouve $b$.`, side(10, 50, 60), "Loi des sinus."),
  n2(S`$B=45^\circ$, $C=80^\circ$, $b=12$. Trouve $c$.`, side(12, 45, 80), "Loi des sinus."),
  n2(S`$A=55^\circ$, $C=65^\circ$, $a=14$. Trouve $c$.`, side(14, 55, 65), "Loi des sinus."),
  n2(S`$a=10$, $b=8$, $A=70^\circ$. Trouve $B$.`, asin((8 * sin(70)) / 10), "sin B = 8 sin 70°/10."),
  n2(S`$a=12$, $c=9$, $A=80^\circ$. Trouve $C$.`, asin((9 * sin(80)) / 12), "sin C = 9 sin 80°/12."),
  n2(S`Trouve $\frac a{\sin A}$ si $a=6$ et $A=30^\circ$.`, 12, "6/0.5."),
  tf("Dans tout triangle, le plus grand côté est opposé au plus grand angle.", true, "Le sinus est croissant de 0° à 90° (cas acutangle)."),
  tf("La loi des sinus peut donner un angle lorsqu'on connaît seulement les trois côtés.", false, "Utilise la loi des cosinus."),
  fill("Dans la loi des sinus, le côté a est associé à l'angle ____.", ["A"], "Opposé."),
  mc("Dans le triangle illustré, quelle paire est complète?", "le côté a et l'angle A", ["le côté a et l'angle B", "le côté b et l'angle A", "aucun"], "a est opposé à A.", tri(50, 60, 8)),
  n2("Dans le triangle illustré, A = 50°, B = 60°, c = 8. Trouve a.", side(8, 70, 50), "C = 70°; a = 8 sin 50°/sin 70°.", tri(50, 60, 8)),
  num(S`Dans un triangle équilatéral de côté $5$, entre $\frac{5}{\sin60^\circ}$ (deux décimales).`, Math.round((5 / sin(60)) * 100) / 100, "La même valeur pour les trois paires.", null, 0.011),
  n2(S`$A=62^\circ$, $B=58^\circ$, $c=20$. Trouve $a$.`, side(20, 60, 62), "C = 60°."),
  mc(S`Si $\frac{x}{\sin40^\circ}=\frac{12}{\sin70^\circ}$, alors $x=$ …`, S`$\frac{12\sin40^\circ}{\sin70^\circ}$`, [S`$\frac{12\sin70^\circ}{\sin40^\circ}$`, S`$12\sin40^\circ\sin70^\circ$`, S`$\frac{\sin40^\circ}{12\sin70^\circ}$`], "Multiplie les deux membres par sin 40°."),
  num(S`Les angles d'un triangle sont $x$, $2x$ et $3x$. Entre $x$.`, 30, "6x = 180."),
  n2(S`$A=35^\circ$, $B=85^\circ$, $b=15$. Trouve $a$.`, side(15, 85, 35), "Loi des sinus."),
];

export const M = [
  n2(S`$A=48^\circ$, $B=67^\circ$, $c=25$. Trouve $a$.`, side(25, 65, 48), "C = 65°."),
  n2(S`$A=48^\circ$, $B=67^\circ$, $c=25$. Trouve $b$.`, side(25, 65, 67), "C = 65°."),
  n2(S`$a=15$, $b=13$, $A=74^\circ$. Trouve $B$.`, asin((13 * sin(74)) / 15), "Loi des sinus pour un angle."),
  n2(S`$a=15$, $b=13$, $A=74^\circ$. Trouve $C$.`, 106 - asin((13 * sin(74)) / 15), "180 − A − B."),
  n2(S`Ligne de base de $AB=200$ m; $\angle A=65^\circ$, $\angle B=70^\circ$ vers un point $P$. Trouve $AP$.`, side(200, 45, 70), "Angle P = 45°."),
  n2(S`Ligne de base de $AB=200$ m; $\angle A=65^\circ$, $\angle B=70^\circ$. Trouve la distance de $P$ à la droite $AB$.`, side(200, 45, 70) * sin(65), "AP sin 65°."),
  n2(S`Deux stations distantes de $12$ km voient un feu sous des angles de $58^\circ$ et $64^\circ$. Quelle est la distance à partir de la station de $58^\circ$?`, side(12, 58, 64), "Opposé à 64°; angle au feu 58°."),
  n2(S`$b=20$, $c=18$, $B=78^\circ$. Trouve $C$.`, asin((18 * sin(78)) / 20), "sin C = 18 sin 78°/20."),
  n2(S`Dans le $\triangle$ isocèle avec $A=B=70^\circ$ et $c=10$, trouve $a$.`, side(10, 40, 70), "C = 40°."),
  n2(S`$A=56^\circ$, $C=71^\circ$, $b=30$. Trouve le périmètre.`, 30 + side(30, 53, 56) + side(30, 53, 71), "B = 53°."),
  ms(S`Choisis tous les cas où l'on peut utiliser directement la loi des sinus.`, ["AAC", "ACA", "CCC", "CAC", "CCA (acutangle)"], [0, 1, 4], "CCC/CAC demandent la loi des cosinus."),
  tf(S`$\frac a{\sin A}$ est le même pour les trois côtés d'un triangle.`, true, "C'est la loi des sinus."),
  mc("Quelle équation donne l'angle B du triangle illustré (a = 9, b = 7, A = 75°)?", S`$\sin B=\frac{7\sin75^\circ}{9}$`, [S`$\sin B=\frac{9\sin75^\circ}{7}$`, S`$\cos B=\frac79$`, S`$B=75\cdot\frac79$`], "sin B / b = sin A / a.", tri(75, 48.7, 9)),
  n2("Pour le triangle illustré (a = 9, b = 7, A = 75°), trouve B.", asin((7 * sin(75)) / 9), "sin⁻¹.", tri(75, 48.7, 9)),
  n2(S`On vise un arbre $T$ de l'autre côté d'une rivière à partir de $A$ et $B$, distants de $50$ m, sous des angles de $\angle A=60^\circ$ et $\angle B=75^\circ$. Trouve $AT$.`, side(50, 45, 75), "Angle T = 45°."),
  n2(S`Pour cet arbre, trouve la largeur de la rivière (distance de $T$ à $AB$).`, side(50, 45, 75) * sin(60), "AT sin 60°."),
  fill(S`Si $A=90^\circ$, la loi des sinus donne $\frac a{1}=\frac b{\sin B}$, donc $\sin B=\frac b{\square}$. La lettre manquante est ____.`, ["a"], "sin B = opp/hyp."),
  n2(S`$\frac{a}{\sin A}=18$. Trouve $a$ si $A=52^\circ$.`, 18 * sin(52), "a = 18 sin 52°."),
  n2(S`Deux angles mesurent $63^\circ$ et $59^\circ$, et le côté opposé au troisième angle mesure $16$. Trouve le côté opposé à $63^\circ$.`, side(16, 58, 63), "Troisième angle 58°."),
  num(S`Dans un triangle, $a=2b$ et $A=90^\circ$. Entre $B$ (en degrés).`, 30, "sin B = b/a = ½."),
];
