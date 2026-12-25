// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/bank/em5_5.mjs — modifier i18n/, pas ce fichier.
// 5.5 Solving Acute-Triangle Problems — 20 easy + 20 medium (values computed)
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { n2, sin, cos, tan, asin, side, L, Ang, sasD, rightD } from "./trig.mjs";
const S = String.raw;

export const E = [
  mc("Deux angles et un côté quelconque sont donnés : quel outil utilises-tu?", "la loi des sinus", ["la loi des cosinus", "le théorème de Pythagore", "aucun"], "AAC/ACA."),
  mc("Trois côtés sont donnés : quel outil donne un angle?", "la loi des cosinus", ["la loi des sinus", "le rapport tangente", "aucun"], "CCC."),
  mc("Un triangle rectangle et deux de ses côtés sont donnés : quel outil est le plus rapide?", "les rapports trigonométriques de base", ["la loi des cosinus", "la loi des sinus", "aucun"], "SOH CAH TOA."),
  mc("Deux côtés et l'angle compris sont donnés : quel outil donne le troisième côté?", "la loi des cosinus", ["la loi des sinus", "le rapport tangente", "aucun"], "CAC."),
  n2(S`$A=58^\circ$, $B=64^\circ$, $c=11$. Trouve $a$.`, side(11, 58, 58), "C = 58°."),
  n2(S`$b=9$, $c=10$, $A=48^\circ$. Trouve $a$.`, L(9, 10, 48), "CAC."),
  n2(S`$a=8$, $b=9$, $c=10$. Trouve $A$.`, Ang(8, 9, 10), "CCC."),
  n2(S`Les cathètes d'un triangle rectangle mesurent $7$ et $10$. Trouve l'angle opposé à $7$.`, Math.atan(7 / 10) * 180 / Math.PI, "tan⁻¹(0.7)."),
  n2(S`$A=72^\circ$, $C=54^\circ$, $a=20$. Trouve $c$.`, side(20, 72, 54), "Loi des sinus."),
  n2(S`$a=13$, $c=11$, $B=61^\circ$. Trouve $b$.`, L(13, 11, 61), "Loi des cosinus."),
  tf("Les trois angles d'un triangle acutangle mesurent moins de 90°.", true, "Définition."),
  tf("Si l'on connaît seulement les trois angles, on peut trouver les longueurs des côtés.", false, "Des triangles semblables de toute grandeur conviennent."),
  fill("Après avoir trouvé deux angles, le troisième est 180° moins leur ____.", ["somme", "sum"], "Somme des angles."),
  mc("Pour le triangle illustré (deux côtés et l'angle compris), la première étape est …", "loi des cosinus pour le troisième côté", ["loi des sinus pour un angle", "additionner les côtés", "rien"], "CAC.", sasD(8, 11, 52)),
  n2("Pour le triangle illustré, b = 8, c = 11, A = 52°. Trouve a.", L(8, 11, 52), "Loi des cosinus.", sasD(8, 11, 52)),
  num(S`Dans un triangle acutangle, $A=67^\circ$ et $B=48^\circ$. Entre $C$.`, 65, "180 − 115."),
  n2(S`Une échelle de $6$ m atteint une hauteur de $5.4$ m sur un mur. Trouve son angle avec le sol.`, asin(5.4 / 6), "sin⁻¹(0.9).", rightD(Math.sqrt(36 - 29.16), 5.4, ["θ", "", ""])),
  n2(S`$A=66^\circ$, $B=57^\circ$, $a=15$. Trouve $b$.`, side(15, 66, 57), "Loi des sinus."),
  n2(S`$a=6$, $b=7$, $c=8$. Trouve $C$.`, Ang(8, 6, 7), "CCC."),
  ms("Choisis les cas que la loi des sinus permet de commencer.", ["ACA", "AAC", "CCC", "CAC"], [0, 1], "Il faut une paire opposée."),
];

