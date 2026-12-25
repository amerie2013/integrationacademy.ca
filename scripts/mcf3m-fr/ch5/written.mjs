// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/written.mjs — modifier i18n/, pas ce fichier.
// MCF3M chapter 5 written-response questions (Part C of printed tests), each with a figure and a marking guide.
import { triD, sasD, rightD, sin, cos, tan, asin, acos, atan } from "../figs.mjs";
import { lesson } from "../plan.mjs";
const S = String.raw;
const W = (code, difficulty, points, prompt, feedback, fig) => ({ topic: lesson(code).full, difficulty, points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });
const f = (v) => v.toFixed(2);
const f1 = (v) => v.toFixed(1);
const L = (b, c, A) => Math.sqrt(b * b + c * c - 2 * b * c * cos(A));
const Ang = (a, b, c) => acos((b * b + c * c - a * a) / (2 * b * c));
const side = (k, ak, ax) => (k * sin(ax)) / sin(ak);

// 5.1
const q1h = 18 * tan(41), q1hyp = 18 / cos(41);
const q2ang = atan(1.1 / 3.6), q2len = Math.hypot(1.1, 3.6);
// 5.2
const q3x1 = 65 / tan(17), q3x2 = 65 / tan(29);
const q4h = 60 / (1 / tan(24) - 1 / tan(37));
// 5.3
const q5C = 180 - 49 - 66, q5a = side(22, q5C, 49), q5b = side(22, q5C, 66);
const q6AT = side(150, 180 - 58 - 69, 69), q6w = q6AT * sin(58);
// 5.4
const q7a = L(14, 19, 63);
const q8C = Ang(12, 7, 9), q8A = Ang(7, 9, 12), q8B = 180 - q8C - q8A;
// 5.5
const q9c = L(240, 310, 71), q9B = asin((240 * sin(71)) / q9c);
const q10C = Ang(15, 11, 13), q10area = 0.5 * 11 * 13 * sin(q10C);

