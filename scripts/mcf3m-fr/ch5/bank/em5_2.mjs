// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/bank/em5_2.mjs — modifier i18n/, pas ce fichier.
// 5.2 Problems with Two Right Triangles — 20 easy + 20 medium (values computed)
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { n2, sin, cos, tan, atan, triD } from "./trig.mjs";
const S = String.raw;
const same = (h, a1, a2) => h / tan(Math.min(a1, a2)) - h / tan(Math.max(a1, a2));
const opp = (h, a1, a2) => h / tan(a1) + h / tan(a2);
const walk = (d, a1, a2) => d / (1 / tan(a1) - 1 / tan(a2));
const fig2 = (h, a1, a2) => triD([[0, h], [0, 0], [h / tan(Math.min(a1, a2)), 0]], [], { open: true, extra: [{ pts: [[0, h], [h / tan(a1), 0]], color: "violet" }, { pts: [[0, h], [h / tan(a2), 0]], color: "violet" }] });

export const E = [
  n2(S`Du haut d'une tour de $40$ m, l'angle de dépression d'une voiture est de $30^\circ$. À quelle distance de la base est-elle?`, 40 / tan(30), "40 / tan 30°."),
  n2(S`D'une falaise de $50$ m, les angles de dépression de deux bateaux alignés sont de $45^\circ$ et $30^\circ$. Distance entre eux?`, same(50, 45, 30), "Soustrais."),
  n2(S`On voit un poteau de $30$ m de part et d'autre sous des angles de $45^\circ$ et $60^\circ$. Distance entre les observateurs?`, opp(30, 45, 60), "Additionne."),
  n2(S`À $20$ m de distance, l'angle d'élévation du haut d'une enseigne est de $35^\circ$ et celui du bas est de $20^\circ$. Quelle est la hauteur de l'enseigne?`, 20 * tan(35) - 20 * tan(20), "Différence."),
  n2(S`À $25$ m de distance, l'angle d'élévation du haut d'un édifice est de $40^\circ$ et l'angle de dépression de sa base est de $10^\circ$ (les yeux sont au-dessus du sol). Quelle est la hauteur de l'édifice?`, 25 * tan(40) + 25 * tan(10), "Additionne les deux parties."),
  mc("Deux objets sont du même côté d'une tour : pour trouver la distance entre eux, on …", "soustrait leurs distances à la tour", ["additionner les distances", "les multiplier", "en faire la moyenne"], "Les deux se mesurent à partir de la base."),
  mc("Deux observateurs sont de part et d'autre d'une tour : la distance entre eux est la …", "somme de leurs distances", ["différence de leurs distances", "produit", "hauteur"], "Additionne."),
  tf("L'angle de dépression de A vers B est égal à l'angle d'élévation de B vers A.", true, "Angles alternes."),
  tf("Dans un problème à deux triangles, le côté commun est toujours l'hypoténuse.", false, "C'est souvent une cathète, comme une hauteur."),
  fill("Deux triangles partagent un côté : résous d'abord celui pour lequel tu as assez d'____ (un mot).", ["informations", "information", "information", "data"], "Un côté + un angle."),
  n2(S`D'un édifice de $60$ m, l'angle de dépression d'une voiture est de $25^\circ$. À quelle distance horizontale est-elle?`, 60 / tan(25), "60 / tan 25°."),
  n2(S`Falaise de $70$ m : deux bouées sous des angles de dépression de $50^\circ$ et $35^\circ$, même côté. Distance entre elles?`, same(70, 50, 35), "Soustrais."),
  n2(S`Tour de $45$ m : observateurs de part et d'autre, sous des angles de $30^\circ$ et $40^\circ$. Distance entre eux?`, opp(45, 30, 40), "Additionne."),
  mc("Le schéma montre deux lignes de visée à partir d'une falaise. Quel bateau est le plus éloigné?", "celui qui a le plus petit angle de dépression", ["celui qui a le plus grand angle", "ils sont à la même distance", "on ne peut pas le savoir"], "Plus petit angle, plus grande distance.", fig2(50, 50, 25)),
  n2("Pour la falaise illustrée (hauteur 50 m, dépressions 50° et 25°), trouve la distance entre les bateaux.", same(50, 50, 25), "Soustrais.", fig2(50, 50, 25)),
  n2(S`En marchant $20$ m vers un arbre, l'angle d'élévation passe de $30^\circ$ à $45^\circ$. Trouve la hauteur de l'arbre.`, walk(20, 30, 45), "Deux équations."),
  n2(S`$AB=10$, $\angle A=30^\circ$, $BD\perp AC$. Trouve $BD$.`, 10 * sin(30), "10 sin 30°."),
  n2(S`$AB=10$, $\angle A=30^\circ$, $BD\perp AC$. Trouve $AD$.`, 10 * cos(30), "10 cos 30°."),
  num(S`Combien de triangles rectangles y a-t-il dans un schéma « marcher vers une tour »?`, 2, "Le proche et l'éloigné."),
  n2(S`À $15$ m de distance, l'angle d'élévation d'un toit est de $50^\circ$. Trouve la hauteur du toit.`, 15 * tan(50), "15 tan 50°."),
];

