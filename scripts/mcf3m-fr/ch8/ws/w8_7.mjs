// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/ws/w8_7.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 8.7 — Savings Plans and Loans (teacher edition).
import { S, f, G, T, FVa, PMT, SINK, A, P, pays } from "./wk.mjs";
const bal = (PV, i, R, k) => PV * (1 + i) ** k - FVa(R, i, k);
const R1 = PMT(24000, 0.005, 60);
const rows = (() => { let b = 24000; const out = []; for (let k = 1; k <= 3; k++) { const I = b * 0.005, pr = R1 - I; b -= pr; out.push([I, pr, b]); } return out; })();
const months = (PV, i, R) => { let b = PV, m = 0; while (b > 1e-9) { b = b * (1 + i) - R; m++; } return m; };

const EXAMPLES = [
  { title: "Paiement", q: S`Trouve le paiement mensuel d'un prêt de $24\,000$ dollars à $6\%$ composé mensuellement sur $5$ ans.`, fig: T({ n: 60, unit: "mois", flows: [{ at: 0, label: "24 000" }, ...pays(60, "R")] }),
    steps: [S`$R=\frac{24000(0.005)}{1-1.005^{-60}}$.`, S`$\approx${f(R1)}$ dollars.`], ans: S`$\approx${f(R1)}$ dollars` },
  { title: "Intérêt total", q: S`Trouve l'intérêt total de ce prêt.`, fig: G([{ f: (t) => bal(24000, 0.005, R1, t), color: "violet" }], { view: { xmin: 0, xmax: 62, ymin: 0, ymax: 25000 }, step: { x: 6, y: 2500 }, xlabel: "mois", ylabel: "solde" }),
    steps: [S`$60\times${f(R1)}\approx${f(60 * R1)}$.`, S`Intérêt $\approx${f(60 * R1 - 24000)}$.`], ans: S`$\approx${f(60 * R1 - 24000)}$ dollars` },
  { title: "Lignes d'amortissement", q: S`Trouve l'intérêt, le capital et le solde pour les $3$ premiers paiements.`, fig: G([], { view: { xmin: 0, xmax: 4, ymin: 0, ymax: 500 }, step: { x: 1, y: 50 }, xlabel: "mois", ylabel: "dollars", segs: [{ pts: rows.map((r, k) => [k + 1, r[0]]), color: "red" }, { pts: rows.map((r, k) => [k + 1, r[1]]), color: "green" }] }),
    steps: rows.map((r, k) => S`Mois $${k + 1}$ : intérêt $${f(r[0])}$, capital $${f(r[1])}$, solde $${f(r[2])}$.`), ans: S`solde après 3 mois $\approx${f(rows[2][2])}$` },
  { title: "Durée plus courte", q: S`Compare le prêt de $24\,000$ sur $3$ ans.`, fig: G([{ f: (t) => bal(24000, 0.005, PMT(24000, 0.005, 36), t), color: "green" }, { f: (t) => bal(24000, 0.005, R1, t), color: "violet" }], { view: { xmin: 0, xmax: 62, ymin: 0, ymax: 25000 }, step: { x: 6, y: 2500 }, xlabel: "mois" }),
    steps: [S`$R\approx${f(PMT(24000, 0.005, 36))}$; intérêt $\approx${f(36 * PMT(24000, 0.005, 36) - 24000)}$.`, S`Économise $\approx${f(60 * R1 - 36 * PMT(24000, 0.005, 36))}$ en intérêt.`], ans: S`paiement plus grand, moins d'intérêt` },
  { title: "Payer davantage", q: S`Paie plutôt $550$ par mois sur le prêt de $24\,000$. Combien de mois faut-il?`, fig: G([{ f: (t) => Math.max(0, bal(24000, 0.005, 550, t)), color: "violet" }], { view: { xmin: 0, xmax: 62, ymin: 0, ymax: 25000 }, step: { x: 6, y: 2500 }, xlabel: "mois" }),
    steps: [S`Solde $\leftarrow$ solde $\times1.005-550$, à répéter.`, S`Remboursé en $${months(24000, 0.005, 550)}$ mois.`], ans: S`$${months(24000, 0.005, 550)}$ mois` },
  { title: "Somme forfaitaire + dépôts", q: S`$3000$ maintenant plus $150$ par mois pendant $8$ ans à $4.2\%$ composé mensuellement.`, fig: T({ n: 96, unit: "mois", flows: [{ at: 0, label: "3000", up: false }, ...pays(96, "150"), { at: 96, label: f(A(3000, 0.0035, 96) + FVa(150, 0.0035, 96)) }] }),
    steps: [S`$3000(1.0035)^{96}\approx${f(A(3000, 0.0035, 96))}$.`, S`$+150\cdot\frac{1.0035^{96}-1}{0.0035}\approx${f(FVa(150, 0.0035, 96))}$.`], ans: S`$\approx${f(A(3000, 0.0035, 96) + FVa(150, 0.0035, 96))}$ dollars` },
  { title: "Un objectif avec une avance", q: S`Tu as $8000$ et tu veux $40\,000$ dans $7$ ans à $4.8\%$ composé mensuellement. Quel est le dépôt mensuel?`, fig: G([{ f: (t) => A(8000, 0.004, 12 * t), color: "green" }], { view: { xmin: 0, xmax: 7.5, ymin: 0, ymax: 42000 }, step: { x: 1, y: 5000 }, lines: [{ m: 0, b: 40000, color: "red", dash: true }] }),
    steps: [S`$8000(1.004)^{84}\approx${f(A(8000, 0.004, 84))}$.`, S`$R=\frac{(40000-${f(A(8000, 0.004, 84))})(0.004)}{1.004^{84}-1}\approx${f(SINK(40000 - A(8000, 0.004, 84), 0.004, 84))}$.`], ans: S`$\approx${f(SINK(40000 - A(8000, 0.004, 84), 0.004, 84))}$ dollars` },
  { title: "Hypothèque", q: S`Trouve le paiement d'une hypothèque de $300\,000$ dollars à $5.4\%$ composé mensuellement sur $25$ ans.`, fig: G([{ f: (t) => bal(300000, 0.0045, PMT(300000, 0.0045, 300), 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 26, ymin: 0, ymax: 320000 }, step: { x: 5, y: 40000 }, xlabel: "années" }),
    steps: [S`$R\approx${f(PMT(300000, 0.0045, 300))}$.`, S`Intérêt $\approx${f(300 * PMT(300000, 0.0045, 300) - 300000)}$.`], ans: S`$\approx${f(PMT(300000, 0.0045, 300))}$ par mois` },
  { title: "Comparaison de taux", q: S`Un prêt de $20\,000$ sur $4$ ans : $3.6\%$ ou $7.2\%$ composé mensuellement?`, fig: G([{ f: (t) => bal(20000, 0.003, PMT(20000, 0.003, 48), t), color: "green" }, { f: (t) => bal(20000, 0.006, PMT(20000, 0.006, 48), t), color: "violet" }], { view: { xmin: 0, xmax: 50, ymin: 0, ymax: 21000 }, step: { x: 6, y: 2000 }, xlabel: "mois" }),
    steps: [S`$3.6\%$ : $R\approx${f(PMT(20000, 0.003, 48))}$, intérêt $\approx${f(48 * PMT(20000, 0.003, 48) - 20000)}$.`, S`$7.2\%$ : $R\approx${f(PMT(20000, 0.006, 48))}$, intérêt $\approx${f(48 * PMT(20000, 0.006, 48) - 20000)}$.`], ans: S`doubler le taux double à peu près l'intérêt` },
];

const PROBLEMS = [
  { level: 1, q: S`Paiement mensuel : prêt de $6000$, $1$ an, $6\%$ composé mensuellement.`, ans: S`$\approx${f(PMT(6000, 0.005, 12))}$` },
  { level: 1, q: S`Intérêt du premier mois sur $9000$ à $4.8\%$ composé mensuellement.`, ans: S`$36$ dollars` },
  { level: 1, q: S`Intérêt : prêt de $8000$ remboursé en $36$ paiements de $245$.`, ans: S`$820$ dollars` },
  { level: 2, q: S`Paiement mensuel : prêt de $15\,000$, $3$ ans, $5.4\%$ composé mensuellement.`, ans: S`$\approx${f(PMT(15000, 0.0045, 36))}$` },
  { level: 2, q: S`Intérêt total de ce prêt.`, ans: S`$\approx${f(36 * PMT(15000, 0.0045, 36) - 15000)}$` },
  { level: 2, q: S`Deux premières lignes d'amortissement du prêt de $15\,000$.`, ans: S`intérêt $67.50$, puis $\approx${f((15000 - (PMT(15000, 0.0045, 36) - 67.5)) * 0.0045)}$` },
  { level: 2, q: S`$1000$ maintenant plus $100$ par mois pendant $3$ ans à $3.6\%$ composé mensuellement.`, ans: S`$\approx${f(A(1000, 0.003, 36) + FVa(100, 0.003, 36))}$` },
  { level: 2, q: S`Paiement trimestriel : prêt de $12\,000$, $3$ ans, $8\%$ composé trimestriellement.`, ans: S`$\approx${f(PMT(12000, 0.02, 12))}$` },
  { level: 3, space: 5, q: S`Hypothèque de $250\,000$ à $4.2\%$ composé mensuellement : compare 20 et 25 ans (paiement et intérêt).`, ans: S`20: $${f(PMT(250000, 0.0035, 240))}$, $${f(240 * PMT(250000, 0.0035, 240) - 250000)}$; 25: $${f(PMT(250000, 0.0035, 300))}$, $${f(300 * PMT(250000, 0.0035, 300) - 250000)}$` },
  { level: 3, space: 5, q: S`Un prêt de $10\,000$ à $6\%$ composé mensuellement est remboursé à raison de $400$ par mois. Combien de paiements faut-il?`, ans: S`$${months(10000, 0.005, 400)}$` },
  { level: 3, space: 5, q: S`Épargner pour avoir $25\,000$ dans $5$ ans à $3.6\%$ composé mensuellement, avec $5000$ au départ. Quel est le dépôt mensuel?`, ans: S`$\approx${f(SINK(25000 - A(5000, 0.003, 60), 0.003, 60))}$` },
  { level: 3, space: 5, q: S`Explique pourquoi les premiers paiements d'un prêt contiennent la plus grande part d'intérêt.`, ans: S`l'intérêt est calculé sur le solde élevé du début` },
  { level: 3, space: 5, q: S`Acheter une voiture de $22\,000$ avec un prêt de $4$ ans à $6.6\%$ composé mensuellement, ou épargner $450$ par mois à $3\%$ composé mensuellement jusqu'à avoir $22\,000$. Compare.`, ans: S`paiement du prêt $\approx${f(PMT(22000, 0.0055, 48))}$; l'épargne prend ${(() => { let n = 0; while (FVa(450, 0.0025, n) < 22000) n++; return n; })()} mois` },
];

export const WS = {
  code: "8.7",
  title: "Plans d'épargne et prêts",
  bigideas: S`Le paiement d'un prêt est $R=\frac{PV\cdot i}{1-(1+i)^{-n}}$. Chaque paiement couvre d'abord l'intérêt sur le solde actuel; le reste réduit le capital. Une durée plus longue réduit les paiements, mais augmente l'intérêt total $nR-PV$; payer davantage raccourcit le prêt. Dans un plan d'épargne, on ajoute la croissance d'une somme forfaitaire à la valeur future des dépôts réguliers.`,
  goals: ["Trouver des paiements de prêt.", "Construire des lignes d'amortissement.", "Comparer des prêts.", "Planifier une épargne."],
  curriculum: "D2.4, D2.5",
  vocab: [["Paiement", "$\\frac{PV\\cdot i}{1-(1+i)^{-n}}$"], ["Amortissement", "rembourser par versements"], ["Part d'intérêt", "solde $\\times i$"], ["Part de capital", "paiement $-$ intérêt"]],
  hook: S`Pourquoi paie-t-on autant d'intérêt pendant les premières années d'une hypothèque?`,
  concepts: [
    ["1. Solde d'un prêt", S`Il diminue lentement, puis plus vite.
${G([{ f: (t) => bal(24000, 0.005, R1, t), color: "violet" }], { view: { xmin: 0, xmax: 62, ymin: 0, ymax: 25000 }, step: { x: 6, y: 2500 }, xlabel: "mois" })}`],
    ["2. Plans d'épargne", S`Somme forfaitaire $P(1+i)^n$ plus dépôts $R\frac{(1+i)^n-1}{i}$.`],
  ],
  tips: ["Le paiement utilise PV.", "Intérêt sur le solde actuel.", "Fais croître chaque partie séparément, puis additionne."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