export const WRITTEN = [
  W("5.1", "medium", 4, S`D'un point situé à $18$ m de la base d'un arbre, l'angle d'élévation du sommet est de $41^\circ$. (a) Trouve la hauteur de l'arbre. (b) Trouve la distance en ligne de visée jusqu'au sommet. (c) Vérifie avec le théorème de Pythagore.`,
    S`(a) $h=18\tan41^\circ\approx${f(q1h)}$ m. (b) $d=\frac{18}{\cos41^\circ}\approx${f(q1hyp)}$ m. (c) $18^2+${f(q1h)}^2\approx${f(q1hyp)}^2$. [2, 1, 1.]`,
    rightD(18, q1h, ["41°", "", "haut"], [[9, -1.2, "18 m"]])),
  W("5.1", "hard", 5, S`Une rampe doit s'élever de $1.1$ m sur une distance horizontale de $3.6$ m. (a) Trouve son angle avec le sol. (b) Trouve la longueur de la rampe. (c) Le code permet au plus $4.8^\circ$; cette rampe est-elle conforme? Sinon, trouve la distance horizontale nécessaire.`,
    S`(a) $\tan^{-1}\frac{1.1}{3.6}\approx${f(q2ang)}^\circ$. (b) $\sqrt{1.1^2+3.6^2}\approx${f(q2len)}$ m. (c) non; distance horizontale $=\frac{1.1}{\tan4.8^\circ}\approx${f(1.1 / tan(4.8))}$ m. [2, 1, 2.]`,
    rightD(3.6, 1.1, ["θ", "", ""], [[1.8, -0.35, "3.6 m"], [3.85, 0.55, "1.1 m"]])),
  W("5.2", "medium", 4, S`Du haut d'un phare de $65$ m, les angles de dépression de deux bateaux plein ouest sont de $17^\circ$ et $29^\circ$. (a) Trouve la distance de chaque bateau à la base. (b) Trouve la distance entre les bateaux.`,
    S`(a) $${f(q3x1)}$ m et $${f(q3x2)}$ m ($65/\tan$). (b) $${f(q3x1 - q3x2)}$ m. [2, 2.]`,
    triD([[0, 65], [0, 0], [q3x1, 0]], ["haut", "base", ""], { open: true, extra: [{ pts: [[0, 65], [q3x2, 0]], color: "violet" }, { pts: [[0, 65], [q3x1, 0]], color: "violet" }] })),
  W("5.2", "hard", 5, S`En marchant $60$ m droit vers un édifice, l'angle d'élévation de son sommet passe de $24^\circ$ à $37^\circ$. (a) Écris deux équations pour la hauteur $h$ et la distance la plus courte $x$. (b) Isole $h$. (c) Trouve $x$.`,
    S`(a) $h=x\tan37^\circ$, $h=(x+60)\tan24^\circ$. (b) $h=\frac{60}{1/\tan24^\circ-1/\tan37^\circ}\approx${f(q4h)}$ m. (c) $x\approx${f(q4h / tan(37))}$ m. [2, 2, 1.]`,
    triD([[-(q4h / tan(24)), 0], [0, 0], [0, q4h]], ["", "base", "haut"], { open: true, extra: [{ pts: [[-(q4h / tan(37)), 0], [0, q4h]], color: "violet" }] })),
  W("5.3", "medium", 4, S`Dans le $\triangle ABC$, $A=49^\circ$, $B=66^\circ$ et $c=22$. (a) Trouve $C$. (b) Trouve $a$ et $b$. (c) Vérifie l'ordre des côtés.`,
    S`(a) $C=${q5C}^\circ$. (b) $a=\frac{22\sin49^\circ}{\sin${q5C}^\circ}\approx${f(q5a)}$, $b\approx${f(q5b)}$. (c) $b>c>a$ correspond à $B>C>A$. [1, 2, 1.]`,
    sasD(q5b, 22, 49, ["A", "B", "C"])),
  W("5.3", "hard", 5, S`Pour mesurer la largeur d'un canyon, on place les points $A$ et $B$ à $150$ m l'un de l'autre sur un bord. Un rocher $T$ sur l'autre bord donne $\angle A=58^\circ$ et $\angle B=69^\circ$. (a) Trouve $\angle T$. (b) Trouve $AT$. (c) Trouve la largeur du canyon (distance de $T$ à la droite $AB$).`,
    S`(a) $53^\circ$. (b) $AT=\frac{150\sin69^\circ}{\sin53^\circ}\approx${f(q6AT)}$ m. (c) $AT\sin58^\circ\approx${f(q6w)}$ m. [1, 2, 2.]`,
    sasD(q6AT, 150, 58, ["A", "B", "T"])),
  W("5.4", "medium", 4, S`Deux routes quittent une ville en formant un angle de $63^\circ$. Une voiture est à $14$ km sur une route et un camion est à $19$ km sur l'autre. (a) Trouve la distance entre eux. (b) Explique pourquoi la loi des sinus ne permet pas de commencer ce problème.`,
    S`(a) $\sqrt{14^2+19^2-2(14)(19)\cos63^\circ}\approx${f(q7a)}$ km. (b) On ne connaît aucune paire côté–angle opposé (CAC). [3, 1.]`,
    sasD(14, 19, 63, ["ville", "voiture", "camion"])),
  W("5.4", "hard", 5, S`Les côtés d'un triangle mesurent $7$, $9$ et $12$. (a) Trouve le plus grand angle. (b) Trouve les deux autres angles. (c) Dis si le triangle est acutangle ou obtusangle et justifie à l'aide des côtés seulement.`,
    S`(a) opposé à $12$ : $\cos C=\frac{49+81-144}{126}$, $C\approx${f(q8C)}^\circ$. (b) $A\approx${f(q8A)}^\circ$, $B\approx${f(q8B)}^\circ$. (c) obtusangle : $12^2=144>7^2+9^2=130$. [2, 2, 1.]`,
    sasD(9, 7, q8C, ["C", "", ""])),
  W("5.5", "medium", 4, S`Une arpenteuse placée en $P$ mesure $PA=240$ m, $PB=310$ m et $\angle APB=71^\circ$. (a) Trouve $AB$. (b) Trouve $\angle B$. (c) Trouve $\angle A$.`,
    S`(a) loi des cosinus : $AB\approx${f(q9c)}$ m. (b) loi des sinus (opposé au plus petit côté, donc aigu) : $B\approx${f(q9B)}^\circ$. (c) $A\approx${f(180 - 71 - q9B)}^\circ$. [2, 2, 1.]`,
    sasD(240, 310, 71, ["P", "A", "B"])),
  W("5.5", "hard", 5, S`Les côtés d'un terrain triangulaire mesurent $11$ m, $13$ m et $15$ m. (a) Trouve l'angle entre les côtés de $11$ m et de $13$ m. (b) Trouve l'aire. (c) Une clôture va de ce coin au côté de $15$ m à angle droit; trouve sa longueur.`,
    S`(a) $\cos C=\frac{121+169-225}{286}$, $C\approx${f(q10C)}^\circ$. (b) $\tfrac12(11)(13)\sin C\approx${f(q10area)}$ m². (c) $\frac{2(\text{aire})}{15}\approx${f((2 * q10area) / 15)}$ m. [2, 2, 1.]`,
    sasD(11, 13, q10C, ["C", "", ""])),
];
