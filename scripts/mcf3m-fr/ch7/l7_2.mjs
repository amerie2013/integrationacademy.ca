// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/l7_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M 7.2 — Zero and Negative Exponents: why b⁰ = 1 and b⁻ⁿ = 1/bⁿ (pattern and quotient law), evaluating,
// reciprocals of fractions, simplifying numerical and algebraic expressions with integer exponents.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { strip, rep, EG, P } from "./efig.mjs";
const S = String.raw;

export const TITLE = "7.2 Les exposants nuls et négatifs";
const two = EG([(x) => 2 ** x], { view: { xmin: -3.5, xmax: 3.5, ymin: -0.5, ymax: 9 }, points: [P(-2, 0.25, "(−2, ¼)"), P(-1, 0.5, "(−1, ½)"), P(0, 1, "(0, 1)"), P(1, 2, "(1, 2)"), P(2, 4, "(2, 4)"), P(3, 8, "(3, 8)")] });

export const blocks = () => [
  intro({
    icon: "0️⃣",
    title: "Les exposants nuls et négatifs",
    overview: S`Jusqu'ici, un exposant comptait des facteurs, donc il devait être un nombre entier positif. Mais la loi du quotient produit \(5^3\div5^3=5^0\) et \(5^2\div5^5=5^{-3}\). Que devraient-ils signifier? Suivre la régularité des puissances — chaque pas vers le bas divise par la base — donne les seules réponses sensées : \(b^0=1\) et \(b^{-n}=\frac1{b^n}\). Avec celles-ci, toutes les lois des exposants de la leçon 7.1 continuent de fonctionner.`,
    goals: [
      "expliquer pourquoi b⁰ = 1 (b ≠ 0) à l'aide d'une régularité et de la loi du quotient;",
      "expliquer pourquoi b⁻ⁿ = 1/bⁿ;",
      "évaluer des puissances à exposants entiers nuls et négatifs, y compris avec des bases fractionnaires;",
      "simplifier des expressions numériques à l'aide de toutes les lois des exposants;",
      "simplifier des expressions algébriques et écrire les réponses avec des exposants positifs.",
    ],
    curriculum: "B1.3 (déterminer la signification des exposants nuls et négatifs et utiliser les lois des exposants pour simplifier des expressions numériques à exposants entiers)",
    prior: [
      [S`Simplifie \(7^6\div7^2\).`, S`\(7^4\).`],
      [S`Quel est l'inverse de \(\frac35\)?`, S`\(\frac53\).`],
      [S`Évalue \(\left(\frac23\right)^3\).`, S`\(\frac8{27}\).`],
    ],
    words: [
      ["Exposant zéro", "b⁰ = 1 pour tout b ≠ 0", "7⁰ = 1"],
      ["Exposant négatif", "b⁻ⁿ = 1/bⁿ", "2⁻³ = 1/8"],
      ["Inverse", "1 divisé par le nombre; renverse une fraction", "(2/5)⁻¹ = 5/2"],
      ["Exposant entier", "un exposant qui est un nombre entier : …, −2, −1, 0, 1, 2, …", "3⁻⁴"],
      ["Forme à exposants positifs", "la réponse finale écrite sans exposants négatifs", "x⁻² → 1/x²"],
    ],
  }),

  section("📌 Suivre la régularité", S`
  ${table(["Puissance", "2³", "2²", "2¹", "2⁰", "2⁻¹", "2⁻²", "2⁻³"], [["Valeur", "8", "4", "2", "1", "½", "¼", "⅛"]])}
  <p>Chaque pas vers la droite diminue l'exposant de \(1\) et divise la valeur par \(2\). Poursuivre la régularité au-delà de \(2^1\) impose \(2^0=1\), \(2^{-1}=\frac12\), \(2^{-2}=\frac14\).</p>
  ${two}
  ${keyIdea(S`Pour \(b\ne0\) : \(b^0=1\) et \(b^{-n}=\frac1{b^n}\). Un exposant négatif signifie <b>inverse</b>, et non un nombre négatif : \(2^{-3}=\frac18>0\). Pour une fraction, \(\left(\frac ab\right)^{-n}=\left(\frac ba\right)^n\).`)}`),

  widget("powerLadder", { start: 3 }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "2⁻³ est ⅛, et non −8 ni −6.",
    "5⁰ = 1, et non 0; mais 0⁰ n'est pas défini.",
    "(2/3)⁻² = (3/2)² = 9/4 : renverse, puis élève au carré.",
    "Dans 3x⁻², seul le x a l'exposant négatif : 3x⁻² = 3/x².",
    "Écris les réponses algébriques finales avec des exposants positifs.",
  ])}`),

  examples([
    ["Pourquoi b⁰ = 1", S`Applique la loi du quotient à \(\frac{5^3}{5^3}\) pour expliquer pourquoi \(5^0=1\), et évalue \(7^0\), \((-4)^0\), \(-4^0\).`,
      [S`<b>Deux façons.</b> Tout nombre non nul divisé par lui-même donne \(1\); selon la loi du quotient, \(\frac{5^3}{5^3}=5^{3-3}=5^0\).`,
        S`<b>Donc</b> \(5^0=1\). C'est vrai pour toute base non nulle.`,
        S`<b>Évaluer.</b> \(7^0=1\); \((-4)^0=1\); \(-4^0=-(4^0)=-1\).`,
        S`<b>Attention aux parenthèses.</b> Seul \((-4)^0\) a \(-4\) comme base.`],
      S`7⁰ = 1, (−4)⁰ = 1, −4⁰ = −1`,
      strip([{ label: "5³ en haut", items: rep("5", 3), color: "gray" }, { label: "5³ en bas", items: rep("5", 3), color: "gray" }, { label: "reste : 5⁰", items: ["1"], color: "green" }], "tous les facteurs s'annulent, il reste 1")],

    ["Pourquoi b⁻ⁿ = 1/bⁿ", S`Simplifie \(\frac{5^2}{5^5}\) de deux façons et conclus ce que signifie \(5^{-3}\).`,
      [S`<b>Simplifier les facteurs.</b> Deux \(5\) s'annulent, il en reste trois au dénominateur : \(\frac1{5^3}\).`,
        S`<b>Loi du quotient.</b> \(5^{2-5}=5^{-3}\).`,
        S`<b>Conclusion.</b> \(5^{-3}=\frac1{5^3}=\frac1{125}=0.008\).`,
        S`<b>Vérification.</b> \(25\div3125=0.008\) ✓`],
      S`5⁻³ = 1/125 = 0.008`,
      strip([{ label: "haut : 5²", items: rep("5", 2), color: "gray" }, { label: "bas : 5⁵", items: rep("5", 5), colors: [...rep("gray", 2), ...rep("violet", 3)] }, { label: "reste : 1/5³", items: ["1", "/", ...rep("5", 3)], colors: ["green", "green", ...rep("violet", 3)] }])],

    ["Évaluer", S`Évalue \(4^{-2}\), \((-3)^{-3}\) et \(\left(\frac25\right)^{-2}\).`,
      [S`<b>\(4^{-2}\).</b> \(\frac1{4^2}=\frac1{16}=0.0625\).`,
        S`<b>\((-3)^{-3}\).</b> \(\frac1{(-3)^3}=\frac1{-27}=-\frac1{27}\) — négatif parce que la BASE est négative et l'exposant, impair.`,
        S`<b>\(\left(\frac25\right)^{-2}\).</b> Renverse : \(\left(\frac52\right)^2=\frac{25}4=6.25\).`,
        S`<b>Vérification.</b> \(\left(\frac25\right)^2=\frac4{25}\), et son inverse est \(\frac{25}4\) ✓`],
      S`1/16, −1/27, 25/4`,
      strip([{ label: "(2/5)⁻²", items: ["2/5", "2/5"], color: "gray" }, { label: "renverse : (5/2)²", items: ["5/2", "5/2"], color: "violet" }, { label: "= 25/4", items: ["25/4"], color: "green" }])],

    ["Lois combinées, nombres", S`Évalue \(\frac{3^{-4}\times3^{6}}{3^{-1}}\).`,
      [S`<b>Produit.</b> \(3^{-4+6}=3^2\).`,
        S`<b>Quotient.</b> \(3^{2-(-1)}=3^3\).`,
        S`<b>Évaluer.</b> \(27\).`,
        S`<b>Vérification avec des nombres décimaux.</b> \(\frac{\frac1{81}\times729}{\frac13}=\frac{9}{\frac13}=27\) ✓`],
      S`27`,
      EG([(x) => 3 ** x], { view: { xmin: -2, xmax: 3.5, ymin: -1, ymax: 30 }, step: { x: 1, y: 3 }, points: [P(2, 9, "(2, 9)"), P(3, 27, "(3, 27)", "red")] })],

    ["Algèbre avec des exposants négatifs", S`Simplifie \(\frac{(x^{-3}y^{2})^{-2}}{x^{4}y^{-1}}\) et écris le résultat avec des exposants positifs.`,
      [S`<b>Puissance d'une puissance.</b> \((x^{-3}y^2)^{-2}=x^{6}y^{-4}\).`,
        S`<b>Diviser les x.</b> \(x^{6-4}=x^2\).`,
        S`<b>Diviser les y.</b> \(y^{-4-(-1)}=y^{-3}\).`,
        S`<b>Exposants positifs.</b> \(x^2y^{-3}=\frac{x^2}{y^3}\). Vérification \(x=2,\ y=1\) : \(\frac{(2^{-3})^{-2}}{2^4}=\frac{64}{16}=4=\frac{2^2}{1}\) ✓`],
      S`x²/y³`,
      strip([{ label: "x: 6 − 4", items: rep("x", 6), colors: [...rep("gray", 4), ...rep("violet", 2)] }, { label: "y: −4 − (−1)", items: ["1/y", "1/y", "1/y"], color: "green" }])],
  ]),

  practice([
    q("négatif", S`Évalue \(2^{-3}\) sous forme décimale.`, num(0.125, 0.0001), "1/2³.", [S`\(\frac18=0.125\).`], S`\(0.125\)`),
    q("dix", S`Évalue \(10^{-2}\) sous forme décimale.`, num(0.01, 0.0001), "1/100.", [S`\(0.01\).`], S`\(0.01\)`),
    q("frac.", S`Évalue \(\left(\frac14\right)^{-2}\).`, num(16), "Renverse, élève au carré.", [S`\(4^2=16\).`], S`\(16\)`),
    q("loi", S`Évalue \(5^{-2}\times5^{5}\).`, num(125), "5³.", [S`\(5^3=125\).`], S`\(125\)`),
    q("lequel", S`Laquelle est égale à \(\frac1{81}\)?`, choice(["3⁻⁴", "−3⁴", "3⁰", "(−3)⁴"], 0), "Inverse de 81 = 3⁴.", [S`\(3^{-4}=\frac1{81}\).`], S`3⁻⁴`),
  ]),

  ...hard([
    ["Sommes d'inverses", S`Évalue \(2^{-1}+3^{-1}\) et \(\left(2^{-1}+3^{-1}\right)^{-1}\).`,
      [S`<b>Chaque terme.</b> \(\frac12+\frac13\).`,
        S`<b>Additionner.</b> \(\frac36+\frac26=\frac56\).`,
        S`<b>Inverse.</b> \(\left(\frac56\right)^{-1}=\frac65=1.2\).`,
        S`<b>Attention.</b> \((2^{-1}+3^{-1})^{-1}\ne2+3\) : la loi des exposants ne s'applique pas aux sommes.`],
      S`5/6; 6/5`,
      strip([{ label: "2⁻¹ + 3⁻¹", items: ["1/2", "+", "1/3"], color: "violet" }, { label: "= 5/6", items: ["5/6"], color: "green" }, { label: "inverse", items: ["6/5"], color: "red" }])],
    ["Puissance algébrique d'un produit", S`Simplifie \((2a^{-2}b^{3})^{-3}\) avec des exposants positifs.`,
      [S`<b>Chaque facteur à l'exposant \(-3\).</b> \(2^{-3}a^{6}b^{-9}\).`,
        S`<b>Exposants positifs.</b> \(\frac{a^6}{2^3b^9}=\frac{a^6}{8b^9}\).`,
        S`<b>Vérification.</b> \(a=b=1\) : \(2^{-3}=\frac18\) ✓`],
      S`a⁶/(8b⁹)`],
  ], [
    q("hard", S`Évalue \(\left(2^{-1}-2^{-2}\right)^{-1}\).`, num(4), "½ − ¼ = ¼.", [S`\(\left(\frac14\right)^{-1}=4\).`], S`\(4\)`),
    q("hard", S`Évalue \(4^{-3}\times2^{8}\).`, num(4), "4⁻³ = 2⁻⁶.", [S`\(2^{2}=4\).`], S`\(4\)`),
    q("hard", S`Évalue \((-2)^{-3}\times(-2)^{5}\).`, num(4), "(−2)².", [S`\(4\).`], S`\(4\)`),
    q("hard", S`Évalue \(\frac{10^{-3}\times10^{5}}{10^{-1}}\).`, num(1000), "10³.", [S`\(10^{3}=1000\).`], S`\(1000\)`),
    q("hard", S`Si \(2^n=\frac1{32}\), trouve \(n\).`, num(-5), "32 = 2⁵.", [S`\(n=-5\).`], S`\(-5\)`),
  ]),

  wrapUp({
    qas: [
      ["Pourquoi b⁰ = 1?", "bⁿ ÷ bⁿ = 1 et aussi = b⁰ selon la loi du quotient; la régularité des puissances donne aussi 1."],
      ["Que signifie un exposant négatif?", "Un inverse : b⁻ⁿ = 1/bⁿ. Il ne rend pas la réponse négative."],
      ["Que faire avec (a/b)⁻ⁿ?", "Renverse la fraction et utilise un exposant positif : (b/a)ⁿ."],
      ["Les lois de la leçon 7.1 fonctionnent-elles encore?", "Oui — on additionne, soustrait et multiplie les exposants exactement comme avant."],
      ["Comment écrire les réponses finales?", "Avec des exposants positifs, p. ex. x²/y³ au lieu de x²y⁻³."],
    ],
    summary: [
      "b⁰ = 1 (b ≠ 0).",
      "b⁻ⁿ = 1/bⁿ; (a/b)⁻ⁿ = (b/a)ⁿ.",
      "Toutes les lois des exposants sont valables pour les exposants entiers.",
      "Donne les réponses avec des exposants positifs.",
    ],
    next: "la leçon 7.3 étend les exposants à des fractions comme 8^(2/3).",
  }),
];
