// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/ws/w5_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 5.2 — Problems with Two Right Triangles (teacher edition). Numbers computed in code.
import { svgT } from "../../ws/figT.mjs";
import { triD, sin, cos, tan, atan } from "../../figs.mjs";
const S = String.raw;
const f = (v) => v.toFixed(2);
const T = (pts, marks, extra) => svgT(triD(pts, [], { open: true, marks, extra }), 5.6);
const walk = (d, a1, a2) => d / (1 / tan(a1) - 1 / tan(a2));

const EXAMPLES = [
  { title: "Même côté (dépression)", q: S`D'une falaise de $70$ m, les angles de dépression de deux bouées alignées sont de $48^\circ$ et $26^\circ$. À quelle distance sont-elles l'une de l'autre?`,
    fig: T([[0, 70], [0, 0], [70 / tan(26), 0]], [[-12, 35, "70"]], [{ pts: [[0, 70], [70 / tan(48), 0]], color: "violet" }, { pts: [[0, 70], [70 / tan(26), 0]], color: "violet" }]),
    steps: [S`Proche : $\frac{70}{\tan48^\circ}\approx${f(70 / tan(48))}$; éloignée : $\frac{70}{\tan26^\circ}\approx${f(70 / tan(26))}$.`, S`Même côté, donc soustrais : $\approx${f(70 / tan(26) - 70 / tan(48))}$ m.`],
    ans: S`$\approx${f(70 / tan(26) - 70 / tan(48))}$ m` },
  { title: "Côtés opposés", q: S`On voit une tour de $90$ m à partir de deux points situés de part et d'autre, sous des angles de $35^\circ$ et $50^\circ$. Quelle est la distance entre les points?`,
    fig: T([[-90 / tan(35), 0], [0, 0], [90 / tan(50), 0]], [[6, 45, "90"]], [{ pts: [[0, 0], [0, 90]], color: "red" }, { pts: [[-90 / tan(35), 0], [0, 90], [90 / tan(50), 0]], color: "violet" }]),
    steps: [S`$\frac{90}{\tan35^\circ}\approx${f(90 / tan(35))}$ et $\frac{90}{\tan50^\circ}\approx${f(90 / tan(50))}$.`, S`Additionne : $\approx${f(90 / tan(35) + 90 / tan(50))}$ m.`],
    ans: S`$\approx${f(90 / tan(35) + 90 / tan(50))}$ m` },
  { title: "Deux édifices", q: S`Du haut d'un édifice de $24$ m, l'angle de dépression de la base d'un édifice plus haut est de $40^\circ$ et l'angle d'élévation de son sommet est de $32^\circ$. Trouve la hauteur de l'édifice le plus haut.`,
    fig: T([[0, 0], [0, 24], [24 / tan(40), 24 + (24 / tan(40)) * tan(32)], [24 / tan(40), 0]], [], [{ pts: [[0, 24], [24 / tan(40), 24]], color: "gray" }]),
    steps: [S`Écart $d=\frac{24}{\tan40^\circ}\approx${f(24 / tan(40))}$ m.`, S`Partie au-dessus du niveau des yeux $d\tan32^\circ\approx${f((24 / tan(40)) * tan(32))}$ m.`, S`Total $\approx${f(24 + (24 / tan(40)) * tan(32))}$ m.`],
    ans: S`$\approx${f(24 + (24 / tan(40)) * tan(32))}$ m` },
  { title: "Marcher vers un objet", q: S`L'angle d'élévation du sommet d'une colline passe de $20^\circ$ à $34^\circ$ après s'en être rapproché de $150$ m. Trouve la hauteur de la colline.`,
    fig: T([[-walk(150, 20, 34) / tan(20), 0], [0, 0], [0, walk(150, 20, 34)]], [], [{ pts: [[-walk(150, 20, 34) / tan(34), 0], [0, walk(150, 20, 34)]], color: "violet" }]),
    steps: [S`$x=\frac h{\tan34^\circ}$, $x+150=\frac h{\tan20^\circ}$.`, S`$150=h\left(\frac1{\tan20^\circ}-\frac1{\tan34^\circ}\right)\Rightarrow h\approx${f(walk(150, 20, 34))}$ m.`],
    ans: S`$\approx${f(walk(150, 20, 34))}$ m` },
  { title: "Une cathète commune", q: S`$\triangle ABD$ et $\triangle CBD$ sont rectangles en $D$, avec $BD$ en commun. $AB=12$, $\angle A=40^\circ$, $\angle C=65^\circ$. Trouve $AC$.`,
    fig: svgT(triD([[0, 0], [12 * cos(40), 12 * sin(40)], [12 * cos(40) + (12 * sin(40)) / tan(65), 0]], ["A", "B", "C"], { extra: [{ pts: [[12 * cos(40), 12 * sin(40)], [12 * cos(40), 0]], color: "red" }] }), 5.6),
    steps: [S`$BD=12\sin40^\circ\approx${f(12 * sin(40))}$; $AD=12\cos40^\circ\approx${f(12 * cos(40))}$.`, S`$DC=\frac{BD}{\tan65^\circ}\approx${f((12 * sin(40)) / tan(65))}$.`, S`$AC\approx${f(12 * cos(40) + (12 * sin(40)) / tan(65))}$.`],
    ans: S`$\approx${f(12 * cos(40) + (12 * sin(40)) / tan(65))}$` },
  { title: "Haut et bas d'un panneau", q: S`À $35$ m de distance, l'angle d'élévation du haut d'un panneau publicitaire est de $28^\circ$ et celui du bas est de $12^\circ$. Trouve sa hauteur.`,
    fig: T([[0, 0], [35, 0], [35, 35 * tan(28)]], [], [{ pts: [[0, 0], [35, 35 * tan(12)]], color: "violet" }, { pts: [[0, 0], [35, 35 * tan(28)]], color: "violet" }]),
    steps: [S`Haut $35\tan28^\circ\approx${f(35 * tan(28))}$; bas $35\tan12^\circ\approx${f(35 * tan(12))}$.`, S`Hauteur $\approx${f(35 * tan(28) - 35 * tan(12))}$ m.`],
    ans: S`$\approx${f(35 * tan(28) - 35 * tan(12))}$ m` },
  { title: "Un hélicoptère entre deux points", q: S`Un hélicoptère est directement au-dessus d'une route entre les villes $A$ et $B$, distantes de $6$ km. Les angles de dépression de $A$ et $B$ sont de $25^\circ$ et $40^\circ$. Trouve sa hauteur.`,
    fig: T([[0, 0], [6, 0]], [[0, -0.4, "A"], [6, -0.4, "B"]], [{ pts: [[0, 0], [6 / (1 + tan(25) / tan(40)), 6 * tan(25) / (1 + tan(25) / tan(40))], [6, 0]], color: "violet" }]),
    steps: [S`$x\tan25^\circ=(6-x)\tan40^\circ=h$.`, S`$x=\frac{6\tan40^\circ}{\tan25^\circ+\tan40^\circ}\approx${f((6 * tan(40)) / (tan(25) + tan(40)))}$.`, S`$h\approx${f(((6 * tan(40)) / (tan(25) + tan(40))) * tan(25))}$ km.`],
    ans: S`$\approx${f(((6 * tan(40)) / (tan(25) + tan(40))) * tan(25))}$ km` },
  { title: "Deux échelles", q: S`Deux échelles sont appuyées contre le même mur à partir du même point au sol : l'une à $60^\circ$ atteint $5.2$ m, l'autre est à $45^\circ$. De combien la deuxième arrive-t-elle plus bas?`,
    fig: T([[5.2 / tan(60), 0], [0, 0], [0, 5.2]], [], [{ pts: [[5.2 / tan(60), 0], [0, 5.2 / tan(60)]], color: "violet" }]),
    steps: [S`Distance du mur $\frac{5.2}{\tan60^\circ}\approx${f(5.2 / tan(60))}$ m.`, S`Deuxième hauteur $\approx${f(5.2 / tan(60))}\tan45^\circ=${f(5.2 / tan(60))}$ m.`, S`Différence $\approx${f(5.2 - 5.2 / tan(60))}$ m.`],
    ans: S`$\approx${f(5.2 - 5.2 / tan(60))}$ m` },
  { title: "Cerf-volant et observateurs", q: S`Un cerf-volant est à $45$ m de hauteur. Deux observateurs alignés du même côté le voient sous des angles de $55^\circ$ et $30^\circ$. Quelle est la distance entre eux?`,
    fig: T([[0, 45], [0, 0], [45 / tan(30), 0]], [], [{ pts: [[0, 45], [45 / tan(55), 0]], color: "violet" }, { pts: [[0, 45], [45 / tan(30), 0]], color: "violet" }]),
    steps: [S`$\frac{45}{\tan30^\circ}-\frac{45}{\tan55^\circ}\approx${f(45 / tan(30))}-${f(45 / tan(55))}$.`, S`$\approx${f(45 / tan(30) - 45 / tan(55))}$ m.`],
    ans: S`$\approx${f(45 / tan(30) - 45 / tan(55))}$ m` },
];

