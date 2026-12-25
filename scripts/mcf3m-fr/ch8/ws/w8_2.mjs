// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/ws/w8_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 8.2 — Compound Interest: Future Value (teacher edition).
import { S, f, G, T, A, P } from "./wk.mjs";
const fv = (P0, r, m, t) => A(P0, r / m, m * t);

const EXAMPLES = [
  { title: "i et n", q: S`Trouve $i$ et $n$ pour $7.2\%$ composé mensuellement pendant $6$ ans.`, fig: T({ n: 72, unit: "mois", flows: [{ at: 0, label: "P", up: false }, { at: 72, label: "A" }] }),
    steps: [S`$i=\frac{0.072}{12}=0.006$.`, S`$n=12\times6=72$.`], ans: S`$i=0.006$, $n=72$` },
  { title: "Trimestriel", q: S`Trouve la valeur future de $6000$ dollars à $5.2\%$ composé trimestriellement pendant $4$ ans.`, fig: T({ n: 16, unit: "trimestres", flows: [{ at: 0, label: "6000", up: false }, { at: 16, label: f(fv(6000, 0.052, 4, 4)) }] }),
    steps: [S`$i=0.013$, $n=16$.`, S`$A=6000(1.013)^{16}\approx${f(fv(6000, 0.052, 4, 4))}$.`], ans: S`$\approx${f(fv(6000, 0.052, 4, 4))}$ dollars` },
  { title: "Semestriel", q: S`Trouve la valeur future de $3500$ dollars à $4.4\%$ composé semestriellement pendant $9$ ans.`, fig: T({ n: 18, unit: "semestres", flows: [{ at: 0, label: "3500", up: false }, { at: 18, label: f(fv(3500, 0.044, 2, 9)) }] }),
    steps: [S`$i=0.022$, $n=18$.`, S`$A\approx${f(fv(3500, 0.044, 2, 9))}$.`], ans: S`$\approx${f(fv(3500, 0.044, 2, 9))}$ dollars` },
  { title: "Mensuel", q: S`Trouve la valeur future de $900$ dollars à $3\%$ composé mensuellement pendant $10$ ans.`, fig: G([{ f: (t) => fv(900, 0.03, 12, t), color: "violet" }], { view: { xmin: 0, xmax: 11, ymin: 800, ymax: 1300 }, step: { x: 1, y: 50 }, points: [P(10, +f(fv(900, 0.03, 12, 10)), f(fv(900, 0.03, 12, 10)))] }),
    steps: [S`$i=0.0025$, $n=120$.`, S`$A\approx${f(fv(900, 0.03, 12, 10))}$.`], ans: S`$\approx${f(fv(900, 0.03, 12, 10))}$ dollars` },
  { title: "L'intérêt gagné", q: S`Combien d'intérêt $6000$ dollars rapportent-ils à $5.2\%$ composé trimestriellement pendant $4$ ans?`, fig: G([{ f: (t) => fv(6000, 0.052, 4, t), color: "violet" }], { view: { xmin: 0, xmax: 5, ymin: 5800, ymax: 7600 }, step: { x: 1, y: 200 }, points: [P(4, +f(fv(6000, 0.052, 4, 4)), f(fv(6000, 0.052, 4, 4)))] }),
    steps: [S`$I=A-P$.`, S`$\approx${f(fv(6000, 0.052, 4, 4) - 6000)}$ dollars.`], ans: S`$\approx${f(fv(6000, 0.052, 4, 4) - 6000)}$ dollars` },
  { title: "Fréquence", q: S`Compare $5000$ dollars à $6\%$ pendant $8$ ans, composé annuellement, trimestriellement et mensuellement.`, fig: G([], { view: { xmin: 0, xmax: 4, ymin: 7900, ymax: 8100 }, step: { x: 1, y: 25 }, xlabel: "fréquence", points: [P(1, +f(fv(5000, 0.06, 1, 8)), "annuel"), P(2, +f(fv(5000, 0.06, 4, 8)), "trimestriellement"), P(3, +f(fv(5000, 0.06, 12, 8)), "mensuellement")] }),
    steps: [S`Annuel $\approx${f(fv(5000, 0.06, 1, 8))}$; trimestriel $\approx${f(fv(5000, 0.06, 4, 8))}$.`, S`Mensuel $\approx${f(fv(5000, 0.06, 12, 8))}$ : plus c'est fréquent, mieux c'est.`], ans: S`le mensuel est le plus grand` },
  { title: "Taux effectif", q: S`Trouve le taux effectif annuel de $5\%$ composé trimestriellement.`, fig: G([{ f: (t) => 1000 * 1.0125 ** (4 * t), color: "violet" }], { view: { xmin: 0, xmax: 5, ymin: 950, ymax: 1300 }, step: { x: 1, y: 50 } }),
    steps: [S`$(1.0125)^4\approx${(1.0125 ** 4).toFixed(6)}$.`, S`Taux effectif $\approx${f((1.0125 ** 4 - 1) * 100)}\%$.`], ans: S`$\approx${f((1.0125 ** 4 - 1) * 100)}\%$` },
  { title: "Un CPG", q: S`Un CPG de $5$ ans paie $3.3\%$ composé semestriellement sur $10\,000$ dollars. Trouve sa valeur à l'échéance.`, fig: T({ n: 10, unit: "semestres", flows: [{ at: 0, label: "10 000", up: false }, { at: 10, label: f(fv(10000, 0.033, 2, 5)) }] }),
    steps: [S`$i=0.0165$, $n=10$.`, S`$A\approx${f(fv(10000, 0.033, 2, 5))}$.`], ans: S`$\approx${f(fv(10000, 0.033, 2, 5))}$ dollars` },
  { title: "Quotidien", q: S`Trouve la valeur future de $2000$ dollars à $2.9\%$ composé quotidiennement pendant $3$ ans.`, fig: G([{ f: (t) => fv(2000, 0.029, 365, t), color: "violet" }], { view: { xmin: 0, xmax: 3.5, ymin: 1950, ymax: 2250 }, step: { x: 0.5, y: 50 } }),
    steps: [S`$i=\frac{0.029}{365}$, $n=1095$.`, S`$A\approx${f(fv(2000, 0.029, 365, 3))}$.`], ans: S`$\approx${f(fv(2000, 0.029, 365, 3))}$ dollars` },
];

