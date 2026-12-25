// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/ws/w5_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 5.3 — The Sine Law (teacher edition). Numbers computed in code.
import { svgT } from "../../ws/figT.mjs";
import { triD, sin, cos, asin } from "../../figs.mjs";
const S = String.raw;
const f = (v) => v.toFixed(2);
/** triangle with angles A, B at the ends of AB = c */
const ABc = (A, B, c, labels = ["A", "B", "C"]) => { const C = 180 - A - B; const b = (c * sin(B)) / sin(C); return svgT(triD([[0, 0], [c, 0], [b * cos(A), b * sin(A)]], labels), 5.4); };
const side = (known, angK, angX) => (known * sin(angX)) / sin(angK);

const EXAMPLES = [
  { title: "Vérifier la loi", q: S`Dans un triangle, $A=45^\circ$, $B=75^\circ$, $C=60^\circ$, $a=10$. Trouve $b$ et $c$ et montre que les trois rapports sont égaux.`,
    fig: ABc(45, 75, side(10, 45, 60)),
    steps: [S`$\frac a{\sin A}=\frac{10}{\sin45^\circ}\approx${f(10 / sin(45))}$.`, S`$b\approx${f(side(10, 45, 75))}$, $c\approx${f(side(10, 45, 60))}$.`, S`$\frac b{\sin75^\circ}\approx\frac c{\sin60^\circ}\approx${f(10 / sin(45))}$ \checkmark`],
    ans: S`$b\approx${f(side(10, 45, 75))}$, $c\approx${f(side(10, 45, 60))}$` },
  { title: "AAC", q: S`$A=38^\circ$, $B=79^\circ$, $a=16$. Trouve $b$.`,
    fig: ABc(38, 79, side(16, 38, 63)),
    steps: [S`$\frac b{\sin79^\circ}=\frac{16}{\sin38^\circ}$.`, S`$b\approx${f(side(16, 38, 79))}$.`],
    ans: S`$\approx${f(side(16, 38, 79))}$` },
  { title: "ACA", q: S`$A=52^\circ$, $C=64^\circ$, $b=20$. Trouve $a$ et $c$.`,
    fig: ABc(52, 64, side(20, 64, 64)),
    steps: [S`$B=180-52-64=64^\circ$.`, S`$a=\frac{20\sin52^\circ}{\sin64^\circ}\approx${f(side(20, 64, 52))}$; $c=20$ (isocèle).`],
    ans: S`$a\approx${f(side(20, 64, 52))}$, $c=20$` },
  { title: "Trouver un angle", q: S`$a=13$, $b=10$, $A=70^\circ$ (triangle acutangle). Trouve $B$ et $C$.`,
    fig: ABc(70, asin((10 * sin(70)) / 13), side(13, 70, 180 - 70 - asin((10 * sin(70)) / 13))),
    steps: [S`$\sin B=\frac{10\sin70^\circ}{13}\approx${f((10 * sin(70)) / 13)}$.`, S`$B\approx${f(asin((10 * sin(70)) / 13))}^\circ$; $C\approx${f(110 - asin((10 * sin(70)) / 13))}^\circ$.`],
    ans: S`$B\approx${f(asin((10 * sin(70)) / 13))}^\circ$, $C\approx${f(110 - asin((10 * sin(70)) / 13))}^\circ$` },
  { title: "Arpentage", q: S`Ligne de base de $AB=180$ m; on vise une tour $T$ sous des angles $\angle A=66^\circ$, $\angle B=58^\circ$. Trouve $AT$.`,
    fig: ABc(66, 58, 180, ["A", "B", "T"]),
    steps: [S`$\angle T=56^\circ$.`, S`$AT=\frac{180\sin58^\circ}{\sin56^\circ}\approx${f(side(180, 56, 58))}$ m.`],
    ans: S`$\approx${f(side(180, 56, 58))}$ m` },
  { title: "Distance à travers un canyon", q: S`Les points $A$, $B$ sont à $90$ m l'un de l'autre sur un bord; $C$ est sur l'autre bord, avec $\angle A=72^\circ$, $\angle B=61^\circ$. Trouve $BC$ et la largeur du canyon (distance de $C$ à la droite $AB$).`,
    fig: ABc(72, 61, 90),
    steps: [S`$\angle C=47^\circ$; $BC=\frac{90\sin72^\circ}{\sin47^\circ}\approx${f(side(90, 47, 72))}$.`, S`Largeur $=BC\sin61^\circ\approx${f(side(90, 47, 72) * sin(61))}$ m.`],
    ans: S`$BC\approx${f(side(90, 47, 72))}$; largeur $\approx${f(side(90, 47, 72) * sin(61))}$ m` },
  { title: "Navigation", q: S`Deux stations radar distantes de $25$ km détectent un avion sous des angles de $54^\circ$ et $68^\circ$ par rapport à la droite qui les relie. Trouve la distance de l'avion à chaque station.`,
    fig: ABc(54, 68, 25, ["R1", "R2", "avion"]),
    steps: [S`Angle à l'avion $58^\circ$.`, S`De R1 : $\frac{25\sin68^\circ}{\sin58^\circ}\approx${f(side(25, 58, 68))}$; de R2 : $\frac{25\sin54^\circ}{\sin58^\circ}\approx${f(side(25, 58, 54))}$ km.`],
    ans: S`$\approx${f(side(25, 58, 68))}$ et $${f(side(25, 58, 54))}$ km` },
  { title: "Vérifier un triangle isocèle", q: S`$A=B=65^\circ$ et $c=8$. Trouve $a$.`,
    fig: ABc(65, 65, 8),
    steps: [S`$C=50^\circ$.`, S`$a=\frac{8\sin65^\circ}{\sin50^\circ}\approx${f(side(8, 50, 65))}$; $b=a$.`],
    ans: S`$\approx${f(side(8, 50, 65))}$` },
  { title: "Périmètre", q: S`$A=48^\circ$, $B=72^\circ$, $c=11$. Trouve le périmètre.`,
    fig: ABc(48, 72, 11),
    steps: [S`$C=60^\circ$; $a\approx${f(side(11, 60, 48))}$, $b\approx${f(side(11, 60, 72))}$.`, S`Périmètre $\approx${f(11 + side(11, 60, 48) + side(11, 60, 72))}$.`],
    ans: S`$\approx${f(11 + side(11, 60, 48) + side(11, 60, 72))}$` },
];

