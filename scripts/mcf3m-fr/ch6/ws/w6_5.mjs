// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/ws/w6_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 6.5 — Sinusoidal Models (teacher edition). Numbers computed in code.
import { svgT } from "../../ws/figT.mjs";
import { sDoc, sd, cd, repeat, P } from "../sfig.mjs";
import { tv } from "../../lib.mjs";
const S = String.raw;
const f = (v) => v.toFixed(2);
const G = (curves, o, w = 5.4) => svgT(sDoc(curves, { base: false, ...o }), w);
const wheel = (r, hub, T) => (t) => hub - r * cd((360 * t) / T);
const tide = (t) => 2 * sd(30 * t) + 4.5;
const temp = (m) => 14 * sd(30 * (m - 4)) + 6;
const pedal = (t) => 18 * sd(240 * t) + 32;
const buoy = (t) => 2.2 + 1.2 * sd(72 * (t - 0.75));
const tabT = (rows) => `\\begin{center}\\begin{tabular}{|c|${"c|".repeat(rows.length)}}\\hline $t$ & ${rows.map((r) => r[0]).join(" & ")}\\\\\\hline $y$ & ${rows.map((r) => r[1]).join(" & ")}\\\\\\hline\\end{tabular}\\end{center}`;

const EXAMPLES = [
  { title: "Construire un modèle de roue", q: S`Une roue a un rayon de $20$ m, son moyeu est à $23$ m et elle fait un tour toutes les $120$ s; on monte à bord en bas. Donne le max., le min. et la période, et trouve la hauteur à $t=40$ s.`, fig: G([{ f: wheel(20, 23, 120), color: "violet" }], { view: { xmin: 0, xmax: 240, ymin: 0, ymax: 46 }, step: { x: 30, y: 5 }, points: [P(40, 33, "(40, 33)", "red"), P(60, 43)], xlabel: "t (s)", ylabel: "h (m)" }),
    steps: [S`Max. $23+20=43$ m, min. $3$ m, période $120$ s.`, S`À $40$ s, la roue a tourné de $\frac{40}{120}\times360=120^\circ$ à partir du bas.`, S`$h=23-20\cos120^\circ=23+10=33$ m.`], ans: S`max. $43$ m, min. $3$ m, période $120$ s; $h(40)=33$ m` },
  { title: "Changer la roue", q: S`La même roue ralentit à $150$ s par tour. Séparément, une nouvelle roue a un rayon de $25$ m et un moyeu à $28$ m, avec $120$ s par tour. Décris l'effet de chaque changement sur le graphique.`, fig: G([{ f: wheel(20, 23, 120), color: "gray" }, { f: wheel(20, 23, 150), color: "violet" }, { f: wheel(25, 28, 120), color: "green" }], { view: { xmin: 0, xmax: 240, ymin: 0, ymax: 56 }, step: { x: 30, y: 5 }, xlabel: "t (s)", ylabel: "h (m)" }),
    steps: [S`Plus lente : période $120\to150$ s, ondes plus larges; hauteurs inchangées (violet).`, S`Plus grande : amplitude $20\to25$, axe $23\to28$, max. $53$ m; le min. est toujours $3$ m; période inchangée (vert).`], ans: S`plus lente $\Rightarrow$ période plus longue; plus grande $\Rightarrow$ amplitude plus grande et axe plus haut` },
  { title: "Modèle de marée", q: S`$d(t)=2\sin(30t)+4.5$ m, $t$ en heures après minuit. Trouve le max., le min., la période, $d(5)$ et les moments des $12$ premières heures où $d=3.5$.`, fig: G([{ f: tide, color: "violet" }], { view: { xmin: 0, xmax: 24, ymin: 0, ymax: 8 }, step: { x: 2, y: 1 }, lines: [{ m: 0, b: 3.5, color: "green", dash: true }], points: [P(5, 5.5, "(5, 5.5)"), P(7, 3.5, "(7, 3.5)", "red"), P(11, 3.5, "(11, 3.5)", "red")], xlabel: "t (h)", ylabel: "d (m)" }),
    steps: [S`Max. $6.5$ m, min. $2.5$ m, période $\frac{360}{30}=12$ h.`, S`$d(5)=2\sin150^\circ+4.5=5.5$ m.`, S`$\sin(30t)=-0.5\Rightarrow30t=210$ ou $330\Rightarrow t=7$ ou $11$.`], ans: S`$6.5$, $2.5$, $12$ h; $5.5$ m; 7:00 et 11:00` },
  { title: "Température mensuelle", q: S`La température moyenne du mois $m$ ($m=1$ est janvier) est de $T(m)=14\sin(30(m-4))+6$ °C. Trouve le mois le plus chaud, le mois le plus froid et $T(10)$.`, fig: G([{ f: temp, color: "violet" }], { view: { xmin: 0, xmax: 13, ymin: -10, ymax: 22 }, step: { x: 1, y: 4 }, points: [P(7, 20, "(7, 20)"), P(1, -8, "(1, −8)", "red"), P(10, 6, "(10, 6)", "green")], xlabel: "mois", ylabel: "T (°C)" }),
    steps: [S`Max. quand $30(m-4)=90\Rightarrow m=7$ (juillet) : $20$ °C.`, S`Min. quand $30(m-4)=-90\Rightarrow m=1$ (janvier) : $-8$ °C.`, S`$T(10)=14\sin180^\circ+6=6$ °C.`], ans: S`juillet $20$ °C, janvier $-8$ °C, $T(10)=6$ °C` },
  { title: "Hauteur d'une pédale", q: S`La hauteur d'une pédale est de $h(t)=18\sin(240t)+32$ cm. Trouve la période, les hauteurs max. et min. et $h(2)$.`, fig: G([{ f: pedal, color: "violet" }], { view: { xmin: 0, xmax: 3, ymin: 0, ymax: 55 }, step: { x: 0.375, y: 5 }, points: [P(2, +f(pedal(2)), `(2, ${f(pedal(2))})`, "red")], xlabel: "t (s)", ylabel: "h (cm)" }),
    steps: [S`Période de $\frac{360}{240}=1.5$ s.`, S`Max. $50$ cm, min. $14$ cm.`, S`$h(2)=18\sin480^\circ+32=18\sin120^\circ+32\approx${f(pedal(2))}$ cm.`], ans: S`$1.5$ s; $50$ et $14$ cm; $\approx${f(pedal(2))}$ cm` },
  { title: "Sinusoïdal ou non?", q: S`Quelle table pourrait être sinusoïdale? Table A : $t=0,1,2,3,4,5,6$ : $y=4,7,4,1,4,7,4$. Table B : $y=0,2,4,0,2,4,0$.`, fig: G([{ f: (t) => 4 + 3 * sd(90 * t), color: "violet" }], { points: [0, 1, 2, 3, 4, 5, 6].map((t) => P(t, Math.round(4 + 3 * sd(90 * t)), false)), segs: [{ pts: [[0, 0], [1, 2], [2, 4], [2.01, 0], [3, 2], [4, 4], [4.01, 0], [5, 2], [6, 4]], color: "green" }], view: { xmin: 0, xmax: 6, ymin: -1, ymax: 8 }, step: { x: 1, y: 1 } }),
    steps: [S`A monte et descend symétriquement par rapport à $y=4$ avec une période de $4$ : forme sinusoïdale (violet).`, S`B monte régulièrement, puis chute brusquement (dents de scie) : périodique, mais pas sinusoïdale (vert).`], ans: S`A sinusoïdale; B périodique, non sinusoïdale` },
  { title: "Lire le graphique d'une bouée", q: S`Le graphique de la hauteur d'une bouée a des sommets à $t=2$ s et à $t=7$ s, à $3.4$ m, et des creux à $1.0$ m. Trouve la période, l'amplitude et l'axe, ainsi que la hauteur à $t=22$ s.`, fig: G([{ f: buoy, color: "violet" }], { view: { xmin: 0, xmax: 15, ymin: 0, ymax: 4 }, step: { x: 1, y: 0.5 }, points: [P(2, 3.4), P(7, 3.4)], xlabel: "t (s)", ylabel: "h (m)" }),
    steps: [S`Période $7-2=5$ s; amplitude $\frac{3.4-1.0}2=1.2$ m; axe $y=2.2$.`, S`$22=2+4\times5$ : un sommet, donc $h(22)=3.4$ m.`], ans: S`$5$ s, $1.2$ m, $y=2.2$, $3.4$ m` },
  { title: "Tension électrique à la maison", q: S`Une tension est de $V=170\sin(21\,600t)$ volts, $t$ en secondes. Trouve la tension maximale et la période, ainsi que le nombre de cycles par seconde.`, fig: G([{ f: (t) => 170 * sd(21600 * t), color: "violet" }], { view: { xmin: 0, xmax: 0.05, ymin: -200, ymax: 200 }, step: { x: 1 / 120, y: 50 }, xlabel: "t (s)", ylabel: "V" }),
    steps: [S`Amplitude $170$ V.`, S`Période de $\frac{360}{21\,600}=\frac1{60}$ s.`, S`$60$ cycles par seconde.`], ans: S`$170$ V; $\frac1{60}$ s; $60$` },
  { title: "Temps au-dessus d'un niveau", q: S`Pour la roue de l'exemple 1 (rayon $20$, moyeu $23$, $120$ s), pendant combien de temps par tour une personne est-elle au-dessus de $33$ m?`, fig: G([{ f: wheel(20, 23, 120), color: "violet" }], { view: { xmin: 0, xmax: 120, ymin: 0, ymax: 46 }, step: { x: 20, y: 5 }, lines: [{ m: 0, b: 33, color: "green", dash: true, label: "33 m" }], points: [P(40, 33, "(40, 33)"), P(80, 33, "(80, 33)")], xlabel: "t (s)", ylabel: "h (m)" }),
    steps: [S`$33$ m est à $10$ m au-dessus du moyeu, soit la moitié du rayon : $60^\circ$ de chaque côté du haut.`, S`De $120^\circ$ à $240^\circ$ après le bas : de $t=40$ s à $80$ s.`, S`$40$ s par tour.`], ans: S`$40$ s` },
];

