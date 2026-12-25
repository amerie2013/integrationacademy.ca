// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/l8_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M 8.3 — Present Value: PV = A(1 + i)⁻ⁿ; how much to invest now for a future goal; comparing payments made
// at different times by moving them to the same date; PV shrinks as the goal moves further away.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { FG, TL, P, r2 } from "./ffig.mjs";
const S = String.raw;

export const TITLE = "8.3 La valeur actuelle";
const pv = (A, r, m, t) => A * (1 + r / m) ** (-m * t);

export const blocks = () => [
  intro({
    icon: "⏪",
    title: "La valeur actuelle",
    overview: S`La valeur future répond à la question « combien mon argent vaudra-t-il plus tard? ». La <b>valeur actuelle</b> répond à la question inverse : « combien dois-je placer <i>maintenant</i> pour avoir un certain montant plus tard? ». Puisque \(A=P(1+i)^n\), isoler \(P\) donne \(PV=\frac{A}{(1+i)^n}=A(1+i)^{-n}\). La valeur actuelle est aussi la façon équitable de comparer des sommes payées à des moments différents : ramène chaque montant à aujourd'hui, puis compare.`,
    goals: [
      "expliquer la valeur actuelle comme l'inverse de la valeur future;",
      "calculer PV = A(1 + i)⁻ⁿ pour toute fréquence de capitalisation;",
      "trouver l'intérêt que le placement rapportera;",
      "comparer des paiements à des moments différents à l'aide de la valeur actuelle;",
      "décrire comment la valeur actuelle change selon le temps et le taux.",
    ],
    curriculum: "D1.3 (résoudre des problèmes d'intérêt composé, y compris de valeur actuelle), D1.4 (déterminer le capital nécessaire pour atteindre un objectif)",
    prior: [
      [S`Résous \(P(1.05)^2=1102.50\).`, S`\(P=1000\).`],
      [S`Évalue \(1.04^{-2}\).`, S`\(\frac1{1.0816}\approx0.9246\).`],
      [S`Trouve \(i\) et \(n\) : \(6\%\) composé mensuellement, \(4\) ans.`, S`\(0.005\); \(48\).`],
    ],
    words: [
      ["Valeur actuelle PV", "le montant nécessaire maintenant pour atteindre A", "PV = A(1 + i)⁻ⁿ"],
      ["Valeur future A", "le montant à la fin", "l'objectif"],
      ["Actualisation", "ramener de l'argent en arrière dans le temps en divisant par (1 + i)ⁿ", "PV de 12 000"],
      ["Échéance", "la date de fin du placement", "dans 6 ans"],
      ["Valeurs équivalentes", "des montants à des moments différents qui ont la même valeur à un taux donné", "10 000 auj. ≈ 12 000"],
    ],
  }),

  section("📌 Remonter dans le temps", S`
  ${TL({ n: 6, unit: "années", title: "Combien faut-il maintenant pour obtenir 8000 dollars dans 6 ans à 4.5%?", flows: [{ at: 0, label: "PV = ?", up: false }, { at: 6, label: "A = 8000" }] })}
  ${table(["Valeur future", "Valeur actuelle"], [["\\(A=P(1+i)^n\\)", "\\(PV=A(1+i)^{-n}=\\frac{A}{(1+i)^n}\\)"], ["multiplier n fois par le facteur de croissance", "diviser n fois par le facteur de croissance"]])}
  ${keyIdea(S`Pour comparer des montants à des moments différents, ramène-les tous à la même date. Reculer de \(n\) périodes signifie multiplier par \((1+i)^{-n}\).`)}`),

  widget("presentValueLab", { init: [8000, 4.5, 6] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "L'exposant est NÉGATIF pour la valeur actuelle : (1 + i)⁻ⁿ.",
    "PV est toujours plus petite que A quand le taux est positif.",
    "Utilise les mêmes i et n que pour la valeur future : i = r/m, n = mt.",
    "Compare des paiements seulement après les avoir ramenés à la même date.",
    "Intérêt gagné = A − PV.",
  ])}`),

  examples([
    ["Épargner pour un objectif", S`Combien faut-il placer maintenant à \(4.5\%\) composé annuellement pour avoir \(8000\) dollars dans \(6\) ans?`,
      [S`<b>Valeurs.</b> \(A=8000\), \(i=0.045\), \(n=6\).`,
        S`<b>Formule.</b> \(PV=8000(1.045)^{-6}\).`,
        S`<b>Évaluer.</b> \(1.045^6\approx1.302260\) : \(PV\approx6143.17\) dollars.`,
        S`<b>Vérification vers l'avant.</b> \(6143.17(1.045)^6\approx8000\) ✓`],
      S`PV ≈ 6143.17 dollars`,
      TL({ n: 6, unit: "années", flows: [{ at: 0, label: "6143.17", up: false }, { at: 6, label: "8000" }] })],

    ["Capitalisation mensuelle", S`Trouve la valeur actuelle de \(15\,000\) dollars payables dans \(4\) ans à \(3.6\%\) composé mensuellement.`,
      [S`<b>Par période.</b> \(i=0.003\); \(n=48\).`,
        S`<b>Formule.</b> \(PV=15000(1.003)^{-48}\).`,
        S`<b>Évaluer.</b> \(PV\approx12991.12\) dollars.`,
        S`<b>Vraisemblable?</b> Environ \(3.6\%\times4\approx14\%\) de moins que \(15\,000\) ✓`],
      S`PV ≈ 12 991.12 dollars`,
      TL({ n: 48, unit: "mois", flows: [{ at: 0, label: "12 991.12", up: false }, { at: 48, label: "15 000" }] })],

    ["L'intérêt gagné", S`Pour le placement de l'exemple précédent, combien d'intérêt gagne-t-on?`,
      [S`<b>Intérêt.</b> \(I=A-PV\).`,
        S`<b>Calculer.</b> \(15000-12991.12=2008.88\) dollars.`,
        S`<b>Fraction de l'objectif.</b> Environ \(13\%\) des \(15\,000\) est de l'intérêt.`,
        S`<b>Graphique.</b> La courbe du solde monte de \(12\,991.12\) à \(15\,000\) ✓`],
      S`I ≈ 2008.88 dollars`,
      FG([{ f: (t) => pv(15000, 0.036, 12, 4) * 1.003 ** (12 * t), color: "violet" }], { view: { xmin: 0, xmax: 4.5, ymin: 12500, ymax: 15500 }, step: { x: 0.5, y: 500 }, points: [P(0, 12991.12, "(0, 12 991.12)"), P(4, 15000, "(4, 15 000)")] })],

    ["Maintenant ou plus tard?", S`On t'offre \(10\,000\) dollars maintenant ou \(12\,000\) dollars dans \(3\) ans. L'argent peut rapporter \(5\%\) composé trimestriellement. Quelle offre vaut le plus?`,
      [S`<b>Ramener le paiement futur à aujourd'hui.</b> \(PV=12000(1.0125)^{-12}\).`,
        S`<b>Évaluer.</b> \(PV\approx10338.10\) dollars.`,
        S`<b>Comparer.</b> \(10338.10>10000\).`,
        S`<b>Décision.</b> Les \(12\,000\) dans \(3\) ans valent plus aujourd'hui (d'environ \(338\) dollars).`],
      S`prendre 12 000 dollars plus tard`,
      TL({ n: 12, unit: "trimestres", flows: [{ at: 0, label: "10 000 auj.", up: false }, { at: 12, label: "12 000" }, { at: 0, label: "PV = 10 338.10", up: true, color: "#dc2626" }] })],

    ["La valeur actuelle et le temps", S`Trouve la valeur actuelle de \(10\,000\) dollars payables dans \(5\), \(10\), \(15\) et \(20\) ans à \(6\%\) composé annuellement. Décris la régularité.`,
      [S`<b>Valeurs.</b> \(t=5\) : \(7472.58\); \(t=10\) : \(5583.95\); \(t=15\) : \(4172.65\); \(t=20\) : \(3118.05\).`,
        S`<b>Régularité.</b> Chaque tranche de \(5\) ans de plus multiplie PV par \(1.06^{-5}\approx0.747\).`,
        S`<b>Graphique.</b> PV est une fonction de décroissance exponentielle du temps.`,
        S`<b>Signification.</b> Plus un objectif est éloigné, moins il faut d'argent maintenant.`],
      S`7472.58, 5583.95, 4172.65, 3118.05 dollars`,
      FG([{ f: (t) => 10000 * 1.06 ** -t, color: "violet" }], { view: { xmin: 0, xmax: 22, ymin: 0, ymax: 11000 }, step: { x: 5, y: 1000 }, points: [P(5, 7472.58, "(5, 7472.58)"), P(10, 5583.95, "(10, 5583.95)"), P(20, 3118.05, "(20, 3118.05)")], ylabel: "PV" })],
  ]),

  practice([
    q("pv1", S`Trouve la valeur actuelle de \(1000\) dollars payables dans \(1\) an à \(10\%\) composé annuellement.`, num(909.09, 0.011), "1000 ÷ 1.1.", [S`\(\approx909.09\).`], S`\(909.09\)`),
    q("pv2", S`Trouve la valeur actuelle de \(5000\) dollars payables dans \(2\) ans à \(4\%\) composé annuellement.`, num(4622.78, 0.011), "5000(1.04)⁻².", [S`\(\approx4622.78\).`], S`\(4622.78\)`),
    q("pv3", S`Trouve la valeur actuelle de \(2000\) dollars payables dans \(3\) ans à \(6\%\) composé semestriellement.`, num(1674.97, 0.011), "2000(1.03)⁻⁶.", [S`\(\approx1674.97\).`], S`\(1674.97\)`),
    q("n", S`Pour une valeur actuelle d'un montant payable dans \(5\) ans avec capitalisation trimestrielle, combien de périodes \(n\) y a-t-il?`, num(20), "4 × 5.", [S`\(20\).`], S`\(20\)`),
    q("lequel", S`Pour un taux positif, la valeur actuelle d'un montant est …`, choice(["inférieure au montant futur", "supérieure au montant futur", "égale au montant futur", "zéro"], 0), "On divise par un facteur > 1.", [S`Inférieure.`], S`inférieure au montant futur`),
  ]),

  ...hard([
    ["Deux objectifs", S`Il te faut \(5000\) dollars dans \(2\) ans et \(5000\) dollars de plus dans \(5\) ans. L'argent rapporte \(5\%\) composé annuellement. Quel montant unique placé maintenant couvre les deux?`,
      [S`<b>Premier objectif.</b> \(5000(1.05)^{-2}\approx4535.15\).`,
        S`<b>Deuxième objectif.</b> \(5000(1.05)^{-5}\approx3917.63\).`,
        S`<b>Total.</b> \(\approx8452.78\) dollars.`,
        S`<b>Pourquoi additionner les PV?</b> Les deux sont maintenant à la même date (aujourd'hui), donc on peut les additionner.`],
      S`≈ 8452.78 dollars`,
      TL({ n: 5, unit: "années", flows: [{ at: 0, label: "PV = 8452.78", up: false }, { at: 2, label: "5000" }, { at: 5, label: "5000" }] })],
    ["Payer maintenant ou plus tard?", S`Une voiture coûte \(22\,000\) dollars maintenant, ou \(24\,500\) dollars payés dans \(2\) ans. Ton épargne rapporte \(4.8\%\) composé mensuellement. Quelle option est la moins chère?`,
      [S`<b>Valeur actuelle du prix futur.</b> \(24500(1.004)^{-24}\approx22261.63\).`,
        S`<b>Comparer.</b> \(22\,000<22\,261.63\).`,
        S`<b>Décision.</b> Payer \(22\,000\) maintenant coûte environ \(262\) dollars de moins en argent d'aujourd'hui.`],
      S`payer maintenant`],
  ], [
    q("hard", S`Trouve la valeur actuelle de \(20\,000\) dollars payables dans \(10\) ans à \(5\%\) composé mensuellement.`, num(12143.22, 0.011), "20 000(1 + 0.05/12)⁻¹²⁰.", [S`\(\approx12143.22\).`], S`\(12143.22\)`),
    q("hard", S`Trouve la valeur actuelle de \(7500\) dollars payables dans \(18\) mois à \(6\%\) composé mensuellement.`, num(6856.02, 0.011), "7500(1.005)⁻¹⁸.", [S`\(\approx6856.02\).`], S`\(6856.02\)`),
    q("hard", S`Combien faut-il placer maintenant à \(7\%\) composé annuellement pour avoir un million de dollars dans \(40\) ans?`, num(66780.38, 0.011), "10⁶(1.07)⁻⁴⁰.", [S`\(\approx66780.38\).`], S`\(66780.38\)`),
    q("hard", S`Un placement vaudra \(3000\) dollars dans \(4\) ans à \(3\%\) composé trimestriellement. Combien d'intérêt rapportera-t-il?`, num(338.05, 0.011), "3000 − 3000(1.0075)⁻¹⁶.", [S`\(\approx338.05\).`], S`\(338.05\)`),
    q("hard", S`À \(5\%\) composé annuellement, est-ce que \(1000\) dollars maintenant valent plus que \(1100\) dollars dans \(2\) ans? Entre la valeur actuelle des \(1100\).`, num(997.73, 0.011), "1100(1.05)⁻².", [S`\(\approx997.73<1000\) : les \(1000\) maintenant valent plus.`], S`\(997.73\)`),
  ]),

  wrapUp({
    qas: [
      ["Qu'est-ce que la valeur actuelle?", "Le montant nécessaire maintenant pour atteindre un montant futur donné : PV = A(1 + i)⁻ⁿ."],
      ["Quel est son lien avec la valeur future?", "Elle la défait : on divise par (1 + i)ⁿ au lieu de multiplier."],
      ["Comment comparer des paiements à des moments différents?", "Trouve toutes leurs valeurs actuelles (même date), puis compare."],
      ["Qu'arrive-t-il à PV quand le temps augmente?", "Elle diminue de façon exponentielle."],
      ["Comment trouver l'intérêt gagné?", "A − PV."],
    ],
    summary: [
      "PV = A(1 + i)⁻ⁿ.",
      "Mêmes i et n que pour la valeur future.",
      "Compare l'argent à la même date.",
      "Plus éloigné ⇒ PV plus petite.",
    ],
    next: "la leçon 8.4 trouve le taux ou le temps quand on connaît le reste.",
  }),
];
