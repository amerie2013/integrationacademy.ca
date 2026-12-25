// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/l8_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M 8.4 — Finding the Interest Rate and the Time: i = (A/P)^(1/n) − 1 using rational exponents; the time n by
// systematic trial (a table of (1 + i)ⁿ) or a graph, as a financial calculator does; the rule of 72 as a check.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { FG, TL, P, r2 } from "./ffig.mjs";
const S = String.raw;

export const TITLE = "8.4 Trouver le taux d'intérêt et le temps";

export const blocks = () => [
  intro({
    icon: "🔍",
    title: "Trouver le taux d'intérêt et le temps",
    overview: S`La formule \(A=P(1+i)^n\) contient quatre quantités. Aux leçons 8.2 et 8.3, on a trouvé \(A\) ou \(P\). Maintenant, on trouve les deux autres. Le <b>taux</b> se trouve exactement à l'aide d'un exposant rationnel : \(1+i=\left(\frac AP\right)^{\frac1n}\). Le <b>nombre de périodes</b> est dans l'exposant, donc on le trouve comme le fait une calculatrice financière — en essayant systématiquement des valeurs de \(n\) (ou en lisant un graphique) jusqu'à ce que le montant atteigne l'objectif.`,
    goals: [
      "trouver le taux d'intérêt par période avec i = (A/P)^(1/n) − 1 et le convertir en taux annuel;",
      "trouver le nombre de périodes de capitalisation à l'aide d'une table de valeurs;",
      "utiliser un graphique pour estimer le temps nécessaire pour atteindre un objectif;",
      "estimer le temps de doublement avec la règle de 72;",
      "interpréter les résultats en périodes de capitalisation entières.",
    ],
    curriculum: "D1.4 (déterminer, à l'aide de la technologie comme un solveur TVM ou par essais systématiques, le taux d'intérêt ou le nombre de périodes de capitalisation), D1.3 (résoudre des problèmes d'intérêt composé)",
    prior: [
      [S`Évalue \(1.21^{\frac12}\).`, S`\(1.1\).`],
      [S`Pour quel \(n\) entier \(1.5^n\) est-il supérieur à \(5\) pour la première fois?`, S`\(n=4\) (\(5.06\)).`],
      [S`Convertis \(0.005\) par mois en taux annuel.`, S`\(6\%\).`],
    ],
    words: [
      ["Rapport de croissance A/P", "par combien l'argent est multiplié", "1.3"],
      ["Taux par période i", "i = (A/P)^(1/n) − 1", "0.0539"],
      ["Taux annuel r", "r = m × i", "12 × 0.005 = 6%"],
      ["Essais systématiques", "essayer des n entiers dans l'ordre jusqu'à ce que l'objectif soit dépassé", "n = 8, 9, …"],
      ["Règle de 72", "temps de doublement ≈ 72 ÷ (taux annuel en %)", "72 ÷ 8 = 9 ans"],
    ],
  }),

  section("📌 Deux inconnues, deux méthodes", S`
  ${table(["Inconnue", "Méthode", "Exemple"], [["taux i", "\\(1+i=\\left(\\frac AP\\right)^{\\frac1n}\\)", "\\(5000\\to6500\\) en \\(5\\) ans : \\(i=1.3^{0.2}-1\\)"], ["temps n", "essaie n = 1, 2, 3, … jusqu'à ce que \\(P(1+i)^n\\ge A\\)", "\\(1.06^9\\approx1.69\\ge1.667\\)"]])}
  ${FG([{ f: (t) => 3000 * 1.06 ** t, color: "violet" }], { view: { xmin: 0, xmax: 12, ymin: 2500, ymax: 6200 }, step: { x: 1, y: 500 }, lines: [{ m: 0, b: 5000, color: "green", dash: true, label: "objectif 5000" }], points: [P(8, r2(3000 * 1.06 ** 8), "(8, 4781.54)"), P(9, r2(3000 * 1.06 ** 9), "(9, 5068.44)", "red")], cap: "3000 dollars à 6% : l'objectif est dépassé pendant l'année 9" })}
  ${keyIdea(S`Taux : divise, prends la racine \(n\)-ième, soustrais \(1\), puis multiplie par \(m\). Temps : l'intérêt est ajouté seulement à la fin de chaque période, donc la réponse est la première période <b>entière</b> où l'objectif est atteint.`)}`),

  widget("interestGrowth", {}),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "L'indice de la racine est le nombre de PÉRIODES n, et non le nombre d'années (sauf si la capitalisation est annuelle).",
    "Après avoir trouvé i, multiplie par m pour obtenir le taux annuel.",
    "Arrondis le temps À LA HAUSSE, à la période entière suivante : l'intérêt arrive à la fin d'une période.",
    "Reconvertis les périodes en années : 70 trimestres = 17.5 ans.",
    "La règle de 72 est une estimation, et non une réponse exacte.",
  ])}`),

  examples([
    ["Taux, capitalisation annuelle", S`\(5000\) dollars sont devenus \(6500\) dollars en \(5\) ans, composé annuellement. Trouve le taux d'intérêt annuel.`,
      [S`<b>Poser l'équation.</b> \(5000(1+i)^5=6500\Rightarrow(1+i)^5=1.3\).`,
        S`<b>Racine.</b> \(1+i=1.3^{\frac15}\approx1.053874\).`,
        S`<b>Taux.</b> \(i\approx0.0539=5.39\%\) par an.`,
        S`<b>Vérification.</b> \(5000(1.053874)^5\approx6500\) ✓`],
      S`≈ 5.39% par an`,
      TL({ n: 5, unit: "années", flows: [{ at: 0, label: "5000", up: false }, { at: 5, label: "6500" }] })],

    ["Taux, capitalisation mensuelle", S`\(2000\) dollars sont devenus \(2400\) dollars en \(3\) ans, composé mensuellement. Trouve le taux annuel.`,
      [S`<b>Périodes.</b> \(n=36\); \((1+i)^{36}=1.2\).`,
        S`<b>Racine.</b> \(1+i=1.2^{\frac1{36}}\approx1.005077\).`,
        S`<b>Taux annuel.</b> \(r=12i\approx0.0609=6.09\%\) composé mensuellement.`,
        S`<b>Vérification.</b> \(2000(1.005077)^{36}\approx2400\) ✓`],
      S`≈ 6.09% composé mensuellement`,
      TL({ n: 36, unit: "mois", flows: [{ at: 0, label: "2000", up: false }, { at: 36, label: "2400" }] })],

    ["Le temps par essais systématiques", S`Combien d'années faut-il à \(3000\) dollars à \(6\%\) composé annuellement pour atteindre \(5000\) dollars?`,
      [S`<b>Rapport visé.</b> \(\frac{5000}{3000}\approx1.6667\).`,
        S`<b>Table.</b> \(1.06^8\approx1.5938\) (insuffisant); \(1.06^9\approx1.6895\) (suffisant).`,
        S`<b>Réponse.</b> \(9\) ans : \(3000(1.06)^9\approx5068.44\).`,
        S`<b>Graphique.</b> La courbe coupe \(A=5000\) entre \(t=8\) et \(t=9\) ✓`],
      S`9 ans`,
      FG([{ f: (t) => 3000 * 1.06 ** t, color: "violet" }], { view: { xmin: 0, xmax: 12, ymin: 2500, ymax: 6200 }, step: { x: 1, y: 500 }, lines: [{ m: 0, b: 5000, color: "green", dash: true }], points: [P(9, r2(3000 * 1.06 ** 9), "(9, 5068.44)")] })],

    ["Le temps avec une capitalisation trimestrielle", S`Combien de temps faut-il à \(8000\) dollars pour doubler à \(4\%\) composé trimestriellement?`,
      [S`<b>Par période.</b> \(i=0.01\); il faut \(1.01^n\ge2\).`,
        S`<b>Essais.</b> \(1.01^{69}\approx1.9869\); \(1.01^{70}\approx2.0068\).`,
        S`<b>Réponse.</b> \(70\) trimestres \(=17.5\) ans.`,
        S`<b>Valeur.</b> \(8000(1.01)^{70}\approx16054.11\) dollars ✓`],
      S`70 trimestres = 17.5 ans`,
      FG([{ f: (t) => 8000 * 1.01 ** (4 * t), color: "violet" }], { view: { xmin: 0, xmax: 20, ymin: 7000, ymax: 18000 }, step: { x: 2, y: 1000 }, lines: [{ m: 0, b: 16000, color: "green", dash: true, label: "double" }], points: [P(17.5, r2(8000 * 1.01 ** 70), "(17.5, 16 054.11)")] })],

    ["La règle de 72", S`Estime le temps de doublement à \(8\%\) et à \(4\%\) à l'aide de la règle de 72, et compare avec des essais exacts.`,
      [S`<b>8%.</b> \(72\div8=9\) ans. Exact : \(1.08^9\approx1.999\), donc presque exactement \(9\) ans (dépassé l'année \(10\)).`,
        S`<b>4%.</b> \(72\div4=18\) ans. Exact (trimestriel, exemple 4) : \(17.5\) ans.`,
        S`<b>Utilité.</b> Une vérification rapide, de tête, d'une réponse de la calculatrice.`,
        S`<b>Limite.</b> C'est seulement une approximation; elle fonctionne le mieux pour des taux entre environ \(4\%\) et \(12\%\).`],
      S`≈ 9 ans et ≈ 18 ans`,
      FG([{ f: (t) => 1000 * 1.08 ** t, color: "violet" }, { f: (t) => 1000 * 1.04 ** t, color: "green" }], { view: { xmin: 0, xmax: 20, ymin: 800, ymax: 4000 }, step: { x: 2, y: 500 }, lines: [{ m: 0, b: 2000, color: "red", dash: true, label: "double" }], points: [P(9, 1999, "8%: ≈ 9 ans"), P(18, r2(1000 * 1.04 ** 18), "4%: ≈ 18 ans", "green")] })],
  ]),

  practice([
    q("r1", S`\(1000\) dollars sont devenus \(1210\) dollars en \(2\) ans, composé annuellement. Trouve le taux (en pourcentage).`, num(10, 0.001), "1.21^(1/2) − 1.", [S`\(1.1-1=0.1\).`], S`\(10\)`),
    q("r2", S`\(500\) dollars sont devenus \(800\) dollars en \(6\) ans, composé annuellement. Trouve le taux (en pourcentage, deux décimales).`, num(8.15, 0.011), "1.6^(1/6) − 1.", [S`\(\approx8.15\%\).`], S`\(8.15\)`),
    q("t1", S`\(1000\) dollars à \(10\%\) composé annuellement : après combien d'années entières valent-ils au moins \(1500\) dollars pour la première fois?`, num(5), "1.1⁴ = 1.4641, 1.1⁵ = 1.6105.", [S`\(5\).`], S`\(5\)`),
    q("72", S`Utilise la règle de 72 pour estimer le temps de doublement à \(6\%\).`, num(12), "72 ÷ 6.", [S`\(12\) ans.`], S`\(12\)`),
    q("lequel", S`Quelle méthode permet de trouver le nombre de périodes \(n\) dans ce cours?`, choice(["des essais systématiques ou un graphique", "prendre la racine n-ième", "diviser A par P", "multiplier par m"], 0), "n est dans l'exposant.", [S`Essaie des valeurs entières de \(n\).`], S`des essais systématiques ou un graphique`),
  ]),

  ...hard([
    ["Un taux pour un objectif", S`Quel taux annuel, composé mensuellement, transforme \(10\,000\) dollars en \(15\,000\) dollars en \(6\) ans?`,
      [S`<b>Périodes.</b> \(n=72\); \((1+i)^{72}=1.5\).`,
        S`<b>Racine.</b> \(1+i=1.5^{\frac1{72}}\approx1.005647\).`,
        S`<b>Annuel.</b> \(r=12i\approx6.78\%\) composé mensuellement.`],
      S`≈ 6.78% composé mensuellement`,
      TL({ n: 72, unit: "mois", flows: [{ at: 0, label: "10 000", up: false }, { at: 72, label: "15 000" }] })],
    ["Le temps en mois", S`Combien de temps faut-il à \(2500\) dollars à \(3.6\%\) composé mensuellement pour atteindre \(3000\) dollars?`,
      [S`<b>Par période.</b> \(i=0.003\); il faut \(1.003^n\ge1.2\).`,
        S`<b>Essais.</b> \(1.003^{60}\approx1.1969\); \(1.003^{61}\approx1.2005\).`,
        S`<b>Réponse.</b> \(61\) mois, soit \(5\) ans et \(1\) mois.`],
      S`61 mois`],
  ], [
    q("hard", S`\(4000\) dollars sont devenus \(5000\) dollars en \(4\) ans, composé semestriellement. Trouve le taux annuel (en pourcentage, deux décimales).`, num(5.66, 0.011), "2[(1.25)^(1/8) − 1].", [S`\(\approx5.66\%\).`], S`\(5.66\)`),
    q("hard", S`Combien d'années entières faut-il pour que l'argent triple à \(5\%\) composé annuellement?`, num(23), "1.05²² ≈ 2.925; 1.05²³ ≈ 3.072.", [S`\(23\).`], S`\(23\)`),
    q("hard", S`Utilise la règle de 72 pour estimer le temps de doublement à \(9\%\).`, num(8), "72 ÷ 9.", [S`\(8\) ans.`], S`\(8\)`),
    q("hard", S`\(5000\) dollars à \(8\%\) composé trimestriellement : après combien de trimestres valent-ils au moins \(7000\) dollars pour la première fois?`, num(17), "1.02¹⁶ ≈ 1.373; 1.02¹⁷ ≈ 1.400.", [S`\(17\).`], S`\(17\)`),
    q("hard", S`L'argent double en exactement \(12\) ans avec une capitalisation annuelle. Trouve le taux (en pourcentage, deux décimales).`, num(5.95, 0.011), "2^(1/12) − 1.", [S`\(\approx5.95\%\).`], S`\(5.95\)`),
  ]),

  wrapUp({
    qas: [
      ["Comment trouver le taux?", "(1 + i)ⁿ = A/P, donc 1 + i = (A/P)^(1/n); ensuite r = m·i."],
      ["Comment trouver le temps?", "Essaie des n entiers jusqu'à ce que P(1 + i)ⁿ atteigne A, ou lis le graphique."],
      ["Pourquoi arrondir le temps à la hausse?", "L'intérêt est ajouté seulement à la fin de chaque période."],
      ["Comment convertir des périodes en années?", "Divise n par m."],
      ["Qu'est-ce que la règle de 72?", "Temps de doublement ≈ 72 ÷ taux (%), une estimation rapide."],
    ],
    summary: [
      "i = (A/P)^(1/n) − 1; r = m·i.",
      "n par essais systématiques ou à l'aide d'un graphique.",
      "Arrondis le temps à la hausse, à une période entière.",
      "La règle de 72 pour une vérification rapide.",
    ],
    next: "la leçon 8.5 ajoute des dépôts réguliers : les annuités.",
  }),
];