const PROBLEMS = [
  { level: 1, q: S`Une roue a un rayon de $14$ m et son moyeu est à $16$ m. Trouve les hauteurs max. et min.`, ans: S`$30$ m, $2$ m` },
  { level: 1, q: S`Sur le graphique d'une marée, les marées hautes sont espacées de $12.4$ h. Quelle est la période?`, ans: S`$12.4$ h` },
  { level: 1, q: S`$d(t)=3\sin(30t)+5$. Trouve $d(3)$ et $d(9)$.`, ans: S`$8$; $2$` },
  { level: 2, q: S`Une roue fait un tour toutes les $90$ s à partir du bas, rayon $10$ m, moyeu à $12$ m. Donne les points des quarts de tour.`, ans: S`$(0,2),(22.5,12),(45,22),(67.5,12),(90,2)$` },
  { level: 2, q: S`Pour la roue de la question précédente, trouve $h(30)$.`, ans: S`$120^\circ$: $12-10\cos120^\circ=17$ m` },
  { level: 2, q: S`$T(m)=12\sin(30(m-4))+8$. Trouve le mois le plus chaud et sa température.`, ans: S`juillet ($m=7$), $20$ °C` },
  { level: 2, q: S`Un ressort a $h(t)=5\sin(90t)+30$ cm. Trouve la période et $h(7)$.`, ans: S`$4$ s; $h(7)=5\sin630^\circ+30=25$ cm` },
  { level: 2, q: S`Comment le graphique d'une roue change-t-il si on élève la plateforme d'embarquement de $1$ m et le moyeu de $1$ m?`, ans: S`tout le graphique monte de $1$ m (axe $+1$)` },
  { level: 3, space: 5, q: S`Avec $d(t)=2\sin(30t)+4.5$, un navire a besoin d'au moins $5.5$ m. Trouve l'intervalle sûr dans $0\le t\le12$.`, ans: S`$\sin(30t)\ge0.5$: $1\le t\le5$` },
  { level: 3, space: 5, q: S`Roue A : rayon $8$ m, moyeu à $10$ m, $40$ s. Roue B : rayon $12$ m, moyeu à $14$ m, $60$ s. Une personne monte à bord de chacune en bas à $t=0$. Laquelle est la plus haute à $t=20$ s?`, ans: S`A : en haut, $18$ m; B : $120^\circ$, $14+6=20$ m; B` },
  { level: 3, space: 5, q: S`La distance d'un pendule à un mur est de $d(t)=20\sin(180t)+50$ cm. Trouve la plus petite et la plus grande distance, et le premier moment où il est à $60$ cm.`, ans: S`$30$ et $70$ cm; $\sin(180t)=0.5$ : $t=\frac16$ s` },
  { level: 3, space: 5, q: S`La durée du jour dans une ville varie de $7.9$ h à $16.5$ h. Trouve l'amplitude et l'axe, et explique ce qui arrive aux deux pour une ville plus proche de l'équateur.`, ans: S`$4.3$ h, $12.2$ h; amplitude plus petite, axe d'environ $12$ h` },
  { level: 3, space: 5, q: S`Une roue de rayon $18$ m, avec un moyeu à $20$ m, fait un tour toutes les $72$ s, départ en bas. Pendant combien de secondes par tour la personne est-elle au-dessous de $11$ m?`, ans: S`$11$ est à $9$ au-dessous du moyeu : à moins de $60^\circ$ du bas : $\frac{120}{360}\times72=24$ s` },
];

