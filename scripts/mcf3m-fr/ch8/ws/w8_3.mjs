// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/ws/w8_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 8.3 — Present Value (teacher edition).
import { S, f, G, T, PVl, P } from "./wk.mjs";
const pv = (A0, r, m, t) => PVl(A0, r / m, m * t);

const EXAMPLES = [
  { title: "Annuel", q: S`Combien faut-il placer maintenant à $5\%$ composé annuellement pour avoir $6000$ dollars dans $4$ ans?`, fig: T({ n: 4, unit: "années", flows: [{ at: 0, label: f(pv(6000, 0.05, 1, 4)), up: false }, { at: 4, label: "6000" }] }),
    steps: [S`$PV=6000(1.05)^{-4}$.`, S`$\approx${f(pv(6000, 0.05, 1, 4))}$ dollars.`], ans: S`$\approx${f(pv(6000, 0.05, 1, 4))}$ dollars` },
  { title: "Trimestriel", q: S`Trouve la valeur actuelle de $12\,500$ dollars payables dans $6$ ans à $4.4\%$ composé trimestriellement.`, fig: T({ n: 24, unit: "trimestres", flows: [{ at: 0, label: f(pv(12500, 0.044, 4, 6)), up: false }, { at: 24, label: "12 500" }] }),
    steps: [S`$i=0.011$, $n=24$.`, S`$PV\approx${f(pv(12500, 0.044, 4, 6))}$.`], ans: S`$\approx${f(pv(12500, 0.044, 4, 6))}$ dollars` },
  { title: "Mensuel", q: S`Trouve la valeur actuelle de $4000$ dollars payables dans $30$ mois à $6\%$ composé mensuellement.`, fig: T({ n: 30, unit: "mois", flows: [{ at: 0, label: f(pv(4000, 0.06, 12, 2.5)), up: false }, { at: 30, label: "4000" }] }),
    steps: [S`$i=0.005$, $n=30$.`, S`$PV\approx${f(pv(4000, 0.06, 12, 2.5))}$.`], ans: S`$\approx${f(pv(4000, 0.06, 12, 2.5))}$ dollars` },
  { title: "L'intérêt gagné", q: S`Pour l'exemple trimestriel, combien d'intérêt gagne-t-on?`, fig: G([{ f: (t) => pv(12500, 0.044, 4, 6) * 1.011 ** (4 * t), color: "violet" }], { view: { xmin: 0, xmax: 6.5, ymin: 9000, ymax: 13000 }, step: { x: 1, y: 500 }, points: [P(6, 12500, "(6, 12 500)")] }),
    steps: [S`$I=12500-PV$.`, S`$\approx${f(12500 - pv(12500, 0.044, 4, 6))}$ dollars.`], ans: S`$\approx${f(12500 - pv(12500, 0.044, 4, 6))}$ dollars` },
  { title: "Semestriel", q: S`Trouve la valeur actuelle de $20\,000$ dollars payables dans $8$ ans à $3.8\%$ composé semestriellement.`, fig: T({ n: 16, unit: "semestres", flows: [{ at: 0, label: f(pv(20000, 0.038, 2, 8)), up: false }, { at: 16, label: "20 000" }] }),
    steps: [S`$i=0.019$, $n=16$.`, S`$PV\approx${f(pv(20000, 0.038, 2, 8))}$.`], ans: S`$\approx${f(pv(20000, 0.038, 2, 8))}$ dollars` },
  { title: "Maintenant ou plus tard", q: S`Qu'est-ce qui vaut le plus à $6\%$ composé mensuellement : $7000$ dollars maintenant ou $8000$ dollars dans $2$ ans?`, fig: T({ n: 24, unit: "mois", flows: [{ at: 0, label: "7000 auj.", up: false }, { at: 24, label: "8000" }] }),
    steps: [S`$PV$ de $8000$ : $\approx${f(pv(8000, 0.06, 12, 2))}$.`, S`$${f(pv(8000, 0.06, 12, 2))}>7000$ : les $8000$ plus tard.`], ans: S`$8000$ dans $2$ ans` },
  { title: "Deux paiements", q: S`Quel montant unique maintenant couvre $3000$ dollars dans $1$ an et $3000$ dollars dans $3$ ans à $4\%$ composé annuellement?`, fig: T({ n: 3, unit: "années", flows: [{ at: 0, label: "PV", up: false }, { at: 1, label: "3000" }, { at: 3, label: "3000" }] }),
    steps: [S`$3000(1.04)^{-1}\approx${f(PVl(3000, 0.04, 1))}$; $3000(1.04)^{-3}\approx${f(PVl(3000, 0.04, 3))}$.`, S`Total $\approx${f(PVl(3000, 0.04, 1) + PVl(3000, 0.04, 3))}$.`], ans: S`$\approx${f(PVl(3000, 0.04, 1) + PVl(3000, 0.04, 3))}$ dollars` },
  { title: "Le temps et PV", q: S`Trouve la PV de $5000$ dollars payables dans $2$, $6$ et $10$ ans à $5\%$ composé annuellement.`, fig: G([{ f: (t) => 5000 * 1.05 ** -t, color: "violet" }], { view: { xmin: 0, xmax: 12, ymin: 2500, ymax: 5200 }, step: { x: 2, y: 250 }, points: [P(2, +f(PVl(5000, 0.05, 2)), false), P(6, +f(PVl(5000, 0.05, 6)), false), P(10, +f(PVl(5000, 0.05, 10)), false)], ylabel: "PV" }),
    steps: [S`$\approx${f(PVl(5000, 0.05, 2))}$, $\approx${f(PVl(5000, 0.05, 6))}$, $\approx${f(PVl(5000, 0.05, 10))}$.`, S`PV diminue de façon exponentielle avec le temps.`], ans: S`$${f(PVl(5000, 0.05, 2))}$, $${f(PVl(5000, 0.05, 6))}$, $${f(PVl(5000, 0.05, 10))}$` },
  { title: "Le taux et PV", q: S`Trouve la PV de $10\,000$ dollars payables dans $10$ ans à $3\%$ et à $8\%$ composé annuellement.`, fig: G([{ f: (t) => 10000 * 1.03 ** -t, color: "green" }, { f: (t) => 10000 * 1.08 ** -t, color: "violet" }], { view: { xmin: 0, xmax: 11, ymin: 4000, ymax: 10500 }, step: { x: 1, y: 500 }, ylabel: "PV" }),
    steps: [S`$3\%$: $\approx${f(PVl(10000, 0.03, 10))}$.`, S`$8\%$ : $\approx${f(PVl(10000, 0.08, 10))}$ : taux plus élevé, PV plus petite.`], ans: S`$${f(PVl(10000, 0.03, 10))}$; $${f(PVl(10000, 0.08, 10))}$` },
];

