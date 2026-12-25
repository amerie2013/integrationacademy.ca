// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/bank/h5_5.mjs — modifier i18n/, pas ce fichier.
// 5.5 Solving Acute-Triangle Problems — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { n2, sin, cos, tan, asin, side, L, Ang, sasD, triD } from "./trig.mjs";
const S = String.raw;
const tri = (A, B, c, labels) => sasD(side(c, 180 - A - B, B), c, A, labels);

export const TOPIC = "5.5 Résoudre des problèmes de triangles acutangles";
export const Q = [
  n2(S`Deux stations de la Garde côtière distantes de $30$ km voient un navire sous des angles de $62^\circ$ et $71^\circ$ par rapport à la droite qui les relie. À quelle distance de cette droite est le navire?`, side(30, 47, 71) * sin(62), "Angle au navire 47°; loi des sinus puis triangle rectangle.", tri(62, 71, 30, ["S1", "S2", "navire"])),
  n2(S`Les côtés d'un champ triangulaire mesurent $210$ m, $250$ m et $230$ m. Un sentier droit va du coin entre les côtés de $210$ m et de $250$ m jusqu'au côté de $230$ m, qu'il rencontre à angle droit. Quelle est la longueur du sentier?`, (210 * 250 * sin(Ang(230, 210, 250))) / 230, "Angle entre 210 et 250 par CCC, aire = ½(210)(250) multiplié par son sinus, sentier = 2·aire/230."),
  n2(S`Une montgolfière est retenue par deux cordes de $64$ m et $72$ m, ancrées à $90$ m l'une de l'autre sur un sol plat (la montgolfière est entre les deux). Trouve sa hauteur.`, 64 * sin(Ang(72, 64, 90)), "Angle à l'ancrage de 64 m par CCC, puis hauteur = 64 sin(angle).", sasD(90, 64, Ang(72, 64, 90), ["ancre 1", "ancre 2", "montgolfière"])),
  n2(S`Un parc est un triangle $ABC$ avec $AB=180$ m, $\angle A=58^\circ$ et $\angle B=66^\circ$. Trouve son aire.`, 0.5 * 180 * side(180, 56, 66) * sin(58), "AC par la loi des sinus; aire ½·AB·AC·sin A."),
  n2(S`Une arpenteuse, les yeux à $1.6$ m du sol, vise le haut d'une statue sous un angle de $28^\circ$, s'en rapproche de $10$ m et la vise sous un angle de $41^\circ$. Quelle est la hauteur de la statue?`, 1.6 + 10 * sin(28) * sin(41) / sin(13), "Loi des sinus dans le triangle oblique (angle de 13° au sommet), puis ajoute la hauteur des yeux.", triD([[0, 0], [10, 0], [10 + 10 * sin(28) * cos(41) / sin(13), 10 * sin(28) * sin(41) / sin(13)]], ["", "", "haut"], { extra: [{ pts: [[10 + 10 * sin(28) * cos(41) / sin(13), 0], [10 + 10 * sin(28) * cos(41) / sin(13), 10 * sin(28) * sin(41) / sin(13)]], color: "gray" }] })),
  n2(S`Dans le $\triangle PQR$, $p=24$, $q=27$, $R=72^\circ$. Trouve $\angle P$.`, asin((24 * sin(72)) / L(24, 27, 72)), "Loi des cosinus pour r, puis loi des sinus."),
  n2(S`Un pentagone régulier a un côté de $10$ cm. Trouve la longueur d'une diagonale.`, L(10, 10, 108), "Angle intérieur 108°."),
  n2(S`Un cerf-volant (quadrilatère) a des côtés de $40$ cm, $40$ cm, $65$ cm, $65$ cm. L'angle entre les petits côtés est de $100^\circ$. Trouve la longueur de la diagonale transversale qui relie les coins latéraux.`, L(40, 40, 100), "CAC isocèle."),
  n2(S`Pour ce cerf-volant, trouve l'angle entre les deux côtés de $65$ cm.`, Ang(L(40, 40, 100), 65, 65), "CCC dans le triangle du bas."),
  mc("Dans un triangle, a = 12, b = 14, c = 15. Quel ordre est le plus sûr pour le résoudre?", "loi des cosinus pour C, loi des sinus pour A, somme des angles pour B", ["loi des sinus pour A d'abord", "somme des angles d'abord", "Pythagore"], "Le plus grand angle d'abord, par la loi des cosinus.", sasD(14, 15, Ang(12, 14, 15))),
  n2("Pour ce triangle (a = 12, b = 14, c = 15), trouve B.", Ang(14, 12, 15), "CCC ou somme des angles."),
  ms(S`Choisis tous les énoncés VRAIS pour les triangles acutangles.`, ["la loi des sinus donne un angle unique", "la loi des cosinus peut donner n'importe quel angle", "le plus grand angle mesure moins de 90°", "les angles peuvent être 50°, 60° et 80°"], [0, 1, 2], "50 + 60 + 80 ≠ 180."),
  tf(S`Un triangle de côtés $6$, $8$, $9$ est acutangle.`, true, "9² = 81 < 36 + 64."),
  n2(S`Deux phares sont à $14$ km l'un de l'autre. Un navire est à $9$ km de l'un et à $11$ km de l'autre. Trouve la distance du navire à la droite qui relie les phares.`, 9 * sin(Ang(11, 9, 14)), "Angle au phare de 9 km par CCC."),
  n2(S`Dans un triangle, $B=55^\circ$, $C=61^\circ$ et l'aire est de $50$ cm². Trouve $a$.`, Math.sqrt((2 * 50 * sin(64)) / (sin(55) * sin(61))), "Aire = a² sin B sin C/(2 sin A)."),
  n2(S`Un drone parcourt $1.2$ km selon un azimut de $040^\circ$, puis $0.9$ km selon un azimut de $110^\circ$. À quelle distance est-il du départ?`, L(1.2, 0.9, 110), "Angle intérieur 180 − 70 = 110°."),
  num(S`Les côtés d'un triangle mesurent $5$, $12$, $13$. Entre son plus grand angle.`, 90, "5² + 12² = 13² : rectangle, pas acutangle.", null, 0.01),
  n2(S`Un câble va du haut d'une tour de $30$ m à un piquet. Un autre câble de $38$ m part du haut et arrive $15$ m plus loin que le premier piquet. Trouve la longueur du premier câble.`, (() => { const d2 = Math.sqrt(38 * 38 - 900); return Math.sqrt(900 + (d2 - 15) ** 2); })(), "Piquet éloigné à √(38² − 30²) de la base; piquet proche 15 m plus près."),
  n2(S`Deux cyclistes partent à 1 h de l'après-midi sur des routes qui forment un angle de $57^\circ$, à $22$ km/h et $28$ km/h. Quand sont-ils à $40$ km l'un de l'autre? Entre le nombre d'heures écoulées après 1 h de l'après-midi.`, 40 / L(22, 28, 57), "La distance est proportionnelle au temps."),
  mc("Le schéma montre une ligne de base de 200 m et deux angles vers un arbre. Quelle stratégie donne la largeur de la rivière?", "la loi des sinus pour un côté oblique, puis un rapport sinus pour la largeur", ["la loi des cosinus seulement", "Pythagore seulement", "c'est impossible"], "Deux triangles : oblique, puis rectangle.", tri(64, 70, 200, ["A", "B", "T"])),
];
