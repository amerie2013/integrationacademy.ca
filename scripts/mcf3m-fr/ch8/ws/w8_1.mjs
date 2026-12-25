// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/ws/w8_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 8.1 — Simple and Compound Interest (teacher edition).
import { S, f, G, A, P, firstN } from "./wk.mjs";

const EXAMPLES = [
  { title: "Intérêt simple", q: S`Trouve l'intérêt simple et le montant pour $3200$ dollars à $3.5\%$ par an pendant $4$ ans.`, fig: G([{ f: (t) => 3200 + 112 * t, color: "green" }], { view: { xmin: 0, xmax: 6, ymin: 3000, ymax: 4000 }, step: { x: 1, y: 100 }, points: [P(4, 3648, "(4, 3648)")] }),
    steps: [S`$I=3200(0.035)(4)=448$ dollars.`, S`$A=3200+448=3648$ dollars.`], ans: S`$I=448$, $A=3648$ dollars` },
  { title: "Mois", q: S`Trouve l'intérêt simple sur $1500$ dollars à $6\%$ par an pendant $8$ mois.`, fig: G([{ f: (t) => 1500 + 90 * t, color: "green" }], { view: { xmin: 0, xmax: 1.2, ymin: 1450, ymax: 1620 }, step: { x: 0.25, y: 20 }, points: [P(0.67, 1560, "(8/12, 1560)")] }),
    steps: [S`$t=\frac8{12}$ an.`, S`$I=1500(0.06)\left(\frac8{12}\right)=60$ dollars.`], ans: S`$60$ dollars` },
  { title: "Trouver le taux", q: S`$2000$ dollars rapportent $250$ dollars d'intérêt simple en $5$ ans. Trouve le taux.`, fig: G([{ f: (t) => 2000 + 50 * t, color: "green" }], { view: { xmin: 0, xmax: 6, ymin: 1900, ymax: 2350 }, step: { x: 1, y: 50 }, points: [P(5, 2250, "(5, 2250)")] }),
    steps: [S`$r=\frac{250}{2000\times5}=0.025$.`, S`$2.5\%$ par an.`], ans: S`$2.5\%$` },
  { title: "Trouver le temps", q: S`Combien de temps faut-il à $800$ dollars pour rapporter $96$ dollars à $4\%$ d'intérêt simple?`, fig: G([{ f: (t) => 800 + 32 * t, color: "green" }], { view: { xmin: 0, xmax: 4, ymin: 750, ymax: 950 }, step: { x: 0.5, y: 25 }, points: [P(3, 896, "(3, 896)")] }),
    steps: [S`$t=\frac{96}{800(0.04)}=\frac{96}{32}$.`, S`$t=3$ ans.`], ans: S`$3$ ans` },
  { title: "Composé, année par année", q: S`$5000$ dollars rapportent $4\%$ composé annuellement. Trouve le solde après chacune des $3$ années.`, fig: G([{ f: (t) => 5000 * 1.04 ** t, color: "violet" }], { view: { xmin: 0, xmax: 4, ymin: 4800, ymax: 5800 }, step: { x: 1, y: 100 }, points: [P(1, 5200, "5200"), P(2, 5408, "5408"), P(3, 5624.32, "5624.32")] }),
    steps: [S`$5000\times1.04=5200$.`, S`$5200\times1.04=5408$.`, S`$5408\times1.04=5624.32$.`], ans: S`$5200$, $5408$, $5624.32$ dollars` },
  { title: "Formule", q: S`Trouve $A$ pour $5000$ dollars à $4\%$ composé annuellement pendant $12$ ans.`, fig: G([{ f: (t) => 5000 * 1.04 ** t, color: "violet" }], { view: { xmin: 0, xmax: 14, ymin: 4500, ymax: 9000 }, step: { x: 2, y: 500 }, points: [P(12, +f(A(5000, 0.04, 12)), `(12, ${f(A(5000, 0.04, 12))})`)] }),
    steps: [S`$A=5000(1.04)^{12}$.`, S`$\approx${f(A(5000, 0.04, 12))}$ dollars.`], ans: S`$\approx${f(A(5000, 0.04, 12))}$ dollars` },
  { title: "Comparer", q: S`Compare pour $5000$ dollars à $4\%$ pendant $12$ ans : intérêt simple et intérêt composé annuellement.`, fig: G([{ f: (t) => 5000 + 200 * t, color: "green" }, { f: (t) => 5000 * 1.04 ** t, color: "violet" }], { view: { xmin: 0, xmax: 14, ymin: 4500, ymax: 9000 }, step: { x: 2, y: 500 }, points: [P(12, 7400, "simple 7400", "green")] }),
    steps: [S`Simple : $5000(1.48)=7400$.`, S`Composé : $\approx${f(A(5000, 0.04, 12))}$; différence $\approx${f(A(5000, 0.04, 12) - 7400)}$.`], ans: S`le composé rapporte $\approx${f(A(5000, 0.04, 12) - 7400)}$ dollars de plus` },
  { title: "L'intérêt d'une année", q: S`Pour $5000$ dollars à $4\%$ composé annuellement, trouve l'intérêt gagné pendant l'année $12$ seulement.`, fig: G([{ f: (t) => 5000 * 1.04 ** t, color: "violet" }], { view: { xmin: 9, xmax: 13, ymin: 7000, ymax: 8300 }, step: { x: 1, y: 100 }, points: [P(11, +f(A(5000, 0.04, 11)), f(A(5000, 0.04, 11))), P(12, +f(A(5000, 0.04, 12)), f(A(5000, 0.04, 12)))] }),
    steps: [S`$A(11)\approx${f(A(5000, 0.04, 11))}$.`, S`$A(12)-A(11)\approx${f(A(5000, 0.04, 12) - A(5000, 0.04, 11))}$ dollars (contre $200$ en simple).`], ans: S`$\approx${f(A(5000, 0.04, 12) - A(5000, 0.04, 11))}$ dollars` },
  { title: "Doublement", q: S`Combien d'années entières faut-il pour que l'argent double à $7\%$ composé annuellement? à $7\%$ d'intérêt simple?`, fig: G([{ f: (t) => 1000 * 1.07 ** t, color: "violet" }, { f: (t) => 1000 + 70 * t, color: "green" }], { view: { xmin: 0, xmax: 16, ymin: 800, ymax: 2600 }, step: { x: 2, y: 200 }, lines: [{ m: 0, b: 2000, color: "red", dash: true }] }),
    steps: [S`$1.07^{10}\approx${(1.07 ** 10).toFixed(4)}$, $1.07^{11}\approx${(1.07 ** 11).toFixed(4)}$ : le composé atteint le double pendant l'année $${firstN((n) => 1.07 ** n >= 2)}$.`, S`Simple : $1+0.07t=2\Rightarrow t\approx14.29$ ans.`], ans: S`$${firstN((n) => 1.07 ** n >= 2)}$ ans contre $\approx14.29$ ans` },
];

