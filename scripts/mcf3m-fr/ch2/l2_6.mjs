// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/l2_6.mjs — modifier i18n/, pas ce fichier.
// MCF3M 2.6 — Chapter 2 Review: expanding, common factoring, simple and complex trinomials, special patterns,
// choosing a strategy.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, choice, expr, fexpr, hard, plane, fig } from "../lib.mjs";
import { areaBox } from "../figs.mjs";
const S = String.raw;

export const TITLE = "2.6 Révision du chapitre 2";

export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Révision du chapitre 2",
    overview: S`Le chapitre 2 a construit l'algèbre des expressions du second degré : développer des produits jusqu'à la forme générale, puis inverser le processus en factorisant. Le plus difficile en factorisation est de choisir la méthode; cette révision te fait donc pratiquer un arbre de décision : facteur commun d'abord, puis nombre de termes, puis recherche d'un modèle avant de chercher une paire produit–somme. On peut vérifier chaque réponse en développant, et chaque facteur montre un zéro du graphique.`,
    goals: [
      "développer et simplifier des produits, y compris des produits remarquables;",
      "choisir une stratégie de factorisation efficace pour toute expression du second degré;",
      "factoriser complètement, avec un facteur commun d'abord;",
      "vérifier des factorisations en développant et à l'aide des zéros du graphique;",
      "utiliser le développement et la factorisation en contexte.",
    ],
    curriculum: "A1.2, A1.3 (révision du chapitre 2)",
    prior: [
      [S`Développe \((2x-3)(x+4)\).`, S`\(2x^2+5x-12\).`],
      [S`Factorise \(x^2-x-30\).`, S`\((x-6)(x+5)\).`],
      [S`Factorise \(36x^2-1\).`, S`\((6x-1)(6x+1)\).`],
    ],
    words: [
      ["PGFC", "plus grand facteur commun — toujours en premier", "\\(4x^2-8x=4x(x-2)\\)"],
      ["x² + bx + c", "produit c, somme b", "\\((x+r)(x+s)\\)"],
      ["ax² + bx + c", "produit ac, somme b, puis groupement", "\\(6x^2+x-2\\)"],
      ["Différence de carrés", "\\(a^2-b^2=(a-b)(a+b)\\)", "\\(x^2-64\\)"],
      ["Trinôme carré parfait", "\\(a^2\\pm2ab+b^2=(a\\pm b)^2\\)", "\\(x^2+6x+9\\)"],
    ],
  }),

  section("📌 Un arbre de décision pour factoriser", S`
  ${table(["Étape", "Question", "Si oui"], [
    ["1", "Y a-t-il un facteur commun (y compris −1)?", "mets-le en évidence"],
    ["2", "Deux termes, deux carrés, un moins entre les deux?", "différence de carrés"],
    ["3", "Trois termes, extrémités carrées, milieu = ±2ab?", "trinôme carré parfait"],
    ["4", "Trois termes avec a = 1?", "produit c, somme b"],
    ["5", "Trois termes avec a ≠ 1?", "produit ac, somme b, séparer et grouper"],
    ["6", "Quatre termes?", "grouper deux par deux"],
    ["7", "Vérifier", "développe; cherche encore un facteur dans chaque parenthèse"],
  ])}
  ${keyIdea(S`Une expression du second degré complètement factorisée montre ses zéros. \(2x^2-2x-24=2(x-4)(x+3)\) vaut zéro en \(x=4\) et \(x=-3\); ce sont les points d'intersection de \(y=2x^2-2x-24\) avec l'axe des \(x\).`)}`),

  widget("decompositionLab", { init: [4, -4, -15] }),

  examples([
    ["Développer et simplifier", S`Développe et simplifie \((x-3)(2x+5)-(x-4)^2\).`,
      [S`<b>Premier produit.</b> \(2x^2+5x-6x-15=2x^2-x-15\).`,
        S`<b>Deuxième produit.</b> \((x-4)^2=x^2-8x+16\); le signe moins devant change chaque signe : \(-x^2+8x-16\).`,
        S`<b>Regrouper.</b> \(2x^2-x-15-x^2+8x-16=x^2+7x-31\).`,
        S`<b>Vérifier avec \(x=0\).</b> \((-3)(5)-16=-31\) ✓. Avec \(x=1\) : \((-2)(7)-9=-23\) et \(1+7-31=-23\) ✓`],
      S`\(x^2+7x-31\)`,
      fig(areaBox(["2x", "+5"], ["x", "−3"], [["2x²", "5x"], ["−6x", "−15"]], "(x − 3)(2x + 5)"), "Le premier produit dans un modèle d'aire.")],

    ["Choisir la méthode (1)", S`Factorise complètement : \(3x^2-48\).`,
      [S`<b>Étape 1, facteur commun.</b> \(3(x^2-16)\).`,
        S`<b>Étape 2, modèle.</b> \(x^2-16\) est une différence de carrés : \((x-4)(x+4)\).`,
        S`<b>Complètement factorisée.</b> \(3(x-4)(x+4)\).`,
        S`<b>Vérification.</b> \(3(x^2-16)=3x^2-48\) ✓. Zéros \(\pm4\) ✓`],
      S`\(3(x-4)(x+4)\)`,
      plane({ view: { xmin: -6, xmax: 6, ymin: -50, ymax: 30 }, curves: [{ f: (x) => 3 * x * x - 48, color: "violet" }], points: [{ x: 4, y: 0, label: "(4, 0)", color: "amber" }, { x: -4, y: 0, label: "(−4, 0)", color: "amber" }], step: { x: 1, y: 10 } })],

    ["Choisir la méthode (2)", S`Factorise complètement : \(4x^2+4x-15\).`,
      [S`<b>Facteur commun?</b> Aucun. Ce n'est pas un modèle (\(15\) n'est pas un carré et il y a un moins).`,
        S`<b>Décomposition.</b> \(ac=-60\), \(b=4\) : \(10\) et \(-6\).`,
        S`<b>Séparer et grouper.</b> \(4x^2+10x-6x-15=2x(2x+5)-3(2x+5)=(2x+5)(2x-3)\).`,
        S`<b>Vérification.</b> \(4x^2-6x+10x-15\) ✓. Zéros \(-2.5\) et \(1.5\) ✓`],
      S`\((2x+5)(2x-3)\)`,
      plane({ view: { xmin: -4, xmax: 3, ymin: -18, ymax: 10 }, curves: [{ f: (x) => 4 * x * x + 4 * x - 15, color: "violet" }], points: [{ x: -2.5, y: 0, label: "(−2.5, 0)", color: "amber" }, { x: 1.5, y: 0, label: "(1.5, 0)", color: "amber" }], step: { x: 1, y: 4 } })],

    ["Choisir la méthode (3)", S`Factorise complètement : \(-x^2+14x-49\).`,
      [S`<b>Facteur commun.</b> \(-1\) : \(-(x^2-14x+49)\).`,
        S`<b>Modèle?</b> \(49=7^2\); \(2(x)(7)=14x\) ✓, donc un carré parfait : \(x^2-14x+49=(x-7)^2\).`,
        S`<b>Résultat.</b> \(-(x-7)^2\).`,
        S`<b>Graphique.</b> Ouverte vers le bas; touche l'axe seulement en \(x=7\) ✓`],
      S`\(-(x-7)^2\)`,
      plane({ view: { xmin: 2, xmax: 12, ymin: -25, ymax: 4 }, curves: [{ f: (x) => -((x - 7) ** 2), color: "violet" }], points: [{ x: 7, y: 0, label: "(7, 0)", color: "amber" }], step: { x: 1, y: 5 } })],

    ["La factorisation en contexte", S`Le profit d'une entreprise (en milliers de dollars) est \(P(x)=-2x^2+28x-80\) pour \(x\) milliers d'articles. Factorise complètement et trouve les quantités au seuil de rentabilité.`,
      [S`<b>Facteur commun.</b> \(-2(x^2-14x+40)\).`,
        S`<b>Trinôme.</b> Produit \(40\), somme \(-14\) : \(-4\) et \(-10\). Donc \(P(x)=-2(x-4)(x-10)\).`,
        S`<b>Seuil de rentabilité.</b> \(P=0\) en \(x=4\) et \(x=10\) : \(4000\) et \(10\,000\) articles.`,
        S`<b>Vérification.</b> \(P(4)=-32+112-80=0\) ✓. Entre les zéros, le profit est positif, et il est maximal en \(x=7\) : \(P(7)=-98+196-80=18\) ✓`],
      S`\(-2(x-4)(x-10)\); seuils de rentabilité à 4000 et 10 000 articles`,
      plane({ view: { xmin: 0, xmax: 14, ymin: -25, ymax: 22 }, curves: [{ f: (x) => -2 * x * x + 28 * x - 80, color: "violet" }], points: [{ x: 4, y: 0, label: "(4, 0)", color: "amber" }, { x: 10, y: 0, label: "(10, 0)", color: "amber" }, { x: 7, y: 18, label: "(7, 18)", color: "blue" }], step: { x: 1, y: 5 } })],
  ]),

  practice([
    q("développer", S`Développe et simplifie \((3x+1)^2-(x+1)(x-1)\).`, expr("8*x^2+6*x+2"), "9x² + 6x + 1 − (x² − 1).", [S`\(9x^2+6x+1-x^2+1=8x^2+6x+2\).`], S`\(8x^2+6x+2\)`),
    q("factoriser", S`Factorise complètement : \(x^2+2x-63\).`, fexpr("(x+9)*(x-7)"), "Produit −63, somme 2.", [S`\((x+9)(x-7)\).`], S`\((x+9)(x-7)\)`),
    q("factoriser", S`Factorise complètement : \(6x^2+7x+2\).`, fexpr("(2*x+1)*(3*x+2)"), "ac = 12, b = 7.", [S`\(3\) et \(4\) : \(6x^2+3x+4x+2\).`], S`\((2x+1)(3x+2)\)`),
    q("factoriser", S`Factorise complètement : \(2x^2-72\).`, fexpr("2*(x-6)*(x+6)"), "PGFC, puis différence de carrés.", [S`\(2(x^2-36)\).`], S`\(2(x-6)(x+6)\)`),
    q("méthode", S`Quelle méthode faut-il utiliser en premier avec \(10x^2-15x\)?`, choice(["facteur commun", "différence de carrés", "décomposition", "carré parfait"], 0), "Cherche un PGFC.", [S`\(5x(2x-3)\).`], S`facteur commun`),
  ]),

  ...hard([
    ["Factoriser par étapes", S`Factorise complètement : \(x^4-10x^2+9\).`,
      [S`<b>Poser \(u=x^2\).</b> \(u^2-10u+9=(u-1)(u-9)\).`,
        S`<b>Revenir à \(x\).</b> \((x^2-1)(x^2-9)\).`,
        S`<b>Différences de carrés.</b> \((x-1)(x+1)(x-3)(x+3)\). Vérification en \(x=2\) : \(16-40+9=-15\); \((1)(3)(-1)(5)=-15\) ✓`],
      S`(x − 1)(x + 1)(x − 3)(x + 3)`,
      plane({ view: { xmin: -4, xmax: 4, ymin: -18, ymax: 12 }, curves: [{ f: (x) => x ** 4 - 10 * x * x + 9, color: "violet" }], points: [-3, -1, 1, 3].map((x) => ({ x, y: 0, label: `(${x}, 0)`.replace("-", "−"), color: "amber" })), step: { x: 1, y: 3 } })],
    ["Un coefficient inconnu", S`\(kx^2-20x+25\) est un trinôme carré parfait. Trouve \(k\) et factorise-le.`,
      [S`<b>Extrémités.</b> \(25=5^2\); le milieu \(-20x=-2(\sqrt{k}\,x)(5)\Rightarrow\sqrt k=2\Rightarrow k=4\).`,
        S`<b>Factoriser.</b> \(4x^2-20x+25=(2x-5)^2\). Vérification : \(4x^2-10x-10x+25\) ✓`],
      S`k = 4: (2x − 5)²`],
  ], [
    q("hard", S`Factorise complètement : \(3x^3-12x^2-63x\).`, fexpr("3*x*(x-7)*(x+3)"), "PGFC 3x.", [S`\(3x(x^2-4x-21)=3x(x-7)(x+3)\).`], S`\(3x(x-7)(x+3)\)`),
    q("hard", S`Factorise complètement : \(12x^2-27\).`, fexpr("3*(2*x-3)*(2*x+3)"), "PGFC 3.", [S`\(3(4x^2-9)\).`], S`\(3(2x-3)(2x+3)\)`),
    q("hard", S`Factorise \((2x-1)^2-(x+3)^2\).`, fexpr("(x-4)*(3*x+2)"), "Différence de carrés avec a = 2x − 1, b = x + 3.", [S`\((2x-1-x-3)(2x-1+x+3)=(x-4)(3x+2)\).`], S`\((x-4)(3x+2)\)`),
    q("hard", S`Factorise complètement : \(-8x^2+2x+3\).`, fexpr("-(2*x+1)*(4*x-3)"), "Mets −1 en évidence; ac = −24, b = −2.", [S`\(-(8x^2-2x-3)\) : \(-6\) et \(4\) : \(-(4x-3)(2x+1)\).`], S`\(-(2x+1)(4x-3)\)`),
    q("hard", S`L'aire d'un rectangle est \(6x^2+11x-10\) et sa largeur est \(2x+5\). Entre sa longueur lorsque \(x=3\).`, num(7), "Factorise l'aire.", [S`\((2x+5)(3x-2)\); en \(x=3\) : \(3(3)-2=7\).`], S`\(7\)`),
  ]),

  wrapUp({
    qas: [
      ["Quelle est la première étape de tout problème de factorisation?", "Chercher un facteur commun (y compris −1)."],
      ["Comment distinguer la décomposition de la méthode simple?", "Si a = 1, utilise le produit c; si a ≠ 1, utilise le produit ac et groupe."],
      ["Quand un trinôme est-il un carré parfait?", "Lorsque les extrémités sont des carrés a², b² et que le milieu est ±2ab."],
      ["Comment savoir que j'ai factorisé complètement?", "Aucune parenthèse n'a encore un facteur commun ou un modèle."],
      ["Comment un graphique permet-il de vérifier ma factorisation?", "Le zéro de chaque facteur doit être une abscisse à l'origine du graphique."],
    ],
    summary: [
      "Développer : chaque terme fois chaque terme; regrouper les termes semblables.",
      "Factoriser : PGFC → modèle → produit–somme → décomposition et groupement.",
      "Vérifier en développant et à l'aide des zéros.",
      "La forme factorisée donne les abscisses à l'origine.",
    ],
    next: "le chapitre 3 utilise la forme factorisée pour résoudre des équations du second degré et tracer des paraboles.",
  }),
];
