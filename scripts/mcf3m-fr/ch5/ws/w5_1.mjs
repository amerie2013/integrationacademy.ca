// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/ws/w5_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 5.1 — The Primary Trigonometric Ratios (teacher edition). Numbers computed in code.
import { svgT } from "../../ws/figT.mjs";
import { triD, rightD, sin, cos, tan, asin, acos, atan } from "../../figs.mjs";
const S = String.raw;
const f = (v) => v.toFixed(2);
const R = (run, rise, labels, marks) => svgT(rightD(run, rise, labels, marks), 5.2);

const EXAMPLES = [
  { title: "Nommer les côtés et écrire les rapports", q: S`Dans le $\triangle PQR$ rectangle avec $\angle R=90^\circ$, $PR=20$, $QR=21$, $PQ=29$, écris $\sin P$, $\cos P$, $\tan P$.`,
    fig: R(20, 21, ["P", "R", "Q"], [[10, -1.5, "20"], [21.5, 10.5, "21"], [8, 12, "29"]]),
    steps: [S`\textbf{Par rapport à P :} opposé $QR=21$, adjacent $PR=20$, hypoténuse $PQ=29$.`, S`$\sin P=\frac{21}{29}$, $\cos P=\frac{20}{29}$, $\tan P=\frac{21}{20}$.`, S`\textbf{Vérification :} $20^2+21^2=841=29^2$ \checkmark`],
    ans: S`$\frac{21}{29},\ \frac{20}{29},\ \frac{21}{20}$` },
  { title: "Un côté avec le sinus", q: S`Un angle aigu mesure $27^\circ$ et l'hypoténuse $15$ m. Trouve le côté opposé.`,
    fig: R(15 * cos(27), 15 * sin(27), ["27°", "", ""], [[7, -0.9, ""], [14.2, 3.4, "x"], [6, 4.4, "15"]]),
    steps: [S`$\sin27^\circ=\frac x{15}$.`, S`$x=15\sin27^\circ\approx${f(15 * sin(27))}$ m.`, S`Plus court que l'hypoténuse \checkmark`],
    ans: S`$\approx${f(15 * sin(27))}$ m` },
  { title: "Un côté avec le cosinus", q: S`Un angle aigu mesure $63^\circ$ et l'hypoténuse $40$ cm. Trouve le côté adjacent.`,
    fig: R(40 * cos(63), 40 * sin(63), ["63°", "", ""], [[9, -2.5, "x"], [13, 18, ""], [5, 20, "40"]]),
    steps: [S`$\cos63^\circ=\frac x{40}$.`, S`$x=40\cos63^\circ\approx${f(40 * cos(63))}$ cm.`],
    ans: S`$\approx${f(40 * cos(63))}$ cm` },
  { title: "L'inconnue au dénominateur", q: S`Le côté adjacent à un angle de $36^\circ$ mesure $9$ m. Trouve l'hypoténuse.`,
    fig: R(9, 9 * tan(36), ["36°", "", ""], [[4.5, -0.8, "9"], [4, 4, "x"]]),
    steps: [S`$\cos36^\circ=\frac9x$.`, S`$x=\frac9{\cos36^\circ}\approx${f(9 / cos(36))}$ m.`, S`Plus longue que $9$ \checkmark`],
    ans: S`$\approx${f(9 / cos(36))}$ m` },
  { title: "Trouver un angle", q: S`Les cathètes d'un triangle rectangle mesurent $8$ et $15$. Trouve les deux angles aigus.`,
    fig: R(15, 8, ["θ", "", ""], [[7.5, -1, "15"], [15.8, 4, "8"]]),
    steps: [S`$\tan\theta=\frac8{15}\Rightarrow\theta\approx${f(atan(8 / 15))}^\circ$.`, S`Autre angle $\approx${f(90 - atan(8 / 15))}^\circ$.`, S`\textbf{Vérification :} somme $90^\circ$ \checkmark`],
    ans: S`$\approx${f(atan(8 / 15))}^\circ$ et $${f(90 - atan(8 / 15))}^\circ$` },
  { title: "Angle d'élévation", q: S`À $60$ m de distance, l'angle d'élévation du haut d'un édifice est de $34^\circ$. Trouve la hauteur.`,
    fig: R(60, 60 * tan(34), ["34°", "", ""], [[30, -3, "60 m"], [62, 20, "h"]]),
    steps: [S`$\tan34^\circ=\frac h{60}$.`, S`$h=60\tan34^\circ\approx${f(60 * tan(34))}$ m.`],
    ans: S`$\approx${f(60 * tan(34))}$ m` },
  { title: "Angle de dépression", q: S`Du haut d'une tour de $25$ m, on voit une voiture sous un angle de dépression de $18^\circ$. À quelle distance de la base est la voiture?`,
    fig: R(25 / tan(18), 25, ["18°", "", "tour"], [[38, -3, "d"], [79, 12, "25"]]),
    steps: [S`Par les angles alternes, l'angle à la voiture est $18^\circ$.`, S`$\tan18^\circ=\frac{25}d\Rightarrow d=\frac{25}{\tan18^\circ}\approx${f(25 / tan(18))}$ m.`],
    ans: S`$\approx${f(25 / tan(18))}$ m` },
  { title: "Résoudre un triangle", q: S`Résous le triangle rectangle de cathètes $7$ et $10$.`,
    fig: R(10, 7, ["", "", ""], [[5, -0.8, "10"], [10.8, 3.5, "7"]]),
    steps: [S`Hypoténuse $\sqrt{49+100}=\sqrt{149}\approx${f(Math.sqrt(149))}$.`, S`Angle opposé à $7$ : $\tan^{-1}\frac7{10}\approx${f(atan(0.7))}^\circ$; l'autre $\approx${f(90 - atan(0.7))}^\circ$.`],
    ans: S`$\approx${f(Math.sqrt(149))}$; $${f(atan(0.7))}^\circ$, $${f(90 - atan(0.7))}^\circ$` },
  { title: "Une échelle sécuritaire", q: S`Une échelle devrait former un angle de $75^\circ$ avec le sol. À quelle hauteur arrive une échelle de $8$ m?`,
    fig: R(8 * cos(75), 8 * sin(75), ["75°", "", ""], [[1, -0.6, ""], [2.6, 3.8, "h"], [0.4, 4.4, "8"]]),
    steps: [S`$h=8\sin75^\circ\approx${f(8 * sin(75))}$ m.`, S`Distance à la base $8\cos75^\circ\approx${f(8 * cos(75))}$ m.`],
    ans: S`$\approx${f(8 * sin(75))}$ m` },
];