const PROBLEMS = [
  { level: 1, q: S`Trouve la PV de $2000$ dollars payables dans $3$ ans à $4\%$ composé annuellement.`, ans: S`$\approx${f(PVl(2000, 0.04, 3))}$ dollars` },
  { level: 1, q: S`Trouve la PV de $1000$ dollars payables dans $2$ ans à $6\%$ composé semestriellement.`, ans: S`$\approx${f(pv(1000, 0.06, 2, 2))}$ dollars` },
  { level: 1, q: S`Écris la formule de PV et explique l'exposant négatif.`, ans: S`$PV=A(1+i)^{-n}$ : on divise par la croissance` },
  { level: 2, q: S`Trouve la PV de $15\,000$ dollars payables dans $5$ ans à $3.6\%$ composé mensuellement.`, ans: S`$\approx${f(pv(15000, 0.036, 12, 5))}$ dollars` },
  { level: 2, q: S`Trouve la PV de $9000$ dollars payables dans $4$ ans à $5\%$ composé trimestriellement, et l'intérêt gagné.`, ans: S`$\approx${f(pv(9000, 0.05, 4, 4))}$; $\approx${f(9000 - pv(9000, 0.05, 4, 4))}$` },
  { level: 2, q: S`Qu'est-ce qui vaut le plus à $5\%$ composé annuellement : $4500$ maintenant ou $5000$ dans $2$ ans?`, ans: S`PV $\approx${f(PVl(5000, 0.05, 2))}$ : les $4500$ maintenant` },
  { level: 2, q: S`Trouve la PV de $50\,000$ dollars payables dans $18$ ans à $4.5\%$ composé annuellement.`, ans: S`$\approx${f(PVl(50000, 0.045, 18))}$ dollars` },
  { level: 2, q: S`Trouve la PV de $2400$ dollars payables dans $9$ mois à $8\%$ composé mensuellement.`, ans: S`$\approx${f(pv(2400, 0.08, 12, 0.75))}$ dollars` },
  { level: 3, space: 5, q: S`Une étudiante a besoin de $4000$ dollars dans $1$ an et de $4000$ dollars dans $2$ ans. À $3\%$ composé mensuellement, combien faut-il placer maintenant?`, ans: S`$\approx${f(pv(4000, 0.03, 12, 1) + pv(4000, 0.03, 12, 2))}$ dollars` },
  { level: 3, space: 5, q: S`On rembourse maintenant une dette de $10\,000$ dollars payable dans $3$ ans, à $6\%$ composé trimestriellement. Combien paie-t-on maintenant, et combien économise-t-on?`, ans: S`$\approx${f(pv(10000, 0.06, 4, 3))}$; $\approx${f(10000 - pv(10000, 0.06, 4, 3))}$` },
  { level: 3, space: 5, q: S`Option A : $25\,000$ dollars maintenant. Option B : $15\,000$ dollars dans $1$ an et $15\,000$ dollars dans $4$ ans. À $7\%$ composé annuellement, laquelle est la meilleure?`, ans: S`B: PV $\approx${f(PVl(15000, 0.07, 1) + PVl(15000, 0.07, 4))}$ — ${PVl(15000, 0.07, 1) + PVl(15000, 0.07, 4) > 25000 ? "B" : "A"}` },
  { level: 3, space: 5, q: S`Comment la PV d'un montant fixe change-t-elle quand on double le temps? Montre-le avec $1000$ dollars à $6\%$ par an pour $5$ et $10$ ans.`, ans: S`$${f(PVl(1000, 0.06, 5))}$ et $${f(PVl(1000, 0.06, 10))}$ : le facteur est élevé au carré` },
  { level: 3, space: 5, q: S`Explique pourquoi la valeur actuelle est importante à la fois pour les prêteurs et pour les épargnants.`, ans: S`elle compare équitablement de l'argent à des moments différents` },
];