export const M = [
  n2(S`D'un quai, une bouée est à $420$ m et le bout d'une jetée est à $350$ m; l'angle entre les deux est de $55^\circ$. À quelle distance la bouée est-elle du bout de la jetée?`, L(420, 350, 55), "CAC.", sasD(420, 350, 55, ["quai", "bouée", "jetée"])),
  n2(S`Pour ce problème de quai, trouve l'angle à la bouée.`, asin((350 * sin(55)) / L(420, 350, 55)), "Loi des sinus pour l'angle opposé à 350 (aigu)."),
  n2(S`Les côtés d'un jardin triangulaire mesurent $9$, $11$ et $12$ m. Trouve son aire.`, 0.5 * 9 * 11 * sin(Ang(12, 9, 11)), "L'angle opposé à 12, puis ½ab sin C."),
  n2(S`$A=52^\circ$, $b=14$, $c=17$. Trouve le plus petit angle.`, asin((14 * sin(52)) / L(14, 17, 52)), "Trouve a; le plus petit côté est opposé au plus petit angle."),
  n2(S`Deux observateurs distants de $500$ m voient un cerf-volant de part et d'autre sous des angles d'élévation de $62^\circ$ et $55^\circ$. À quelle hauteur est-il?`, side(500, 63, 55) * sin(62), "Loi des sinus puis triangle rectangle."),
  n2(S`Une ferme de toit a des chevrons de $5.2$ m et $4.6$ m qui forment un angle de $78^\circ$. Trouve la portée.`, L(5.2, 4.6, 78), "CAC."),
  n2(S`Dans un triangle, $A=63^\circ$, $a=18$, $b=16$. Trouve $c$.`, side(18, 63, 117 - asin((16 * sin(63)) / 18)), "Trouve B, C, puis c."),
  n2(S`Une tour cellulaire est à $3.2$ km de la ville A et à $4.1$ km de la ville B; les villes sont à $3.8$ km l'une de l'autre. Trouve l'angle à la tour.`, Ang(3.8, 3.2, 4.1), "CCC."),
  n2(S`D'un point situé à $40$ m de la base d'un édifice, l'angle d'élévation du sommet est de $52^\circ$. Trouve la hauteur.`, 40 * tan(52), "Triangle rectangle."),
  n2(S`Les côtés d'un panneau triangulaire mesurent $1.5$ m, $1.7$ m et $1.6$ m. Trouve le plus grand angle.`, Ang(1.7, 1.5, 1.6), "Opposé à 1.7."),
  mc(S`Dans un triangle, $a=10$, $B=50^\circ$, $C=70^\circ$. Quelle loi d'abord?`, "la loi des sinus (trouve d'abord A = 60°)", ["la loi des cosinus", "Pythagore", "aucun"], "ACA → AAC."),
  tf(S`Pour trouver les trois angles à partir de CCC, la loi des cosinus suffit une seule fois; la loi des sinus ou la somme des angles peut terminer.`, true, "Utilise ensuite la loi des sinus pour un angle aigu, et la somme des angles pour le dernier."),
  mc("Pour le schéma (trois côtés 7, 8, 9), quel angle vaut-il mieux trouver d'abord avec la loi des cosinus?", "le plus grand angle, opposé à 9", ["le plus petit angle", "n'importe quel angle par la loi des sinus", "aucun"], "Trouver d'abord le plus grand évite l'ambiguïté de la loi des sinus.", sasD(7, 8, Ang(9, 7, 8))),
  n2("Pour ce schéma (côtés 7, 8, 9), trouve l'angle opposé à 9.", Ang(9, 7, 8), "CCC."),
  n2(S`Un avion quitte un aéroport, parcourt $280$ km, tourne et parcourt $190$ km; il se trouve alors à $350$ km de l'aéroport. Trouve l'angle intérieur au virage.`, Ang(350, 280, 190), "CCC : opposé à 350."),
  n2(S`$b=21$, $A=44^\circ$, $C=69^\circ$. Trouve le périmètre.`, 21 + side(21, 67, 44) + side(21, 67, 69), "B = 67°."),
  fill(S`Dans un triangle résolu, vérifie que le plus grand côté est opposé au plus grand ____.`, ["angle"], "Vérification de cohérence."),
  n2(S`Un câble de $25$ m va du haut d'un mât au sol sous un angle de $64^\circ$. Un deuxième câble part du haut et touche le sol de l'autre côté sous un angle de $58^\circ$. Trouve la longueur du deuxième câble.`, (25 * sin(64)) / sin(58), "Hauteur commune 25 sin 64°."),
  n2(S`Deux côtés d'un triangle acutangle mesurent $12$ et $15$, avec un angle compris de $66^\circ$. Trouve son aire.`, 0.5 * 12 * 15 * sin(66), "½ab sin C."),
  num(S`Un triangle acutangle a des angles de $x$, $x+10$ et $x+20$. Entre $x$.`, 50, "3x + 30 = 180."),
];
