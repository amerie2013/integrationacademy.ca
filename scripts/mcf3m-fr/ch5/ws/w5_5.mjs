// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/ws/w5_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 5.5 — Solving Acute-Triangle Problems (teacher edition). Numbers computed in code.
import { svgT } from "../../ws/figT.mjs";
import { sasD, triD, rightD, sin, cos, tan, acos, asin, atan } from "../../figs.mjs";
const S = String.raw;
const f = (v) => v.toFixed(2);
const L = (b, c, A) => Math.sqrt(b * b + c * c - 2 * b * c * cos(A));
const Ang = (a, b, c) => acos((b * b + c * c - a * a) / (2 * b * c));
const side = (k, ak, ax) => (k * sin(ax)) / sin(ak);
const CAC = (b, c, A, labels = ["A", "B", "C"]) => svgT(sasD(b, c, A, labels), 5.4);

const EXAMPLES = [
  { title: "Choisir : triangle rectangle", q: S`Un hauban forme un angle de $62^\circ$ avec le sol et est ancré à $9$ m de la base du poteau. À quelle hauteur est-il fixé au poteau?`,
    fig: svgT(rightD(9, 9 * tan(62), ["62°", "", ""], [[4.5, -1, "9 m"]]), 5),
    steps: [S`Angle droit au poteau : $\tan62^\circ=\frac h9$.`, S`$h\approx${f(9 * tan(62))}$ m.`], ans: S`$\approx${f(9 * tan(62))}$ m` },
  { title: "Choisir : loi des sinus", q: S`$A=58^\circ$, $B=67^\circ$, $c=30$. Trouve $a$.`, fig: CAC(side(30, 55, 67), 30, 58),
    steps: [S`Deux angles et un côté : loi des sinus. $C=55^\circ$.`, S`$a=\frac{30\sin58^\circ}{\sin55^\circ}\approx${f(side(30, 55, 58))}$.`], ans: S`$\approx${f(side(30, 55, 58))}$` },
  { title: "Choisir : loi des cosinus", q: S`Côtés $13$ et $17$ avec l'angle compris $49^\circ$. Trouve le troisième côté.`, fig: CAC(13, 17, 49),
    steps: [S`CAC : loi des cosinus.`, S`$\approx${f(L(13, 17, 49))}$.`], ans: S`$\approx${f(L(13, 17, 49))}$` },
  { title: "Aire (CAC)", q: S`Trouve l'aire d'un triangle de côtés $16$ et $21$ et d'angle compris $57^\circ$.`, fig: CAC(16, 21, 57),
    steps: [S`$\tfrac12(16)(21)\sin57^\circ\approx${f(168 * sin(57))}$.`], ans: S`$\approx${f(168 * sin(57))}$` },
  { title: "Aire (CCC)", q: S`Trouve l'aire d'un triangle de côtés $11$, $14$, $17$.`, fig: CAC(11, 14, Ang(17, 11, 14)),
    steps: [S`Angle opposé à $17$ : $\approx${f(Ang(17, 11, 14))}^\circ$.`, S`Aire $\tfrac12(11)(14)\sin(\cdot)\approx${f(77 * sin(Ang(17, 11, 14)))}$.`], ans: S`$\approx${f(77 * sin(Ang(17, 11, 14)))}$` },
  { title: "La charpente d'un toit", q: S`Des chevrons de $7$ m et $6$ m se rencontrent au faîte au-dessus d'une portée de $9$ m. Trouve l'angle au faîte.`, fig: CAC(7, 9, Ang(6, 7, 9), ["", "", "faîte"]),
    steps: [S`CCC; faîte opposé à la portée : $\cos P=\frac{49+36-81}{84}$.`, S`$P\approx${f(Ang(9, 7, 6))}^\circ$.`], ans: S`$\approx${f(Ang(9, 7, 6))}^\circ$` },
  { title: "Une hauteur par la loi des sinus", q: S`Des observateurs distants de $120$ m, de part et d'autre d'une tour, voient son sommet sous des angles de $48^\circ$ et $63^\circ$. Trouve la hauteur.`, fig: CAC(side(120, 69, 63), 120, 48, ["A", "B", "T"]),
    steps: [S`Angle au sommet $69^\circ$; $AT=\frac{120\sin63^\circ}{\sin69^\circ}\approx${f(side(120, 69, 63))}$.`, S`Hauteur $=AT\sin48^\circ\approx${f(side(120, 69, 63) * sin(48))}$ m.`], ans: S`$\approx${f(side(120, 69, 63) * sin(48))}$ m` },
  { title: "Navigation", q: S`Un bateau est à $8$ km de la bouée $P$ et à $10$ km de la bouée $Q$; les bouées sont à $11$ km l'une de l'autre. Trouve l'angle au bateau.`, fig: CAC(8, 10, Ang(11, 8, 10), ["bateau", "Q", "P"]),
    steps: [S`CCC: $\cos B=\frac{64+100-121}{160}$.`, S`$B\approx${f(Ang(11, 8, 10))}^\circ$.`], ans: S`$\approx${f(Ang(11, 8, 10))}^\circ$` },
  { title: "Deux étapes", q: S`Dans le $\triangle ABC$, $b=10$, $c=13$, $A=62^\circ$. Trouve $a$, puis $C$.`, fig: CAC(10, 13, 62),
    steps: [S`$a\approx${f(L(10, 13, 62))}$.`, S`$\sin C=\frac{13\sin62^\circ}{a}\Rightarrow C\approx${f(asin((13 * sin(62)) / L(10, 13, 62)))}^\circ$ (aigu, vérification : $B\approx${f(118 - asin((13 * sin(62)) / L(10, 13, 62)))}^\circ$).`], ans: S`$a\approx${f(L(10, 13, 62))}$, $C\approx${f(asin((13 * sin(62)) / L(10, 13, 62)))}^\circ$` },
];

