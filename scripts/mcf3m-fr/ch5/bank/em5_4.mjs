// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/bank/em5_4.mjs — modifier i18n/, pas ce fichier.
// 5.4 The Cosine Law — 20 easy + 20 medium (values computed)
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { n2, cos, L, Ang, sasD, triD } from "./trig.mjs";
const S = String.raw;
const sss = (a, b, c) => { const A = Ang(a, b, c); return sasD(b, c, A); };

export const E = [
  mc(S`Laquelle est la loi des cosinus pour le côté $a$?`, S`$a^2=b^2+c^2-2bc\cos A$`, [S`$a^2=b^2+c^2+2bc\cos A$`, S`$a=b+c-2bc\cos A$`, S`$\frac a{\sin A}=\frac b{\sin B}$`], "Moins le double du produit multiplié par le cosinus de l'angle compris."),
  mc("Quels renseignements demandent la loi des cosinus?", "deux côtés et l'angle compris entre eux", ["deux angles et un côté", "un côté et un angle", "un angle droit seulement"], "CAC (ou CCC)."),
  n2(S`$b=5$, $c=7$, $A=60^\circ$. Trouve $a$.`, L(5, 7, 60), "a² = 25 + 49 − 70 cos 60°."),
  n2(S`$b=8$, $c=6$, $A=45^\circ$. Trouve $a$.`, L(8, 6, 45), "Loi des cosinus."),
  n2(S`$a=10$, $c=12$, $B=70^\circ$. Trouve $b$.`, L(10, 12, 70), "b² = a² + c² − 2ac cos B."),
  n2(S`$a=9$, $b=11$, $C=50^\circ$. Trouve $c$.`, L(9, 11, 50), "c² = a² + b² − 2ab cos C."),
  n2(S`$a=7$, $b=8$, $c=9$. Trouve $A$.`, Ang(7, 8, 9), "cos A = (b² + c² − a²)/(2bc)."),
  n2(S`$a=7$, $b=8$, $c=9$. Trouve $C$.`, Ang(9, 7, 8), "Plus grand côté, plus grand angle."),
  n2(S`$a=5$, $b=6$, $c=7$. Trouve $B$.`, Ang(6, 5, 7), "cos B = (a² + c² − b²)/(2ac)."),
  num(S`Entre $\cos A$ lorsque $a=5$, $b=5$, $c=5$.`, 0.5, "Équilatéral : A = 60°.", null, 0.001),
  tf(S`Si $A=90^\circ$, la loi des cosinus devient le théorème de Pythagore.`, true, "cos 90° = 0."),
  tf("On peut utiliser la loi des cosinus seulement dans les triangles rectangles.", false, "Dans tout triangle."),
  fill(S`Dans $a^2=b^2+c^2-2bc\cos A$, l'angle $A$ est l'angle situé ____ les côtés b et c (un mot).`, ["entre", "between", "compris", "contained"], "L'angle compris."),
  mc("Pour le triangle illustré (deux côtés et l'angle compris), quelle loi donne le troisième côté?", "la loi des cosinus", ["la loi des sinus", "les rapports de base", "aucun"], "CAC.", sasD(6, 9, 55, ["A", "B", "C"])),
  n2("Pour le triangle illustré, b = 6, c = 9, A = 55°. Trouve a.", L(6, 9, 55), "Loi des cosinus.", sasD(6, 9, 55, ["A", "B", "C"])),
  num(S`Calcule $2bc\cos A$ pour $b=4$, $c=5$, $A=60^\circ$.`, 20, "2·4·5·0.5."),
  n2(S`$b=12$, $c=15$, $A=38^\circ$. Trouve $a$.`, L(12, 15, 38), "Loi des cosinus."),
  n2(S`$a=4$, $b=6$, $c=8$. Trouve le plus grand angle.`, Ang(8, 4, 6), "Opposé à 8."),
  mc(S`Si $\cos A<0$, l'angle $A$ est …`, "obtus", ["aigu", "droit", "nul"], "Le cosinus est négatif au-delà de 90°."),
  n2(S`$a=13$, $b=10$, $C=40^\circ$. Trouve $c$.`, L(13, 10, 40), "Loi des cosinus."),
];

