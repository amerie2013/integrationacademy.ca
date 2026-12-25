// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/bank/h5_2.mjs — modifier i18n/, pas ce fichier.
// 5.2 Problems with Two Right Triangles — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { n2, sin, cos, tan, atan, triD } from "./trig.mjs";
const S = String.raw;
const walk = (d, a1, a2) => d / (1 / tan(a1) - 1 / tan(a2));

export const TOPIC = "5.2 Problèmes avec deux triangles rectangles";
export const Q = [
  n2(S`En marchant $100$ m vers une colline, l'angle d'élévation passe de $15^\circ$ à $25^\circ$. Trouve la hauteur.`, walk(100, 15, 25), "h = d/(1/tan15 − 1/tan25).", triD([[-walk(100, 15, 25) / tan(15), 0], [0, 0], [0, walk(100, 15, 25)]], [], { open: true, extra: [{ pts: [[-walk(100, 15, 25) / tan(25), 0], [0, walk(100, 15, 25)]], color: "violet" }] })),
  n2(S`Pour cette colline, à quelle distance de la base est le deuxième point?`, walk(100, 15, 25) / tan(25), "x = h / tan 25°."),
  n2(S`Un phare de $35$ m est construit sur une falaise. D'un bateau, l'angle d'élévation de son sommet est de $28^\circ$ et celui de sa base est de $20^\circ$. Trouve la hauteur de la falaise.`, (35 / (tan(28) - tan(20))) * tan(20), "x(tan 28 − tan 20) = 35.", triD([[35 / (tan(28) - tan(20)), 0], [0, 0], [0, (35 / (tan(28) - tan(20))) * tan(28)]], [], { open: true, extra: [{ pts: [[35 / (tan(28) - tan(20)), 0], [0, (35 / (tan(28) - tan(20))) * tan(20)]], color: "violet" }, { pts: [[35 / (tan(28) - tan(20)), 0], [0, (35 / (tan(28) - tan(20))) * tan(28)]], color: "violet" }] })),
  n2(S`Un hélicoptère est au-dessus d'une route entre deux points distants de $3$ km, avec des angles de dépression de $35^\circ$ et $55^\circ$. Trouve sa hauteur (km).`, ((3 * tan(55)) / (tan(35) + tan(55))) * tan(35), "x tan 35 = (3 − x) tan 55."),
  n2(S`D'une fenêtre à $18$ m de hauteur, l'angle d'élévation du haut de l'édifice d'en face est de $40^\circ$ et l'angle de dépression de sa base est de $30^\circ$. Hauteur de l'édifice?`, 18 + (18 / tan(30)) * tan(40), "Largeur 18/tan 30°.", triD([[0, 0], [0, 18], [18 / tan(30), 18 + (18 / tan(30)) * tan(40)], [18 / tan(30), 0]], [], { extra: [{ pts: [[0, 18], [18 / tan(30), 18]], color: "gray" }] })),
  n2(S`$AB=24$, $\angle A=50^\circ$, $BD\perp AC$, $BC=20$. Trouve $\angle C$.`, Math.asin((24 * sin(50)) / 20) * 180 / Math.PI, "sin C = BD / BC."),
  n2(S`Deux édifices sont à $40$ m l'un de l'autre. Du haut du plus petit ($25$ m), l'angle d'élévation du sommet du plus haut est de $35^\circ$. Trouve la hauteur du plus haut.`, 25 + 40 * tan(35), "25 + 40 tan 35°."),
  n2(S`D'une falaise de $90$ m, un bateau navigue droit vers elle pendant $2$ minutes et son angle de dépression passe de $10^\circ$ à $18^\circ$. Trouve sa vitesse en m/min.`, (90 / tan(10) - 90 / tan(18)) / 2, "Distance ÷ 2."),
  n2(S`Les angles d'élévation du sommet d'une tour à partir de deux points distants de $30$ m, du même côté, sont de $40^\circ$ et $55^\circ$. Trouve la hauteur.`, walk(30, 40, 55), "Marcher vers la tour."),
  mc("Le schéma montre deux triangles rectangles qui partagent BD. Quel côté trouves-tu en premier?", "BD, à partir du triangle dont on connaît un côté et un angle", ["AC", "l'hypoténuse du deuxième triangle", "aucun"], "Le côté commun d'abord.", triD([[0, 0], [10 * cos(40), 10 * sin(40)], [10 * cos(40) + (10 * sin(40)) / tan(60), 0]], ["A", "B", "C"], { extra: [{ pts: [[10 * cos(40), 10 * sin(40)], [10 * cos(40), 0]], color: "red" }] })),
  n2(S`Dans ce schéma, $AB=10$, $\angle A=40^\circ$, $\angle C=60^\circ$. Trouve $BC$.`, (10 * sin(40)) / sin(60), "BC = BD / sin 60°."),
  ms(S`Choisis tous les énoncés VRAIS.`, ["un plus petit angle de dépression signifie un objet plus éloigné", "le côté commun doit être horizontal", "garder toute la précision évite les erreurs d'arrondi", "observateurs de part et d'autre : on additionne les distances"], [0, 2, 3], "Le côté commun peut être vertical ou oblique."),
  tf(S`Dans un problème « marcher vers », si $\alpha=\beta$, la distance parcourue est $0$.`, true, "Même position."),
  n2(S`Une personne de $1.7$ m se tient à $12$ m d'un arbre et voit son sommet sous un angle de $38^\circ$. Hauteur de l'arbre?`, 1.7 + 12 * tan(38), "Ajoute la hauteur des yeux."),
  n2(S`D'un ballon à $250$ m de hauteur, deux voitures situées de part et d'autre sont sous des angles de dépression de $38^\circ$ et $52^\circ$. Distance entre elles?`, 250 / tan(38) + 250 / tan(52), "Additionne."),
  n2(S`Un poteau est soutenu par deux câbles ancrés à $8$ m et à $15$ m de sa base, du même côté. Le câble le plus proche forme un angle de $60^\circ$ avec le sol. Trouve l'angle du câble le plus éloigné.`, atan((8 * tan(60)) / 15), "Même hauteur h = 8 tan 60°."),
  n2(S`D'un avion volant à $5000$ m, les angles de dépression de la rive proche et de la rive éloignée d'un lac sont de $40^\circ$ et $25^\circ$. Longueur du lac?`, 5000 / tan(25) - 5000 / tan(40), "Soustrais."),
  num(S`Deux triangles rectangles partagent une cathète de longueur $h$. Si les autres cathètes mesurent $h$ et $h\sqrt3$, entre la différence de leurs angles aigus à la base (en degrés).`, 15, "45° et 30°."),
  n2(S`Du haut d'un édifice de $45$ m, les angles de dépression du haut et de la base d'un édifice plus petit sont de $22^\circ$ et $41^\circ$. Trouve la hauteur du plus petit édifice.`, 45 - (45 / tan(41)) * tan(22), "45 − écart·tan 22°."),
  n2(S`Une tour et un édifice sont à $60$ m l'un de l'autre. Du toit de l'édifice ($20$ m), l'angle d'élévation du haut de la tour est de $38^\circ$ et l'angle de dépression de sa base est de $\tan^{-1}(20/60)$. Hauteur de la tour?`, 20 + 60 * tan(38), "20 + 60 tan 38°."),
];