const PROBLEMS = [
  { level: 1, q: S`Trouve l'intérêt simple sur $750$ dollars à $5\%$ pendant $6$ ans.`, ans: S`$225$ dollars` },
  { level: 1, q: S`Trouve le montant : $1200$ dollars à $2\%$ d'intérêt simple pendant $3$ ans.`, ans: S`$1272$ dollars` },
  { level: 1, q: S`Trouve $A$ : $1000$ dollars à $3\%$ composé annuellement pendant $2$ ans.`, ans: S`$1060.90$ dollars` },
  { level: 2, q: S`$4000$ dollars rapportent $360$ dollars en $3$ ans d'intérêt simple. Trouve le taux.`, ans: S`$3\%$` },
  { level: 2, q: S`Trouve $A$ : $2500$ dollars à $6\%$ composé annuellement pendant $7$ ans.`, ans: S`$\approx${f(A(2500, 0.06, 7))}$ dollars` },
  { level: 2, q: S`Trouve l'intérêt composé sur $900$ dollars à $5\%$ composé annuellement pendant $4$ ans.`, ans: S`$\approx${f(A(900, 0.05, 4) - 900)}$ dollars` },
  { level: 2, q: S`Fais une table année par année pour $1000$ dollars à $8\%$ composé annuellement pendant $3$ ans.`, ans: S`$1080,\ 1166.40,\ 1259.71$` },
  { level: 2, q: S`Combien de temps faut-il pour que $600$ dollars rapportent $90$ dollars à $2.5\%$ d'intérêt simple?`, ans: S`$6$ ans` },
  { level: 3, space: 5, q: S`Offre A : $4\%$ d'intérêt simple. Offre B : $3.5\%$ composé annuellement. Pour $10\,000$ dollars, laquelle est la meilleure après $10$ ans? après $20$ ans?`, ans: S`10 ans: A $14\,000$ vs B $\approx${f(A(10000, 0.035, 10))}$ (A); 20 ans: A $18\,000$ vs B $\approx${f(A(10000, 0.035, 20))}$ (B)` },
  { level: 3, space: 5, q: S`Quel taux simple donne le même montant que $8\%$ composé annuellement sur $3$ ans?`, ans: S`$1+3r=1.259712$: $\approx8.66\%$` },
  { level: 3, space: 5, q: S`Combien d'années entières faut-il pour que l'argent triple à $9\%$ composé annuellement?`, ans: S`$${firstN((n) => 1.09 ** n >= 3)}$ ans` },
  { level: 3, space: 5, q: S`Explique, à l'aide des graphiques, pourquoi l'intérêt composé est exponentiel et l'intérêt simple, linéaire.`, ans: S`le composé multiplie par $1+i$; le simple ajoute $Pr$` },
  { level: 3, space: 5, q: S`Une banque prête $2000$ dollars à $1.5\%$ composé annuellement; un ami les prête pour $100$ dollars d'intérêt simple par an. Lequel coûte le moins sur $5$ ans?`, ans: S`banque : $\approx${f(A(2000, 0.015, 5) - 2000)}$; ami : $500$ — la banque` },
];

