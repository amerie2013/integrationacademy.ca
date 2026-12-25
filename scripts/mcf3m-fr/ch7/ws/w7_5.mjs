// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/ws/w7_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 7.5 — Exponential Growth (teacher edition). Numbers computed in code.
import { svgT } from "../../ws/figT.mjs";
import { eDoc, P, r2 } from "../efig.mjs";
const S = String.raw;
const G = (curves, o, w = 5.2) => svgT(eDoc(curves, o), w);
const f = (v) => v.toFixed(2);
const c = (v) => Math.round(v).toLocaleString("en-CA").replace(/,/g, "\\,");

const EXAMPLES = [
  { title: "Une grande ville en croissance", q: S`Une ville de $48\,000$ habitants croît de $2.5\%$ par an. Écris un modèle et trouve la population après $12$ ans.`, fig: G([(t) => 48000 * 1.025 ** t], { view: { xmin: 0, xmax: 20, ymin: 40000, ymax: 80000 }, step: { x: 2, y: 5000 }, points: [P(12, r2(48000 * 1.025 ** 12), "(12, " + Math.round(48000 * 1.025 ** 12) + ")")], xlabel: "t", ylabel: "P" }),
    steps: [S`$P=48\,000(1.025)^t$.`, S`$P(12)\approx${c(48000 * 1.025 ** 12)}$.`], ans: S`$\approx${c(48000 * 1.025 ** 12)}$` },
  { title: "Doublement", q: S`Un échantillon de $150$ cellules double toutes les $3$ h. Combien y en a-t-il après $1$ jour?`, fig: G([(t) => 150 * 2 ** (t / 3)], { view: { xmin: 0, xmax: 24, ymin: 0, ymax: 42000 }, step: { x: 3, y: 5000 }, points: [P(24, 38400, "(24, 38 400)")], xlabel: "t (h)", ylabel: "N" }),
    steps: [S`$N=150\cdot2^{t/3}$.`, S`$24\div3=8$ doublements : $150\times256=38\,400$.`], ans: S`$38\,400$` },
  { title: "Triplement", q: S`Une rumeur atteint $5$ personnes et ce nombre triple chaque jour. Combien de personnes la connaissent après $6$ jours?`, fig: G([(t) => 5 * 3 ** t], { view: { xmin: 0, xmax: 6.3, ymin: 0, ymax: 3800 }, step: { x: 1, y: 500 }, points: [P(6, 3645, "(6, 3645)")], xlabel: "t (jours)", ylabel: "N" }),
    steps: [S`$N=5(3)^t$.`, S`$5\times729=3645$.`], ans: S`$3645$` },
  { title: "Lire un modèle", q: S`Donne la valeur initiale et le taux de croissance de $y=2750(1.042)^t$.`, fig: G([(t) => 2750 * 1.042 ** t], { view: { xmin: 0, xmax: 20, ymin: 0, ymax: 7000 }, step: { x: 2, y: 1000 }, points: [P(0, 2750, "(0, 2750)")], xlabel: "t", ylabel: "y" }),
    steps: [S`Valeur initiale $2750$.`, S`Facteur $1.042$ : taux $4.2\%$.`], ans: S`$2750$; $4.2\%$` },
  { title: "À partir d'une table", q: S`Années $0,1,2$ : $1600,\ 1720,\ 1849$. Trouve le taux de croissance et le modèle.`, fig: G([(t) => 1600 * 1.075 ** t], { view: { xmin: 0, xmax: 6, ymin: 1500, ymax: 2600 }, step: { x: 1, y: 100 }, points: [P(0, 1600, "(0, 1600)"), P(1, 1720, "(1, 1720)"), P(2, 1849, "(2, 1849)")], xlabel: "t", ylabel: "y" }),
    steps: [S`$\frac{1720}{1600}=1.075$; $\frac{1849}{1720}=1.075$.`, S`Taux $7.5\%$ : $y=1600(1.075)^t$.`], ans: S`$7.5\%$; $y=1600(1.075)^t$` },
  { title: "Atteindre une cible", q: S`Pour $P=48\,000(1.025)^t$, en quelle année $P$ dépasse-t-il $60\,000$ pour la première fois?`, fig: G([(t) => 48000 * 1.025 ** t], { view: { xmin: 0, xmax: 14, ymin: 45000, ymax: 70000 }, step: { x: 1, y: 5000 }, lines: [{ m: 0, b: 60000, color: "green", dash: true }], points: [P(9, r2(48000 * 1.025 ** 9), "(9, " + Math.round(48000 * 1.025 ** 9) + ")"), P(10, r2(48000 * 1.025 ** 10), "(10, " + Math.round(48000 * 1.025 ** 10) + ")", "red")], xlabel: "t", ylabel: "P" }),
    steps: [S`$t=9$: $\approx${c(48000 * 1.025 ** 9)}$.`, S`$t=10$ : $\approx${c(48000 * 1.025 ** 10)}$ : année $10$.`], ans: S`année $10$` },
  { title: "Temps de doublement à partir d'un taux", q: S`Environ combien de temps faut-il à $1000$ pour doubler avec une croissance de $6\%$ par an? Utilise une table.`, fig: G([(t) => 1000 * 1.06 ** t], { view: { xmin: 0, xmax: 16, ymin: 800, ymax: 2600 }, step: { x: 1, y: 200 }, lines: [{ m: 0, b: 2000, color: "green", dash: true }], points: [P(12, r2(1000 * 1.06 ** 12), "(12, " + f(1000 * 1.06 ** 12) + ")")], xlabel: "t", ylabel: "A" }),
    steps: [S`$t=11$: $\approx${f(1000 * 1.06 ** 11)}$; $t=12$: $\approx${f(1000 * 1.06 ** 12)}$.`, S`La quantité double pendant l'année $12$.`], ans: S`environ $12$ ans` },
  { title: "Linéaire ou exponentielle", q: S`Le plan A ajoute $50$ abonnés par mois à partir de $1000$. Le plan B croît de $4\%$ par mois à partir de $1000$. Compare-les après $24$ mois.`, fig: G([{ f: (t) => 1000 + 50 * t, color: "green" }, { f: (t) => 1000 * 1.04 ** t, color: "violet" }], { view: { xmin: 0, xmax: 30, ymin: 800, ymax: 3500 }, step: { x: 5, y: 500 }, points: [P(24, 2200, "A (24, 2200)", "green"), P(24, r2(1000 * 1.04 ** 24), "B (24, " + Math.round(1000 * 1.04 ** 24) + ")")], xlabel: "t", ylabel: "N" }),
    steps: [S`A: $1000+50(24)=2200$.`, S`B: $1000(1.04)^{24}\approx${f(1000 * 1.04 ** 24)}$.`], ans: S`A $2200$; B $\approx${Math.round(1000 * 1.04 ** 24)}$` },
  { title: "Trouver le taux", q: S`Une quantité passe de $2500$ à $3025$ en $2$ ans à un taux constant. Trouve le taux.`, fig: G([(t) => 2500 * 1.1 ** t], { view: { xmin: 0, xmax: 4, ymin: 2000, ymax: 3800 }, step: { x: 1, y: 200 }, points: [P(0, 2500, "(0, 2500)"), P(2, 3025, "(2, 3025)")], xlabel: "t", ylabel: "A" }),
    steps: [S`$(1+r)^2=\frac{3025}{2500}=1.21$.`, S`$1+r=1.1$: $10\%$.`], ans: S`$10\%$` },
];

