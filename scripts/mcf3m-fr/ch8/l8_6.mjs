// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/l8_6.mjs — modifier i18n/, pas ce fichier.
// MCF3M 8.6 — Annuities: Present Value. PV of an ordinary simple annuity as a sum of discounted payments;
// PV = R[1 − (1 + i)⁻ⁿ]/i; funding regular withdrawals; the loan a payment can support; interest in a loan;
// comparing a lump sum with a stream of payments.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { FG, TL, P, payments } from "./ffig.mjs";
const S = String.raw;

export const TITLE = "8.6 Annuités : valeur actuelle";
const pva = (R, i, n) => (R * (1 - (1 + i) ** -n)) / i;

export const blocks = () => [
  intro({
    icon: "🎓",
    title: "Annuités : valeur actuelle",
    overview: S`La <b>valeur actuelle d'une annuité</b> est le montant unique qui, placé maintenant, permet de payer tous les versements réguliers — ou, pour un prêt, la somme empruntée que les versements réguliers rembourseront. On ramène chaque versement à aujourd'hui avec \((1+i)^{-k}\), puis on additionne les résultats : \(PV=R\cdot\frac{1-(1+i)^{-n}}{i}\). Cela répond à des questions comme « combien doit-il y avoir dans le fonds? » et « quel prêt puis-je me permettre? ».`,
    goals: [
      "trouver la valeur actuelle d'une annuité comme une somme de valeurs actuelles;",
      "utiliser PV = R[1 − (1 + i)⁻ⁿ]/i;",
      "trouver le montant nécessaire pour financer des retraits réguliers;",
      "trouver le prêt qu'un versement régulier permet de rembourser et l'intérêt payé;",
      "comparer une somme forfaitaire à une série de versements.",
    ],
    curriculum: "D2.3 (déterminer la valeur actuelle d'une annuité simple de fin de période), D2.4 (résoudre des problèmes portant sur la valeur actuelle d'annuités), D2.5 (effet d'un changement des conditions)",
    prior: [
      [S`Évalue \(1000(1.05)^{-2}\).`, S`\(\approx907.03\).`],
      [S`Trouve la \(PV\) de \(5000\) payables dans \(3\) ans à \(4\%\) composé annuellement.`, S`\(\approx4444.98\).`],
      [S`Évalue \(1-1.05^{-4}\).`, S`\(\approx0.1773\).`],
    ],
    words: [
      ["PV d'une annuité", "valeur aujourd'hui de tous les versements futurs", "PV = R[1 − (1 + i)⁻ⁿ]/i"],
      ["Retrait", "une somme retirée d'un fonds", "500 dollars par mois"],
      ["Capital du prêt", "somme empruntée : la PV des versements", "17 845.29 dollars"],
      ["Intérêt payé", "total des versements − somme empruntée", "nR − PV"],
      ["Somme forfaitaire", "un seul paiement", "1 000 000 dollars maintenant"],
    ],
  }),

  section("📌 Ramener chaque versement à aujourd'hui", S`
  ${TL({ n: 4, unit: "années", title: "1000 dollars à chaque fin d'année pendant 4 ans, 5% composé", flows: [{ at: 0, label: "PV = ?", up: false }, ...payments(4, "1000")] })}
  ${table(["Versement à la fin de l'année", "Valeur actuelle"], [["1", "\\(1000(1.05)^{-1}\\approx952.38\\)"], ["2", "\\(1000(1.05)^{-2}\\approx907.03\\)"], ["3", "\\(1000(1.05)^{-3}\\approx863.84\\)"], ["4", "\\(1000(1.05)^{-4}\\approx822.70\\)"], ["total", "\\(\\approx3545.95\\)"]])}
  ${keyIdea(S`\(PV=R\cdot\frac{1-(1+i)^{-n}}{i}\). Placer \(3545.95\) dollars aujourd'hui à \(5\%\) permet de verser exactement \(1000\) dollars par an pendant \(4\) ans, et il ne reste rien.`)}`),

  widget("annuityPV", { init: [600, 5, 10] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "L'exposant est −n : 1 − (1 + i)⁻ⁿ.",
    "La PV d'une annuité est INFÉRIEURE au total des versements (nR).",
    "Utilise i par période de versement et n versements.",
    "Intérêt d'un prêt = nR − PV.",
    "Compare une somme forfaitaire à des versements seulement à l'aide des valeurs actuelles.",
  ])}`),

  examples([
    ["Additionner les valeurs actuelles", S`Combien faut-il placer maintenant à \(5\%\) composé annuellement pour retirer \(1000\) dollars à la fin de chaque année pendant \(4\) ans?`,
      [S`<b>Chaque versement.</b> \(952.38+907.03+863.84+822.70\).`,
        S`<b>Somme.</b> \(\approx3545.95\) dollars.`,
        S`<b>Formule.</b> \(PV=1000\cdot\frac{1-1.05^{-4}}{0.05}\approx3545.95\) ✓`,
        S`<b>Intérêt.</b> Le fonds verse \(4000\), mais n'a besoin que de \(3545.95\) : l'intérêt fournit \(454.05\) dollars.`],
      S`PV ≈ 3545.95 dollars`,
      TL({ n: 4, unit: "années", flows: [{ at: 0, label: "3545.95", up: false }, ...payments(4, "1000")] })],

    ["Financer l'allocation d'une étudiante", S`Des parents veulent donner à leur fille \(500\) dollars à la fin de chaque mois pendant \(4\) ans. Combien doivent-ils déposer maintenant à \(3\%\) composé mensuellement?`,
      [S`<b>Par période.</b> \(i=0.0025\), \(n=48\).`,
        S`<b>Formule.</b> \(PV=500\cdot\frac{1-1.0025^{-48}}{0.0025}\).`,
        S`<b>Évaluer.</b> \(\approx22589.35\) dollars.`,
        S`<b>Comparer.</b> Total versé \(24\,000\); l'intérêt couvre environ \(1410.65\) ✓`],
      S`≈ 22 589.35 dollars`,
      TL({ n: 48, unit: "mois", flows: [{ at: 0, label: "22 589.35", up: false }, ...payments(48, "500")] })],

    ["Le prêt que tu peux te permettre", S`Kai peut se permettre des paiements de voiture de \(350\) dollars à la fin de chaque mois pendant \(5\) ans. Le taux du prêt est de \(6.6\%\) composé mensuellement. Combien Kai peut-il emprunter?`,
      [S`<b>Par période.</b> \(i=0.0055\), \(n=60\).`,
        S`<b>PV.</b> \(350\cdot\frac{1-1.0055^{-60}}{0.0055}\approx17845.29\) dollars.`,
        S`<b>Signification.</b> Les \(60\) paiements remboursent exactement un prêt de \(17\,845.29\) dollars avec intérêt.`,
        S`<b>Graphique.</b> PV augmente avec la durée, mais s'aplatit : les durées plus longues ajoutent de moins en moins ✓`],
      S`≈ 17 845.29 dollars`,
      FG([{ f: (t) => pva(350, 0.0055, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 10, ymin: 0, ymax: 32000 }, step: { x: 1, y: 4000 }, points: [P(5, 17845.29, "(5, 17 845.29)")], xlabel: "durée (années)", ylabel: "prêt" })],

    ["L'intérêt du prêt", S`Pour le prêt de Kai, combien d'intérêt paie-t-on au total?`,
      [S`<b>Total des paiements.</b> \(60\times350=21000\) dollars.`,
        S`<b>Intérêt.</b> \(21000-17845.29=3154.71\) dollars.`,
        S`<b>Part.</b> Environ \(15\%\) de ce que Kai paie est de l'intérêt.`,
        S`<b>Vérification.</b> L'intérêt est positif et inférieur au capital ✓`],
      S`≈ 3154.71 dollars`,
      FG([{ f: (t) => 350 * 12 * t, color: "green" }, { f: (t) => pva(350, 0.0055, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 6, ymin: 0, ymax: 24000 }, step: { x: 1, y: 2000 }, points: [P(5, 21000, "payé 21 000", "green"), P(5, 17845.29, "emprunté 17 845.29")], xlabel: "durée (années)", ylabel: "dollars" })],

    ["Somme forfaitaire ou versements?", S`La personne qui gagne un prix peut prendre \(1\,000\,000\) dollars maintenant ou \(60\,000\) dollars à la fin de chaque année pendant \(25\) ans. L'argent rapporte \(5\%\) composé annuellement. Qu'est-ce qui vaut le plus?`,
      [S`<b>PV des versements.</b> \(60000\cdot\frac{1-1.05^{-25}}{0.05}\approx845636.67\).`,
        S`<b>Comparer.</b> \(845\,636.67<1\,000\,000\).`,
        S`<b>Décision.</b> La somme forfaitaire vaut plus aujourd'hui, même si les versements totalisent \(1\,500\,000\).`,
        S`<b>Raison.</b> Les versements éloignés valent beaucoup moins aujourd'hui ✓`],
      S`prendre la somme forfaitaire`,
      TL({ n: 25, unit: "années", flows: [{ at: 0, label: "1 000 000 ou PV 845 636.67", up: false }, ...payments(25, "60 000")] })],
  ]),

  practice([
    q("pv1", S`Trouve la valeur actuelle de \(500\) dollars à la fin de chaque année pendant \(3\) ans à \(4\%\) composé annuellement.`, num(1387.55, 0.011), "500[1 − 1.04⁻³]/0.04.", [S`\(\approx1387.55\).`], S`\(1387.55\)`),
    q("pv2", S`Trouve la valeur actuelle de \(100\) dollars à la fin de chaque mois pendant \(2\) ans à \(6\%\) composé mensuellement.`, num(2256.29, 0.011), "i = 0.005, n = 24.", [S`\(\approx2256.29\).`], S`\(2256.29\)`),
    q("entières", S`Un prêt de \(12\,000\) dollars est remboursé en \(48\) paiements mensuels de \(290\) dollars. Combien d'intérêt paie-t-on?`, num(1920), "48 × 290 − 12 000.", [S`\(1920\).`], S`\(1920\)`),
    q("n", S`Versements trimestriels pendant \(6\) ans : combien de versements?`, num(24), "4 × 6.", [S`\(24\).`], S`\(24\)`),
    q("lequel", S`La valeur actuelle d'une annuité (taux positif) est …`, choice(["inférieure au total des versements", "supérieure au total des versements", "égale au total", "toujours nulle"], 0), "Les versements sont actualisés.", [S`Inférieure.`], S`inférieure au total des versements`),
  ]),

  ...hard([
    ["Un fonds de retraite", S`Une personne retraitée veut retirer \(2000\) dollars à la fin de chaque mois pendant \(20\) ans. Le fonds rapporte \(4.8\%\) composé mensuellement. Combien doit-il y avoir dans le fonds au moment de la retraite?`,
      [S`<b>Par période.</b> \(i=0.004\), \(n=240\).`,
        S`<b>PV.</b> \(2000\cdot\frac{1-1.004^{-240}}{0.004}\approx308186.61\).`,
        S`<b>Comparer.</b> Les retraits totalisent \(480\,000\); l'intérêt fournit environ \(171\,813\).`],
      S`≈ 308 186.61 dollars`,
      FG([{ f: (t) => pva(2000, 0.004, 240 - 12 * t) * (t < 20 ? 1 : 0), color: "violet" }], { view: { xmin: 0, xmax: 21, ymin: 0, ymax: 330000 }, step: { x: 2, y: 30000 }, points: [P(0, 308186.61, "(0, 308 186.61)")], xlabel: "années après la retraite", ylabel: "fonds" })],
    ["Prix comptant", S`Un téléviseur se vend en \(24\) paiements mensuels de \(85\) dollars, le premier dans un mois, à \(9\%\) composé mensuellement. Quel est le prix comptant équivalent?`,
      [S`<b>Par période.</b> \(i=0.0075\), \(n=24\).`,
        S`<b>PV.</b> \(85\cdot\frac{1-1.0075^{-24}}{0.0075}\approx1860.58\) dollars.`,
        S`<b>Signification.</b> Payer \(2040\) sur deux ans équivaut à payer \(1860.58\) comptant aujourd'hui à ce taux.`],
      S`≈ 1860.58 dollars`],
  ], [
    q("hard", S`Trouve la valeur actuelle de \(1500\) dollars à la fin de chaque trimestre pendant \(5\) ans à \(6\%\) composé trimestriellement.`, num(25752.96, 0.011), "i = 0.015, n = 20.", [S`\(\approx25752.96\).`], S`\(25752.96\)`),
    q("hard", S`Quel prêt peut-on rembourser avec \(400\) dollars par mois pendant \(3\) ans à \(4.8\%\) composé mensuellement?`, num(13386.35, 0.011), "i = 0.004, n = 36.", [S`\(\approx13386.35\).`], S`\(13386.35\)`),
    q("hard", S`Un fonds verse \(250\) dollars par mois pendant \(4\) ans à \(3.6\%\) composé mensuellement. Combien d'intérêt le fonds rapporte-t-il en tout?`, num(839.54, 0.011), "48 × 250 − PV.", [S`\(PV\approx11160.46\); \(12000-11160.46\approx839.54\).`], S`\(839.54\)`),
    q("hard", S`Pour \(800\) dollars par mois pendant \(10\) ans à \(5.4\%\) composé mensuellement, trouve la valeur actuelle.`, num(74052.52, 0.011), "i = 0.0045, n = 120.", [S`\(\approx74052.52\).`], S`\(74052.52\)`),
    q("hard", S`Qu'est-ce qui vaut le plus aujourd'hui à \(5\%\) composé annuellement : \(9000\) dollars maintenant, ou \(1000\) dollars à la fin de chaque année pendant \(12\) ans? Entre la valeur actuelle des versements.`, num(8863.25, 0.011), "1000[1 − 1.05⁻¹²]/0.05.", [S`\(\approx8863.25<9000\) : les \(9000\) maintenant.`], S`\(8863.25\)`),
  ]),

  wrapUp({
    qas: [
      ["Qu'est-ce que la PV d'une annuité?", "La valeur aujourd'hui de tous les versements : PV = R[1 − (1 + i)⁻ⁿ]/i."],
      ["Quand l'utiliser?", "Pour financer des retraits réguliers, trouver le montant d'un prêt ou comparer des offres aujourd'hui."],
      ["Comment trouver l'intérêt d'un prêt?", "Total des paiements nR moins la somme empruntée PV."],
      ["Pourquoi la PV est-elle inférieure au total des versements?", "Plus un versement est éloigné, plus il est actualisé."],
      ["Comment comparer une somme forfaitaire à des versements?", "Compare la somme forfaitaire à la PV des versements au même taux."],
    ],
    summary: [
      "PV = R[1 − (1 + i)⁻ⁿ]/i.",
      "Prêt = PV de ses paiements.",
      "Intérêt = nR − PV.",
      "Compare les offres en dollars d'aujourd'hui.",
    ],
    next: "la leçon 8.7 planifie l'épargne et les prêts : trouver les versements et comparer les options.",
  }),
];