export const M = [
  n2(S`D'une falaise de $120$ m, des bateaux alignés sont sous des angles de dépression de $40^\circ$ et $18^\circ$. Distance entre eux?`, same(120, 40, 18), "Soustrais."),
  n2(S`Tour de $80$ m : de part et d'autre, sous des angles de $28^\circ$ et $52^\circ$. Distance entre les observateurs?`, opp(80, 28, 52), "Additionne."),
  n2(S`En marchant $50$ m vers une falaise, l'angle d'élévation passe de $24^\circ$ à $38^\circ$. Trouve la hauteur.`, walk(50, 24, 38), "Soustrais les équations."),
  n2(S`Du haut d'un édifice de $28$ m, l'angle de dépression de la base d'un édifice plus haut est de $42^\circ$ et l'angle d'élévation de son sommet est de $30^\circ$. Hauteur de l'édifice le plus haut?`, 28 + (28 / tan(42)) * tan(30), "L'écart, puis la partie du haut."),
  n2(S`D'une fenêtre à $15$ m de hauteur, l'angle de dépression de la base de l'édifice d'en face est de $28^\circ$. Quelle est la largeur de la rue?`, 15 / tan(28), "15 / tan 28°."),
  n2(S`$AB=18$, $\angle A=35^\circ$, $BD\perp AC$, $\angle C=60^\circ$. Trouve $DC$.`, (18 * sin(35)) / tan(60), "BD / tan 60°."),
  n2(S`$AB=18$, $\angle A=35^\circ$, $BD\perp AC$, $\angle C=60^\circ$. Trouve $AC$.`, 18 * cos(35) + (18 * sin(35)) / tan(60), "AD + DC."),
  n2(S`D'un avion à $3000$ m d'altitude, on voit deux navires du même côté sous des angles de $14^\circ$ et $22^\circ$. Distance entre eux?`, same(3000, 14, 22), "Soustrais."),
  n2(S`Un mât de $10$ m est placé sur un édifice. À $50$ m de distance, l'angle d'élévation du haut du mât est de $35^\circ$. Hauteur de l'édifice?`, 50 * tan(35) - 10, "Le total moins le mât."),
  n2(S`Un hélicoptère est au-dessus d'une route entre deux villes distantes de $5$ km; angles de dépression de $30^\circ$ et $45^\circ$. Quelle est sa hauteur?`, ((5 * tan(45)) / (tan(30) + tan(45))) * tan(30), "x tan 30° = (5 − x) tan 45°."),
  ms(S`Choisis les équations correctes si l'on marche $d$ vers une hauteur $h$, avec les angles $\alpha<\beta$.`, [S`$x=\frac h{\tan\beta}$`, S`$x+d=\frac h{\tan\alpha}$`, S`$x=h\tan\beta$`, S`$x-d=\frac h{\tan\alpha}$`], [0, 1], "Le point le plus éloigné a le plus petit angle."),
  tf(S`Si les angles de dépression de deux bateaux sont égaux, les bateaux sont à la même distance de la falaise.`, true, "Même triangle."),
  mc("Le schéma montre un édifice de l'autre côté d'une rue. Quelle expression donne la largeur w de la rue?", S`$w=\frac{20}{\tan30^\circ}$`, [S`$w=20\tan30^\circ$`, S`$w=20\sin30^\circ$`, S`$w=\frac{\tan30^\circ}{20}$`], "Le côté opposé 20 divisé par tan.", triD([[0, 0], [0, 20], [20 / tan(30), 0]], ["", "20 m", ""], {})),
  n2("Pour le schéma (fenêtre à 20 m de hauteur, dépression de 30° de la base d'en face), trouve w.", 20 / tan(30), "20 / tan 30°.", triD([[0, 0], [0, 20], [20 / tan(30), 0]], ["", "20 m", ""], {})),
  n2(S`Deux échelles de même pied atteignent $6$ m et $4$ m sur un mur; la première est à $65^\circ$. Trouve l'angle de la deuxième échelle.`, atan(4 / (6 / tan(65))), "Même distance du mur."),
  n2(S`Un arbre de $35$ m; à partir de points situés de part et d'autre, les angles sont de $32^\circ$ et $47^\circ$. Distance entre les points?`, opp(35, 32, 47), "Additionne."),
  n2(S`Un phare de $55$ m de hauteur : l'angle de dépression d'un bateau passe de $12^\circ$ à $20^\circ$. De combien s'est-il déplacé?`, same(55, 12, 20), "Différence."),
  fill(S`Pour un problème « marcher vers », la hauteur est $h=\frac{d}{\frac1{\tan\alpha}-\frac1{\tan\square}}$. La lettre manquante est ____.`, ["β", "bêta", "beta", "b"], "Le plus grand angle."),
  n2(S`Du haut d'une tour de $22$ m, l'angle de dépression d'une voiture est de $16^\circ$ et celui d'un vélo est de $33^\circ$ (même côté). Distance entre eux?`, same(22, 16, 33), "Soustrais."),
  n2(S`On voit un ballon à $400$ m de hauteur de part et d'autre sous des angles de $65^\circ$ et $40^\circ$. Distance entre les observateurs?`, opp(400, 65, 40), "Additionne."),
];
