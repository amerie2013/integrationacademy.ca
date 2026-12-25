// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/l7_7.mjs — modifier i18n/, pas ce fichier.
// MCF3M 7.7 — Chapter 7 Review: exponent laws (integer and rational exponents), graphs of y = a·bˣ, telling
// relations apart, growth and decay models.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, choice, hard } from "../lib.mjs";
import { strip, rep, EG, P, r2 } from "./efig.mjs";
const S = String.raw;

export const TITLE = "7.7 Révision du chapitre 7";

export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Révision du chapitre 7",
    overview: S`Le chapitre 7 a étendu les exposants, du comptage de facteurs aux fractions et aux nombres négatifs, puis les a utilisés dans des fonctions exponentielles. Les idées clés : les lois des exposants (même base : additionne, soustrais, multiplie les exposants); \(b^0=1\), \(b^{-n}=\frac1{b^n}\), \(b^{\frac mn}=(\sqrt[n]b)^m\); les graphiques de \(y=a\cdot b^x\) à rapport constant; et les modèles de croissance et de décroissance \(A=A_0(1\pm r)^t\), de demi-vie et de doublement.`,
    goals: [
      "simplifier et évaluer à l'aide de toutes les lois des exposants;",
      "évaluer des puissances à exposants nuls, négatifs et rationnels;",
      "tracer des fonctions exponentielles et donner leurs propriétés;",
      "reconnaître des relations exponentielles à partir de tables;",
      "résoudre des problèmes de croissance et de décroissance.",
    ],
    curriculum: "B1.1–B1.4, B2.1–B2.3 (révision du chapitre 7)",
    prior: [
      [S`\(b^m\times b^n\)?`, S`\(b^{m+n}\).`],
      [S`\(b^{-n}\)?`, S`\(\frac1{b^n}\).`],
      [S`Le facteur de croissance pour une croissance de \(6\%\)? Pour une décroissance de \(6\%\)?`, S`\(1.06\); \(0.94\).`],
    ],
    words: [
      ["Lois des exposants", "additionner, soustraire, multiplier les exposants (même base)", "2³ × 2⁴ = 2⁷"],
      ["Exposant rationnel", "dénominateur = racine, numérateur = puissance", "8^(2/3) = 4"],
      ["Fonction exponentielle", "y = a·bˣ, rapport constant b", "y = 3(2)ˣ"],
      ["Croissance / décroissance", "facteur 1 + r / 1 − r", "1.05 / 0.95"],
      ["Demi-vie / temps de doublement", "temps pour diminuer de moitié / doubler", "A₀(½)^(t/h)"],
    ],
  }),

  section("📌 Résumé", S`
  ${table(["Leçon", "Idée clé"], [
    ["7.1", "même base : × additionne, ÷ soustrais, puissance d'une puissance multiplie"],
    ["7.2", "b⁰ = 1, b⁻ⁿ = 1/bⁿ"],
    ["7.3", "b^(m/n) = (ⁿ√b)^m"],
    ["7.4", "y = a·bˣ : image y > 0, asymptote y = 0, rapport constant"],
    ["7.5", "croissance A₀(1 + r)ᵗ, doublement A₀·2^(t/d)"],
    ["7.6", "décroissance A₀(1 − r)ᵗ, demi-vie A₀(½)^(t/h)"],
  ])}
  ${keyIdea(S`Écris tout avec la même base quand c'est possible (\(8=2^3\), \(\frac19=3^{-2}\)); ensuite, les lois font le travail. Dans un problème écrit, trouve \(A_0\), le facteur et la durée d'une période — l'exposant compte alors les périodes.`)}`),

  widget("expCompare", { init: 3 }),

  examples([
    ["La même base d'abord", S`Évalue \(\frac{4^3\times8^{-1}}{16^{\frac12}}\).`,
      [S`<b>Base 2.</b> \(4^3=2^6\), \(8^{-1}=2^{-3}\), \(16^{\frac12}=2^{2}\).`,
        S`<b>Numérateur.</b> \(2^{6-3}=2^3\).`,
        S`<b>Diviser.</b> \(2^{3-2}=2^1=2\).`,
        S`<b>Vérification.</b> \(\frac{64\times\frac18}{4}=\frac84=2\) ✓`],
      S`2`,
      strip([{ label: "4³ × 8⁻¹", items: ["2⁶", "×", "2⁻³"] }, { label: "÷ 16^(1/2)", items: ["÷", "2²"], color: "gray" }, { label: "= 2¹", items: ["2"], color: "green" }])],

    ["Simplification algébrique", S`Simplifie \(\frac{(3m^{2}n^{-1})^{2}}{9m^{-2}n^{3}}\) avec des exposants positifs.`,
      [S`<b>Développer.</b> \(9m^4n^{-2}\).`,
        S`<b>Diviser.</b> \(\frac99m^{4-(-2)}n^{-2-3}=m^6n^{-5}\).`,
        S`<b>Forme positive.</b> \(\frac{m^6}{n^5}\).`,
        S`<b>Vérification.</b> \(m=n=1\) : \(\frac99=1\) ✓`],
      S`m⁶/n⁵`,
      strip([{ label: "m: 4 − (−2)", items: rep("m", 6) }, { label: "n: −2 − 3", items: rep("1/n", 5), color: "green" }])],

    ["Graphique et propriétés", S`Trace \(y=4\left(\frac12\right)^x\) et donne la coordonnée \(y\) à l'origine, l'asymptote et l'image, et dis si elle est croissante.`,
      [S`<b>Table.</b> \(x=-2,-1,0,1,2,3\) : \(16,8,4,2,1,0.5\).`,
        S`<b>Ordonnée à l'origine.</b> \((0,4)\).`,
        S`<b>Asymptote et image.</b> \(y=0\); \(y>0\).`,
        S`<b>Comportement.</b> Décroissante (base \(\frac12<1\)).`],
      S`ordonnée à l'origine 4, asymptote y = 0, image y > 0, décroissante`,
      EG([(x) => 4 * 0.5 ** x], { view: { xmin: -2.5, xmax: 4, ymin: -1, ymax: 17 }, step: { x: 1, y: 2 }, points: [P(-2, 16, "(−2, 16)"), P(0, 4, "(0, 4)"), P(2, 1, "(2, 1)")] })],

    ["Problème de croissance", S`Une colonie de \(1500\) croît de \(8\%\) par jour. Trouve sa taille après \(1\) semaine et le premier jour entier où elle dépasse \(4000\).`,
      [S`<b>Modéliser.</b> \(N=1500(1.08)^t\).`,
        S`<b>1 semaine.</b> \(1500(1.08)^7\approx2570.74\).`,
        S`<b>Cible.</b> \(t=12\) : \(\approx3777.26\); \(t=13\) : \(\approx4079.44\).`,
        S`<b>Réponse.</b> Environ \(2571\) après une semaine; dépasse \(4000\) pour la première fois le jour \(13\).`],
      S`≈ 2571; jour 13`,
      EG([(t) => 1500 * 1.08 ** t], { view: { xmin: 0, xmax: 16, ymin: 0, ymax: 5500 }, step: { x: 2, y: 500 }, lines: [{ m: 0, b: 4000, color: "green", dash: true, label: "4000" }], points: [P(7, r2(1500 * 1.08 ** 7), "(7, 2570.74)"), P(13, r2(1500 * 1.08 ** 13), "(13, 4079.44)", "red")], xlabel: "t (jours)", ylabel: "N" })],

    ["Problème de décroissance", S`Un échantillon radioactif de \(500\) g a une demi-vie de \(30\) ans. Combien en reste-t-il après \(75\) ans, et après combien de demi-vies en reste-t-il moins de \(20\) g?`,
      [S`<b>Modéliser.</b> \(A=500\left(\frac12\right)^{t/30}\).`,
        S`<b>75 ans.</b> \(2.5\) demi-vies : \(500(0.5)^{2.5}\approx88.39\) g.`,
        S`<b>Au-dessous de 20 g.</b> \(500\to250\to125\to62.5\to31.25\to15.625\) : après \(5\) demi-vies (\(150\) ans).`,
        S`<b>Vérification.</b> \(31.25>20>15.625\) ✓`],
      S`≈ 88.39 g; après 5 demi-vies (150 ans)`,
      EG([(t) => 500 * 0.5 ** (t / 30)], { view: { xmin: 0, xmax: 160, ymin: 0, ymax: 520 }, step: { x: 30, y: 50 }, lines: [{ m: 0, b: 20, color: "green", dash: true, label: "20 g" }], points: [P(75, 88.39, "(75, 88.39)"), P(150, 15.63, "(150, 15.6)", "red")], xlabel: "t (années)", ylabel: "A (g)" })],
  ]),

  practice([
    q("loi", S`Évalue \(\frac{6^{8}}{6^{5}\times6}\).`, num(36), "6².", [S`\(36\).`], S`\(36\)`),
    q("négatif", S`Évalue \(\left(\frac23\right)^{-2}\) sous forme décimale.`, num(2.25, 0.001), "(3/2)².", [S`\(\frac94=2.25\).`], S`\(2.25\)`),
    q("rat.", S`Évalue \(125^{\frac23}\).`, num(25), "∛125 = 5.", [S`\(25\).`], S`\(25\)`),
    q("rapport", S`Une table à pas égaux en \(x\) a les valeurs \(5,\ 15,\ 45\). De quel type de relation s'agit-il?`, choice(["exponentielle", "affine", "second degré", "périodique"], 0), "Rapport constant 3.", [S`Rapport \(3\) : exponentielle.`], S`exponentielle`),
    q("décroissance", S`\(y=2000(0.9)^t\). Trouve \(y\) à \(t=3\).`, num(1458), "2000 × 0.729.", [S`\(1458\).`], S`\(1458\)`),
  ]),

  ...hard([
    ["Résoudre avec une base commune", S`Résous \(9^{x+1}=27^{x}\).`,
      [S`<b>Base 3.</b> \(3^{2(x+1)}=3^{3x}\).`,
        S`<b>Égaler les exposants.</b> \(2x+2=3x\Rightarrow x=2\).`,
        S`<b>Vérification.</b> \(9^3=729=27^2\) ✓`],
      S`x = 2`,
      EG([{ f: (x) => 9 ** (x + 1), color: "violet" }, { f: (x) => 27 ** x, color: "green" }], { view: { xmin: 0, xmax: 2.6, ymin: 0, ymax: 900 }, step: { x: 0.5, y: 100 }, points: [P(2, 729, "(2, 729)")] })],
    ["Croissance contre décroissance", S`Ville A : \(20\,000\) habitants, croissance de \(2\%\) par an. Ville B : \(30\,000\) habitants, diminution de \(3\%\) par an. En quelle année entière A a-t-elle plus d'habitants pour la première fois?`,
      [S`<b>Modèles.</b> \(A=20\,000(1.02)^t\), \(B=30\,000(0.97)^t\).`,
        S`<b>Essayer.</b> \(t=8\) : A \(\approx23\,433\), B \(\approx23\,512\) (B encore en avance).`,
        S`<b>Suivant.</b> \(t=9\) : A \(\approx23\,902\), B \(\approx22\,807\) : A en avance.`],
      S`année 9`],
  ], [
    q("hard", S`Évalue \(\frac{27^{\frac23}\times3^{-1}}{9^{-\frac12}}\).`, num(9), "3² × 3⁻¹ ÷ 3⁻¹.", [S`\(3^{2-1+1}=9\).`], S`\(9\)`),
    q("hard", S`Résous \(2^{3x}=16^{x-1}\).`, num(4), "3x = 4x − 4.", [S`\(x=4\).`], S`\(4\)`),
    q("hard", S`\(y=a\cdot b^x\) passe par \((0,\,250)\) et \((2,\,160)\). Trouve \(b\).`, num(0.8, 0.001), "b² = 0.64.", [S`\(b=0.8\).`], S`\(0.8\)`),
    q("hard", S`Un médicament a une demi-vie de \(4\) h. Quel pourcentage d'une dose reste-t-il après \(12\) h?`, num(12.5, 0.001), "(½)³.", [S`\(12.5\%\).`], S`\(12.5\)`),
    q("hard", S`Un placement double tous les \(9\) ans. Par quel facteur augmente-t-il en \(27\) ans?`, num(8), "2³.", [S`\(8\).`], S`\(8\)`),
  ]),

  wrapUp({
    qas: [
      ["Quelle est la première étape dans une expression compliquée avec des exposants?", "Écrire chaque base comme une puissance du même nombre premier, puis appliquer les lois."],
      ["Que faire avec b^(−m/n)?", "Inverse, racine, puissance."],
      ["Comment savoir si une table est exponentielle?", "Des pas égaux en x donnent un rapport constant."],
      ["Comment aborder un problème écrit?", "Trouve A₀, le facteur (1 ± r, 2, ½) et ce que compte l'exposant."],
      ["Comment trouver quand une cible est atteinte?", "Essaie des périodes entières (ou lis le graphique) jusqu'à ce que le modèle dépasse la cible."],
    ],
    summary: [
      "Lois : additionne, soustrais, multiplie les exposants.",
      "b⁰ = 1, b⁻ⁿ = 1/bⁿ, b^(m/n) = (ⁿ√b)^m.",
      "y = a·bˣ : rapport constant, asymptote y = 0.",
      "Croissance (1 + r), décroissance (1 − r), demi-vie (½)^(t/h).",
    ],
    next: "le chapitre 8 applique la croissance exponentielle à l'argent : intérêts composés et annuités.",
  }),
];