const PROBLEMS = [
  { level: 1, q: S`$A=50^\circ$, $B=60^\circ$, $a=9$. Trouve $b$.`, ans: S`$\approx${f(side(9, 50, 60))}$` },
  { level: 1, q: S`$B=44^\circ$, $C=81^\circ$, $b=15$. Trouve $c$.`, ans: S`$\approx${f(side(15, 44, 81))}$` },
  { level: 1, q: S`$a=12$, $b=9$, $A=75^\circ$. Trouve $B$.`, ans: S`$\approx${f(asin((9 * sin(75)) / 12))}^\circ$` },
  { level: 2, q: S`$A=63^\circ$, $C=58^\circ$, $b=22$. Trouve $a$.`, ans: S`$\approx${f(side(22, 59, 63))}$` },
  { level: 2, q: S`$a=14$, $c=12$, $A=66^\circ$. Trouve $C$ et $B$.`, ans: S`$C\approx${f(asin((12 * sin(66)) / 14))}^\circ$; $B\approx${f(114 - asin((12 * sin(66)) / 14))}^\circ$` },
  { level: 2, q: S`Ligne de base de $300$ m, angles de $55^\circ$ et $70^\circ$. Trouve la distance de l'extrémité de $55^\circ$ à l'objet.`, ans: S`$\approx${f(side(300, 55, 70))}$ m` },
  { level: 2, q: S`Vérifie la loi des sinus pour un triangle avec $A=40^\circ$, $B=60^\circ$, $a=6$ en trouvant tous les rapports.`, ans: S`tous $\approx${f(6 / sin(40))}$` },
  { level: 2, q: S`$A=72^\circ$, $B=48^\circ$, $c=18$. Trouve $a$.`, ans: S`$\approx${f(side(18, 60, 72))}$` },
  { level: 3, space: 5, q: S`Deux stations distantes de $40$ km voient un navire sous des angles de $62^\circ$ et $70^\circ$ par rapport à la côte. Trouve la distance du navire à la côte.`, ans: S`$\approx${f(side(40, 48, 70) * sin(62))}$ km` },
  { level: 3, space: 5, q: S`Résous le triangle acutangle avec $a=11$, $b=13$, $B=72^\circ$.`, ans: S`$A\approx${f(asin((11 * sin(72)) / 13))}^\circ$, $C\approx${f(108 - asin((11 * sin(72)) / 13))}^\circ$, $c\approx${f(side(13, 72, 108 - asin((11 * sin(72)) / 13)))}$` },
  { level: 3, space: 5, q: S`Établis la loi des sinus en traçant la hauteur issue de $C$ dans le $\triangle ABC$.`, ans: S`$h=b\sin A=a\sin B$` },
  { level: 3, space: 5, q: S`Des points $A$ et $B$, distants de $50$ m, on voit un ballon sous des angles de $\angle A=58^\circ$, $\angle B=64^\circ$ (de part et d'autre). Trouve sa hauteur.`, ans: S`$\approx${f(side(50, 58, 64) * sin(58))}$ m` },
  { level: 3, space: 5, q: S`Explique pourquoi on ne peut pas utiliser directement la loi des sinus lorsqu'on connaît trois côtés.`, ans: S`aucune paire côté--angle complète` },
];

