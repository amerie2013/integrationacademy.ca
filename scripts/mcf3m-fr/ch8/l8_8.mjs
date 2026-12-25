// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/l8_8.mjs — modifier i18n/, pas ce fichier.
// MCF3M 8.8 — Chapter 8 Review: simple vs compound interest, future and present value, finding rate and time,
// annuity future and present value, loans and savings plans.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, choice, hard } from "../lib.mjs";
import { FG, TL, P, payments } from "./ffig.mjs";
const S = String.raw;

export const TITLE = "8.8 Révision du chapitre 8";
const fv = (R, i, n) => (R * ((1 + i) ** n - 1)) / i;

export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Révision du chapitre 8",
    overview: S`Le chapitre 8 a transformé la croissance exponentielle en outils financiers. Une somme forfaitaire : \(A=P(1+i)^n\) vers l'avant, \(PV=A(1+i)^{-n}\) vers l'arrière. Des versements réguliers : \(FV=R\frac{(1+i)^n-1}{i}\) vers l'avant, \(PV=R\frac{1-(1+i)^{-n}}{i}\) vers l'arrière. Avec \(i=\frac rm\) et \(n=mt\), et une droite du temps tracée d'abord, presque tous les problèmes se ramènent à l'un de ces quatre cas.`,
    goals: [
      "comparer l'intérêt simple et l'intérêt composé;",
      "trouver la valeur future et la valeur actuelle d'une somme forfaitaire;",
      "trouver un taux ou un temps inconnu;",
      "trouver la valeur future et la valeur actuelle d'annuités;",
      "résoudre des problèmes de prêt et d'épargne.",
    ],
    curriculum: "D1.1–D1.5, D2.1–D2.5 (révision du chapitre 8)",
    prior: [
      [S`Quels sont \(i\) et \(n\) pour \(6\%\) composé trimestriellement sur \(5\) ans?`, S`\(0.015\); \(20\).`],
      [S`Quel est l'intérêt simple sur \(1000\) à \(5\%\) pendant \(3\) ans?`, S`\(150\).`],
      [S`Quelle formule contient \(1-(1+i)^{-n}\)?`, S`PV d'une annuité.`],
    ],
    words: [
      ["Somme forfaitaire", "un seul montant", "A = P(1 + i)ⁿ"],
      ["Annuité", "versements réguliers égaux", "formules de FV et de PV"],
      ["Valeur actuelle", "valeur aujourd'hui", "actualiser par (1 + i)⁻ⁿ"],
      ["Valeur future", "valeur à la fin", "faire croître par (1 + i)ⁿ"],
      ["Amortissement", "rembourser un prêt par versements", "intérêt + capital"],
    ],
  }),

  section("📌 Choisir la formule", S`
  ${table(["", "Vers le futur", "Retour à aujourd'hui"], [["une somme forfaitaire", "\\(A=P(1+i)^n\\)", "\\(PV=A(1+i)^{-n}\\)"], ["des versements réguliers", "\\(FV=R\\frac{(1+i)^n-1}{i}\\)", "\\(PV=R\\frac{1-(1+i)^{-n}}{i}\\)"], ["l'intérêt simple", "\\(A=P(1+rt)\\)", "\\(P=\\frac{A}{1+rt}\\)"]])}
  ${keyIdea(S`Trace une droite du temps. Demande-toi : un seul versement ou plusieurs? Vers la fin ou retour à aujourd'hui? Puis pose \(i=\frac rm\), \(n=mt\).`)}`),

  widget("compoundLab", { init: [10000, 3.6, 12] }),

  examples([
    ["Simple ou composé", S`Compare \(4500\) dollars pendant \(6\) ans à \(3.5\%\) d'intérêt simple et à \(3.5\%\) composé annuellement.`,
      [S`<b>Simple.</b> \(4500(1+0.035\times6)=5445\) dollars.`,
        S`<b>Composé.</b> \(4500(1.035)^6\approx5531.65\) dollars.`,
        S`<b>Différence.</b> \(\approx86.65\) dollars de plus avec la capitalisation.`,
        S`<b>Graphique.</b> Droite et courbe qui se redresse vers le haut ✓`],
      S`5445 contre ≈ 5531.65 dollars`,
      FG([{ f: (t) => 4500 * (1 + 0.035 * t), color: "green" }, { f: (t) => 4500 * 1.035 ** t, color: "violet" }], { view: { xmin: 0, xmax: 8, ymin: 4300, ymax: 6200 }, step: { x: 1, y: 200 }, points: [P(6, 5445, "5445", "green"), P(6, 5531.65, "5531.65")] })],

    ["Valeur actuelle", S`Combien faut-il placer maintenant à \(5\%\) composé trimestriellement pour avoir \(9000\) dollars dans \(5\) ans?`,
      [S`<b>Par période.</b> \(i=0.0125\), \(n=20\).`,
        S`<b>PV.</b> \(9000(1.0125)^{-20}\approx7020.08\) dollars.`,
        S`<b>Intérêt.</b> \(\approx1979.92\) dollars.`,
        S`<b>Vérification.</b> \(7020.08(1.0125)^{20}\approx9000\) ✓`],
      S`≈ 7020.08 dollars`,
      TL({ n: 20, unit: "trimestres", flows: [{ at: 0, label: "7020.08", up: false }, { at: 20, label: "9000" }] })],

    ["Trouver un taux", S`Un placement est passé de \(8000\) à \(12\,000\) dollars en \(4\) ans, composé semestriellement. Trouve le taux annuel.`,
      [S`<b>Périodes.</b> \(n=8\); \((1+i)^8=1.5\).`,
        S`<b>Racine.</b> \(1+i=1.5^{\frac18}\approx1.051990\).`,
        S`<b>Annuel.</b> \(r=2i\approx10.40\%\) composé semestriellement.`,
        S`<b>Vérification.</b> \(8000(1.05199)^8\approx12000\) ✓`],
      S`≈ 10.40% composé semestriellement`,
      TL({ n: 8, unit: "semestres", flows: [{ at: 0, label: "8000", up: false }, { at: 8, label: "12 000" }] })],

    ["Valeur future d'une annuité", S`Zoé épargne \(200\) dollars à la fin de chaque mois pendant \(8\) ans à \(4.8\%\) composé mensuellement. Trouve la valeur future et l'intérêt.`,
      [S`<b>Par période.</b> \(i=0.004\), \(n=96\).`,
        S`<b>FV.</b> \(200\cdot\frac{1.004^{96}-1}{0.004}\approx23351.07\) dollars.`,
        S`<b>Dépôts.</b> \(19200\).`,
        S`<b>Intérêt.</b> \(\approx4151.07\) dollars.`],
      S`≈ 23 351.07 dollars; intérêt ≈ 4151.07 dollars`,
      FG([{ f: (t) => fv(200, 0.004, 12 * t), color: "violet" }, { f: (t) => 2400 * t, color: "green" }], { view: { xmin: 0, xmax: 9, ymin: 0, ymax: 25000 }, step: { x: 1, y: 2500 }, points: [P(8, 23351.07, "(8, 23 351.07)")] })],

    ["Un prêt", S`Un prêt de \(15\,000\) dollars à \(6\%\) composé mensuellement est remboursé chaque mois pendant \(3\) ans. Trouve le paiement et l'intérêt total.`,
      [S`<b>Par période.</b> \(i=0.005\), \(n=36\).`,
        S`<b>Paiement.</b> \(R=\frac{15000(0.005)}{1-1.005^{-36}}\approx456.33\) dollars.`,
        S`<b>Total payé.</b> \(36\times456.33\approx16427.88\).`,
        S`<b>Intérêt.</b> \(\approx1427.88\) dollars.`],
      S`R ≈ 456.33 dollars; intérêt ≈ 1427.88 dollars`,
      TL({ n: 36, unit: "mois", flows: [{ at: 0, label: "prêt 15 000" }, ...payments(36, "456.33").map((f) => ({ ...f, up: false }))] })],
  ]),

  practice([
    q("si", S`Trouve l'intérêt simple sur \(2400\) dollars à \(2.5\%\) pendant \(4\) ans.`, num(240), "Prt.", [S`\(240\).`], S`\(240\)`),
    q("fv", S`Trouve la valeur future de \(6000\) dollars à \(5.4\%\) composé mensuellement pendant \(3\) ans.`, num(7052.60, 0.011), "6000(1.0045)³⁶.", [S`\(\approx7052.60\).`], S`\(7052.60\)`),
    q("pv", S`Trouve la valeur actuelle de \(12\,000\) dollars payables dans \(2.5\) ans à \(8\%\) composé trimestriellement.`, num(9844.18, 0.011), "12 000(1.02)⁻¹⁰.", [S`\(\approx9844.18\).`], S`\(9844.18\)`),
    q("taux", S`\(2500\) dollars sont devenus \(3600\) dollars en \(4\) ans, composé annuellement. Trouve le taux (en pourcentage, deux décimales).`, num(9.54, 0.011), "1.44^(1/4) − 1.", [S`\(\approx9.54\%\).`], S`\(9.54\)`),
    q("lequel", S`Pour trouver combien tu peux emprunter si tu peux payer \(300\) dollars par mois, utilise …`, choice(["la valeur actuelle d'une annuité", "la valeur future d'une annuité", "l'intérêt simple", "A = P(1 + i)ⁿ"], 0), "Prêt = PV des paiements.", [S`PV d'une annuité.`], S`la valeur actuelle d'une annuité`),
  ]),

  ...hard([
    ["Les moyens d'acheter une voiture?", S`Nora peut payer \(450\) dollars par mois pendant \(5\) ans à \(6\%\) composé mensuellement. Quel prêt Nora peut-elle se permettre, et combien d'intérêt paiera-t-elle?`,
      [S`<b>PV.</b> \(450\cdot\frac{1-1.005^{-60}}{0.005}\approx23276.50\) dollars.`,
        S`<b>Total payé.</b> \(60\times450=27000\).`,
        S`<b>Intérêt.</b> \(\approx3723.50\) dollars.`],
      S`≈ 23 276.50 dollars; intérêt ≈ 3723.50 dollars`,
      TL({ n: 60, unit: "mois", flows: [{ at: 0, label: "PV = 23 276.50", up: false }, ...payments(60, "450")] })],
    ["Épargner et dépenser", S`Omar épargne \(300\) dollars par mois pendant \(4\) ans à \(4.5\%\) composé mensuellement, puis utilise l'argent comme somme forfaitaire. Trouve le montant épargné et l'intérêt gagné.`,
      [S`<b>FV.</b> \(300\cdot\frac{1.00375^{48}-1}{0.00375}\approx15745.15\).`,
        S`<b>Dépôts.</b> \(14400\).`,
        S`<b>Intérêt.</b> \(\approx1345.15\) dollars.`],
      S`≈ 15 745.15 dollars; intérêt ≈ 1345.15 dollars`],
  ], [
    q("hard", S`Combien d'années entières faut-il pour que \(5000\) dollars à \(4\%\) composé annuellement atteignent \(7000\) dollars pour la première fois?`, num(9), "1.04⁸ ≈ 1.369; 1.04⁹ ≈ 1.423.", [S`\(9\).`], S`\(9\)`),
    q("hard", S`Trouve le taux effectif annuel (en pourcentage, deux décimales) de \(4.8\%\) composé mensuellement.`, num(4.91, 0.011), "1.004¹² − 1.", [S`\(\approx4.91\%\).`], S`\(4.91\)`),
    q("hard", S`Trouve la valeur actuelle de \(800\) dollars à la fin de chaque trimestre pendant \(4\) ans à \(6\%\) composé trimestriellement.`, num(11305.01, 0.011), "i = 0.015, n = 16.", [S`\(\approx11305.01\).`], S`\(11305.01\)`),
    q("hard", S`Quel dépôt mensuel à \(3.6\%\) composé mensuellement atteint \(10\,000\) dollars en \(3\) ans?`, num(263.46, 0.011), "R = FV·i/[(1 + i)ⁿ − 1].", [S`\(\approx263.46\).`], S`\(263.46\)`),
    q("hard", S`Un prêt de \(9000\) dollars à \(7.2\%\) composé mensuellement est remboursé sur \(2\) ans. Trouve le paiement mensuel.`, num(403.77, 0.011), "i = 0.006, n = 24.", [S`\(\approx403.77\).`], S`\(403.77\)`),
  ]),

  wrapUp({
    qas: [
      ["Comment choisir une formule?", "Un seul versement ou plusieurs? Vers le futur ou retour à aujourd'hui?"],
      ["Que sont i et n?", "i = r/m et n = mt."],
      ["Comment trouver un taux?", "i = (A/P)^(1/n) − 1, puis r = m·i."],
      ["Comment trouver un temps?", "Essaie des périodes entières jusqu'à ce que l'objectif soit atteint."],
      ["Comment trouver le paiement d'un prêt?", "R = PV·i ÷ [1 − (1 + i)⁻ⁿ]."],
    ],
    summary: [
      "A = P(1 + i)ⁿ; PV = A(1 + i)⁻ⁿ.",
      "FV = R[(1 + i)ⁿ − 1]/i; PV = R[1 − (1 + i)⁻ⁿ]/i.",
      "Trace d'abord une droite du temps.",
      "Intérêt = ce que tu paies ou reçois − ce que tu as mis.",
    ],
    next: "Félicitations — le cours MCF3M est maintenant terminé.",
  }),
];
