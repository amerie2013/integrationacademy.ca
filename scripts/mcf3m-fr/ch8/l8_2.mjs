// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/l8_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M 8.2 — Compound Interest: Future Value. A = P(1 + i)ⁿ with i = r/m and n = mt for semi-annual, quarterly,
// monthly and daily compounding; interest earned; effect of compounding frequency; effective annual rate.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { FG, TL, P, r2, money } from "./ffig.mjs";
const S = String.raw;

export const TITLE = "8.2 Intérêt composé : valeur future";
const A = (P0, r, m, t) => P0 * (1 + r / m) ** (m * t);

export const blocks = () => [
  intro({
    icon: "📆",
    title: "Intérêt composé : valeur future",
    overview: S`Les banques capitalisent rarement une seule fois par an. Un taux comme « \(6\%\) par an, composé mensuellement » signifie qu'on ajoute \(\frac{6\%}{12}=0.5\%\) chaque mois. La <b>valeur future</b> après \(t\) ans est \(A=P(1+i)^n\), où \(i=\frac rm\) est le taux par période de capitalisation et \(n=mt\) est le nombre de périodes. Une capitalisation plus fréquente rapporte un peu plus, parce que l'intérêt commence plus tôt à rapporter de l'intérêt.`,
    goals: [
      "trouver le taux d'intérêt par période i = r/m et le nombre de périodes n = mt;",
      "calculer la valeur future A = P(1 + i)ⁿ pour toute fréquence de capitalisation;",
      "calculer l'intérêt gagné I = A − P;",
      "comparer l'effet d'une capitalisation annuelle, semestrielle, trimestrielle, mensuelle et quotidienne;",
      "trouver et utiliser le taux effectif annuel.",
    ],
    curriculum: "D1.2 (l'intérêt composé comme croissance exponentielle), D1.3 (résoudre des problèmes à l'aide de la formule d'intérêt composé), D1.5 (effet de la fréquence de capitalisation)",
    prior: [
      [S`Écris \(4.8\%\) sous forme décimale et divise par \(4\).`, S`\(0.048\div4=0.012\).`],
      [S`Combien de mois y a-t-il en \(5\) ans?`, S`\(60\).`],
      [S`Évalue \(1000(1.01)^{12}\).`, S`\(\approx1126.83\).`],
    ],
    words: [
      ["Période de capitalisation", "la fréquence à laquelle l'intérêt est ajouté", "mensuellement"],
      ["m", "nombre de périodes de capitalisation par an", "12 pour mensuellement"],
      ["i = r/m", "taux d'intérêt par période de capitalisation", "0.06/12 = 0.005"],
      ["n = mt", "nombre total de périodes de capitalisation", "12 × 5 = 60"],
      ["Valeur future A", "le montant après n périodes", "A = P(1 + i)ⁿ"],
    ],
  }),

  section("📌 Taux par période, nombre de périodes", S`
  ${table(["Composé", "m", "i pour r = 6%", "n pour t = 5 ans"], [["annuellement", "1", "0.06", "5"], ["semestriellement", "2", "0.03", "10"], ["trimestriellement", "4", "0.015", "20"], ["mensuellement", "12", "0.005", "60"], ["par jour", "365", "0.06/365", "1825"]])}
  ${TL({ n: 10, unit: "semestres", title: "4000 dollars à 6% composé semestriellement pendant 5 ans", flows: [{ at: 0, label: "P = 4000", up: false }, { at: 10, label: "A = ?" }] })}
  ${keyIdea(S`\(A=P(1+i)^n\) avec \(i=\frac rm\), \(n=mt\). Tout se compte en <b>périodes de capitalisation</b>, et non en années.`)}`),

  widget("compoundLab", { init: [3000, 6, 8] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Divise le taux annuel par m; multiplie le nombre d'années par m.",
    "Utilise 1 + i, et non 1 + r, comme base.",
    "L'intérêt gagné est A − P, et non A.",
    "Arrondis i seulement si sa forme décimale est finie; sinon, entre r/m dans la calculatrice.",
    "Une capitalisation plus fréquente aide, mais de moins en moins (la différence entre mensuel et quotidien est minuscule).",
  ])}`),

  examples([
    ["Capitalisation semestrielle", S`Trouve la valeur future de \(4000\) dollars placés à \(6\%\) par an composé semestriellement pendant \(5\) ans.`,
      [S`<b>Par période.</b> \(i=\frac{0.06}2=0.03\); \(n=2\times5=10\).`,
        S`<b>Formule.</b> \(A=4000(1.03)^{10}\).`,
        S`<b>Évaluer.</b> \(1.03^{10}\approx1.343916\) : \(A\approx5375.67\) dollars.`,
        S`<b>Intérêt.</b> \(5375.67-4000=1375.67\) dollars.`],
      S`A ≈ 5375.67 dollars`,
      TL({ n: 10, unit: "semestres", flows: [{ at: 0, label: "4000", up: false }, { at: 10, label: "5375.67" }] })],

    ["Capitalisation mensuelle", S`Recommence avec \(6\%\) composé mensuellement. Combien gagne-t-on de plus qu'avec une capitalisation semestrielle?`,
      [S`<b>Par période.</b> \(i=0.005\); \(n=12\times5=60\).`,
        S`<b>Formule.</b> \(A=4000(1.005)^{60}\approx5395.40\) dollars.`,
        S`<b>Comparer.</b> \(5395.40-5375.67=19.73\) dollars de plus.`,
        S`<b>Raison.</b> L'intérêt est ajouté plus tôt, donc il commence plus tôt à rapporter de l'intérêt ✓`],
      S`A ≈ 5395.40 dollars (19.73 de plus)`,
      TL({ n: 60, unit: "mois", flows: [{ at: 0, label: "4000", up: false }, { at: 60, label: "5395.40" }] })],

    ["Comparer les fréquences", S`On place \(10\,000\) dollars à \(4.8\%\) pendant \(10\) ans. Compare les capitalisations annuelle, semestrielle, trimestrielle, mensuelle et quotidienne.`,
      [S`<b>Annuelle.</b> \(10000(1.048)^{10}\approx15981.33\).`,
        S`<b>Semestrielle / trimestrielle.</b> \(10000(1.024)^{20}\approx16069.38\); \(10000(1.012)^{40}\approx16114.64\).`,
        S`<b>Mensuelle / quotidienne.</b> \(10000(1.004)^{120}\approx16145.28\); \(10000\left(1+\frac{0.048}{365}\right)^{3650}\approx16160.23\).`,
        S`<b>Régularité.</b> Une capitalisation plus fréquente rapporte plus, mais les gains diminuent : la quotidienne dépasse la mensuelle d'environ \(15\) dollars seulement.`],
      S`15 981.33 < 16 069.38 < 16 114.64 < 16 145.28 < 16 160.23`,
      FG([], { view: { xmin: 0, xmax: 6, ymin: 15900, ymax: 16200 }, step: { x: 1, y: 50 }, xlabel: "fréquence", ylabel: "A", points: [P(1, 15981.33, "annuel"), P(2, 16069.38, "semestriel"), P(3, 16114.64, "trimestriellement"), P(4, 16145.28, "mensuellement"), P(5, 16160.23, "par jour")], segs: [{ pts: [[1, 15981.33], [2, 16069.38], [3, 16114.64], [4, 16145.28], [5, 16160.23]], color: "violet" }] })],

    ["L'intérêt gagné", S`On place \(7500\) dollars à \(3.6\%\) composé trimestriellement pendant \(4\) ans. Trouve l'intérêt gagné.`,
      [S`<b>Par période.</b> \(i=\frac{0.036}4=0.009\); \(n=16\).`,
        S`<b>Valeur future.</b> \(A=7500(1.009)^{16}\approx8656.05\) dollars.`,
        S`<b>Intérêt.</b> \(I=8656.05-7500=1156.05\) dollars.`,
        S`<b>Vérification avec l'intérêt simple.</b> \(7500(0.036)(4)=1080\); le composé rapporte un peu plus ✓`],
      S`I ≈ 1156.05 dollars`,
      FG([{ f: (t) => A(7500, 0.036, 4, t), color: "violet" }, { f: (t) => 7500 * (1 + 0.036 * t), color: "green" }], { view: { xmin: 0, xmax: 6, ymin: 7300, ymax: 9300 }, step: { x: 1, y: 200 }, points: [P(4, r2(A(7500, 0.036, 4, 4)), "(4, 8656.05)"), P(4, 8580, "simple 8580", "green")] })],

    ["Un CPG", S`Un CPG (certificat de placement garanti) de \(3\) ans paie \(2.4\%\) composé mensuellement sur \(2500\) dollars. Trouve sa valeur à l'échéance et l'intérêt gagné.`,
      [S`<b>Par période.</b> \(i=0.002\); \(n=36\).`,
        S`<b>Valeur.</b> \(A=2500(1.002)^{36}\approx2686.45\) dollars.`,
        S`<b>Intérêt.</b> \(186.45\) dollars.`,
        S`<b>Vraisemblance.</b> Environ \(2.4\%\) de \(2500\) donne \(60\) par an, soit environ \(180\) sur \(3\) ans, plus un peu de capitalisation ✓`],
      S`2686.45 dollars; 186.45 dollars d'intérêt`,
      TL({ n: 36, unit: "mois", flows: [{ at: 0, label: "2500", up: false }, { at: 36, label: "2686.45" }] })],
  ]),

  practice([
    q("n", S`Un placement rapporte \(8\%\) composé trimestriellement pendant \(5\) ans. Trouve \(n\).`, num(20), "n = mt.", [S`\(4\times5=20\).`], S`\(20\)`),
    q("i", S`Trouve \(i\) (forme décimale) pour \(6\%\) composé mensuellement.`, num(0.005, 0.00001), "r/12.", [S`\(0.005\).`], S`\(0.005\)`),
    q("m", S`Trouve la valeur future de \(1000\) dollars à \(12\%\) composé mensuellement pendant \(1\) an.`, num(1126.83, 0.011), "1000(1.01)¹².", [S`\(\approx1126.83\).`], S`\(1126.83\)`),
    q("s", S`Trouve la valeur future de \(5000\) dollars à \(4\%\) composé semestriellement pendant \(3\) ans.`, num(5630.81, 0.011), "5000(1.02)⁶.", [S`\(\approx5630.81\).`], S`\(5630.81\)`),
    q("lequel", S`Au même taux annuel, une capitalisation plus fréquente donne …`, choice(["plus d'intérêt", "moins d'intérêt", "le même intérêt", "un taux plus bas"], 0), "De l'intérêt sur l'intérêt plus tôt.", [S`Plus d'intérêt.`], S`plus d'intérêt`),
  ]),

  ...hard([
    ["Taux effectif annuel", S`Quel taux annuel, composé une fois par an, donne la même croissance que \(6\%\) composé mensuellement?`,
      [S`<b>Croissance mensuelle pendant un an.</b> \((1.005)^{12}\approx1.061678\).`,
        S`<b>Taux effectif.</b> \(1.061678-1\approx0.0617=6.17\%\).`,
        S`<b>Signification.</b> \(6\%\) composé mensuellement équivaut à \(6.17\%\) composé annuellement.`],
      S`≈ 6.17%`,
      FG([{ f: (t) => 1000 * 1.005 ** (12 * t), color: "violet" }, { f: (t) => 1000 * 1.0617 ** t, color: "green" }], { view: { xmin: 0, xmax: 10, ymin: 900, ymax: 2000 }, step: { x: 1, y: 100 }, cap: "les courbes coïncident : 6% mensuel ≈ 6.17% annuel" })],
    ["Taux ou fréquence", S`Pour \(10\,000\) dollars sur \(8\) ans, qu'est-ce qui est meilleur : \(5.1\%\) composé annuellement ou \(5\%\) composé mensuellement?`,
      [S`<b>Annuelle.</b> \(10000(1.051)^8\approx14887.50\).`,
        S`<b>Mensuel.</b> \(10000\left(1+\frac{0.05}{12}\right)^{96}\approx14905.85\).`,
        S`<b>Décision.</b> \(5\%\) composé mensuellement est meilleur d'environ \(18.35\) dollars — son taux effectif (\(\approx5.12\%\)) est plus élevé.`],
      S`5% composé mensuellement`],
  ], [
    q("hard", S`Trouve la valeur future de \(2500\) dollars à \(3\%\) composé quotidiennement pendant \(2\) ans (365 jours par an).`, num(2654.58, 0.011), "2500(1 + 0.03/365)⁷³⁰.", [S`\(\approx2654.58\).`], S`\(2654.58\)`),
    q("hard", S`Trouve l'intérêt gagné sur \(12\,000\) dollars à \(4.2\%\) composé trimestriellement pendant \(6\) ans.`, num(3418.88, 0.011), "12 000(1.0105)²⁴ − 12 000.", [S`\(\approx3418.88\).`], S`\(3418.88\)`),
    q("hard", S`Trouve le taux effectif annuel (en pourcentage, deux décimales) de \(8\%\) composé trimestriellement.`, num(8.24, 0.011), "1.02⁴ − 1.", [S`\(\approx8.24\%\).`], S`\(8.24\)`),
    q("hard", S`Combien de périodes de capitalisation y a-t-il en \(7\) ans de capitalisation mensuelle?`, num(84), "12 × 7.", [S`\(84\).`], S`\(84\)`),
    q("hard", S`Trouve la valeur future de \(3000\) dollars à \(5\%\) composé semestriellement pendant \(18\) mois.`, num(3230.67, 0.011), "3000(1.025)³.", [S`\(\approx3230.67\).`], S`\(3230.67\)`),
  ]),

  wrapUp({
    qas: [
      ["Que sont i et n?", "i = r/m est le taux par période de capitalisation; n = mt est le nombre de périodes."],
      ["Quelle est la formule de la valeur future?", "A = P(1 + i)ⁿ."],
      ["Comment trouver l'intérêt gagné?", "I = A − P."],
      ["Une capitalisation plus fréquente est-elle toujours avantageuse?", "Oui, mais le gain supplémentaire devient de plus en plus petit."],
      ["Qu'est-ce que le taux effectif annuel?", "(1 + i)ᵐ − 1 : le taux équivalent composé une fois par an."],
    ],
    summary: [
      "i = r/m, n = mt.",
      "A = P(1 + i)ⁿ; I = A − P.",
      "Une capitalisation plus fréquente rapporte plus.",
      "Taux effectif = (1 + i)ᵐ − 1.",
    ],
    next: "la leçon 8.3 travaille à rebours : combien faut-il placer maintenant pour atteindre un objectif?",
  }),
];