const PROBLEMS = [
  { level: 1, q: S`Trouve $i$ et $n$ : $4.8\%$ composé trimestriellement pendant $7$ ans.`, ans: S`$0.012$; $28$` },
  { level: 1, q: S`Trouve $A$ : $1000$ dollars à $6\%$ composé semestriellement pendant $2$ ans.`, ans: S`$\approx${f(fv(1000, 0.06, 2, 2))}$ dollars` },
  { level: 1, q: S`Trouve $A$ : $500$ dollars à $12\%$ composé mensuellement pendant $1$ an.`, ans: S`$\approx${f(fv(500, 0.12, 12, 1))}$ dollars` },
  { level: 2, q: S`Trouve $A$ : $7500$ dollars à $3.6\%$ composé mensuellement pendant $6$ ans.`, ans: S`$\approx${f(fv(7500, 0.036, 12, 6))}$ dollars` },
  { level: 2, q: S`Trouve l'intérêt : $2200$ dollars à $5\%$ composé trimestriellement pendant $3$ ans.`, ans: S`$\approx${f(fv(2200, 0.05, 4, 3) - 2200)}$ dollars` },
  { level: 2, q: S`Trouve le taux effectif annuel de $9\%$ composé mensuellement.`, ans: S`$\approx${f(((1 + 0.09 / 12) ** 12 - 1) * 100)}\%$` },
  { level: 2, q: S`Trouve $A$ : $4000$ dollars à $2.5\%$ composé annuellement pendant $15$ ans.`, ans: S`$\approx${f(fv(4000, 0.025, 1, 15))}$ dollars` },
  { level: 2, q: S`Trouve $A$ : $1500$ dollars à $4\%$ composé semestriellement pendant $30$ mois.`, ans: S`$1500(1.02)^5\approx${f(1500 * 1.02 ** 5)}$ dollars` },
  { level: 3, space: 5, q: S`Qu'est-ce qui est meilleur pour $8000$ dollars sur $6$ ans : $4.5\%$ composé annuellement ou $4.4\%$ composé mensuellement?`, ans: S`$\approx${f(fv(8000, 0.045, 1, 6))}$ vs $\approx${f(fv(8000, 0.044, 12, 6))}$: ${fv(8000, 0.044, 12, 6) > fv(8000, 0.045, 1, 6) ? "mensuellement" : "annuellement"}` },
  { level: 3, space: 5, q: S`On place $3000$ dollars à $6\%$ composé trimestriellement pendant $2$ ans, puis le total à $4\%$ composé mensuellement pendant $3$ ans de plus. Trouve le montant final.`, ans: S`$\approx${f(fv(fv(3000, 0.06, 4, 2), 0.04, 12, 3))}$ dollars` },
  { level: 3, space: 5, q: S`Combien $10\,000$ dollars rapportent-ils de plus à $5\%$ pendant $20$ ans si le taux est composé mensuellement plutôt qu'annuellement?`, ans: S`$\approx${f(fv(10000, 0.05, 12, 20) - fv(10000, 0.05, 1, 20))}$ dollars` },
  { level: 3, space: 5, q: S`Explique pourquoi le gain d'une capitalisation quotidienne au lieu de mensuelle est très petit.`, ans: S`le supplément d'intérêt sur l'intérêt par an est minuscule` },
  { level: 3, space: 5, q: S`Trouve le taux effectif annuel de $4\%$ composé semestriellement, et sers-t'en pour trouver la valeur de $5000$ dollars après $10$ ans.`, ans: S`$4.04\%$; $\approx${f(fv(5000, 0.04, 2, 10))}$ dollars` },
];

export const WS = {
  code: "8.2",
  title: "Intérêt composé : valeur future",
  bigideas: S`Pour une capitalisation $m$ fois par an à un taux annuel $r$ pendant $t$ ans : $i=\frac rm$, $n=mt$ et $A=P(1+i)^n$. L'intérêt gagné est $A-P$. Une capitalisation plus fréquente rapporte plus, mais de moins en moins. Le taux effectif annuel $(1+i)^m-1$ permet de comparer les offres équitablement.`,
  goals: ["Trouve $i$ et $n$.", "Calculer la valeur future.", "Trouver l'intérêt gagné.", "Comparer les fréquences; taux effectif."],
  curriculum: "D1.2, D1.3, D1.5",
  vocab: [["$m$", "périodes par an"], ["$i$", "$\\frac rm$"], ["$n$", "$mt$"], ["Taux effectif", "$(1+i)^m-1$"]],
  hook: S`Est-ce que $6\%$ composé mensuellement donne vraiment plus que $6\%$ par an?`,
  concepts: [
    ["1. Compter les périodes", S`Tout se compte en périodes.
${T({ n: 12, unit: "trimestres", flows: [{ at: 0, label: "P", up: false }, { at: 12, label: "A = P(1 + i)ⁿ" }] })}`],
    ["2. Fréquence", S`Annuel < semestriel < trimestriel < mensuel < quotidien, avec des gains de plus en plus petits.`],
  ],
  tips: ["$i=r/m$, $n=mt$.", "$I=A-P$.", "Une seule ligne sur la calculatrice."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