const PROBLEMS = [
  { level: 1, q: S`Dans un triangle rectangle, le côté opposé mesure $=12$ et l'hypoténuse $=13$. Trouve $\sin\theta$, $\cos\theta$, $\tan\theta$.`, ans: S`$\frac{12}{13},\ \frac5{13},\ \frac{12}5$` },
  { level: 1, q: S`Trouve $x$ : hypoténuse $18$, angle $50^\circ$, $x$ opposé.`, ans: S`$\approx${f(18 * sin(50))}$` },
  { level: 1, q: S`Trouve l'angle tel que $\tan\theta=0.9$.`, ans: S`$\approx${f(atan(0.9))}^\circ$` },
  { level: 2, q: S`Le côté adjacent à un angle de $28^\circ$ mesure $14$. Trouve l'hypoténuse.`, ans: S`$\approx${f(14 / cos(28))}$` },
  { level: 2, q: S`Un triangle rectangle a une hypoténuse de $25$ et une cathète de $7$. Trouve l'angle opposé à cette cathète.`, ans: S`$\approx${f(asin(7 / 25))}^\circ$` },
  { level: 2, q: S`À $80$ m de distance, l'angle d'élévation du haut d'une tour est de $22^\circ$. Trouve sa hauteur.`, ans: S`$\approx${f(80 * tan(22))}$ m` },
  { level: 2, q: S`La corde d'un cerf-volant mesure $50$ m et forme un angle de $40^\circ$ avec le sol. À quelle hauteur est le cerf-volant?`, ans: S`$\approx${f(50 * sin(40))}$ m` },
  { level: 2, q: S`Résous le triangle rectangle d'hypoténuse $12$ dont un angle mesure $35^\circ$.`, ans: S`$\approx${f(12 * sin(35))}$, $${f(12 * cos(35))}$; $55^\circ$` },
  { level: 3, space: 5, q: S`Du haut d'une falaise de $40$ m, l'angle de dépression d'un bateau est de $14^\circ$. À quelle distance de la base est le bateau?`, ans: S`$\approx${f(40 / tan(14))}$ m` },
  { level: 3, space: 5, q: S`Une rampe doit s'élever de $0.9$ m avec un angle d'au plus $5^\circ$. Trouve la longueur minimale de la rampe.`, ans: S`$\approx${f(0.9 / sin(5))}$ m` },
  { level: 3, space: 5, q: S`Un triangle isocèle a des côtés égaux de $10$ et une base de $12$. Trouve ses angles à la base à l'aide d'un triangle rectangle.`, ans: S`$\cos^{-1}0.6\approx${f(acos(0.6))}^\circ$` },
  { level: 3, space: 5, q: S`Une route monte de $120$ m sur une distance horizontale de $1.5$ km. Trouve l'angle de la route et sa longueur.`, ans: S`$\approx${f(atan(0.08))}^\circ$; $\approx${f(Math.sqrt(1500 ** 2 + 120 ** 2))}$ m` },
  { level: 3, space: 5, q: S`Explique pourquoi $\sin\theta$ est le même pour tous les triangles rectangles qui ont le même angle $\theta$.`, ans: S`ils sont semblables, donc les rapports des côtés sont égaux` },
];