export const WS = {
  code: "8.3",
  title: "La valeur actuelle",
  bigideas: S`La valeur actuelle est le montant nécessaire maintenant pour atteindre un montant futur : $PV=A(1+i)^{-n}=\frac{A}{(1+i)^n}$, avec $i=\frac rm$ et $n=mt$. Elle est plus petite quand la durée est plus longue ou le taux plus élevé. Pour comparer des paiements faits à des moments différents, ramène-les tous à aujourd'hui et compare les valeurs actuelles.`,
  goals: ["Calculer la valeur actuelle.", "Trouver l'intérêt gagné.", "Comparer des paiements à des moments différents.", "Décrire l'effet du temps et du taux."],
  curriculum: "D1.3, D1.4",
  vocab: [["Valeur actuelle", "$A(1+i)^{-n}$"], ["Actualisation", "ramener l'argent en arrière"], ["Échéance", "date de fin"], ["Équivalentes", "même valeur à un taux donné"]],
  hook: S`Combien paierais-tu aujourd'hui pour une promesse de $10\,000$ dollars dans $10$ ans?`,
  concepts: [
    ["1. Remonter dans le temps", S`Divise par $(1+i)$ une fois par période.
${T({ n: 6, unit: "années", flows: [{ at: 0, label: "PV = A(1 + i)⁻ⁿ", up: false }, { at: 6, label: "A" }] })}`],
    ["2. Comparer", S`Ramène tous les paiements à la même date, puis additionne ou compare.`],
  ],
  tips: ["Exposant négatif.", "Mêmes $i$, $n$ que pour FV.", "Compare à une seule date."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
