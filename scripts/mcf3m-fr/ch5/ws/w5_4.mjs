// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/ws/w5_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 5.4 — The Cosine Law (teacher edition). Numbers computed in code.
import { svgT } from "../../ws/figT.mjs";
import { sasD, sin, cos, acos, asin } from "../../figs.mjs";
const S = String.raw;
const f = (v) => v.toFixed(2);
const L = (b, c, A) => Math.sqrt(b * b + c * c - 2 * b * c * cos(A));
const Ang = (a, b, c) => acos((b * b + c * c - a * a) / (2 * b * c));
const CAC = (b, c, A, labels = ["A", "B", "C"]) => svgT(sasD(b, c, A, labels), 5.4);
const CCC = (a, b, c, labels) => CAC(b, c, Ang(a, b, c), labels);

const EXAMPLES = [
  { title: "CAC", q: S`$b=11$, $c=14$, $A=52^\circ$. Trouve $a$.`, fig: CAC(11, 14, 52),
    steps: [S`$a^2=121+196-308\cos52^\circ\approx${f(L(11, 14, 52) ** 2)}$.`, S`$a\approx${f(L(11, 14, 52))}$.`], ans: S`$\approx${f(L(11, 14, 52))}$` },
  { title: "Un angle (CCC)", q: S`Côtés $a=6$, $b=9$, $c=11$. Trouve $A$.`, fig: CCC(6, 9, 11),
    steps: [S`$\cos A=\frac{81+121-36}{198}\approx${f((81 + 121 - 36) / 198)}$.`, S`$A\approx${f(Ang(6, 9, 11))}^\circ$.`], ans: S`$\approx${f(Ang(6, 9, 11))}^\circ$` },
  { title: "Le plus grand angle", q: S`Trouve le plus grand angle d'un triangle de côtés $8$, $13$, $15$.`, fig: CCC(15, 8, 13),
    steps: [S`Le plus grand angle est opposé à $15$.`, S`$\cos C=\frac{64+169-225}{208}\approx${f(8 / 208)}$.`, S`$C\approx${f(Ang(15, 8, 13))}^\circ$ (aigu).`], ans: S`$\approx${f(Ang(15, 8, 13))}^\circ$` },
  { title: "Le lien avec Pythagore", q: S`Utilise la loi des cosinus avec $A=90^\circ$, $b=5$, $c=12$.`, fig: CAC(5, 12, 90),
    steps: [S`$\cos90^\circ=0$: $a^2=25+144=169$.`, S`$a=13$ : Pythagore est un cas particulier \checkmark`], ans: S`$13$` },
  { title: "Navires", q: S`Deux navires quittent le port selon des directions qui forment un angle de $55^\circ$ et parcourent $28$ km et $40$ km. À quelle distance sont-ils l'un de l'autre?`, fig: CAC(28, 40, 55, ["port", "", ""]),
    steps: [S`$d^2=784+1600-2240\cos55^\circ$.`, S`$d\approx${f(L(28, 40, 55))}$ km.`], ans: S`$\approx${f(L(28, 40, 55))}$ km` },
  { title: "Longueur d'un tunnel", q: S`À partir du point $C$, $CA=520$ m et $CB=610$ m avec $\angle C=72^\circ$. Trouve la longueur du tunnel $AB$.`, fig: CAC(520, 610, 72, ["C", "B", "A"]),
    steps: [S`$AB^2=520^2+610^2-2(520)(610)\cos72^\circ$.`, S`$AB\approx${f(L(520, 610, 72))}$ m.`], ans: S`$\approx${f(L(520, 610, 72))}$ m` },
  { title: "Loi des cosinus puis loi des sinus", q: S`Résous le triangle : $b=9$, $c=12$, $A=48^\circ$.`, fig: CAC(9, 12, 48),
    steps: [S`$a\approx${f(L(9, 12, 48))}$.`, S`$\sin B=\frac{9\sin48^\circ}{${f(L(9, 12, 48))}}\Rightarrow B\approx${f(asin((9 * sin(48)) / L(9, 12, 48)))}^\circ$.`, S`$C\approx${f(132 - asin((9 * sin(48)) / L(9, 12, 48)))}^\circ$.`],
    ans: S`$a\approx${f(L(9, 12, 48))}$, $B\approx${f(asin((9 * sin(48)) / L(9, 12, 48)))}^\circ$` },
  { title: "Troisième côté d'un parc", q: S`Deux côtés d'un parc triangulaire mesurent $45$ m et $70$ m et forment un angle de $66^\circ$. Trouve le troisième côté.`, fig: CAC(45, 70, 66),
    steps: [S`Loi des cosinus : $\approx${f(L(45, 70, 66))}$ m.`], ans: S`$\approx${f(L(45, 70, 66))}$ m` },
  { title: "Tous les angles", q: S`Trouve tous les angles d'un triangle $10$-$12$-$14$.`, fig: CCC(10, 12, 14),
    steps: [S`Opposé à 14 : $\approx${f(Ang(14, 10, 12))}^\circ$; opposé à 12 : $\approx${f(Ang(12, 10, 14))}^\circ$.`, S`Opposé à 10 : $\approx${f(180 - Ang(14, 10, 12) - Ang(12, 10, 14))}^\circ$.`],
    ans: S`$${f(Ang(10, 12, 14))}^\circ$, $${f(Ang(12, 10, 14))}^\circ$, $${f(Ang(14, 10, 12))}^\circ$` },
];