const PROBLEMS = [
  { level: 1, q: S`Écris un modèle : $900$ augmentant de $6\%$ par an.`, ans: S`$A=900(1.06)^t$` },
  { level: 1, q: S`Donne le taux de croissance de $y=75(1.18)^t$.`, ans: S`$18\%$` },
  { level: 1, q: S`$30$ bactéries doublent toutes les heures. Combien y en a-t-il après $7$ h?`, ans: S`$3840$` },
  { level: 2, q: S`Évalue $12\,000(1.035)^{8}$.`, ans: S`$\approx${f(12000 * 1.035 ** 8)}$` },
  { level: 2, q: S`Une population de $4200$ double tous les $15$ ans. Trouve-la après $45$ ans.`, ans: S`$33\,600$` },
  { level: 2, q: S`Table $t=0,1,2$ : $250,\ 280,\ 313.6$. Trouve le taux et le modèle.`, ans: S`$12\%$; $250(1.12)^t$` },
  { level: 2, q: S`Une vidéo a $800$ vues et leur nombre augmente de $25\%$ par jour. Après combien de jours entiers dépasse-t-elle $5000$?`, ans: S`$t=9$ ($\approx${Math.round(800 * 1.25 ** 9)}$)` },
  { level: 2, q: S`Une colonie triple toutes les $4$ h à partir de $60$. Trouve sa taille après $10$ h.`, ans: S`$60\cdot3^{2.5}\approx${f(60 * 3 ** 2.5)}$` },
  { level: 3, space: 5, q: S`Ville C : $15\,000$, $+600$ par an. Ville D : $12\,000$, $+5\%$ par an. En quelle année entière D a-t-elle plus d'habitants pour la première fois?`, ans: S`année $${(() => { let t = 0; while (12000 * 1.05 ** t <= 15000 + 600 * t) t++; return t; })()}$` },
  { level: 3, space: 5, q: S`Une quantité passe de $5000$ à $6655$ en $3$ ans à un taux constant. Trouve le taux.`, ans: S`$(1+r)^3=1.331$: $10\%$` },
  { level: 3, space: 5, q: S`Une population double tous les $8$ ans. De quel pourcentage augmente-t-elle en $4$ ans?`, ans: S`$2^{0.5}\approx1.414$ : environ $41.4\%$` },
  { level: 3, space: 5, q: S`Une culture de $500$ passe à $4000$ en $6$ h par doublements. Trouve le temps de doublement.`, ans: S`$8=2^3$: $2$ h` },
  { level: 3, space: 5, q: S`Explique pourquoi une augmentation de $10\%$ suivie d'une augmentation de $10\%$ donne une augmentation totale de $21\%$.`, ans: S`$1.1^2=1.21$` },
];

