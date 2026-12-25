// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/ws/w7_6.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 7.6 — Exponential Decay (teacher edition). Numbers computed in code.
import { svgT } from "../../ws/figT.mjs";
import { eDoc, P, r2 } from "../efig.mjs";
const S = String.raw;
const G = (curves, o, w = 5.2) => svgT(eDoc(curves, o), w);
const f = (v) => v.toFixed(2);
const first = (fn, lim) => { let t = 0; while (fn(t) >= lim) t++; return t; };

const EXAMPLES = [
  { title: "Dépréciation", q: S`Un téléphone acheté $1200$ dollars perd $25\%$ de sa valeur par an. Trouve sa valeur après $3$ ans.`, fig: G([(t) => 1200 * 0.75 ** t], { view: { xmin: 0, xmax: 6, ymin: 0, ymax: 1300 }, step: { x: 1, y: 200 }, points: [P(3, r2(1200 * 0.75 ** 3), "(3, 506.25)")], xlabel: "t", ylabel: "V" }),
    steps: [S`$V=1200(0.75)^t$.`, S`$V(3)=1200(0.421875)=506.25$ dollars.`], ans: S`$506.25$ dollars` },
  { title: "Demi-vie", q: S`Un échantillon de $240$ mg a une demi-vie de $10$ jours. Combien en reste-t-il après $40$ jours? après $25$ jours?`, fig: G([(t) => 240 * 0.5 ** (t / 10)], { view: { xmin: 0, xmax: 50, ymin: 0, ymax: 260 }, step: { x: 10, y: 20 }, points: [P(40, 15, "(40, 15)"), P(25, r2(240 * 0.5 ** 2.5), "(25, " + f(240 * 0.5 ** 2.5) + ")", "red")], xlabel: "t (jours)", ylabel: "A (mg)" }),
    steps: [S`$40\div10=4$ demi-vies : $240\times\frac1{16}=15$ mg.`, S`$240(0.5)^{2.5}\approx${f(240 * 0.5 ** 2.5)}$ mg.`], ans: S`$15$ mg; $\approx${f(240 * 0.5 ** 2.5)}$ mg` },
  { title: "Lire un modèle", q: S`Donne la valeur initiale et le taux de décroissance de $y=4500(0.88)^t$.`, fig: G([(t) => 4500 * 0.88 ** t], { view: { xmin: 0, xmax: 15, ymin: 0, ymax: 5000 }, step: { x: 1, y: 500 }, points: [P(0, 4500, "(0, 4500)")], xlabel: "t", ylabel: "y" }),
    steps: [S`Valeur initiale $4500$.`, S`$1-0.88=0.12$ : $12\%$ par période.`], ans: S`$4500$; $12\%$` },
  { title: "À partir d'une table", q: S`Heures $0,1,2$ : $640,\ 576,\ 518.4$. Trouve le taux de décroissance et le modèle.`, fig: G([(t) => 640 * 0.9 ** t], { view: { xmin: 0, xmax: 8, ymin: 0, ymax: 700 }, step: { x: 1, y: 100 }, points: [P(0, 640, "(0, 640)"), P(1, 576, "(1, 576)"), P(2, 518.4, "(2, 518.4)")], xlabel: "t", ylabel: "y" }),
    steps: [S`Rapports $0.9$.`, S`$10\%$ par heure : $y=640(0.9)^t$.`], ans: S`$10\%$; $y=640(0.9)^t$` },
  { title: "Au-dessous d'un niveau", q: S`Le taux de chlore d'une piscine est de $3.2$ ppm et diminue de $15\%$ par jour. Quel jour est-il au-dessous de $1.5$ ppm pour la première fois?`, fig: G([(t) => 3.2 * 0.85 ** t], { view: { xmin: 0, xmax: 8, ymin: 0, ymax: 3.5 }, step: { x: 1, y: 0.5 }, lines: [{ m: 0, b: 1.5, color: "green", dash: true }], points: [P(first((t) => 3.2 * 0.85 ** t, 1.5), r2(3.2 * 0.85 ** first((t) => 3.2 * 0.85 ** t, 1.5)), null, "red")], xlabel: "t (jours)", ylabel: "ppm" }),
    steps: [S`$c=3.2(0.85)^t$.`, S`$t=4$: $\approx${f(3.2 * 0.85 ** 4)}$; $t=5$: $\approx${f(3.2 * 0.85 ** 5)}$.`], ans: S`jour $5$` },
  { title: "Refroidissement", q: S`Une soupe à $85$ °C refroidit dans une pièce à $21$ °C; la différence diminue de moitié toutes les $12$ min. Trouve la température après $36$ min.`, fig: G([(t) => 21 + 64 * 0.5 ** (t / 12)], { view: { xmin: 0, xmax: 60, ymin: 0, ymax: 90 }, step: { x: 12, y: 10 }, lines: [{ m: 0, b: 21, color: "red", dash: true }], points: [P(36, 29, "(36, 29)")], xlabel: "t (min)", ylabel: "T" }),
    steps: [S`$T=21+64\left(\frac12\right)^{t/12}$.`, S`$t=36$: $21+64\times\frac18=29$ °C.`], ans: S`$29$ °C` },
  { title: "Trouver une demi-vie", q: S`Un échantillon passe de $96$ g à $6$ g en $32$ min. Trouve la demi-vie.`, fig: G([(t) => 96 * 0.5 ** (t / 8)], { view: { xmin: 0, xmax: 40, ymin: 0, ymax: 100 }, step: { x: 8, y: 10 }, points: [P(8, 48, "(8, 48)"), P(32, 6, "(32, 6)")], xlabel: "t (min)", ylabel: "A (g)" }),
    steps: [S`$\frac6{96}=\frac1{16}=\left(\frac12\right)^4$.`, S`$32\div4=8$ min.`], ans: S`$8$ min` },
  { title: "Trouver un taux", q: S`Une voiture qui vaut $25\,000$ dollars vaut $16\,000$ dollars deux ans plus tard. Trouve le taux de dépréciation annuel.`, fig: G([(t) => 25000 * 0.8 ** t], { view: { xmin: 0, xmax: 5, ymin: 0, ymax: 27000 }, step: { x: 1, y: 5000 }, points: [P(0, 25000, "(0, 25 000)"), P(2, 16000, "(2, 16 000)")], xlabel: "t", ylabel: "V" }),
    steps: [S`$(1-r)^2=0.64$.`, S`$1-r=0.8$: $20\%$.`], ans: S`$20\%$` },
  { title: "Décroissance exponentielle ou linéaire", q: S`La machine A perd $3000$ dollars par an à partir de $30\,000$; la machine B perd $15\%$ par an à partir de $30\,000$. Laquelle vaut le plus après $6$ ans?`, fig: G([{ f: (t) => 30000 - 3000 * t, color: "green" }, { f: (t) => 30000 * 0.85 ** t, color: "violet" }], { view: { xmin: 0, xmax: 10, ymin: 0, ymax: 32000 }, step: { x: 1, y: 4000 }, points: [P(6, 12000, "A (6, 12 000)", "green"), P(6, r2(30000 * 0.85 ** 6), "B", "violet")], xlabel: "t", ylabel: "V" }),
    steps: [S`A: $30\,000-18\,000=12\,000$.`, S`B: $30\,000(0.85)^6\approx${f(30000 * 0.85 ** 6)}$.`], ans: S`A ($12\,000$ vs $\approx${f(30000 * 0.85 ** 6)}$)` },
];