const PROBLEMS = [
  { level: 1, q: S`$b=5$, $c=8$, $A=60^\circ$. Trouve $a$.`, ans: S`$7$` },
  { level: 1, q: S`Côtés $7$, $8$, $9$ : trouve l'angle opposé à $9$.`, ans: S`$\approx${f(Ang(9, 7, 8))}^\circ$` },
  { level: 1, q: S`$a=12$, $b=10$, $C=40^\circ$. Trouve $c$.`, ans: S`$\approx${f(L(12, 10, 40))}$` },
  { level: 2, q: S`Deux sentiers de $85$ m et $110$ m se rencontrent à un angle de $58^\circ$. Distance entre leurs extrémités?`, ans: S`$\approx${f(L(85, 110, 58))}$ m` },
  { level: 2, q: S`Trouve le plus petit angle d'un triangle $9$-$11$-$13$.`, ans: S`$\approx${f(Ang(9, 11, 13))}^\circ$` },
  { level: 2, q: S`Des navires parcourent $15$ km et $22$ km selon des directions qui forment un angle de $75^\circ$. Distance entre eux?`, ans: S`$\approx${f(L(15, 22, 75))}$ km` },
  { level: 2, q: S`Résous le triangle : $b=6$, $c=7$, $A=70^\circ$.`, ans: S`$a\approx${f(L(6, 7, 70))}$, $B\approx${f(asin((6 * sin(70)) / L(6, 7, 70)))}^\circ$` },
  { level: 2, q: S`Montre que la loi des cosinus donne $a^2=b^2+c^2$ lorsque $A=90^\circ$.`, ans: S`$\cos90^\circ=0$` },
  { level: 3, space: 5, q: S`Un avion parcourt $180$ km, tourne de sorte que l'angle entre les deux trajets est de $65^\circ$, puis parcourt $240$ km. À quelle distance est-il du départ?`, ans: S`$\approx${f(L(180, 240, 65))}$ km` },
  { level: 3, space: 5, q: S`Les côtés d'un terrain triangulaire mesurent $30$, $40$, $45$ m. Trouve son plus grand angle et son aire.`, ans: S`$\approx${f(Ang(45, 30, 40))}^\circ$; aire de $\approx${f(0.5 * 30 * 40 * sin(Ang(45, 30, 40)))}$ m$^2$` },
  { level: 3, space: 5, q: S`Dans un parallélogramme de côtés $8$ et $5$ dont un angle mesure $64^\circ$, trouve la plus petite diagonale.`, ans: S`$\approx${f(L(8, 5, 64))}$` },
  { level: 3, space: 5, q: S`Établis $a^2=b^2+c^2-2bc\cos A$ à l'aide d'une hauteur issue de $C$ et de Pythagore.`, ans: S`$h^2=b^2-x^2$, $a^2=h^2+(c-x)^2$, $x=b\cos A$` },
  { level: 3, space: 5, q: S`Deux câbles de $25$ m et $28$ m partent du même point d'un poteau et touchent le sol à $30$ m l'un de l'autre. Trouve l'angle entre les câbles.`, ans: S`$\approx${f(Ang(30, 25, 28))}^\circ$` },
];

export const WS = {
  code: "5.4",
  title: "La loi des cosinus",
  bigideas: S`Pour tout triangle, $a^2=b^2+c^2-2bc\cos A$. La loi donne le troisième côté lorsque deux côtés et l'angle compris sont connus (CAC), et n'importe quel angle lorsque les trois côtés sont connus (CCC) : $\cos A=\frac{b^2+c^2-a^2}{2bc}$. Lorsque $A=90^\circ$, elle devient Pythagore. Après une étape avec la loi des cosinus, la loi des sinus peut habituellement terminer le triangle.`,
  goals: ["Énoncer la loi des cosinus.", "Trouver un côté (CAC).", "Trouver un angle (CCC).", "La combiner avec la loi des sinus; résoudre des problèmes."],
  curriculum: "C1.3, C1.4, C1.5",
  vocab: [["Angle compris", "entre deux côtés connus"], ["CAC", "deux côtés + angle compris"], ["CCC", "trois côtés"], ["Forme pour un angle", "$\\cos A=\\frac{b^2+c^2-a^2}{2bc}$"]],
  hook: S`Deux randonneurs quittent un camp par des sentiers qui forment un angle de $60^\circ$ et marchent $3$ km et $5$ km. Peux-tu trouver la distance entre eux avec SOH CAH TOA seulement?`,
  concepts: [
    ["1. La loi", S`$a^2=b^2+c^2-2bc\cos A$, et de même pour $b^2$ et $c^2$.
${CAC(9, 12, 40)}`],
    ["2. Quand l'utiliser", S`CAC : troisième côté. CCC : angles (trouve d'abord le plus grand). Sinon, utilise la loi des sinus.`],
  ],
  tips: ["Faites multiplier $2bc\\cos A$ avant de soustraire.", "Le plus grand angle d'abord dans le cas CCC.", "La racine carrée à la fin."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