const PROBLEMS = [
  { level: 1, q: S`Quelle loi : deux angles et un côté?`, ans: S`la loi des sinus` },
  { level: 1, q: S`Quelle loi : trois côtés, trouver un angle?`, ans: S`la loi des cosinus` },
  { level: 1, q: S`Aire d'un triangle de côtés $10$, $12$ et d'angle compris $45^\circ$.`, ans: S`$\approx${f(60 * sin(45))}$` },
  { level: 2, q: S`$A=64^\circ$, $C=71^\circ$, $b=18$. Trouve $a$.`, ans: S`$\approx${f(side(18, 45, 64))}$` },
  { level: 2, q: S`Côtés $14$, $16$, $20$ : trouve le plus grand angle.`, ans: S`$\approx${f(Ang(20, 14, 16))}^\circ$` },
  { level: 2, q: S`Deux côtés $9$ et $12$ avec l'angle compris $76^\circ$ : trouve le troisième côté et l'aire.`, ans: S`$\approx${f(L(9, 12, 76))}$; $\approx${f(54 * sin(76))}$` },
  { level: 2, q: S`Une échelle de $7$ m atteint $6.3$ m sur un mur. Trouve son angle avec le sol.`, ans: S`$\approx${f(asin(0.9))}^\circ$` },
  { level: 2, q: S`Des observateurs distants de $200$ m voient un ballon sous des angles de $55^\circ$ et $65^\circ$ (de part et d'autre). Trouve sa hauteur.`, ans: S`$\approx${f(side(200, 60, 65) * sin(55))}$ m` },
  { level: 3, space: 5, q: S`Les côtés d'un champ triangulaire mesurent $120$, $150$, $170$ m. Trouve son aire.`, ans: S`$\approx${f(0.5 * 120 * 150 * sin(Ang(170, 120, 150)))}$ m$^2$` },
  { level: 3, space: 5, q: S`À partir de $A$, $AB=500$ m et $AC=650$ m, $\angle A=58^\circ$. Trouve $BC$ et $\angle B$.`, ans: S`$BC\approx${f(L(500, 650, 58))}$; $B\approx${f(asin((650 * sin(58)) / L(500, 650, 58)))}^\circ$` },
  { level: 3, space: 5, q: S`Les côtés d'une voile triangulaire mesurent $4$ m, $5$ m et $6$ m. Trouve tous ses angles.`, ans: S`$${f(Ang(4, 5, 6))}^\circ$, $${f(Ang(5, 4, 6))}^\circ$, $${f(Ang(6, 4, 5))}^\circ$` },
  { level: 3, space: 5, q: S`Explique comment choisir entre la loi des sinus et la loi des cosinus, avec un exemple de chacune.`, ans: S`paire connue $\to$ sinus; CAC/CCC $\to$ cosinus` },
  { level: 3, space: 5, q: S`Deux tours de radio sont à $15$ km l'une de l'autre; une voiture est à $9$ km de l'une et à $12$ km de l'autre. Trouve l'angle à la voiture.`, ans: S`$90^\circ$ (un triangle rectangle 9-12-15)` },
];

export const WS = {
  code: "5.5",
  title: "Résoudre des problèmes de triangles acutangles",
  bigideas: S`Choisir l'outil est l'étape clé : les triangles rectangles utilisent SOH CAH TOA; une paire complète côté--angle opposé utilise la loi des sinus; CAC et CCC utilisent la loi des cosinus. Les problèmes à plusieurs étapes les enchaînent, et l'aire de tout triangle est $\tfrac12ab\sin C$, parce que la hauteur relative à $a$ est $b\sin C$.`,
  goals: ["Choisir une méthode d'après les données.", "Résoudre des problèmes à plusieurs étapes.", "Trouver des aires avec $\\tfrac12ab\\sin C$.", "Modéliser des situations de construction, de navigation et d'arpentage."],
  curriculum: "C1.4, C1.5",
  vocab: [["Tableau de décision", "données $\\to$ méthode"], ["Formule de l'aire", "$\\tfrac12ab\\sin C$"], ["Plusieurs étapes", "un résultat sert à l'étape suivante"], ["Ferme de toit", "charpente triangulaire"]],
  hook: S`Donnez trois problèmes de triangles sur des cartes. Pour chacun, il faut choisir la méthode avant de calculer quoi que ce soit.`,
  concepts: [
    ["1. Tableau de décision", S`\begin{center}\begin{tabular}{@{}ll@{}}triangle rectangle & SOH CAH TOA\\ AAC/ACA/CCA & loi des sinus\\ CAC/CCC & loi des cosinus\\ aire (CAC) & $\tfrac12ab\sin C$\end{tabular}\end{center}`],
    ["2. Aire", S`La hauteur relative au côté $a$ est $b\sin C$, donc l'aire $=\tfrac12ab\sin C$.
${CAC(9, 12, 64)}`],
  ],
  tips: ["Exigez toujours un schéma annoté.", "Gardez toute la précision.", "Vérifiez la somme des angles et l'ordre des côtés."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