export const WS = {
  code: "5.1",
  title: "Les rapports trigonométriques de base",
  bigideas: S`Dans un triangle rectangle, les rapports des côtés dépendent seulement de l'angle aigu : $\sin\theta=\frac{\text{opp}}{\text{hyp}}$, $\cos\theta=\frac{\text{adj}}{\text{hyp}}$, $\tan\theta=\frac{\text{opp}}{\text{adj}}$. Un côté et un angle aigu déterminent le triangle, et deux côtés déterminent les angles grâce aux rapports inverses. Les angles d'élévation et de dépression transforment des hauteurs et des distances réelles en triangles rectangles.`,
  goals: ["Nommer les côtés par rapport à un angle.", "Trouver des côtés et des angles avec SOH CAH TOA.", "Utiliser des angles d'élévation et de dépression.", "Résoudre des triangles rectangles."],
  curriculum: "C1.1",
  vocab: [["Hypoténuse", "côté opposé à l'angle droit"], ["Opposé / adjacent", "par rapport à l'angle"], ["Rapport inverse", "$\\sin^{-1}$, $\\cos^{-1}$, $\\tan^{-1}$"], ["Élévation / dépression", "angles mesurés à partir de l'horizontale"]],
  hook: S`Dessine trois triangles rectangles différents ayant un angle de $30^\circ$. Mesure opposé/hypoténuse dans chacun. Que remarques-tu?`,
  concepts: [
    ["1. SOH CAH TOA", S`\begin{center}\begin{tabular}{@{}lll@{}}$\sin\theta=\frac{\text{opp}}{\text{hyp}}$ & $\cos\theta=\frac{\text{adj}}{\text{hyp}}$ & $\tan\theta=\frac{\text{opp}}{\text{adj}}$\end{tabular}\end{center}
${R(12, 9, ["θ", "", ""], [[6, -0.8, "adjacent"], [12.8, 4.5, "opposés"], [4, 5.5, "hypoténuse"]])}`],
    ["2. Trouver des côtés et des angles", S`Inconnue au numérateur : multiplie. Inconnue au dénominateur : divise. Pour les angles, utilise le rapport inverse. Calculatrice en mode degrés.`],
    ["3. Élévation et dépression", S`Les deux se mesurent à partir de l'horizontale. L'angle de dépression à partir d'un point élevé est égal à l'angle d'élévation à partir du sol (angles alternes).`],
  ],
  tips: ["Faites renommer les côtés opposé et adjacent chaque fois que l'angle change.", "Vérifiez le mode degrés avec sin 30° = 0.5.", "Demandez un schéma dans chaque problème."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