const PROBLEMS = [
  { level: 1, q: S`Du haut d'une tour de $50$ m, l'angle de dépression d'une voiture est de $30^\circ$. À quelle distance de la base est-elle?`, ans: S`$\approx${f(50 / tan(30))}$ m` },
  { level: 1, q: S`Falaise de $100$ m : bateaux sous des angles de dépression de $45^\circ$ et $30^\circ$, même côté. Distance entre eux?`, ans: S`$\approx${f(100 / tan(30) - 100)}$ m` },
  { level: 1, q: S`On voit un poteau de $60$ m de part et d'autre sous des angles de $40^\circ$ et $55^\circ$. Distance entre les observateurs?`, ans: S`$\approx${f(60 / tan(40) + 60 / tan(55))}$ m` },
  { level: 2, q: S`En se rapprochant de $50$ m, l'angle d'élévation du haut d'une tour passe de $25^\circ$ à $40^\circ$. Trouve la hauteur.`, ans: S`$\approx${f(walk(50, 25, 40))}$ m` },
  { level: 2, q: S`Du haut d'un édifice de $30$ m, l'angle de dépression de la base d'un édifice plus haut est de $35^\circ$ et l'angle d'élévation de son sommet est de $20^\circ$. Quelle est sa hauteur?`, ans: S`$\approx${f(30 + (30 / tan(35)) * tan(20))}$ m` },
  { level: 2, q: S`Un mât de $15$ m est placé sur un édifice. À $60$ m de distance, l'angle d'élévation du haut du mât est de $40^\circ$. Trouve la hauteur de l'édifice.`, ans: S`$\approx${f(60 * tan(40) - 15)}$ m` },
  { level: 2, q: S`$AB=20$, $\angle A=35^\circ$, $BD\perp AC$, $\angle C=55^\circ$. Trouve $AC$.`, ans: S`$\approx${f(20 * cos(35) + (20 * sin(35)) / tan(55))}$` },
  { level: 2, q: S`D'un avion à $2000$ m d'altitude, les angles de dépression de deux navires du même côté sont de $20^\circ$ et $35^\circ$. Distance entre eux?`, ans: S`$\approx${f(2000 / tan(20) - 2000 / tan(35))}$ m` },
  { level: 3, space: 5, q: S`Un hélicoptère est au-dessus d'une route droite entre deux points distants de $4$ km, avec des angles de dépression de $30^\circ$ et $50^\circ$. Trouve sa hauteur.`, ans: S`$\approx${f(((4 * tan(50)) / (tan(30) + tan(50))) * tan(30))}$ km` },
  { level: 3, space: 5, q: S`D'une fenêtre à $12$ m de hauteur, l'angle d'élévation du haut de l'édifice d'en face est de $38^\circ$ et l'angle de dépression de sa base est de $25^\circ$. Trouve la hauteur de l'édifice et la largeur de la rue.`, ans: S`largeur $\approx${f(12 / tan(25))}$; hauteur $\approx${f(12 + (12 / tan(25)) * tan(38))}$` },
  { level: 3, space: 5, q: S`En marchant $80$ m vers une falaise, l'angle d'élévation passe de $18^\circ$ à $27^\circ$. Quelle distance reste-t-il jusqu'à la base de la falaise?`, ans: S`$\approx${f(walk(80, 18, 27) / tan(27))}$ m` },
  { level: 3, space: 5, q: S`Explique pourquoi on soustrait les distances lorsque deux objets sont du même côté d'une tour et on les additionne lorsqu'ils sont de part et d'autre. Dessine les deux cas.`, ans: S`distances mesurées à partir du même pied` },
  { level: 3, space: 5, q: S`Un phare de $40$ m est construit sur une falaise. D'un bateau, l'angle d'élévation du haut du phare est de $30^\circ$ et celui du haut de la falaise est de $22^\circ$. Trouve la hauteur de la falaise.`, ans: S`$x(\tan30^\circ-\tan22^\circ)=40$ : falaise de $\approx${f((40 / (tan(30) - tan(22))) * tan(22))}$ m` },
];