export const M = [
  n2(S`Deux routes quittent une ville en formant un angle de $64^\circ$. Deux voitures y ont parcouru $30$ km et $45$ km. À quelle distance sont-elles l'une de l'autre?`, L(30, 45, 64), "CAC."),
  n2(S`Les côtés d'un parc triangulaire mesurent $120$ m, $95$ m et $80$ m. Trouve l'angle opposé au côté de $120$ m.`, Ang(120, 95, 80), "CCC."),
  n2(S`Une golfeuse est à $180$ m du trou, mais sa balle dévie de $12^\circ$ et tombe à $165$ m d'elle. À quelle distance du trou est la balle?`, L(180, 165, 12), "CAC avec 12°."),
  n2(S`Un parallélogramme a des côtés de $8$ et $12$ et un angle de $70^\circ$. Trouve la plus petite diagonale.`, L(8, 12, 70), "Diagonale opposée à l'angle de 70°."),
  n2(S`Pour ce parallélogramme, trouve la plus grande diagonale.`, L(8, 12, 110), "Opposée à l'angle de 110°."),
  n2(S`Deux navires quittent le port en même temps, à $14$ km/h et $18$ km/h, selon des directions qui forment un angle de $75^\circ$. Distance après $2$ h?`, L(28, 36, 75), "Côtés 28 et 36."),
  n2(S`Les côtés d'un triangle mesurent $6$, $9$ et $11$. Trouve son plus petit angle.`, Ang(6, 9, 11), "Opposé à 6."),
  n2(S`Les montants d'un escabeau mesurent $2.4$ m et $2.4$ m et leurs pieds sont à $1.6$ m l'un de l'autre. Trouve l'angle au sommet.`, Ang(1.6, 2.4, 2.4), "CCC."),
  n2(S`$b=14$, $c=10$, $A=82^\circ$. Trouve $a$.`, L(14, 10, 82), "Loi des cosinus."),
  n2(S`$a=17$, $b=12$, $c=15$. Trouve $B$.`, Ang(12, 17, 15), "CCC."),
  ms(S`Choisis tous les cas qui demandent d'abord la loi des cosinus.`, ["CCC", "CAC", "AAC", "ACA"], [0, 1], "La loi des sinus exige une paire opposée."),
  tf(S`Un triangle de côtés $3$, $4$, $8$ existe.`, false, "3 + 4 < 8."),
  mc(S`Avec le cas CCC et $a=7$, $b=3$, $c=5$, $\cos A=$ …`, S`$-\tfrac12$`, [S`$\tfrac12$`, S`$\tfrac{15}{7}$`, "0"], "(9 + 25 − 49)/30 = −0.5.", sss(7, 3, 5)),
  num("Pour le triangle illustré (côtés 7, 3, 5), entre l'angle A en degrés.", 120, "cos A = −½.", sss(7, 3, 5), 0.01),
  n2(S`Une arpenteuse mesure $AP=250$ m, $BP=310$ m et $\angle APB=48^\circ$ autour d'un lac. Trouve $AB$.`, L(250, 310, 48), "CAC.", sasD(250, 310, 48, ["P", "A", "B"])),
  n2(S`Un pendule de $60$ cm de longueur balaie un angle de $25^\circ$. Trouve la distance en ligne droite entre ses positions extrêmes.`, L(60, 60, 25), "CAC isocèle."),
  n2(S`Les côtés d'une voile triangulaire mesurent $5$ m, $4$ m et $3.5$ m. Trouve l'angle entre les côtés de $4$ m et de $3.5$ m.`, Ang(5, 4, 3.5), "Opposé à 5."),
  fill(S`Pour trouver un angle à partir des trois côtés, isole $\cos A=\frac{b^2+c^2-a^2}{\square}$. Le dénominateur est ____.`, ["2bc"], "Isole le cosinus."),
  n2(S`Les aiguilles d'une horloge mesurent $8$ cm et $11$ cm. Trouve la distance entre leurs pointes à 2:00.`, L(8, 11, 60), "Angle de 60°."),
  n2(S`Un avion parcourt $200$ km, tourne de $30^\circ$ et parcourt $150$ km. À quelle distance est-il du départ?`, L(200, 150, 150), "Angle intérieur 180 − 30 = 150°."),
];
