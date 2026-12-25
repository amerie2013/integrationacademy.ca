// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/l8_7.mjs — modifier i18n/, pas ce fichier.
// MCF3M 8.7 — Savings Plans and Loans: loan payments R = PV·i/[1 − (1 + i)⁻ⁿ]; the first rows of an amortization
// table; comparing loan terms; savings plans that combine a lump sum with regular deposits; paying extra.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { FG, TL, P, payments } from "./ffig.mjs";
const S = String.raw;

export const TITLE = "8.7 Plans d'épargne et prêts";
const pmt = (PV, i, n) => (PV * i) / (1 - (1 + i) ** -n);
const fv = (R, i, n) => (R * ((1 + i) ** n - 1)) / i;
const bal = (PV, i, R, k) => PV * (1 + i) ** k - fv(R, i, k);

export const blocks = () => [
  intro({
    icon: "🚗",
    title: "Plans d'épargne et prêts",
    overview: S`Les vraies décisions financières combinent tout ce que contient ce chapitre. Un <b>prêt</b> est une annuité dont la valeur actuelle est la somme empruntée, donc le paiement est \(R=\frac{PV\cdot i}{1-(1+i)^{-n}}\). Un <b>tableau d'amortissement</b> montre comment chaque paiement se partage entre l'intérêt et le capital. Un <b>plan d'épargne</b> combine souvent une somme forfaitaire (qui croît selon \(P(1+i)^n\)) et des dépôts réguliers (qui croissent comme une annuité). Comparer les options — prêts plus courts ou plus longs, paiements supplémentaires, épargne plus élevée — montre le vrai coût d'un emprunt.`,
    goals: [
      "trouver le paiement régulier d'un prêt;",
      "construire les premières lignes d'un tableau d'amortissement;",
      "comparer des durées de prêt selon le paiement et l'intérêt total;",
      "planifier une épargne qui combine une somme forfaitaire et des dépôts réguliers;",
      "expliquer l'effet de payer davantage ou d'épargner plus longtemps.",
    ],
    curriculum: "D2.4 (résoudre des problèmes portant sur des annuités, y compris des prêts et des plans d'épargne), D2.5 (déterminer les effets d'un changement des conditions : versement, taux, durée)",
    prior: [
      [S`Trouve la PV de \(350\) dollars par mois pendant \(5\) ans à \(6.6\%\) composé mensuellement.`, S`\(\approx17845.29\).`],
      [S`Trouve l'intérêt d'un mois sur \(18\,000\) dollars à \(5.4\%\) composé mensuellement.`, S`\(18000(0.0045)=81\).`],
      [S`Trouve \(2000(1.0025)^{60}\).`, S`\(\approx2323.23\).`],
    ],
    words: [
      ["Paiement R d'un prêt", "R = PV·i / [1 − (1 + i)⁻ⁿ]", "417.80 dollars par mois"],
      ["Amortissement", "rembourser un prêt par des paiements réguliers", "48 paiements mensuels"],
      ["Part d'intérêt", "solde × i pour cette période", "81 dollars"],
      ["Part de capital", "paiement − part d'intérêt", "336.80 dollars"],
      ["Durée", "la longueur du prêt ou du plan", "4 ans"],
    ],
  }),

  section("📌 Où va un paiement de prêt", S`
  ${table(["Mois", "Paiement", "Intérêt (solde × 0.0045)", "Capital", "Solde"], [["0", "", "", "", "18 000.00"], ["1", "417.80", "81.00", "336.80", "17 663.20"], ["2", "417.80", "79.48", "338.31", "17 324.89"], ["3", "417.80", "77.96", "339.83", "16 985.06"]])}
  ${FG([{ f: (t) => bal(18000, 0.0045, pmt(18000, 0.0045, 48), t), color: "violet" }], { view: { xmin: 0, xmax: 50, ymin: 0, ymax: 19000 }, step: { x: 6, y: 2000 }, points: [P(0, 18000, "(0, 18 000)"), P(48, 0, "(48, 0)")], xlabel: "mois", ylabel: "solde", cap: "solde du prêt : diminue lentement au début, plus vite à la fin" })}
  ${keyIdea(S`Les premiers paiements contiennent la plus grande part d'intérêt; les derniers, presque uniquement du capital. Intérêt total \(=nR-PV\). Une durée plus longue réduit le paiement, mais augmente l'intérêt total.`)}`),

  widget("amortLab", { init: [18000, 5.4, 4] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "La formule du paiement utilise PV (le prêt), et non FV.",
    "L'intérêt de chaque mois est le solde ACTUEL × i, et non le prêt initial × i.",
    "Un paiement plus petit signifie habituellement plus d'intérêt au total.",
    "Dans un plan d'épargne, fais croître la somme forfaitaire et les dépôts séparément, puis additionne.",
    "Arrondis les paiements au cent près à la fin; le dernier paiement peut être légèrement différent.",
  ])}`),

  examples([
    ["Un paiement de prêt automobile", S`Ella emprunte \(18\,000\) dollars à \(5.4\%\) composé mensuellement, à rembourser en \(4\) ans par des paiements mensuels. Trouve le paiement et l'intérêt total.`,
      [S`<b>Par période.</b> \(i=0.0045\), \(n=48\).`,
        S`<b>Paiement.</b> \(R=\frac{18000(0.0045)}{1-1.0045^{-48}}\approx417.80\) dollars.`,
        S`<b>Total payé.</b> \(48\times417.80\approx20054.24\) dollars.`,
        S`<b>Intérêt.</b> \(\approx2054.24\) dollars.`],
      S`R ≈ 417.80 dollars; intérêt ≈ 2054.24 dollars`,
      TL({ n: 48, unit: "mois", flows: [{ at: 0, label: "prêt 18 000" }, ...payments(48, "417.80").map((f) => ({ ...f, up: false }))] })],

    ["Tableau d'amortissement", S`Construis les trois premières lignes du tableau d'amortissement d'Ella.`,
      [S`<b>Mois 1.</b> Intérêt \(18000(0.0045)=81.00\); capital \(417.80-81.00=336.80\); solde \(17663.20\).`,
        S`<b>Mois 2.</b> Intérêt \(17663.20(0.0045)\approx79.48\); capital \(338.31\); solde \(17324.89\).`,
        S`<b>Mois 3.</b> Intérêt \(\approx77.96\); capital \(339.83\); solde \(16985.06\).`,
        S`<b>Régularité.</b> L'intérêt diminue et le capital augmente chaque mois ✓`],
      S`soldes 17 663.20, 17 324.89, 16 985.06 dollars`,
      FG([], { view: { xmin: 0, xmax: 4, ymin: 0, ymax: 450 }, step: { x: 1, y: 50 }, xlabel: "mois", ylabel: "dollars", segs: [{ pts: [[1, 81], [2, 79.48], [3, 77.96]], color: "red" }, { pts: [[1, 336.8], [2, 338.31], [3, 339.83]], color: "green" }], points: [P(1, 81, "intérêt 81.00", "red"), P(1, 336.8, "capital 336.80", "green")] })],

    ["Comparer des durées", S`Compare le prêt d'Ella sur \(3\) ans et sur \(5\) ans au même taux.`,
      [S`<b>3 ans.</b> \(R=\frac{18000(0.0045)}{1-1.0045^{-36}}\approx542.71\); intérêt \(\approx1537.73\).`,
        S`<b>5 ans.</b> \(R\approx342.99\); intérêt \(\approx2579.44\).`,
        S`<b>Compromis.</b> Le prêt plus long réduit le paiement d'environ \(200\) dollars par mois, mais coûte environ \(1042\) de plus en intérêt.`,
        S`<b>Choix.</b> Prends la durée la plus courte dont le paiement convient au budget.`],
      S`3 ans : 542.71/mois, 1537.73 d'intérêt; 5 ans : 342.99/mois, 2579.44 d'intérêt`,
      FG([{ f: (t) => bal(18000, 0.0045, pmt(18000, 0.0045, 36), t), color: "green" }, { f: (t) => bal(18000, 0.0045, pmt(18000, 0.0045, 60), t), color: "violet" }], { view: { xmin: 0, xmax: 62, ymin: 0, ymax: 19000 }, step: { x: 6, y: 2000 }, xlabel: "mois", ylabel: "solde", cap: "vert : prêt de 3 ans · violet : prêt de 5 ans" })],

    ["Un plan d'épargne combiné", S`Sam dépose \(2000\) dollars maintenant et \(100\) dollars à la fin de chaque mois pendant \(5\) ans à \(3\%\) composé mensuellement. Trouve la valeur à la fin.`,
      [S`<b>Somme forfaitaire.</b> \(2000(1.0025)^{60}\approx2323.23\).`,
        S`<b>Dépôts.</b> \(100\cdot\frac{1.0025^{60}-1}{0.0025}\approx6464.67\).`,
        S`<b>Total.</b> \(\approx8787.90\) dollars.`,
        S`<b>Vérification.</b> Argent déposé : \(2000+6000=8000\); intérêt \(\approx787.90\) ✓`],
      S`≈ 8787.90 dollars`,
      TL({ n: 60, unit: "mois", flows: [{ at: 0, label: "2000", up: false }, ...payments(60, "100").map((f) => ({ ...f, up: false })), { at: 60, label: "8787.90" }] })],

    ["Épargner pour une mise de fonds", S`Leo a \(5000\) dollars et veut \(30\,000\) dollars dans \(6\) ans à \(4.2\%\) composé mensuellement. Quel dépôt mensuel lui faut-il?`,
      [S`<b>La somme forfaitaire devient.</b> \(5000(1.0035)^{72}\approx6430.15\).`,
        S`<b>Il manque encore.</b> \(30000-6430.15=23569.85\), à obtenir par les dépôts.`,
        S`<b>Versement.</b> \(R=\frac{23569.85(0.0035)}{1.0035^{72}-1}\approx288.41\) dollars par mois.`,
        S`<b>Vérification.</b> \(6430.15+288.41\cdot\frac{1.0035^{72}-1}{0.0035}\approx30000\) ✓`],
      S`≈ 288.41 dollars par mois`,
      FG([{ f: (t) => 5000 * 1.0035 ** (12 * t) + fv(288.41, 0.0035, 12 * t), color: "violet" }, { f: (t) => 5000 * 1.0035 ** (12 * t), color: "green" }], { view: { xmin: 0, xmax: 6.5, ymin: 0, ymax: 32000 }, step: { x: 1, y: 4000 }, lines: [{ m: 0, b: 30000, color: "red", dash: true, label: "objectif" }], cap: "vert : somme forfaitaire seule · violet : somme forfaitaire + dépôts" })],
  ]),

  practice([
    q("pmt", S`Trouve le paiement mensuel d'un prêt de \(5000\) dollars remboursé en \(12\) mois à \(6\%\) composé mensuellement.`, num(430.33, 0.011), "R = PV·i/[1 − (1 + i)⁻ⁿ].", [S`\(\approx430.33\).`], S`\(430.33\)`),
    q("int1", S`Un prêt de \(10\,000\) dollars est à \(6\%\) composé mensuellement. Trouve l'intérêt du premier mois.`, num(50), "10 000 × 0.005.", [S`\(50\).`], S`\(50\)`),
    q("tot", S`Un prêt de \(10\,000\) dollars est remboursé en \(24\) paiements de \(450\) dollars. Trouve l'intérêt total.`, num(800), "24 × 450 − 10 000.", [S`\(800\).`], S`\(800\)`),
    q("plan", S`On dépose \(1000\) dollars maintenant et \(500\) dollars à la fin de chaque année pendant \(2\) ans à \(4\%\) composé annuellement. Trouve la valeur après \(2\) ans.`, num(2101.6, 0.011), "1000(1.04)² + 500(1.04) + 500.", [S`\(1081.60+520+500=2101.60\).`], S`\(2101.60\)`),
    q("lequel", S`Pour le même prêt et le même taux, une durée plus longue donne …`, choice(["un paiement plus petit, mais plus d'intérêt au total", "un paiement plus grand et plus d'intérêt", "un paiement plus petit et moins d'intérêt", "le même intérêt"], 0), "Compromis.", [S`Paiement plus petit, plus d'intérêt.`], S`un paiement plus petit, mais plus d'intérêt au total`),
  ]),

  ...hard([
    ["Une hypothèque", S`Une famille emprunte \(250\,000\) dollars à \(4.8\%\) composé mensuellement pour \(25\) ans. Trouve le paiement mensuel et l'intérêt total.`,
      [S`<b>Par période.</b> \(i=0.004\), \(n=300\).`,
        S`<b>Paiement.</b> \(R=\frac{250000(0.004)}{1-1.004^{-300}}\approx1432.49\) dollars.`,
        S`<b>Total payé.</b> \(300\times1432.49\approx429747.72\).`,
        S`<b>Intérêt.</b> \(\approx179747.72\) dollars — plus de \(70\%\) de la somme empruntée.`],
      S`R ≈ 1432.49 dollars; intérêt ≈ 179 747.72 dollars`,
      FG([{ f: (t) => bal(250000, 0.004, pmt(250000, 0.004, 300), 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 26, ymin: 0, ymax: 260000 }, step: { x: 5, y: 25000 }, xlabel: "années", ylabel: "solde" })],
    ["Payer davantage", S`Ella (\(18\,000\) dollars à \(5.4\%\) composé mensuellement) paie \(500\) dollars par mois au lieu de \(417.80\). Après combien de mois le prêt est-il remboursé?`,
      [S`<b>Solde de chaque mois.</b> Nouveau solde \(=\) ancien solde \(\times1.0045-500\).`,
        S`<b>Essais.</b> En répétant ce calcul, le solde tombe à \(0\) ou moins pour la première fois au mois \(40\) (le dernier paiement est inférieur à \(500\)).`,
        S`<b>Économie.</b> Environ \(8\) mois plus tôt, et moins d'intérêt parce que le solde diminue plus vite.`],
      S`40 mois`],
  ], [
    q("hard", S`Trouve le paiement mensuel d'un prêt de \(12\,000\) dollars à \(6.6\%\) composé mensuellement sur \(5\) ans.`, num(235.36, 0.011), "i = 0.0055, n = 60.", [S`\(\approx235.36\).`], S`\(235.36\)`),
    q("hard", S`Trouve le paiement mensuel d'un prêt de \(30\,000\) dollars à \(3.6\%\) composé mensuellement sur \(3\) ans.`, num(880.39, 0.011), "i = 0.003, n = 36.", [S`\(\approx880.39\).`], S`\(880.39\)`),
    q("hard", S`Trouve le paiement mensuel d'un prêt de \(8000\) dollars à \(12\%\) composé mensuellement sur \(2\) ans.`, num(376.59, 0.011), "i = 0.01, n = 24.", [S`\(\approx376.59\).`], S`\(376.59\)`),
    q("hard", S`\(1000\) dollars maintenant plus \(50\) dollars par mois pendant \(20\) ans à \(4.8\%\) composé mensuellement. Trouve la valeur finale.`, num(22690.45, 0.011), "Somme forfaitaire + annuité.", [S`\(\approx22690.45\).`], S`\(22690.45\)`),
    q("hard", S`Trouve le paiement mensuel d'un prêt de \(200\,000\) dollars à \(4.2\%\) composé mensuellement sur \(20\) ans.`, num(1233.14, 0.011), "i = 0.0035, n = 240.", [S`\(\approx1233.14\).`], S`\(1233.14\)`),
  ]),

  wrapUp({
    qas: [
      ["Comment trouver le paiement d'un prêt?", "R = PV·i ÷ [1 − (1 + i)⁻ⁿ]."],
      ["Comment chaque paiement se partage-t-il?", "Intérêt = solde actuel × i; capital = paiement − intérêt."],
      ["Comment comparer des durées de prêt?", "Compare le paiement mensuel et l'intérêt total nR − PV."],
      ["Comment traiter une somme forfaitaire et des dépôts?", "Fais croître chacun séparément jusqu'à la même date, puis additionne."],
      ["Pourquoi payer davantage?", "Le solde diminue plus vite, donc il y a moins d'intérêt et le prêt se termine plus tôt."],
    ],
    summary: [
      "Paiement : R = PV·i/[1 − (1 + i)⁻ⁿ].",
      "Part d'intérêt = solde × i.",
      "Durée plus longue : paiement plus petit, plus d'intérêt.",
      "Plan d'épargne = FV de la somme forfaitaire + FV de l'annuité.",
    ],
    next: "la leçon 8.8 révise tout le chapitre.",
  }),
];
