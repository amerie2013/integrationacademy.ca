// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/bank/h5_1.mjs — modifier i18n/, pas ce fichier.
// 5.1 The Primary Trigonometric Ratios — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { n2, sin, cos, tan, asin, acos, atan, rightD, triD } from "./trig.mjs";
const S = String.raw;

export const TOPIC = "5.1 Les rapports trigonométriques de base";
export const Q = [
  n2(S`Un triangle isocèle a des côtés égaux de $14$ et une base de $10$. Trouve un angle à la base.`, acos(5 / 14), "La moitié de la base : cos = 5/14.", triD([[0, 0], [10, 0], [5, Math.sqrt(171)]], ["", "", ""], { extra: [{ pts: [[5, Math.sqrt(171)], [5, 0]], color: "red" }] })),
  n2(S`Un triangle isocèle a des angles à la base de $70^\circ$ et une base de $12$. Trouve sa hauteur.`, 6 * tan(70), "6 tan 70°."),
  n2(S`Une rampe doit s'élever de $1.2$ m avec un angle d'au plus $4.5^\circ$. Trouve la distance horizontale minimale.`, 1.2 / tan(4.5), "1.2 / tan 4.5°."),
  n2(S`Un mât de $12$ m projette une ombre de $7$ m. Trouve l'angle d'élévation du soleil.`, atan(12 / 7), "tan⁻¹(12/7).", rightD(7, 12, ["θ", "", ""], [[3.5, -0.8, "7"], [7.8, 6, "12"]])),
  n2(S`Un rectangle mesure $18$ cm sur $11$ cm. Trouve l'angle que forme la diagonale avec le plus grand côté.`, atan(11 / 18), "tan⁻¹(11/18)."),
  n2(S`La diagonale d'un rectangle mesure $25$ cm et forme un angle de $32^\circ$ avec la base. Trouve son aire.`, 25 * cos(32) * 25 * sin(32), "Base 25 cos 32°, hauteur 25 sin 32°."),
  n2(S`Un hexagone régulier a un côté de $6$. Trouve la distance du centre à un côté (apothème).`, 3 * tan(60), "Relie le centre au milieu d'un côté : un triangle rectangle avec un angle de 60° au sommet de l'hexagone et un demi-côté de 3, donc l'apothème est 3 tan 60°."),
  n2(S`Du haut d'une falaise de $60$ m, l'angle de dépression d'un bateau passe de $15^\circ$ à $25^\circ$ pendant qu'il navigue vers la falaise. Quelle distance a-t-il parcourue?`, 60 / tan(15) - 60 / tan(25), "Différence des distances.", triD([[0, 60], [0, 0], [60 / tan(15), 0]], [], { open: true, extra: [{ pts: [[0, 60], [60 / tan(25), 0]], color: "violet" }, { pts: [[0, 60], [60 / tan(15), 0]], color: "violet" }] })),
  n2(S`Un avion monte selon un angle de $12^\circ$. Quelle distance doit-il parcourir (le long de sa trajectoire) pour gagner $1000$ m d'altitude?`, 1000 / sin(12), "1000 / sin 12°."),
  n2(S`Une échelle de $3$ m doit atteindre au moins $2.8$ m sur un mur. Trouve le plus petit angle avec le sol.`, asin(2.8 / 3), "sin⁻¹(2.8/3)."),
  ms(S`Choisis toutes les expressions égales à $\cos35^\circ$.`, [S`$\sin55^\circ$`, S`$\frac{\text{adj}}{\text{hyp}}$ pour $35^\circ$`, S`$\frac1{\sin35^\circ}$`, S`$\frac{\sin35^\circ}{\tan35^\circ}$`], [0, 1, 3], "Cofonctions et tan = sin/cos."),
  tf(S`Pour tout angle aigu, $\sin^2\theta+\cos^2\theta=1$.`, true, "(opp² + adj²)/hyp² = 1."),
  mc("Le schéma montre une tour et deux angles d'élévation, à partir du même point, du haut et du bas d'un drapeau placé au sommet. Quelle expression donne la hauteur du drapeau si la distance est de 40 m?", S`$40\tan38^\circ-40\tan30^\circ$`, [S`$40\tan8^\circ$`, S`$40(\tan38^\circ+\tan30^\circ)$`, S`$\frac{40}{\tan38^\circ}$`], "Différence de deux hauteurs.", triD([[0, 0], [40, 0], [40, 40 * tan(38)]], ["", "", ""], { extra: [{ pts: [[0, 0], [40, 40 * tan(30)]], color: "violet" }] })),
  n2(S`Pour cette tour (distance $40$ m, angles $38^\circ$ et $30^\circ$), trouve la hauteur du drapeau.`, 40 * tan(38) - 40 * tan(30), "Différence."),
  n2(S`Un cône a une apothème de $13$ cm et un rayon de $5$ cm. Trouve l'angle entre l'apothème et la base.`, acos(5 / 13), "cos⁻¹(5/13)."),
  n2(S`On monte à une cabane dans un arbre par une échelle de corde de $5$ m qui forme un angle de $58^\circ$ avec le sol. Un enfant y grimpe sur $3$ m. À quelle hauteur est l'enfant?`, 3 * sin(58), "3 sin 58°."),
  num(S`Si $\sin\theta=\frac{8}{17}$, entre $\tan\theta$ (forme décimale).`, 8 / 15, "Adjacent = 15.", null, 0.001),
  num(S`Si $\cos\theta=0.6$ pour un angle aigu, entre $\tan\theta$ (forme décimale).`, 4 / 3, "Côtés 3-4-5.", null, 0.001),
  n2(S`Une rampe de $2.5$ m s'élève de $0.35$ m. Trouve son angle.`, asin(0.35 / 2.5), "sin⁻¹(0.14)."),
  n2(S`Deux observateurs à $100$ m l'un de l'autre, du même côté d'un ballon, le voient sous des angles de $50^\circ$ (proche) et $30^\circ$ (éloigné). Trouve la hauteur du ballon.`, 100 / (1 / tan(30) - 1 / tan(50)), "Deux équations; soustrais."),
];