const PROBLEMS = [
  { level: 1, q: S`Écris un modèle : $800$ perdant $7\%$ par an.`, ans: S`$A=800(0.93)^t$` },
  { level: 1, q: S`Donne le taux de décroissance de $y=60(0.82)^t$.`, ans: S`$18\%$` },
  { level: 1, q: S`$400$ g avec une demi-vie de $2$ h : combien en reste-t-il après $8$ h?`, ans: S`$25$ g` },
  { level: 2, q: S`Évalue $15\,000(0.9)^{5}$.`, ans: S`$${f(15000 * 0.9 ** 5)}$` },
  { level: 2, q: S`Un médicament a une demi-vie de $5$ h. Quel pourcentage en reste-t-il après $15$ h?`, ans: S`$12.5\%$` },
  { level: 2, q: S`Un pneu à $220$ kPa perd $5\%$ par heure. Trouve la pression après $6$ h.`, ans: S`$\approx${f(220 * 0.95 ** 6)}$ kPa` },
  { level: 2, q: S`$T=18+62\left(\frac12\right)^{t/6}$. Trouve $T$ à $t=18$.`, ans: S`$25.75$ °C` },
  { level: 2, q: S`Table : $2000,\ 1700,\ 1445$. Trouve le taux et le modèle.`, ans: S`$15\%$; $2000(0.85)^t$` },
  { level: 3, space: 5, q: S`Une dose de $500$ mg a une demi-vie de $6$ h. Après combien d'heures entières en reste-t-il moins de $50$ mg?`, ans: S`$t=${first((t) => 500 * 0.5 ** (t / 6), 50)}$ h` },
  { level: 3, space: 5, q: S`Une valeur passe de $40\,000$ à $28\,900$ en $2$ ans. Trouve le taux annuel.`, ans: S`$(1-r)^2=0.7225$: $15\%$` },
  { level: 3, space: 5, q: S`Un échantillon perd $\frac78$ de sa masse en $9$ jours. Trouve sa demi-vie.`, ans: S`reste $\frac18$ : $3$ demi-vies, $3$ jours` },
  { level: 3, space: 5, q: S`Explique pourquoi une perte de $20\%$ suivie d'un gain de $20\%$ ne ramène pas à la valeur de départ.`, ans: S`$0.8\times1.2=0.96$ : une perte de $4\%$` },
  { level: 3, space: 5, q: S`Un café à $92$ °C dans une pièce à $22$ °C est à $57$ °C après $10$ min. Trouve le temps qu'il faut à la différence pour diminuer de moitié, et la température à $30$ min.`, ans: S`$70\to35$ : $10$ min; $22+70\times\frac18=30.75$ °C` },
];

