// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/l7_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M 7.1 — The Laws of Exponents: product, quotient and power-of-a-power laws for numerical and algebraic powers
// with integer exponents; powers of products and quotients; simplifying before evaluating.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { strip, rep } from "./efig.mjs";
const S = String.raw;

export const TITLE = "7.1 Les lois des exposants";

export const blocks = () => [
  intro({
    icon: "🔢",
    title: "Les lois des exposants",
    overview: S`Une puissance comme \(3^4\) est une façon abrégée d'écrire une multiplication répétée : \(3\times3\times3\times3\). Quand on multiplie ou divise des puissances de même base, ou qu'on élève une puissance à un autre exposant, on peut compter les facteurs au lieu d'effectuer les multiplications. Ce comptage donne les <b>lois des exposants</b>. Elles accélèrent les grands calculs, et ce sont les outils dont tu as besoin pour les fonctions exponentielles plus loin dans ce chapitre.`,
    goals: [
      "expliquer les lois du produit, du quotient et de la puissance d'une puissance en comptant les facteurs;",
      "utiliser les lois pour simplifier et évaluer des expressions numériques;",
      "appliquer les lois aux puissances de produits et de quotients;",
      "simplifier des expressions algébriques à exposants entiers;",
      "simplifier avant d'évaluer pour éviter des nombres énormes.",
    ],
    curriculum: "B1.3 (déterminer les lois des exposants pour multiplier et diviser des expressions numériques et pour la puissance d'une puissance, et les utiliser pour simplifier des expressions)",
    prior: [
      [S`Écris \(2\times2\times2\times2\times2\) sous forme de puissance et évalue.`, S`\(2^5=32\).`],
      [S`Évalue \((-3)^3\).`, S`\(-27\).`],
      [S`Évalue \(\left(\tfrac12\right)^3\).`, S`\(\tfrac18\).`],
    ],
    words: [
      ["Puissance", "une expression b^n : base b, exposant n", "3⁴"],
      ["Base", "le facteur qui se répète", "3 dans 3⁴"],
      ["Exposant", "combien de fois la base est un facteur", "4 dans 3⁴"],
      ["Loi du produit", "b^m × b^n = b^(m+n)", "3⁴ × 3² = 3⁶"],
      ["Loi de la puissance d'une puissance", "(b^m)^n = b^(mn)", "(2³)⁴ = 2¹²"],
    ],
  }),

  section("📌 Compter les facteurs donne les lois", S`
  ${strip([{ label: "3⁴", items: rep("3", 4) }, { label: "3²", items: rep("3", 2), color: "green" }, { label: "3⁴ × 3²", items: [...rep("3", 4), ...rep("3", 2)], colors: [...rep("violet", 4), ...rep("green", 2)] }], "4 facteurs + 2 facteurs = 6 facteurs")}
  ${table(["Loi", "Règle", "Exemple"], [
    ["Produit", "\\(b^m\\times b^n=b^{m+n}\\)", "\\(5^3\\times5^4=5^7\\)"],
    ["Quotient", "\\(b^m\\div b^n=b^{m-n}\\ (b\\ne0)\\)", "\\(5^7\\div5^4=5^3\\)"],
    ["Puissance d'une puissance", "\\((b^m)^n=b^{mn}\\)", "\\((5^2)^3=5^6\\)"],
    ["Puissance d'un produit", "\\((ab)^n=a^nb^n\\)", "\\((2x)^3=8x^3\\)"],
    ["Puissance d'un quotient", "\\(\\left(\\frac ab\\right)^n=\\frac{a^n}{b^n}\\)", "\\(\\left(\\frac23\\right)^2=\\frac49\\)"],
  ])}
  ${keyIdea(S`Les lois fonctionnent seulement quand les <b>bases sont les mêmes</b>. Additionne les exposants quand tu multiplies, soustrais-les quand tu divises, multiplie-les quand tu élèves une puissance à une puissance.`)}`),

  widget("exponentLaws", {}),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "3⁴ × 3² est 3⁶, et non 9⁶ : garde la base, additionne les exposants.",
    "(2³)⁴ est 2¹², et non 2⁷ : multiplie les exposants pour la puissance d'une puissance.",
    "On ne peut pas combiner 2³ × 5² à l'aide d'une loi : les bases sont différentes.",
    "−3² = −9 mais (−3)² = 9 : les parenthèses décident de ce qui est élevé au carré.",
    "Dans (4x³)², élève aussi le 4 au carré : 16x⁶.",
  ])}`),

  examples([
    ["La loi du produit", S`Simplifie \(3^4\times3^2\) en une seule puissance et évalue.`,
      [S`<b>Compter les facteurs.</b> \(3^4\) a quatre facteurs de \(3\); \(3^2\) en a deux.`,
        S`<b>Ensemble.</b> \(4+2=6\) facteurs : \(3^4\times3^2=3^{4+2}=3^6\).`,
        S`<b>Évaluer.</b> \(3^6=729\).`,
        S`<b>Vérification.</b> \(81\times9=729\) ✓`],
      S`3⁶ = 729`,
      strip([{ label: "3⁴", items: rep("3", 4) }, { label: "3²", items: rep("3", 2), color: "green" }, { label: "3⁶", items: rep("3", 6), colors: [...rep("violet", 4), ...rep("green", 2)] }])],

    ["La loi du quotient", S`Simplifie \(\frac{5^7}{5^4}\) et évalue.`,
      [S`<b>Simplifier les facteurs communs.</b> Quatre facteurs de \(5\) au dénominateur s'annulent avec quatre du numérateur.`,
        S`<b>Ce qui reste.</b> \(7-4=3\) facteurs : \(5^{7-4}=5^3\).`,
        S`<b>Évaluer.</b> \(5^3=125\).`,
        S`<b>Vérification.</b> \(78125\div625=125\) ✓`],
      S`5³ = 125`,
      strip([{ label: "numérateur 5⁷", items: rep("5", 7), colors: [...rep("gray", 4), ...rep("violet", 3)] }, { label: "dénominateur 5⁴", items: rep("5", 4), color: "gray" }, { label: "reste : 5³", items: rep("5", 3) }], "les facteurs gris s'annulent")],

    ["Puissance d'une puissance", S`Simplifie \((2^3)^4\) et évalue.`,
      [S`<b>Signification.</b> \((2^3)^4=2^3\times2^3\times2^3\times2^3\) : quatre groupes de trois facteurs.`,
        S`<b>Compter.</b> \(4\times3=12\) facteurs : \(2^{12}\).`,
        S`<b>Évaluer.</b> \(2^{12}=4096\).`,
        S`<b>Vérification.</b> \(8^4=4096\) ✓`],
      S`2¹² = 4096`,
      strip([{ label: "(2³)⁴", items: rep("2", 12), colors: [...rep("violet", 3), ...rep("green", 3), ...rep("blue", 3), ...rep("amber", 3)] }], "4 groupes × 3 facteurs = 12 facteurs")],

    ["Combiner les lois", S`Évalue \(\frac{\left(\frac12\right)^5\times\left(\frac12\right)^3}{\left(\frac12\right)^6}\).`,
      [S`<b>Numérateur.</b> \(\left(\frac12\right)^{5+3}=\left(\frac12\right)^8\).`,
        S`<b>Diviser.</b> \(\left(\frac12\right)^{8-6}=\left(\frac12\right)^2\).`,
        S`<b>Évaluer.</b> \(\frac{1^2}{2^2}=\frac14\).`,
        S`<b>Pourquoi simplifier d'abord?</b> \(\left(\frac12\right)^8=\frac1{256}\); travailler avec les exposants évite ce genre de fractions.`],
      S`(1/2)² = 1/4`,
      strip([{ label: "haut : (½)⁸", items: rep("½", 8), colors: [...rep("gray", 6), ...rep("violet", 2)] }, { label: "bas : (½)⁶", items: rep("½", 6), color: "gray" }, { label: "reste : (½)²", items: rep("½", 2) }])],

    ["Expressions algébriques", S`Simplifie \(\frac{(4x^3y^2)(-3x^5y)}{6x^4y^2}\).`,
      [S`<b>Coefficients.</b> \(\frac{4\times(-3)}{6}=\frac{-12}6=-2\).`,
        S`<b>Puissances de x.</b> \(\frac{x^{3+5}}{x^4}=x^{8-4}=x^4\).`,
        S`<b>Puissances de y.</b> \(\frac{y^{2+1}}{y^2}=y^{1}\).`,
        S`<b>Résultat et vérification.</b> \(-2x^4y\). Teste \(x=1,\ y=1\) : \(\frac{(4)(-3)}6=-2\) ✓`],
      S`−2x⁴y`,
      strip([{ label: "x en haut", items: rep("x", 8), colors: [...rep("gray", 4), ...rep("violet", 4)] }, { label: "x en bas", items: rep("x", 4), color: "gray" }, { label: "y en haut", items: rep("y", 3), colors: [...rep("gray", 2), "green"] }, { label: "y en bas", items: rep("y", 2), color: "gray" }])],
  ]),

  practice([
    q("prod.", S`\(2^5\times2^3=2^n\). Trouve \(n\).`, num(8), "Additionne les exposants.", [S`\(5+3=8\).`], S`\(8\)`),
    q("quot.", S`Évalue \(\frac{7^9}{7^7}\).`, num(49), "Soustrais les exposants.", [S`\(7^2=49\).`], S`\(49\)`),
    q("puiss.", S`Évalue \((3^2)^3\).`, num(729), "Multiplie les exposants.", [S`\(3^6=729\).`], S`\(729\)`),
    q("alg.", S`\((x^4)^3\cdot x^2=x^n\). Trouve \(n\).`, num(14), "12 + 2.", [S`\(x^{12}\cdot x^2=x^{14}\).`], S`\(14\)`),
    q("lequel", S`Quelle expression est égale à \(6^{10}\)?`, choice(["6⁴ × 6⁶", "6⁴ × 6⁶ × 6", "(6⁵)⁵", "6²⁰ ÷ 6²"], 0), "Additionne les exposants.", [S`\(4+6=10\).`], S`6⁴ × 6⁶`),
  ]),

  ...hard([
    ["Base négative", S`Évalue \(\frac{\left[(-2)^3\right]^2\times(-2)^4}{(-2)^7}\).`,
      [S`<b>Puissance d'une puissance.</b> \(\left[(-2)^3\right]^2=(-2)^6\).`,
        S`<b>Produit.</b> \((-2)^{6+4}=(-2)^{10}\).`,
        S`<b>Quotient.</b> \((-2)^{10-7}=(-2)^3=-8\).`,
        S`<b>Vérifier le signe.</b> Un exposant impair sur une base négative donne un résultat négatif ✓`],
      S`−8`,
      strip([{ label: "haut : (−2)¹⁰", items: rep("−2", 10), colors: [...rep("gray", 7), ...rep("violet", 3)] }, { label: "bas : (−2)⁷", items: rep("−2", 7), color: "gray" }])],
    ["Puissances de produits", S`Simplifie \(\frac{(2a^3b)^3(3ab^2)^2}{12a^7b^5}\).`,
      [S`<b>Développer les puissances.</b> \((2a^3b)^3=8a^9b^3\); \((3ab^2)^2=9a^2b^4\).`,
        S`<b>Multiplier.</b> \(72a^{11}b^7\).`,
        S`<b>Diviser.</b> \(\frac{72}{12}a^{11-7}b^{7-5}=6a^4b^2\).`,
        S`<b>Vérification.</b> \(a=b=1\) : \(\frac{8\times9}{12}=6\) ✓`],
      S`6a⁴b²`],
  ], [
    q("hard", S`Évalue \(\frac{2^3\times2^5}{(2^2)^3}\).`, num(4), "2⁸ ÷ 2⁶.", [S`\(2^2=4\).`], S`\(4\)`),
    q("hard", S`\(9^4=3^n\). Trouve \(n\).`, num(8), "9 = 3².", [S`\((3^2)^4=3^8\).`], S`\(8\)`),
    q("hard", S`\(8^3\times4^2=2^n\). Trouve \(n\).`, num(13), "8 = 2³, 4 = 2².", [S`\(2^9\times2^4=2^{13}\).`], S`\(13\)`),
    q("hard", S`Évalue \(\frac{(-3)^5}{(-3)^2}\).`, num(-27), "(−3)³.", [S`\((-3)^3=-27\).`], S`\(-27\)`),
    q("hard", S`\((x^3)^k\cdot x^2=x^{20}\). Trouve \(k\).`, num(6), "3k + 2 = 20.", [S`\(k=6\).`], S`\(6\)`),
  ]),

  wrapUp({
    qas: [
      ["Pourquoi additionne-t-on les exposants quand on multiplie?", "Chaque exposant compte des facteurs de la même base; les réunir additionne les quantités."],
      ["Quand ne peut-on pas utiliser les lois?", "Quand les bases sont différentes, comme dans 2³ × 5²."],
      ["Que vaut (b^m)^n?", "b^(mn) : n groupes de m facteurs."],
      ["Que faire avec les coefficients?", "Multiplie ou divise les nombres normalement; applique les lois à chaque variable séparément."],
      ["Pourquoi simplifier avant d'évaluer?", "Les nombres restent petits, et on évite les dépassements de la calculatrice et les erreurs de fractions."],
    ],
    summary: [
      "b^m × b^n = b^(m+n).",
      "b^m ÷ b^n = b^(m−n).",
      "(b^m)^n = b^(mn); (ab)^n = aⁿbⁿ.",
      "Il faut la même base.",
    ],
    next: "la leçon 7.2 cherche ce que doivent signifier b⁰ et les exposants négatifs.",
  }),
];
