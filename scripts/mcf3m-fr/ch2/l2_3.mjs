// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/l2_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M 2.3 — Factoring Simple Trinomials x² + bx + c: product/sum search, sign patterns, GCF first,
// connection to x-intercepts, and an area context.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, fexpr, hard, plane, fig } from "../lib.mjs";
import { areaBox } from "../figs.mjs";
const S = String.raw;

export const TITLE = "2.3 Factoriser des trinômes simples";

export const blocks = () => [
  intro({
    icon: "🔍",
    title: "Factoriser des trinômes simples",
    overview: S`Développer \((x+r)(x+s)\) donne \(x^2+(r+s)x+rs\) : le coefficient du milieu est la <b>somme</b> des deux nombres et la constante est leur <b>produit</b>. Pour factoriser un trinôme \(x^2+bx+c\), cherche donc deux entiers dont le produit est \(c\) et la somme est \(b\). Les signes de \(b\) et de \(c\) t'indiquent les signes des deux nombres avant même de commencer. Lorsque le coefficient dominant n'est pas 1 mais qu'il est un facteur commun, mets-le d'abord en évidence.`,
    goals: [
      "expliquer pourquoi \\(x^2+bx+c=(x+r)(x+s)\\) exige \\(rs=c\\) et \\(r+s=b\\);",
      "utiliser les signes de \\(b\\) et de \\(c\\) pour prédire les signes de \\(r\\) et de \\(s\\);",
      "factoriser des trinômes \\(x^2+bx+c\\), et reconnaître ceux qui ne se factorisent pas sur les entiers;",
      "mettre d'abord un facteur commun en évidence, puis factoriser le trinôme qui reste;",
      "relier les facteurs aux points d'intersection de \\(y=x^2+bx+c\\) avec l'axe des \\(x\\).",
    ],
    curriculum: "A1.3 (factoriser des expressions du second degré à une variable en choisissant et en appliquant une stratégie appropriée), A1.5 (lien entre les facteurs et les abscisses à l'origine)",
    prior: [
      [S`Développe \((x+3)(x-5)\).`, S`\(x^2-2x-15\).`],
      [S`Quels deux entiers ont pour produit \(12\) et pour somme \(-7\)?`, S`\(-3\) et \(-4\).`],
      [S`Mets en évidence le PGFC de \(3x^2-9x\).`, S`\(3x(x-3)\).`],
    ],
    words: [
      ["Trinôme", "un polynôme à trois termes", "\\(x^2-x-12\\)"],
      ["Trinôme simple", "coefficient dominant 1", "\\(x^2+bx+c\\)"],
      ["Paire produit–somme", "r et s tels que rs = c et r + s = b", "\\(c=-12,\\ b=-1:\\ -4,\\ 3\\)"],
      ["Non factorisable", "aucune paire d'entiers ne convient", "\\(x^2+x+1\\)"],
      ["Zéro d'un facteur", "valeur de x qui annule un facteur", "\\(x-4=0\\Rightarrow x=4\\)"],
    ],
  }),

  section("📌 Produit et somme", S`
  <p>Dans \((x+r)(x+s)=x^2+rx+sx+rs\), les termes du milieu \(rx+sx\) se combinent en \((r+s)x\). À l'envers : pour \(x^2+bx+c\), trouve \(r,s\) avec \(r\cdot s=c\) et \(r+s=b\).</p>
  ${fig(areaBox(["x", "+r"], ["x", "+s"], [["x²", "rx"], ["sx", "rs"]], "(x + r)(x + s)"), "La constante est rs; les deux morceaux du milieu donnent (r + s)x.")}
  ${table(["Signe de c", "Signe de b", "Signes de r et de s", "Exemple"], [
    ["+", "+", "les deux +", "\\(x^2+9x+20=(x+4)(x+5)\\)"],
    ["+", "−", "les deux −", "\\(x^2-9x+20=(x-4)(x-5)\\)"],
    ["−", "+", "opposés; le plus grand est +", "\\(x^2+x-20=(x+5)(x-4)\\)"],
    ["−", "−", "opposés; le plus grand est −", "\\(x^2-x-20=(x-5)(x+4)\\)"],
  ])}
  ${keyIdea(S`Énumère les paires de facteurs de \(c\) de façon systématique, à partir de \(1\times c\), et arrête-toi lorsqu'une paire a la bonne somme. Si aucune paire ne convient, le trinôme ne se factorise pas sur les entiers.`)}`),

  widget("trinomialFinder", { init: [-3, -28] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Vérifie la SOMME autant que le produit : x² + 10x + 24 est (x + 4)(x + 6), et non (x + 3)(x + 8).",
    "Si c est négatif, les deux nombres sont de signes opposés.",
    "Mets d'abord un facteur commun en évidence : 3x² − 3x − 36 = 3(x² − x − 12) = 3(x − 4)(x + 3).",
    "Mets en évidence un −1 dominant : −x² + 5x + 6 = −(x² − 5x − 6).",
    "(x − 2)(x + 7) et (x + 7)(x − 2) sont identiques; l'ordre n'a pas d'importance.",
  ])}`),

  examples([
    ["Deux nombres positifs", S`Factorise \(x^2+11x+28\).`,
      [S`<b>Cibles.</b> Produit \(c=28\), somme \(b=11\). Les deux sont positifs, donc les deux nombres sont positifs.`,
        S`<b>Paires de facteurs de 28.</b> \(1\times28\) (somme \(29\)), \(2\times14\) (somme \(16\)), \(4\times7\) (somme \(11\)) ✓`,
        S`<b>Écrire les facteurs.</b> \(x^2+11x+28=(x+4)(x+7)\).`,
        S`<b>Vérifier en développant.</b> \(x^2+7x+4x+28=x^2+11x+28\) ✓`,
        S`<b>Vérifier avec le graphique.</b> Les facteurs valent zéro en \(x=-4\) et en \(x=-7\); la parabole \(y=x^2+11x+28\) coupe l'axe des \(x\) exactement à ces endroits ✓`],
      S`\((x+4)(x+7)\)`,
      plane({ view: { xmin: -9, xmax: 0, ymin: -3, ymax: 6 }, curves: [{ f: (x) => x * x + 11 * x + 28, color: "violet" }], points: [{ x: -4, y: 0, label: "(−4, 0)", color: "amber" }, { x: -7, y: 0, label: "(−7, 0)", color: "amber" }], step: { x: 1, y: 1 } })],

    ["Deux nombres négatifs", S`Factorise \(x^2-13x+36\).`,
      [S`<b>Signes.</b> \(c=36>0\), donc les nombres sont de même signe; \(b=-13<0\), donc les deux sont négatifs.`,
        S`<b>Paires de 36 (négatives).</b> \(-1,-36\) (somme \(-37\)); \(-2,-18\) (\(-20\)); \(-3,-12\) (\(-15\)); \(-4,-9\) (\(-13\)) ✓`,
        S`<b>Facteurs.</b> \((x-4)(x-9)\).`,
        S`<b>Vérification.</b> \(x^2-9x-4x+36=x^2-13x+36\) ✓`,
        S`<b>Vérifier avec le graphique.</b> Zéros en \(x=4\) et \(x=9\); le sommet est à mi-chemin, en \(x=6.5\) ✓`],
      S`\((x-4)(x-9)\)`,
      plane({ view: { xmin: 2, xmax: 11, ymin: -8, ymax: 6 }, curves: [{ f: (x) => x * x - 13 * x + 36, color: "violet" }], points: [{ x: 4, y: 0, label: "(4, 0)", color: "amber" }, { x: 9, y: 0, label: "(9, 0)", color: "amber" }, { x: 6.5, y: -6.25, label: "(6.5, −6.25)", color: "blue" }], step: { x: 1, y: 1 } })],

    ["Signes opposés", S`Factorise \(x^2-3x-40\).`,
      [S`<b>Signes.</b> \(c=-40<0\) : un nombre positif et un nombre négatif. \(b=-3<0\) : le nombre négatif a la plus grande grandeur.`,
        S`<b>Paires de 40 dont la différence est 3.</b> \(1,40\); \(2,20\); \(4,10\); \(5,8\) — les derniers diffèrent de \(3\).`,
        S`<b>Attribuer les signes.</b> Le plus grand est négatif : \(-8\) et \(+5\). Vérification : \(-8\times5=-40\), \(-8+5=-3\) ✓`,
        S`<b>Facteurs.</b> \((x-8)(x+5)\).`,
        S`<b>Vérifier avec le graphique.</b> Zéros en \(x=8\) et \(x=-5\) ✓; intersection avec l'axe des \(y\) : \(-40\) ✓`],
      S`\((x-8)(x+5)\)`,
      plane({ view: { xmin: -7, xmax: 10, ymin: -45, ymax: 15 }, curves: [{ f: (x) => x * x - 3 * x - 40, color: "violet" }], points: [{ x: 8, y: 0, label: "(8, 0)", color: "amber" }, { x: -5, y: 0, label: "(−5, 0)", color: "amber" }, { x: 0, y: -40, label: "(0, −40)", color: "blue" }], step: { x: 1, y: 5 } })],

    ["Facteur commun d'abord", S`Factorise complètement : \(2x^2+6x-56\).`,
      [S`<b>PGFC.</b> \(2\) divise chaque terme : \(2x^2+6x-56=2(x^2+3x-28)\).`,
        S`<b>Trinôme.</b> Produit \(-28\), somme \(3\) : signes opposés, le plus grand positif. Paires : \(4,7\) diffèrent de \(3\), donc \(+7\) et \(-4\).`,
        S`<b>Complètement factorisée.</b> \(2(x+7)(x-4)\).`,
        S`<b>Vérification.</b> \(2(x^2-4x+7x-28)=2(x^2+3x-28)=2x^2+6x-56\) ✓`,
        S`<b>Pourquoi d'abord?</b> Sans le PGFC, il faudrait chercher des paires pour \(2\times(-56)\); mettre \(2\) en évidence garde les nombres petits.`],
      S`\(2(x+7)(x-4)\)`,
      plane({ view: { xmin: -9, xmax: 6, ymin: -65, ymax: 20 }, curves: [{ f: (x) => 2 * x * x + 6 * x - 56, color: "violet" }], points: [{ x: -7, y: 0, label: "(−7, 0)", color: "amber" }, { x: 4, y: 0, label: "(4, 0)", color: "amber" }], step: { x: 1, y: 10 } })],

    ["Dimensions à partir d'une aire", S`Un rectangle a une aire de \(x^2+9x+18\) unités carrées, et ses deux côtés sont des binômes \(x+r\). Trouve les dimensions, puis évalue-les lorsque \(x=4\).`,
      [S`<b>Factoriser.</b> Produit \(18\), somme \(9\) : paires \(1,18\); \(2,9\); \(3,6\) — somme \(9\) ✓`,
        S`<b>Dimensions.</b> \(x^2+9x+18=(x+3)(x+6)\) : les côtés mesurent \(x+3\) et \(x+6\).`,
        S`<b>En \(x=4\).</b> Côtés \(7\) et \(10\); aire \(70\).`,
        S`<b>Vérification.</b> \(4^2+9(4)+18=16+36+18=70\) ✓`],
      S`\((x+3)\) sur \((x+6)\); 7 sur 10 lorsque x = 4`,
      fig(areaBox(["x", "+6"], ["x", "+3"], [["x²", "6x"], ["3x", "18"]], "x² + 9x + 18"), "6x + 3x = 9x et 3 × 6 = 18.")],
  ]),

  practice([
    q("positifs", S`Factorise \(x^2+12x+35\).`, fexpr("(x+5)*(x+7)"), "Produit 35, somme 12.", [S`\(5\times7=35\), \(5+7=12\).`], S`\((x+5)(x+7)\)`),
    q("négatifs", S`Factorise \(x^2-10x+21\).`, fexpr("(x-3)*(x-7)"), "Les deux sont négatifs.", [S`\(-3\times-7=21\), somme \(-10\).`], S`\((x-3)(x-7)\)`),
    q("mixtes", S`Factorise \(x^2+4x-45\).`, fexpr("(x+9)*(x-5)"), "Signes opposés, le plus grand positif.", [S`\(9\times(-5)=-45\), \(9-5=4\).`], S`\((x+9)(x-5)\)`),
    q("PGFC", S`Factorise complètement : \(3x^2-12x-63\).`, fexpr("3*(x-7)*(x+3)"), "Mets d'abord 3 en évidence.", [S`\(3(x^2-4x-21)=3(x-7)(x+3)\).`], S`\(3(x-7)(x+3)\)`),
    q("lequel", S`Quel trinôme ne se factorise PAS sur les entiers?`, choice(["x² + 5x + 7", "x² + 8x + 7", "x² − 6x + 8", "x² + x − 6"], 0), "Cherche une paire de produit 7 et de somme 5.", [S`Paires de \(7\) : seulement \(1,7\) (somme \(8\)). Aucune paire n'a pour somme \(5\).`], S`\(x^2+5x+7\)`),
  ]),

  ...hard([
    ["Un −1 dominant", S`Factorise complètement : \(-x^2+2x+48\).`,
      [S`<b>Mettre \(-1\) en évidence.</b> \(-(x^2-2x-48)\).`,
        S`<b>Factoriser le trinôme.</b> Produit \(-48\), somme \(-2\) : \(-8\) et \(6\).`,
        S`<b>Résultat.</b> \(-(x-8)(x+6)\).`,
        S`<b>Vérification.</b> \(-(x^2+6x-8x-48)=-(x^2-2x-48)=-x^2+2x+48\) ✓. La parabole est ouverte vers le bas, de zéros \(8\) et \(-6\).`],
      S`−(x − 8)(x + 6)`,
      plane({ view: { xmin: -8, xmax: 10, ymin: -15, ymax: 55 }, curves: [{ f: (x) => -x * x + 2 * x + 48, color: "violet" }], points: [{ x: 8, y: 0, label: "(8, 0)", color: "amber" }, { x: -6, y: 0, label: "(−6, 0)", color: "amber" }], step: { x: 2, y: 10 } })],
    ["Quelles valeurs de b?", S`Trouve chaque entier \(b\) pour lequel \(x^2+bx+12\) se factorise sur les entiers.`,
      [S`<b>Paires de 12.</b> \((1,12),(2,6),(3,4)\) et leurs opposés.`,
        S`<b>Sommes.</b> \(13,\,8,\,7\) et \(-13,\,-8,\,-7\).`,
        S`<b>Réponse.</b> \(b\in\{\pm7,\,\pm8,\,\pm13\}\). Exemple : \(b=-8\) donne \((x-2)(x-6)\).`],
      S`b = ±7, ±8, ±13`],
  ], [
    q("hard", S`Factorise complètement : \(-x^2-x+30\).`, fexpr("-(x+6)*(x-5)"), "Mets −1 en évidence.", [S`\(-(x^2+x-30)=-(x+6)(x-5)\).`], S`\(-(x+6)(x-5)\)`),
    q("hard", S`Factorise complètement : \(5x^2-5x-100\).`, fexpr("5*(x-5)*(x+4)"), "PGFC 5.", [S`\(5(x^2-x-20)=5(x-5)(x+4)\).`], S`\(5(x-5)(x+4)\)`),
    q("hard", S`Combien d'entiers \(b\) rendent \(x^2+bx-18\) factorisable sur les entiers?`, num(6), "Paires de −18.", [S`\((1,-18),(-1,18),(2,-9),(-2,9),(3,-6),(-3,6)\) : sommes \(-17,17,-7,7,-3,3\).`], S`\(6\)`),
    q("hard", S`Factorise \(x^4-13x^2+36\) en un produit de deux facteurs en \(x^2\), comme un trinôme.`, fexpr("(x^2-4)*(x^2-9)"), "Pose u = x².", [S`\(u^2-13u+36=(u-4)(u-9)\).`], S`\((x^2-4)(x^2-9)\)`),
    q("hard", S`L'aire d'un rectangle est \(x^2+2x-35\) et un côté mesure \(x+7\). Entre l'autre côté lorsque \(x=10\).`, num(5), "Factorise l'aire.", [S`\((x+7)(x-5)\); en \(x=10\) : \(5\).`], S`\(5\)`),
  ]),

  wrapUp({
    qas: [
      ["Quels deux nombres est-ce que je cherche dans x² + bx + c?", "Deux entiers de produit c et de somme b."],
      ["Comment les signes aident-ils?", "c > 0 : mêmes signes (le signe de b). c < 0 : signes opposés, le plus grand a le signe de b."],
      ["Et si le coefficient dominant est 3?", "Si 3 divise chaque terme, mets-le d'abord en évidence; sinon, utilise la méthode de la leçon 2.4."],
      ["Comment savoir que le trinôme ne se factorise pas?", "Aucune paire de facteurs de c n'a pour somme b."],
      ["Que m'apprennent les facteurs sur le graphique?", "Chaque facteur x − r donne une abscisse à l'origine x = r."],
    ],
    summary: [
      "x² + bx + c = (x + r)(x + s) avec rs = c, r + s = b.",
      "Utilise la régularité des signes avant de chercher.",
      "Facteur commun d'abord, y compris −1.",
      "Facteurs ↔ abscisses à l'origine de la parabole.",
    ],
    next: "la leçon 2.4 factorise les trinômes ax² + bx + c avec a ≠ 1.",
  }),
];