export const WS = {
  code: "6.5",
  title: "Les modèles sinusoïdaux",
  bigideas: S`Les fonctions sinusoïdales modélisent des changements lisses qui se répètent au fil du temps. Pour une roue qui tourne : amplitude $=$ rayon, axe $=$ hauteur du moyeu, période $=$ durée d'un tour, et le point d'embarquement détermine où le graphique commence. Pour un modèle donné comme $d(t)=a\sin(kt)+c$ : max. $c+|a|$, min. $c-|a|$, période $\frac{360}{k}$. Prédis en remplaçant $t$, et trouve des temps en cherchant d'abord l'angle.`,
  goals: ["Construire un modèle de roue.", "Lire les caractéristiques d'un modèle ou d'un graphique.", "Prédire et trouver des temps.", "Décrire l'effet d'un changement de conditions."],
  curriculum: "C3.1, C3.2, C3.5, C3.6",
  vocab: [["Sinusoïdal", "fonction périodique lisse en forme de sinus"], ["Période", "durée d'un cycle"], ["Amplitude", "rayon / moitié de l'étendue"], ["Axe", "niveau moyen"]],
  hook: S`Sur une roue, es-tu au-dessus du moyeu pendant exactement la moitié de chaque tour? Au-dessus du point à mi-chemin entre le moyeu et le haut pendant un tiers? Pourquoi?`,
  concepts: [
    ["1. De la situation au graphique", S`Max. = moyeu $+$ rayon; min. = moyeu $-$ rayon; période = durée d'un tour; points des quarts de tour.
${G([{ f: wheel(10, 12, 60), color: "violet" }], { view: { xmin: 0, xmax: 120, ymin: 0, ymax: 24 }, step: { x: 15, y: 4 }, lines: [{ m: 0, b: 12, color: "green", dash: true, label: "moyeu" }], xlabel: "t (s)", ylabel: "h (m)" })}`],
    ["2. Utiliser un modèle", S`Remplace pour trouver des hauteurs; résous $\sin(\text{angle})=k$ pour trouver des temps. Pour $y=a\sin(kt)+c$, période $=\frac{360}{k}$.`],
  ],
  tips: ["La période est un temps.", "Départ en bas $\\Rightarrow$ on commence au minimum.", "Utilise la période pour réduire un grand $t$."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