export const WS = {
  code: "7.6",
  title: "La décroissance exponentielle",
  bigideas: S`Perdre $r$ par période signifie garder $1-r$ : $A=A_0(1-r)^t$. Une demi-vie $h$ donne $A=A_0\left(\tfrac12\right)^{t/h}$. Dans un refroidissement, la différence avec la température ambiante décroît : $T=R+(T_0-R)\left(\tfrac12\right)^{t/h}$. Les graphiques de décroissance descendent vite, puis s'aplatissent vers une asymptote.`,
  goals: ["Écrire des modèles de décroissance.", "Utiliser des modèles de demi-vie.", "Lire des taux de décroissance.", "Trouver quand un niveau est franchi; modéliser le refroidissement."],
  curriculum: "B2.2, B2.3",
  vocab: [["Facteur de décroissance", "$1-r$"], ["Demi-vie", "temps nécessaire pour diminuer de moitié"], ["Dépréciation", "perte de valeur"], ["Asymptote", "niveau dont on s'approche"]],
  hook: S`Si un médicament diminue de moitié toutes les $4$ heures, disparaît-il un jour complètement?`,
  concepts: [
    ["1. Décroissance en pourcentage", S`Garde $1-r$ à chaque période.
${G([(t) => 1000 * 0.8 ** t], { view: { xmin: 0, xmax: 10, ymin: 0, ymax: 1100 }, step: { x: 1, y: 100 }, points: [P(0, 1000, "(0, 1000)"), P(3, 512, "(3, 512)")], xlabel: "t", ylabel: "A" })}`],
    ["2. Demi-vie et refroidissement", S`L'exposant $\frac th$ compte les demi-vies; pour le refroidissement, la différence décroît.`],
  ],
  tips: ["Factorise $=1-r$.", "$\\frac th$, et non $t$.", "Refroidissement : rajoute la température ambiante."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
