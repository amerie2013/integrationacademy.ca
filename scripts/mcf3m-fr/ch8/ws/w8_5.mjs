// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/ws/w8_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 8.5 — Annuities: Future Value (teacher edition).
import { S, f, G, T, FVa, SINK, P, pays, firstN } from "./wk.mjs";

const EXAMPLES = [
  { title: "En additionnant", q: S`$800$ dollars à la fin de chaque année pendant $3$ ans à $6\%$ composé annuellement. Trouve la FV en additionnant.`, fig: T({ n: 3, unit: "années", flows: [...pays(3, "800"), { at: 3, label: "FV" }] }),
    steps: [S`$800(1.06)^2+800(1.06)+800=898.88+848+800$.`, S`$=2546.88$ dollars.`], ans: S`$2546.88$ dollars` },
  { title: "Vérification avec la formule", q: S`Vérifie l'exemple précédent avec la formule.`, fig: T({ n: 3, unit: "années", flows: [...pays(3, "800"), { at: 3, label: "2546.88" }] }),
    steps: [S`$FV=800\cdot\frac{1.06^3-1}{0.06}$.`, S`$=800(3.1836)=2546.88$ \checkmark`], ans: S`$2546.88$ dollars` },
  { title: "Mensuel", q: S`$125$ dollars à la fin de chaque mois pendant $6$ ans à $3.6\%$ composé mensuellement.`, fig: T({ n: 72, unit: "mois", flows: [...pays(72, "125"), { at: 72, label: f(FVa(125, 0.003, 72)) }] }),
    steps: [S`$i=0.003$, $n=72$.`, S`$FV\approx${f(FVa(125, 0.003, 72))}$.`], ans: S`$\approx${f(FVa(125, 0.003, 72))}$ dollars` },
  { title: "Intérêt", q: S`Pour le plan mensuel, trouve les dépôts et l'intérêt.`, fig: G([{ f: (t) => FVa(125, 0.003, 12 * t), color: "violet" }, { f: (t) => 1500 * t, color: "green" }], { view: { xmin: 0, xmax: 6.5, ymin: 0, ymax: 10500 }, step: { x: 1, y: 1000 } }),
    steps: [S`Dépôts $72\times125=9000$.`, S`Intérêt $\approx${f(FVa(125, 0.003, 72) - 9000)}$.`], ans: S`$\approx${f(FVa(125, 0.003, 72) - 9000)}$ dollars` },
  { title: "Trimestriel", q: S`$600$ dollars à la fin de chaque trimestre pendant $10$ ans à $5\%$ composé trimestriellement.`, fig: T({ n: 40, unit: "trimestres", flows: [...pays(40, "600"), { at: 40, label: f(FVa(600, 0.0125, 40)) }] }),
    steps: [S`$i=0.0125$, $n=40$.`, S`$FV\approx${f(FVa(600, 0.0125, 40))}$.`], ans: S`$\approx${f(FVa(600, 0.0125, 40))}$ dollars` },
  { title: "Versement pour un objectif", q: S`Quel dépôt mensuel à $4.2\%$ composé mensuellement donne $15\,000$ dollars en $4$ ans?`, fig: T({ n: 48, unit: "mois", flows: [...pays(48, "R"), { at: 48, label: "15 000" }] }),
    steps: [S`$R=\frac{15000(0.0035)}{1.0035^{48}-1}$.`, S`$\approx${f(SINK(15000, 0.0035, 48))}$ par mois.`], ans: S`$\approx${f(SINK(15000, 0.0035, 48))}$ dollars` },
  { title: "Le taux compte", q: S`$200$ dollars par mois pendant $15$ ans à $3\%$ ou à $6\%$ composé mensuellement.`, fig: G([{ f: (t) => FVa(200, 0.0025, 12 * t), color: "green" }, { f: (t) => FVa(200, 0.005, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 16, ymin: 0, ymax: 60000 }, step: { x: 2, y: 5000 } }),
    steps: [S`$3\%$: $\approx${f(FVa(200, 0.0025, 180))}$.`, S`$6\%$: $\approx${f(FVa(200, 0.005, 180))}$.`], ans: S`$${f(FVa(200, 0.0025, 180))}$ vs $${f(FVa(200, 0.005, 180))}$` },
  { title: "Le temps compte", q: S`$100$ dollars par mois à $5\%$ composé mensuellement pendant $10$, $20$ et $30$ ans.`, fig: G([{ f: (t) => FVa(100, 0.05 / 12, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 31, ymin: 0, ymax: 90000 }, step: { x: 5, y: 10000 } }),
    steps: [S`$\approx${f(FVa(100, 0.05 / 12, 120))}$, $\approx${f(FVa(100, 0.05 / 12, 240))}$, $\approx${f(FVa(100, 0.05 / 12, 360))}$.`, S`Tripler le temps multiplie la FV par environ $${(FVa(100, 0.05 / 12, 360) / FVa(100, 0.05 / 12, 120)).toFixed(1)}$.`], ans: S`croît beaucoup plus vite que les dépôts` },
  { title: "Combien de versements?", q: S`Combien de dépôts de fin d'année de $2000$ à $6\%$ composé annuellement faut-il pour atteindre $25\,000$ dollars pour la première fois?`, fig: G([{ f: (t) => FVa(2000, 0.06, t), color: "violet" }], { view: { xmin: 0, xmax: 12, ymin: 0, ymax: 30000 }, step: { x: 1, y: 2500 }, lines: [{ m: 0, b: 25000, color: "green", dash: true }] }),
    steps: [S`Essaie $n$ : FV$(9)\approx${f(FVa(2000, 0.06, 9))}$, FV$(10)\approx${f(FVa(2000, 0.06, 10))}$.`, S`$${firstN((n) => FVa(2000, 0.06, n) >= 25000)}$ dépôts.`], ans: S`$${firstN((n) => FVa(2000, 0.06, n) >= 25000)}$` },
];

const PROBLEMS = [
  { level: 1, q: S`FV de $1000$ à la fin de chaque année pendant $3$ ans à $5\%$ composé annuellement.`, ans: S`$3152.50$ dollars` },
  { level: 1, q: S`Trouve $i$ et $n$ : dépôts mensuels pendant $7$ ans à $6\%$ composé mensuellement.`, ans: S`$0.005$; $84$` },
  { level: 1, q: S`Total des dépôts : $75$ dollars par semaine pendant $1$ an.`, ans: S`$3900$ dollars` },
  { level: 2, q: S`FV de $250$ par mois pendant $5$ ans à $4.8\%$ composé mensuellement.`, ans: S`$\approx${f(FVa(250, 0.004, 60))}$ dollars` },
  { level: 2, q: S`FV de $1500$ par trimestre pendant $8$ ans à $6\%$ composé trimestriellement.`, ans: S`$\approx${f(FVa(1500, 0.015, 32))}$ dollars` },
  { level: 2, q: S`Intérêt gagné avec $50$ par mois pendant $10$ ans à $3\%$ composé mensuellement.`, ans: S`$\approx${f(FVa(50, 0.0025, 120) - 6000)}$ dollars` },
  { level: 2, q: S`Dépôt mensuel pour $8000$ dollars dans $3$ ans à $3.6\%$ composé mensuellement.`, ans: S`$\approx${f(SINK(8000, 0.003, 36))}$ dollars` },
  { level: 2, q: S`FV de $3000$ par an pendant $25$ ans à $7\%$ composé annuellement.`, ans: S`$\approx${f(FVa(3000, 0.07, 25))}$ dollars` },
  { level: 3, space: 5, q: S`Ali épargne $150$ par mois pendant $10$ ans à $5.4\%$ composé mensuellement, puis laisse l'argent $5$ ans de plus. Trouve la valeur finale.`, ans: S`$\approx${f(FVa(150, 0.0045, 120) * 1.0045 ** 60)}$ dollars` },
  { level: 3, space: 5, q: S`Qu'est-ce qui donne le plus après $20$ ans à $6\%$ composé mensuellement : $300$ par mois pendant $10$ ans puis laissé à croître, ou $300$ par mois seulement pendant les $10$ dernières années?`, ans: S`tôt : $\approx${f(FVa(300, 0.005, 120) * 1.005 ** 120)}$; tard : $\approx${f(FVa(300, 0.005, 120))}$ — tôt` },
  { level: 3, space: 5, q: S`Quel dépôt trimestriel à $4\%$ composé trimestriellement donne $100\,000$ dollars en $20$ ans?`, ans: S`$\approx${f(SINK(100000, 0.01, 80))}$ dollars` },
  { level: 3, space: 5, q: S`Combien de dépôts mensuels de $400$ à $4.8\%$ composé mensuellement faut-il pour atteindre $20\,000$ pour la première fois?`, ans: S`$${firstN((n) => FVa(400, 0.004, n) >= 20000)}$ dépôts` },
  { level: 3, space: 5, q: S`Explique pourquoi le dernier versement d'une annuité de fin de période ne rapporte pas d'intérêt.`, ans: S`il est fait au moment où l'on mesure la FV` },
];

export const WS = {
  code: "8.5",
  title: "Annuités : valeur future",
  bigideas: S`Une annuité simple de fin de période a des versements égaux $R$ à la fin de chaque période, capitalisés à chaque période. Chaque versement croît pendant une durée différente; en additionnant, on obtient $FV=R\cdot\frac{(1+i)^n-1}{i}$. Intérêt gagné $=FV-nR$. Le versement nécessaire pour un objectif est $R=\frac{FV\cdot i}{(1+i)^n-1}$. Commencer tôt a un effet énorme.`,
  goals: ["Tracer la droite du temps d'une annuité.", "Calculer FV.", "Trouver l'intérêt gagné.", "Trouver le versement pour un objectif."],
  curriculum: "D2.1, D2.2, D2.4, D2.5",
  vocab: [["Annuité", "versements réguliers égaux"], ["De fin de période", "versements à la fin de la période"], ["$R$", "versement régulier"], ["$FV$", "$R\\frac{(1+i)^n-1}{i}$"]],
  hook: S`Est-ce que $100$ dollars par mois pendant $40$ ans valent plus que $200$ par mois pendant $20$ ans?`,
  concepts: [
    ["1. Additionner des versements qui croissent", S`Le premier versement croît pendant $n-1$ périodes, le dernier pendant $0$.
${T({ n: 5, unit: "années", flows: [...pays(5, "R"), { at: 5, label: "FV" }] })}`],
    ["2. Formule", S`$FV=R\cdot\frac{(1+i)^n-1}{i}$.`],
  ],
  tips: ["Utilise la période des versements pour $i$.", "Des parenthèses autour de $(1+i)^n-1$.", "Intérêt $=FV-nR$."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