export const WS = {
  code: "5.2",
  title: "Problèmes avec deux triangles rectangles",
  bigideas: S`Bien des problèmes de hauteur et de distance se séparent en deux triangles rectangles qui partagent un côté. Résous d'abord le triangle pour lequel tu as assez de renseignements, puis utilise le côté commun dans l'autre. On soustrait les distances situées du même côté d'une hauteur; on additionne celles situées de part et d'autre. Les problèmes « marcher vers » donnent deux équations avec la hauteur et une distance inconnue.`,
  goals: ["Dessiner des schémas à deux triangles.", "Repérer le côté commun.", "Combiner en additionnant ou en soustrayant.", "Résoudre des problèmes « marcher vers »."],
  curriculum: "C1.2",
  vocab: [["Côté commun", "commun aux deux triangles"], ["Même côté", "soustraire"], ["Côtés opposés", "additionner"], ["Angles alternes", "dépression = élévation"]],
  hook: S`Comment pourrais-tu trouver la distance entre deux bateaux à partir d'une falaise, avec seulement un clinomètre?`,
  concepts: [
    ["1. Stratégie", S`Schéma $\to$ côté commun $\to$ premier triangle $\to$ deuxième triangle $\to$ combiner $\to$ vérifier.
${T([[-60, 0], [0, 0], [100, 0]], [], [{ pts: [[0, 0], [0, 50]], color: "red" }, { pts: [[-60, 0], [0, 50], [100, 0]], color: "violet" }])}`],
    ["2. Marcher vers un objet", S`$x=\frac h{\tan\beta}$, $x+d=\frac h{\tan\alpha}$; soustrais : $h=\frac{d}{\frac1{\tan\alpha}-\frac1{\tan\beta}}$.`],
  ],
  tips: ["Gardez toute la précision.", "Marquez clairement les angles droits.", "Vérifiez quel point est le plus éloigné (le plus petit angle)."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