export const WS = {
  code: "8.1",
  title: "Intérêt simple et intérêt composé",
  bigideas: S`L'intérêt simple est gagné sur le capital seulement : $I=Prt$, $A=P(1+rt)$ — croissance linéaire. L'intérêt composé s'ajoute au solde, qui rapporte ensuite de l'intérêt : avec une capitalisation annuelle, $A=P(1+i)^n$ — croissance exponentielle. Sur une longue période, l'intérêt composé rapporte beaucoup plus.`,
  goals: ["Utiliser $I=Prt$.", "Trouver un taux ou un temps inconnu.", "Calculer l'intérêt composé année par année et avec la formule.", "Comparer les deux."],
  curriculum: "D1.1, D1.2, D1.3",
  vocab: [["Capital", "montant de départ $P$"], ["Intérêt simple", "$I=Prt$"], ["Intérêt composé", "de l'intérêt sur l'intérêt"], ["Montant", "$A=P+I$"]],
  hook: S`Préférerais-tu gagner $5\%$ d'intérêt simple ou $5\%$ composé annuellement pendant $30$ ans?`,
  concepts: [
    ["1. Simple ou composé", S`Simple : même intérêt chaque année. Composé : l'intérêt augmente avec le solde.
${G([{ f: (t) => 1000 + 50 * t, color: "green" }, { f: (t) => 1000 * 1.05 ** t, color: "violet" }], { view: { xmin: 0, xmax: 30, ymin: 800, ymax: 4500 }, step: { x: 5, y: 500 } })}`],
    ["2. Formules", S`$I=Prt$; $A=P(1+i)^n$ où $i$ est le taux par an et $n$, le nombre d'années.`],
  ],
  tips: ["Taux sous forme décimale.", "Mois ÷ 12.", "Arrondis à la fin."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
