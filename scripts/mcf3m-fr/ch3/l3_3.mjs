// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/l3_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M 3.3 — Solving Quadratic Equations by Factoring: zero-product property, rearranging, common factors,
// a ≠ 1, special patterns, checking against the graph.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, roots, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "3.3 Résoudre des équations du second degré en factorisant";

export const blocks = () => [
  intro({
    icon: "✂️",
    title: "Résoudre des équations du second degré en factorisant",
    overview: S`Si le produit de deux nombres est nul, au moins l'un d'eux doit être nul. Cette <b>propriété du produit nul</b> transforme une équation du second degré factorisée en deux équations linéaires simples : \((x-4)(2x+1)=0\) signifie \(x-4=0\) ou \(2x+1=0\). Pour l'utiliser, réécris d'abord l'équation pour qu'un membre soit zéro, puis factorise complètement l'autre membre. Les racines obtenues sont exactement les points d'intersection du graphique avec l'axe des \(x\), et elles donnent des réponses exactes là où un graphique ne donne que des estimations.`,
    goals: [
      "énoncer et expliquer la propriété du produit nul;",
      "réécrire une équation du second degré sous la forme \\(ax^2+bx+c=0\\);",
      "résoudre en factorisant : facteurs communs, trinômes (a = 1 et a ≠ 1) et modèles particuliers;",
      "vérifier les racines par substitution et à l'aide du graphique;",
      "éviter l'erreur fréquente de diviser les deux membres par \\(x\\).",
    ],
    curriculum: "A1.4 (résoudre des équations du second degré en choisissant et en appliquant une stratégie de factorisation), A1.5 (relier les facteurs aux abscisses à l'origine), A1.8 (déterminer les racines réelles d'équations du second degré comme 100x² = 115x + 35)",
    prior: [
      [S`Factorise \(x^2-x-20\).`, S`\((x-5)(x+4)\).`],
      [S`Résous \(3x+5=0\).`, S`\(x=-\tfrac53\).`],
      [S`Si \(ab=0\) et \(a=7\), combien vaut \(b\)?`, S`\(b=0\).`],
    ],
    words: [
      ["Propriété du produit nul", "si ab = 0, alors a = 0 ou b = 0", "\\((x-2)(x+5)=0\\Rightarrow x=2\\) ou \\(-5\\)"],
      ["Forme générale d'une équation", "ax² + bx + c = 0", "\\(x^2-3x-10=0\\)"],
      ["Racine", "une valeur qui rend l'équation vraie", "\\(x=5\\)"],
      ["Étrangère", "une « solution » qui ne vérifie pas l'équation de départ", "racines perdues ou ajoutées en divisant"],
      ["Vérifier", "substituer dans l'équation de départ", "\\(5^2-3(5)-10=0\\) ✓"],
    ],
  }),

  section("📌 La méthode du produit nul", S`
  ${table(["Étape", "Exemple : \\(2x^2=x+15\\)"], [
    ["1. Réécrire pour qu'un membre soit 0", "\\(2x^2-x-15=0\\)"],
    ["2. Factoriser complètement", "\\((2x+5)(x-3)=0\\)"],
    ["3. Poser chaque facteur égal à 0", "\\(2x+5=0\\) ou \\(x-3=0\\)"],
    ["4. Résoudre chaque équation linéaire", "\\(x=-\\tfrac52\\) ou \\(x=3\\)"],
    ["5. Vérifier", "\\(2(9)=18=3+15\\) ✓; \\(2(6.25)=12.5=-2.5+15\\) ✓"],
  ])}
  ${keyIdea(S`La propriété du produit nul fonctionne seulement pour un produit égal à <b>zéro</b>. De \((x-1)(x-2)=6\), tu ne peux pas conclure \(x-1=6\); développe, fais passer le \(6\) de l'autre côté et factorise de nouveau : \(x^2-3x-4=0\Rightarrow(x-4)(x+1)=0\).`)}
  ${plane({ view: { xmin: -4, xmax: 5, ymin: -17, ymax: 8 }, curves: [{ f: (x) => 2 * x * x - x - 15, color: "violet" }], points: [{ x: -2.5, y: 0, label: "(−2.5, 0)", color: "amber" }, { x: 3, y: 0, label: "(3, 0)", color: "amber" }], step: { x: 1, y: 3 } }, "Les racines de 2x² − x − 15 = 0 sont les abscisses à l'origine de y = 2x² − x − 15.")}`),

  widget("zeroProduct", { init: [2, -5, 3] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Ne divise jamais les deux membres par x : x² = 5x devient x(x − 5) = 0, ce qui donne x = 0 ET x = 5.",
    "Pose chaque facteur égal à zéro, pas chaque terme : (x − 3)(x + 4) = 0 donne x = 3 ou x = −4.",
    "Un facteur constant comme 3 dans 3(x − 2)(x + 1) = 0 n'est jamais nul; il ne donne aucune racine.",
    "Un facteur 2x + 7 = 0 donne x = −7/2, pas −7.",
    "Fais d'abord passer tous les termes d'un côté; vérifie les réponses dans l'équation DE DÉPART.",
  ])}`),

  examples([
    ["Un facteur commun", S`Résous \(3x^2=12x\).`,
      [S`<b>Réécrire.</b> \(3x^2-12x=0\). (Ne divise pas par \(x\) : tu perdrais une racine.)`,
        S`<b>Factoriser.</b> PGFC \(3x\) : \(3x(x-4)=0\).`,
        S`<b>Produit nul.</b> \(3x=0\Rightarrow x=0\), ou \(x-4=0\Rightarrow x=4\).`,
        S`<b>Vérifier.</b> \(x=0\) : \(0=0\) ✓. \(x=4\) : \(3(16)=48=12(4)\) ✓`,
        S`<b>Vérifier avec le graphique.</b> \(y=3x^2-12x\) coupe l'axe en \(0\) et \(4\) ✓`],
      S`\(x=0\) ou \(x=4\)`,
      plane({ view: { xmin: -1, xmax: 5, ymin: -14, ymax: 8 }, curves: [{ f: (x) => 3 * x * x - 12 * x, color: "violet" }], points: [{ x: 0, y: 0, label: "(0, 0)", color: "amber" }, { x: 4, y: 0, label: "(4, 0)", color: "amber" }], step: { x: 1, y: 2 } })],

    ["Un trinôme à réécrire", S`Résous \(x^2+40=13x\).`,
      [S`<b>Réécrire.</b> \(x^2-13x+40=0\).`,
        S`<b>Factoriser.</b> Produit \(40\), somme \(-13\) : \(-5\) et \(-8\). \((x-5)(x-8)=0\).`,
        S`<b>Résoudre.</b> \(x=5\) ou \(x=8\).`,
        S`<b>Vérifier.</b> \(25+40=65=13(5)\) ✓; \(64+40=104=13(8)\) ✓`],
      S`\(x=5\) ou \(x=8\)`,
      plane({ view: { xmin: 2, xmax: 11, ymin: -4, ymax: 6 }, curves: [{ f: (x) => x * x - 13 * x + 40, color: "violet" }], points: [{ x: 5, y: 0, label: "(5, 0)", color: "amber" }, { x: 8, y: 0, label: "(8, 0)", color: "amber" }], step: { x: 1, y: 1 } })],

    ["Coefficient dominant différent de 1", S`Résous \(100x^2=115x+35\).`,
      [S`<b>Réécrire.</b> \(100x^2-115x-35=0\).`,
        S`<b>Facteur commun.</b> \(5(20x^2-23x-7)=0\). Le facteur \(5\) n'est jamais nul, donc résous \(20x^2-23x-7=0\).`,
        S`<b>Décomposition.</b> \(ac=-140\), \(b=-23\) : \(-28\) et \(5\). \(20x^2-28x+5x-7=4x(5x-7)+1(5x-7)=(5x-7)(4x+1)\).`,
        S`<b>Résoudre.</b> \(5x-7=0\Rightarrow x=\tfrac75=1.4\); \(4x+1=0\Rightarrow x=-\tfrac14\).`,
        S`<b>Vérifier \(x=1.4\).</b> \(100(1.96)=196\) et \(115(1.4)+35=161+35=196\) ✓`],
      S`\(x=1.4\) ou \(x=-0.25\)`,
      plane({ view: { xmin: -1, xmax: 2, ymin: -70, ymax: 40 }, curves: [{ f: (x) => 100 * x * x - 115 * x - 35, color: "violet" }], points: [{ x: 1.4, y: 0, label: "(1.4, 0)", color: "amber" }, { x: -0.25, y: 0, label: "(−0.25, 0)", color: "amber" }], step: { x: 0.5, y: 10 } })],

    ["Un produit égal à un nombre", S`Résous \((x+2)(x-3)=14\).`,
      [S`<b>Attention.</b> Le membre de droite est \(14\), pas \(0\); la propriété du produit nul ne s'applique donc pas encore.`,
        S`<b>Développer et réécrire.</b> \(x^2-x-6=14\Rightarrow x^2-x-20=0\).`,
        S`<b>Factoriser et résoudre.</b> \((x-5)(x+4)=0\Rightarrow x=5\) ou \(x=-4\).`,
        S`<b>Vérifier.</b> \((7)(2)=14\) ✓; \((-2)(-7)=14\) ✓`,
        S`<b>Sur le graphique.</b> \(y=(x+2)(x-3)\) coupe la droite \(y=14\) en \(x=-4\) et \(x=5\).`],
      S`\(x=5\) ou \(x=-4\)`,
      plane({ view: { xmin: -6, xmax: 7, ymin: -8, ymax: 20 }, curves: [{ f: (x) => (x + 2) * (x - 3), color: "violet" }], lines: [{ m: 0, b: 14, color: "green", dash: true }], points: [{ x: 5, y: 14, label: "(5, 14)", color: "amber" }, { x: -4, y: 14, label: "(−4, 14)", color: "amber" }], step: { x: 1, y: 2 } })],

    ["Modèles particuliers", S`Résous (a) \(9x^2-49=0\) et (b) \(4x^2+20x+25=0\).`,
      [S`<b>(a) Différence de carrés.</b> \((3x-7)(3x+7)=0\Rightarrow x=\pm\tfrac73\).`,
        S`<b>(b) Carré parfait.</b> \((2x+5)^2=0\Rightarrow2x+5=0\Rightarrow x=-\tfrac52\) (une racine double).`,
        S`<b>Vérifier (a).</b> \(9\cdot\tfrac{49}9-49=0\) ✓. <b>(b)</b> \(4(6.25)-50+25=0\) ✓`,
        S`<b>Sens du graphique.</b> (a) coupe l'axe en \(\pm2.33\); (b) le touche une seule fois, en \(-2.5\).`],
      S`(a) \(x=\pm\tfrac73\); (b) \(x=-\tfrac52\)`,
      plane({ view: { xmin: -4, xmax: 4, ymin: -50, ymax: 30 }, curves: [{ f: (x) => 9 * x * x - 49, color: "violet" }, { f: (x) => (2 * x + 5) ** 2, color: "blue" }], points: [{ x: 7 / 3, y: 0, label: "(2.33, 0)", color: "violet" }, { x: -7 / 3, y: 0, label: "(−2.33, 0)", color: "violet" }, { x: -2.5, y: 0, label: "(−2.5, 0)", color: "blue" }], step: { x: 1, y: 10 } })],
  ]),

  practice([
    q("PGFC", S`Résous \(5x^2+20x=0\).`, roots(0, -4), "PGFC 5x.", [S`\(5x(x+4)=0\).`], S`\(x=0,\ -4\)`),
    q("trinôme", S`Résous \(x^2-2x=35\).`, roots(7, -5), "Réécris d'abord l'équation.", [S`\(x^2-2x-35=(x-7)(x+5)=0\).`], S`\(x=7,\ -5\)`),
    q("complexe", S`Résous \(3x^2+5x-2=0\).`, roots(1 / 3, -2), "ac = −6 : 6 et −1.", [S`\((3x-1)(x+2)=0\).`], S`\(x=\tfrac13,\ -2\)`),
    q("particulier", S`Résous \(x^2-14x+49=0\).`, roots(7), "Un carré parfait.", [S`\((x-7)^2=0\).`], S`\(x=7\)`),
    q("produit", S`Résous \(x(x+3)=10\).`, roots(2, -5), "Développe et fais passer le 10 de l'autre côté.", [S`\(x^2+3x-10=(x+5)(x-2)=0\).`], S`\(x=2,\ -5\)`),
  ]),

  ...hard([
    ["Éliminer d'abord les fractions", S`Résous \(\tfrac12x^2-\tfrac32x=5\).`,
      [S`<b>Multiplier par 2.</b> \(x^2-3x=10\Rightarrow x^2-3x-10=0\).`,
        S`<b>Factoriser.</b> \((x-5)(x+2)=0\Rightarrow x=5\) ou \(x=-2\).`,
        S`<b>Vérifier.</b> \(\tfrac12(25)-\tfrac32(5)=12.5-7.5=5\) ✓; \(\tfrac12(4)+3=5\) ✓`],
      S`x = 5 ou x = −2`],
    ["Une équation du second degré déguisée", S`Résous \((x-1)^2-5(x-1)+6=0\).`,
      [S`<b>Poser</b> \(u=x-1\) : \(u^2-5u+6=0\Rightarrow(u-2)(u-3)=0\).`,
        S`<b>Revenir à la variable de départ.</b> \(x-1=2\Rightarrow x=3\); \(x-1=3\Rightarrow x=4\).`,
        S`<b>Vérifier.</b> \(x=3\) : \(4-10+6=0\) ✓; \(x=4\) : \(9-15+6=0\) ✓`],
      S`x = 3 ou x = 4`,
      plane({ view: { xmin: 1, xmax: 6, ymin: -1, ymax: 4 }, curves: [{ f: (x) => (x - 1) ** 2 - 5 * (x - 1) + 6, color: "violet" }], points: [{ x: 3, y: 0, label: "(3, 0)", color: "amber" }, { x: 4, y: 0, label: "(4, 0)", color: "amber" }], step: { x: 1, y: 1 } })],
  ], [
    q("hard", S`Résous \(6x^2=7x+20\).`, roots(2.5, -4 / 3), "ac = −120 : −15 et 8.", [S`\(6x^2-7x-20=(2x-5)(3x+4)=0\).`], S`\(x=\tfrac52,\ -\tfrac43\)`),
    q("hard", S`Résous \((2x-1)(x+3)=x+13\).`, roots(2, -4), "Développe : 2x² + 5x − 3 = x + 13.", [S`\(2x^2+4x-16=0\Rightarrow2(x^2+2x-8)=0\Rightarrow2(x+4)(x-2)=0\).`, S`Vérification de \(x=2\) : \((3)(5)=15=2+13\) ✓`], S`\(x=2,\ -4\)`),
    q("hard", S`Résous \(x^4-13x^2+36=0\). Combien y a-t-il de racines réelles?`, num(4), "u = x².", [S`\((x^2-4)(x^2-9)=0\Rightarrow x=\pm2,\ \pm3\).`], S`\(4\)`),
    q("hard", S`Une racine de \(x^2+kx-24=0\) est \(x=4\). Entre l'autre racine.`, num(-6), "Substitue x = 4 pour trouver k.", [S`\(16+4k-24=0\Rightarrow k=2\).`, S`\(x^2+2x-24=(x+6)(x-4)\).`], S`\(-6\)`),
    q("hard", S`Résous \(\tfrac13x^2=x+6\).`, roots(6, -3), "Multiplie par 3.", [S`\(x^2-3x-18=(x-6)(x+3)=0\).`], S`\(x=6,\ -3\)`),
  ]),

  wrapUp({
    qas: [
      ["Qu'est-ce que la propriété du produit nul?", "Si un produit est nul, au moins un facteur est nul."],
      ["Pourquoi un membre doit-il être zéro?", "La propriété s'applique seulement à un produit égal à zéro."],
      ["Pourquoi ne pas diviser par x?", "Diviser fait perdre la racine x = 0; mets plutôt x en évidence."],
      ["Que représentent les racines sur le graphique?", "Ce sont les abscisses à l'origine de y = ax² + bx + c."],
      ["Quand la factorisation n'est-elle pas la meilleure méthode?", "Lorsque l'expression ne se factorise pas bien sur les entiers — utilise la formule quadratique (chapitre 4)."],
    ],
    summary: [
      "Réécris sous la forme ax² + bx + c = 0.",
      "Factorise complètement; pose chaque facteur contenant la variable égal à zéro.",
      "Résous les équations linéaires; vérifie dans l'équation de départ.",
      "Racines = abscisses à l'origine.",
    ],
    next: "la leçon 3.4 utilise la factorisation pour résoudre des problèmes réels modélisés par des équations du second degré.",
  }),
];
