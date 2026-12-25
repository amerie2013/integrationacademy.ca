// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/written.mjs — modifier i18n/, pas ce fichier.
// MCF3M chapter 8 written-response questions (Part C of printed tests), each with a figure and a marking guide.
import { timelineSvg, fDoc, P } from "./ffig.mjs";
import { lesson } from "../plan.mjs";
const S = String.raw;
const W = (code, difficulty, points, prompt, feedback, fig) => ({ topic: lesson(code).full, difficulty, points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });
const f = (v) => (Math.round(v * 100) / 100).toFixed(2);
const FVa = (R, i, n) => (R * ((1 + i) ** n - 1)) / i;
const PVa = (R, i, n) => (R * (1 - (1 + i) ** -n)) / i;
const PMT = (PV, i, n) => (PV * i) / (1 - (1 + i) ** -n);
const SINK = (FV, i, n) => (FV * i) / ((1 + i) ** n - 1);
const firstN = (fn) => { let n = 0; while (!fn(n)) n++; return n; };
const pays = (n, label, up = false) => Array.from({ length: n }, (_, k) => ({ at: k + 1, label, up }));

export const WRITTEN = [
  W("8.1", "medium", 4, S`On place $3600$ dollars pendant $5$ ans à $4\%$. (a) Trouve le montant avec l'intérêt simple. (b) Trouve le montant composé annuellement. (c) Explique la différence à l'aide du graphique.`,
    S`(a) $3600(1.2)=4320$. (b) $3600(1.04)^5\approx${f(3600 * 1.04 ** 5)}$. (c) le composé rapporte de l'intérêt sur l'intérêt : courbe au-dessus de la droite. [1, 2, 1.]`,
    fDoc([{ f: (t) => 3600 + 144 * t, color: "green" }, { f: (t) => 3600 * 1.04 ** t, color: "violet" }], { view: { xmin: 0, xmax: 6, ymin: 3400, ymax: 4500 }, step: { x: 1, y: 100 } })),
  W("8.1", "hard", 5, S`Offre A : $6.5\%$ d'intérêt simple. Offre B : $5.5\%$ composé annuellement, sur $8000$ dollars. (a) Trouve les deux montants après $10$ ans. (b) Trouve la première année entière où B est plus grand. (c) Recommande une offre pour un placement de $15$ ans.`,
    S`(a) A $13\,200$; B $\approx${f(8000 * 1.055 ** 10)}$. (b) année $${firstN((n) => n > 0 && 1.055 ** n > 1 + 0.065 * n)}$. (c) B : la capitalisation l'emporte sur de longues durées. [2, 2, 1.]`,
    fDoc([{ f: (t) => 8000 + 520 * t, color: "green" }, { f: (t) => 8000 * 1.055 ** t, color: "violet" }], { view: { xmin: 0, xmax: 20, ymin: 7000, ymax: 24000 }, step: { x: 2, y: 2000 } })),
  W("8.2", "medium", 4, S`On place $5500$ dollars à $4.8\%$ composé mensuellement pendant $6$ ans. (a) Donne $i$ et $n$. (b) Trouve la valeur future. (c) Trouve l'intérêt gagné.`,
    S`(a) $0.004$; $72$. (b) $\approx${f(5500 * 1.004 ** 72)}$. (c) $\approx${f(5500 * 1.004 ** 72 - 5500)}$. [1, 2, 1.]`,
    timelineSvg({ n: 72, unit: "mois", flows: [{ at: 0, label: "5500", up: false }, { at: 72, label: "A = ?" }] })),
  W("8.2", "hard", 5, S`Pour $10\,000$ dollars sur $8$ ans : (a) trouve le montant à $5\%$ composé annuellement et mensuellement; (b) trouve chaque taux effectif annuel; (c) explique pourquoi le gain de la capitalisation mensuelle est petit.`,
    S`(a) $\approx${f(10000 * 1.05 ** 8)}$; $\approx${f(10000 * (1 + 0.05 / 12) ** 96)}$. (b) $5\%$; $\approx${f(((1 + 0.05 / 12) ** 12 - 1) * 100)}\%$. (c) l'intérêt sur l'intérêt arrive seulement un peu plus tôt. [2, 2, 1.]`,
    fDoc([{ f: (t) => 10000 * 1.05 ** t, color: "green" }, { f: (t) => 10000 * (1 + 0.05 / 12) ** (12 * t), color: "violet" }], { view: { xmin: 0, xmax: 9, ymin: 9000, ymax: 15500 }, step: { x: 1, y: 500 } })),
  W("8.3", "medium", 4, S`(a) Trouve la valeur actuelle de $9000$ dollars payables dans $4$ ans à $5.2\%$ composé trimestriellement. (b) Trouve l'intérêt gagné. (c) Explique pourquoi PV est inférieure à $9000$.`,
    S`(a) $9000(1.013)^{-16}\approx${f(9000 * 1.013 ** -16)}$. (b) $\approx${f(9000 - 9000 * 1.013 ** -16)}$. (c) l'argent placé maintenant croît. [2, 1, 1.]`,
    timelineSvg({ n: 16, unit: "trimestres", flows: [{ at: 0, label: "PV = ?", up: false }, { at: 16, label: "9000" }] })),
  W("8.3", "hard", 5, S`Option A : $15\,000$ dollars maintenant. Option B : $8000$ dollars dans $1$ an et $9000$ dollars dans $3$ ans. L'argent rapporte $6\%$ composé mensuellement. (a) Trouve la PV de l'option B. (b) Quelle option est la meilleure? (c) À quel taux seraient-elles à peu près égales — plus élevé ou plus bas que $6\%$? Explique.`,
    S`(a) $\approx${f(8000 * 1.005 ** -12 + 9000 * 1.005 ** -36)}$. (b) ${8000 * 1.005 ** -12 + 9000 * 1.005 ** -36 > 15000 ? "B" : "A"}. (c) ${8000 * 1.005 ** -12 + 9000 * 1.005 ** -36 > 15000 ? "plus élevé : un taux plus élevé diminue la PV de B" : "plus bas : un taux plus bas augmente la PV de B"}. [2, 1, 2.]`,
    timelineSvg({ n: 3, unit: "années", flows: [{ at: 0, label: "A: 15 000", up: false }, { at: 1, label: "8000" }, { at: 3, label: "9000" }] })),
  W("8.4", "medium", 4, S`(a) $4500$ dollars sont devenus $5800$ dollars en $5$ ans, composé annuellement. Trouve le taux. (b) Estime le temps de doublement à ce taux avec la règle de 72.`,
    S`(a) $(5800/4500)^{1/5}-1\approx${f(((5800 / 4500) ** 0.2 - 1) * 100)}\%$. (b) $\approx${f(72 / (((5800 / 4500) ** 0.2 - 1) * 100))}$ ans. [2, 2.]`,
    timelineSvg({ n: 5, unit: "années", flows: [{ at: 0, label: "4500", up: false }, { at: 5, label: "5800" }] })),
  W("8.4", "hard", 5, S`(a) Combien de mois entiers faut-il pour que $3000$ dollars atteignent $4000$ dollars à $5.4\%$ composé mensuellement? Montre les essais. (b) Quel taux annuel composé mensuellement permettrait d'atteindre $4000$ en exactement $4$ ans? (c) Explique la méthode pour chaque partie.`,
    S`(a) $${firstN((n) => 3000 * 1.0045 ** n >= 4000)}$ mois. (b) $12\left[(4/3)^{1/48}-1\right]\approx${f(((4 / 3) ** (1 / 48) - 1) * 1200)}\%$. (c) le temps par essais; le taux par une racine. [2, 2, 1.]`,
    fDoc([{ f: (t) => 3000 * 1.0045 ** t, color: "violet" }], { view: { xmin: 0, xmax: 72, ymin: 2800, ymax: 4400 }, step: { x: 6, y: 200 }, lines: [{ m: 0, b: 4000, color: "green", dash: true }], xlabel: "mois" })),
  W("8.5", "medium", 4, S`Ben dépose $300$ dollars à la fin de chaque mois pendant $5$ ans à $4.2\%$ composé mensuellement. (a) Trace une droite du temps. (b) Trouve la valeur future. (c) Trouve l'intérêt gagné.`,
    S`(a) $60$ versements de $300$. (b) $\approx${f(FVa(300, 0.0035, 60))}$. (c) $\approx${f(FVa(300, 0.0035, 60) - 18000)}$. [1, 2, 1.]`,
    timelineSvg({ n: 60, unit: "mois", flows: [...pays(60, "300"), { at: 60, label: "FV" }] })),
  W("8.5", "hard", 5, S`Ana veut $40\,000$ dollars dans $8$ ans. Ana a $5000$ dollars maintenant. L'argent rapporte $4.8\%$ composé mensuellement. (a) Trouve ce que deviennent les $5000$. (b) Trouve le dépôt mensuel nécessaire. (c) Trouve l'intérêt total gagné.`,
    S`(a) $\approx${f(5000 * 1.004 ** 96)}$. (b) $\approx${f(SINK(40000 - 5000 * 1.004 ** 96, 0.004, 96))}$. (c) $40\,000-5000-96R\approx${f(40000 - 5000 - 96 * SINK(40000 - 5000 * 1.004 ** 96, 0.004, 96))}$. [1, 2, 2.]`,
    fDoc([{ f: (t) => 5000 * 1.004 ** (12 * t), color: "green" }], { view: { xmin: 0, xmax: 8.5, ymin: 0, ymax: 42000 }, step: { x: 1, y: 5000 }, lines: [{ m: 0, b: 40000, color: "red", dash: true }] })),
  W("8.6", "medium", 4, S`(a) Trouve la valeur actuelle de $750$ dollars à la fin de chaque trimestre pendant $5$ ans à $6\%$ composé trimestriellement. (b) Interprète-la comme un prêt et trouve l'intérêt payé.`,
    S`(a) $\approx${f(PVa(750, 0.015, 20))}$. (b) $15\,000-PV\approx${f(15000 - PVa(750, 0.015, 20))}$. [2, 2.]`,
    timelineSvg({ n: 20, unit: "trimestres", flows: [{ at: 0, label: "PV = ?", up: false }, ...pays(20, "750", true)] })),
  W("8.6", "hard", 5, S`Une personne retraitée a $250\,000$ dollars à $4.2\%$ composé mensuellement. (a) Trouve le versement mensuel que ce montant permet pendant $20$ ans. (b) Trouve le fonds nécessaire pour $2000$ dollars par mois pendant $20$ ans. (c) Est-ce que $250\,000$ suffisent pour cela?`,
    S`(a) $\approx${f(PMT(250000, 0.0035, 240))}$. (b) $\approx${f(PVa(2000, 0.0035, 240))}$. (c) ${PVa(2000, 0.0035, 240) <= 250000 ? "yes" : "no"}. [2, 2, 1.]`,
    fDoc([{ f: (t) => PVa(2000, 0.0035, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 25, ymin: 0, ymax: 400000 }, step: { x: 5, y: 50000 }, lines: [{ m: 0, b: 250000, color: "green", dash: true }], xlabel: "durée (années)", ylabel: "fonds" })),
  W("8.7", "medium", 4, S`Un prêt de $16\,000$ dollars à $5.4\%$ composé mensuellement est remboursé sur $4$ ans. (a) Trouve le paiement. (b) Trouve les deux premières lignes du tableau d'amortissement. (c) Trouve l'intérêt total.`,
    S`(a) $\approx${f(PMT(16000, 0.0045, 48))}$. (b) intérêt $72$, capital $\approx${f(PMT(16000, 0.0045, 48) - 72)}$; puis intérêt $\approx${f((16000 - (PMT(16000, 0.0045, 48) - 72)) * 0.0045)}$. (c) $\approx${f(48 * PMT(16000, 0.0045, 48) - 16000)}$. [1, 2, 1.]`,
    timelineSvg({ n: 48, unit: "mois", flows: [{ at: 0, label: "16 000" }, ...pays(48, "R")] })),
  W("8.7", "hard", 5, S`Une hypothèque de $300\,000$ dollars à $4.8\%$ composé mensuellement. (a) Trouve le paiement pour $20$ et pour $25$ ans. (b) Trouve l'intérêt total pour chacun. (c) Recommande une durée et justifie ton choix.`,
    S`(a) $\approx${f(PMT(300000, 0.004, 240))}$; $\approx${f(PMT(300000, 0.004, 300))}$. (b) $\approx${f(240 * PMT(300000, 0.004, 240) - 300000)}$; $\approx${f(300 * PMT(300000, 0.004, 300) - 300000)}$. (c) la durée courte économise de l'intérêt si le paiement est abordable. [2, 2, 1.]`,
    fDoc([{ f: (t) => 300000 * 1.004 ** (12 * t) - FVa(PMT(300000, 0.004, 240), 0.004, 12 * t), color: "green" }, { f: (t) => 300000 * 1.004 ** (12 * t) - FVa(PMT(300000, 0.004, 300), 0.004, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 26, ymin: 0, ymax: 320000 }, step: { x: 5, y: 40000 }, xlabel: "années", ylabel: "solde" })),
];
