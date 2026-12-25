// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/bank/h5_3.mjs — modifier i18n/, pas ce fichier.
// 5.3 The Sine Law — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { n2, sin, asin, side, sasD } from "./trig.mjs";
const S = String.raw;
const tri = (A, B, c, labels) => { const C = 180 - A - B; return sasD(side(c, C, B), c, A, labels); };

export const TOPIC = "5.3 La loi des sinus";
export const Q = [
  n2(S`Deux phares distants de $18$ km voient un navire sous des angles de $52^\circ$ et $67^\circ$ par rapport à la droite qui les relie. Trouve la distance du navire à cette droite.`, side(18, 61, 67) * sin(52), "Angle au navire 61°; distance oblique, puis triangle rectangle.", tri(52, 67, 18, ["L1", "L2", "navire"])),
  n2(S`Résous : $a=17$, $b=14$, $A=71^\circ$. Entre $c$.`, side(17, 71, 109 - asin((14 * sin(71)) / 17)), "Trouve B, puis C, puis c."),
  n2(S`Ligne de base de $75$ m : angles de $80^\circ$ et $55^\circ$ vers une bouée. Trouve la distance de la bouée à l'extrémité de $80^\circ$.`, side(75, 45, 55), "Angle à la bouée 45°; opposé à 55°."),
  n2(S`Dans le $\triangle ABC$, $A=44^\circ$, $B=72^\circ$, et le périmètre est $60$. Trouve $a$.`, (60 * sin(44)) / (sin(44) + sin(72) + sin(64)), "a : b : c = sin A : sin B : sin C."),
  n2(S`On voit un ballon à partir de points $A$ et $B$, distants de $400$ m et situés de part et d'autre, sous des angles de $64^\circ$ et $52^\circ$. Trouve sa hauteur.`, side(400, 64, 52) * sin(64), "AT = 400 sin 52°/sin 64°; hauteur = AT sin 64°.", tri(64, 52, 400, ["A", "B", "T"])),
  n2(S`$b=11$, $c=9$, $B=68^\circ$. Trouve l'aire à l'aide de $\tfrac12bc\sin A$.`, 0.5 * 11 * 9 * sin(112 - asin((9 * sin(68)) / 11)), "Trouve C, puis A."),
  n2(S`Les angles d'un triangle sont dans le rapport $3:4:5$ et son plus petit côté mesure $10$. Trouve son plus grand côté.`, side(10, 45, 75), "Angles 45°, 60°, 75°."),
  n2(S`On voit un mât de radio à partir de deux points du même côté, distants de $60$ m, sous des angles de $40^\circ$ et $58^\circ$. À l'aide de la loi des sinus dans le triangle formé, trouve la distance oblique du point le plus proche au sommet.`, side(60, 18, 40), "Angle au sommet = 58 − 40 = 18°; opposé à l'angle éloigné de 40°."),
  n2(S`Pour ce mât, trouve sa hauteur.`, side(60, 18, 40) * sin(58), "Distance oblique × sin 58°."),
  mc("Dans le triangle illustré, A = 58°, B = 74°. Lequel de ces énoncés est vrai?", "b est le plus grand côté", ["a est le plus grand côté", "c est le plus grand côté", "tous les côtés sont égaux"], "Le plus grand angle, 74°, fait face à b.", tri(58, 74, 10)),
  ms(S`Choisis tous les énoncés VRAIS au sujet de la loi des sinus.`, ["elle fonctionne dans tout triangle", "elle exige un côté et son angle opposé", "on l'utilise pour CAC", "a/sin A = 2 × (rayon du cercle circonscrit)"], [0, 1, 3], "CAC demande la loi des cosinus."),
  tf(S`Si la loi des sinus donne $\sin B=1.2$, un tel triangle n'existe pas.`, true, "Un sinus ne peut pas dépasser 1."),
  n2(S`$a=8$, $A=50^\circ$, $c=9$. Trouve $C$ (aigu).`, asin((9 * sin(50)) / 8), "sin C = 9 sin 50°/8."),
  n2(S`Un triangle a des angles de $32^\circ$ et $58^\circ$ aux extrémités d'un côté de $30$ cm. Trouve le côté opposé à l'angle de $58^\circ$.`, side(30, 90, 58), "Troisième angle 90° : 30 sin 58°/sin 90°."),
  n2(S`On repère un avion à partir de deux tours distantes de $9$ km, sous des angles de $72^\circ$ et $66^\circ$ par rapport à la droite qui les relie. Trouve sa distance à la tour de $72^\circ$.`, side(9, 42, 66), "Angle à l'avion 42°."),
  n2(S`Pour l'avion ci-dessus, trouve son altitude au-dessus de la droite.`, side(9, 42, 66) * sin(72), "× sin 72°."),
  num(S`Dans le $\triangle ABC$, $\sin A:\sin B:\sin C=2:3:4$ et $a=10$. Entre $c$.`, 20, "Les côtés sont proportionnels aux sinus."),
  n2(S`$A=67^\circ$, $B=48^\circ$, $c=15$. Trouve l'aire.`, 0.5 * 15 * side(15, 65, 48) * sin(67), "b par la loi des sinus; aire ½bc sin A."),
  mc("Le schéma montre une ligne de base AB = 100 m et un point P. Quel angle faut-il avant d'utiliser la loi des sinus pour AP?", "l'angle P = 180° − A − B", ["l'angle A seulement", "l'angle B seulement", "aucun"], "Complète la paire opposée pour AB.", tri(55, 70, 100, ["A", "B", "P"])),
  n2(S`Pour ce schéma ($AB=100$, $A=55^\circ$, $B=70^\circ$), trouve $AP$.`, side(100, 55, 70), "Angle P = 55°; isocèle : AP opposé à B."),
];