export const WS = {
  code: "5.3",
  title: "La loi des sinus",
  bigideas: S`Dans tout triangle, $\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}$ : chaque côté divisé par le sinus de son angle opposé donne le même nombre. La loi découle d'une hauteur $h=b\sin A=a\sin B$. Elle donne un côté lorsqu'on connaît deux angles et un côté, et un angle dans un triangle acutangle lorsqu'on connaît deux côtés et un angle opposé.`,
  goals: ["Vérifier et expliquer la loi des sinus.", "Trouver des côtés (AAC/ACA).", "Trouver des angles (CCA, acutangle).", "Résoudre des problèmes d'arpentage et de navigation."],
  curriculum: "C1.3, C1.4, C1.5",
  vocab: [["Paire opposée", "côté $a$ avec l'angle $A$"], ["AAC / ACA", "deux angles et un côté"], ["Triangle acutangle", "tous les angles $<90^\\circ$"], ["Ligne de base", "ligne mesurée pour la visée"]],
  hook: S`Dessine un triangle quelconque, mesure ses côtés et ses angles, et calcule $\frac a{\sin A}$, $\frac b{\sin B}$, $\frac c{\sin C}$. Compare avec un ou une camarade.`,
  concepts: [
    ["1. Démonstration", S`Hauteur issue de $C$ : $h=b\sin A$ et $h=a\sin B$, donc $\frac a{\sin A}=\frac b{\sin B}$.
${svgT(triD([[0, 0], [10, 0], [3.6, 6]], ["A", "B", "C"], { extra: [{ pts: [[3.6, 6], [3.6, 0]], color: "red" }] }), 5)}`],
    ["2. Utilisation", S`Il faut une paire complète. Côtés : $x=\frac{a\sin X}{\sin A}$. Angles : $\sin X=\frac{x\sin A}a$. Trouve d'abord le troisième angle lorsque deux angles sont connus.`],
  ],
  tips: ["Faites associer les côtés aux angles opposés.", "Vérifiez : le plus grand côté fait face au plus grand angle.", "CAC/CCC demandent la loi des cosinus."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