export const WS = {
  code: "7.5",
  title: "La croissance exponentielle",
  bigideas: S`Augmenter de $r$ par période signifie multiplier par $1+r$ à chaque période : $A=A_0(1+r)^t$. Un doublement toutes les $d$ unités donne $A=A_0\cdot2^{t/d}$. Lis la valeur initiale dans le coefficient et le taux dans le facteur moins $1$. Trouve quand une cible est atteinte en essayant des périodes entières ou en lisant le graphique.`,
  goals: ["Écrire des modèles de croissance.", "Utiliser des modèles de doublement et de triplement.", "Lire des taux.", "Trouver des temps; comparer avec la croissance linéaire."],
  curriculum: "B2.2, B2.3",
  vocab: [["Valeur initiale", "$A_0$"], ["Facteur de croissance", "$1+r$"], ["Temps de doublement", "temps nécessaire pour doubler"], ["Croissance exponentielle", "$A=A_0(1+r)^t$"]],
  hook: S`Préférerais-tu $1$ cent doublé chaque jour pendant $30$ jours, ou $1\,000\,000$ cents aujourd'hui?`,
  concepts: [
    ["1. Croissance en pourcentage", S`$+r$ à chaque période : multiplie par $1+r$.
${G([(t) => 1000 * 1.1 ** t], { view: { xmin: 0, xmax: 10, ymin: 0, ymax: 2800 }, step: { x: 1, y: 400 }, points: [P(0, 1000, "(0, 1000)"), P(10, r2(1000 * 1.1 ** 10), "(10, 2593.74)")], xlabel: "t", ylabel: "A" })}`],
    ["2. Doublement", S`$A=A_0\cdot2^{t/d}$ : l'exposant compte les doublements.`],
  ],
  tips: ["Factorise $=1+r$.", "L'exposant compte les périodes.", "Arrondis à la fin."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
