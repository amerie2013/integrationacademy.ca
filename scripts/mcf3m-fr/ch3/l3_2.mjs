// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/l3_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M 3.2 — Solving Quadratic Equations by Graphing: roots = x-intercepts, rearranging to = 0, two-graph
// method, 0/1/2 roots, estimating irrational roots, a context.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, roots, rootsT, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "3.2 Résoudre des équations du second degré graphiquement";

export const blocks = () => [
  intro({
    icon: "📈",
    title: "Résoudre des équations du second degré graphiquement",
    overview: S`Une <b>équation du second degré</b> comme \(x^2-2x-8=0\) pose la question : pour quel \(x\) l'expression est-elle égale à zéro? Sur le graphique de \(y=x^2-2x-8\), ce sont exactement les points où \(y=0\) — les points d'intersection avec l'axe des \(x\). Les <b>racines</b> de l'équation sont donc les <b>zéros</b> de la fonction. Un graphique montre d'un coup d'œil s'il y a deux racines réelles, une seule ou aucune, et il donne de bonnes estimations même lorsque les racines ne sont pas des nombres entiers.`,
    goals: [
      "expliquer pourquoi les racines de \\(ax^2+bx+c=0\\) sont les points d'intersection de \\(y=ax^2+bx+c\\) avec l'axe des \\(x\\);",
      "réécrire une équation sous la forme \\(ax^2+bx+c=0\\) avant de la représenter graphiquement;",
      "résoudre \\(f(x)=k\\) en trouvant où \\(y=f(x)\\) coupe la droite \\(y=k\\);",
      "décider à partir d'un graphique si une équation a deux racines réelles, une seule ou aucune;",
      "estimer des racines non entières à partir d'un graphique et les vérifier par substitution.",
    ],
    curriculum: "A1.5 (relier les facteurs utilisés pour résoudre une équation du second degré aux abscisses à l'origine du graphique de la relation correspondante), A1.7 (relier les racines réelles d'une équation du second degré aux abscisses à l'origine), A1.8 (le graphique comme stratégie pour déterminer des racines réelles)",
    prior: [
      [S`Où \(y=(x-1)(x+3)\) coupe-t-elle l'axe des \(x\)?`, S`En \(x=1\) et \(x=-3\).`],
      [S`Réécris \(x^2=5x+6\) pour qu'un membre soit zéro.`, S`\(x^2-5x-6=0\).`],
      [S`Quel est le sommet de \(y=(x-2)^2+1\)?`, S`\((2,\,1)\).`],
    ],
    words: [
      ["Équation du second degré", "une équation qui peut s'écrire ax² + bx + c = 0, a ≠ 0", "\\(x^2-2x-8=0\\)"],
      ["Racine", "une solution de l'équation", "\\(x=4\\)"],
      ["Zéro", "une valeur de x pour laquelle une fonction est égale à 0", "zéro de \\(y=x^2-2x-8\\)"],
      ["Abscisse à l'origine", "là où le graphique coupe l'axe des x", "\\((4,\\,0)\\)"],
      ["Racine double", "une racine comptée deux fois; le graphique touche l'axe", "\\((x-3)^2=0\\)"],
    ],
  }),

  section("📌 Les racines sont les abscisses à l'origine", S`
  <p>Pour résoudre \(ax^2+bx+c=0\) graphiquement : (1) trace \(y=ax^2+bx+c\); (2) lis les coordonnées \(x\) des points où le graphique coupe l'axe des \(x\); (3) vérifie chaque valeur dans l'équation.</p>
  ${table(["Graphique", "Nombre de racines réelles", "Exemple"], [
    ["coupe l'axe des x deux fois", "deux", "\\(x^2-2x-8=0\\): \\(x=-2,\\ 4\\)"],
    ["touche l'axe des x à son sommet", "une (racine double)", "\\(x^2-6x+9=0\\): \\(x=3\\)"],
    ["n'atteint pas l'axe des x", "aucun", "\\(x^2+2x+5=0\\)"],
  ])}
  ${plane({ view: { xmin: -4, xmax: 7, ymin: -10, ymax: 10 }, curves: [{ f: (x) => x * x - 2 * x - 8, color: "violet" }, { f: (x) => (x - 3) ** 2, color: "blue" }, { f: (x) => x * x + 2 * x + 5, color: "red" }], points: [{ x: -2, y: 0, label: "(−2, 0)", color: "violet" }, { x: 4, y: 0, label: "(4, 0)", color: "violet" }, { x: 3, y: 0, label: "(3, 0)", color: "blue" }], step: { x: 1, y: 2 } }, "Violet : deux racines. Bleu : une racine double. Rouge : aucune racine réelle.")}
  ${keyIdea(S`Mets toujours un membre à zéro d'abord. Pour résoudre \(x^2=2x+3\) graphiquement, trace \(y=x^2-2x-3\) et trouve ses zéros, ou trace \(y=x^2\) et \(y=2x+3\) et lis les coordonnées \(x\) de leurs points d'intersection. Les deux façons donnent \(x=-1\) et \(x=3\).`)}`),

  widget("parabolaFeatures", { init: [1, -2, -8] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Lis les abscisses à l'origine, pas l'ordonnée à l'origine.",
    "Les graphiques donnent des estimations : substitue toujours pour vérifier, et dis « environ » pour les décimales.",
    "Réécris l'équation avant de tracer : les zéros de y = x² − 4 ne résolvent pas x² − 4 = 5.",
    "Lorsqu'on utilise deux graphiques, les racines sont les coordonnées x des points d'intersection.",
    "Une parabole qui touche l'axe donne quand même une racine réelle (une racine double).",
  ])}`),

  examples([
    ["Lire les racines", S`Résous \(x^2+x-12=0\) à l'aide du graphique de \(y=x^2+x-12\), et vérifie en factorisant.`,
      [S`<b>Lien.</b> Les racines sont les valeurs de \(x\) telles que \(y=0\) : les points d'intersection avec l'axe des \(x\).`,
        S`<b>Lire le graphique.</b> La parabole coupe l'axe des \(x\) en \(x=-4\) et \(x=3\).`,
        S`<b>Vérifier par substitution.</b> \((-4)^2-4-12=0\) ✓ et \(9+3-12=0\) ✓`,
        S`<b>Vérifier en factorisant.</b> \(x^2+x-12=(x+4)(x-3)\) : zéros \(-4\) et \(3\) ✓`,
        S`<b>Conclusion.</b> Les facteurs et les points d'intersection donnent les mêmes renseignements.`],
      S`\(x=-4\) ou \(x=3\)`,
      plane({ view: { xmin: -6, xmax: 5, ymin: -14, ymax: 10 }, curves: [{ f: (x) => x * x + x - 12, color: "violet" }], points: [{ x: -4, y: 0, label: "(−4, 0)", color: "amber" }, { x: 3, y: 0, label: "(3, 0)", color: "amber" }], step: { x: 1, y: 2 } })],

    ["Réécrire d'abord", S`Résous \(x^2-6=x\) graphiquement.`,
      [S`<b>Mettre un membre à zéro.</b> Soustrais \(x\) : \(x^2-x-6=0\).`,
        S`<b>Graphique.</b> \(y=x^2-x-6\) coupe l'axe en \(x=-2\) et \(x=3\).`,
        S`<b>Deuxième méthode.</b> Trace \(y=x^2-6\) et \(y=x\); elles se coupent en \((-2,\,-2)\) et \((3,\,3)\). Les coordonnées \(x\) sont les mêmes racines.`,
        S`<b>Vérification.</b> \(x=3\) : \(9-6=3\) ✓. \(x=-2\) : \(4-6=-2\) ✓`],
      S`\(x=-2\) ou \(x=3\)`,
      plane({ view: { xmin: -4, xmax: 5, ymin: -7, ymax: 8 }, curves: [{ f: (x) => x * x - 6, color: "violet" }], lines: [{ m: 1, b: 0, color: "blue" }], points: [{ x: -2, y: -2, label: "(−2, −2)", color: "amber" }, { x: 3, y: 3, label: "(3, 3)", color: "amber" }], step: { x: 1, y: 1 } })],

    ["Une racine ou aucune", S`À l'aide de graphiques, trouve le nombre de racines réelles de (a) \(x^2+8x+16=0\) et de (b) \(-x^2+4x-7=0\).`,
      [S`<b>(a)</b> Le sommet \((-4,\,0)\) de \(y=x^2+8x+16=(x+4)^2\) est sur l'axe : elle le touche une fois. Une racine (double), \(x=-4\).`,
        S`<b>(b)</b> \(y=-x^2+4x-7=-(x-2)^2-3\) a pour sommet \((2,\,-3)\) et est ouverte vers le bas, donc elle reste sous l'axe. Aucune racine réelle.`,
        S`<b>Vérification (a).</b> \(16-32+16=0\) ✓`,
        S`<b>Vérification (b).</b> La plus grande valeur de \(y\) est \(-3<0\), donc elle n'est jamais égale à \(0\) ✓`],
      S`(a) une racine, x = −4; (b) aucune racine réelle`,
      plane({ view: { xmin: -8, xmax: 5, ymin: -9, ymax: 8 }, curves: [{ f: (x) => (x + 4) ** 2, color: "violet" }, { f: (x) => -((x - 2) ** 2) - 3, color: "red" }], points: [{ x: -4, y: 0, label: "(−4, 0)", color: "amber" }, { x: 2, y: -3, label: "(2, −3)", color: "red" }], step: { x: 1, y: 1 } })],

    ["Estimer des racines irrationnelles", S`Estime les racines de \(x^2-4x+1=0\) à une décimale près à partir du graphique, puis vérifie.`,
      [S`<b>Graphique.</b> \(y=x^2-4x+1\) a pour sommet \((2,\,-3)\) et coupe l'axe entre \(0\) et \(1\), ainsi qu'entre \(3\) et \(4\).`,
        S`<b>Préciser à l'aide d'une table.</b> \(y(0.2)=0.04-0.8+1=0.24\), \(y(0.3)=0.09-1.2+1=-0.11\) : la racine est environ \(0.27\), donc \(x\approx0.3\).`,
        S`<b>Symétrie.</b> L'axe est \(x=2\), donc l'autre racine est \(2+(2-0.27)\approx3.73\), soit \(x\approx3.7\).`,
        S`<b>Vérification.</b> \(y(3.7)=13.69-14.8+1=-0.11\) et \(y(3.8)=14.44-15.2+1=0.24\) : la racine se trouve entre les deux, près de \(3.7\) ✓`],
      S`\(x\approx0.3\) et \(x\approx3.7\)`,
      plane({ view: { xmin: -1, xmax: 5, ymin: -4, ymax: 6 }, curves: [{ f: (x) => x * x - 4 * x + 1, color: "violet" }], points: [{ x: 2 - Math.sqrt(3), y: 0, label: "(0.27, 0)", color: "amber" }, { x: 2 + Math.sqrt(3), y: 0, label: "(3.73, 0)", color: "amber" }, { x: 2, y: -3, label: "(2, −3)", color: "blue" }], step: { x: 1, y: 1 } })],

    ["Quand la balle est-elle à plus de 15 m?", S`La hauteur d'une balle est \(h(t)=-5t^2+20t\) m. À l'aide d'un graphique, trouve quand la balle est exactement à \(15\) m de hauteur, et quand elle est à plus de \(15\) m.`,
      [S`<b>Équation.</b> \(-5t^2+20t=15\). Trace \(y=h(t)\) et la droite \(y=15\).`,
        S`<b>Points d'intersection.</b> Elles se coupent en \(t=1\) et \(t=3\).`,
        S`<b>Vérifier algébriquement.</b> \(-5t^2+20t-15=0\Rightarrow t^2-4t+3=0\Rightarrow(t-1)(t-3)=0\) ✓`,
        S`<b>Au-dessus de 15 m.</b> La parabole est au-dessus de la droite entre les points d'intersection : \(1<t<3\), soit une durée de \(2\) s.`,
        S`<b>Vérifier un temps.</b> \(h(2)=-20+40=20>15\) ✓`],
      S`exactement 15 m à t = 1 s et t = 3 s; plus de 15 m pour 1 < t < 3`,
      plane({ view: { xmin: -0.3, xmax: 4.5, ymin: -2, ymax: 24 }, curves: [{ f: (t) => -5 * t * t + 20 * t, a: 0, b: 4, color: "violet" }], lines: [{ m: 0, b: 15, color: "green", dash: true }], points: [{ x: 1, y: 15, label: "(1, 15)", color: "amber" }, { x: 3, y: 15, label: "(3, 15)", color: "amber" }, { x: 2, y: 20, label: "(2, 20)", color: "blue" }], step: { x: 0.5, y: 2 }, xlabel: "t (s)", ylabel: "h (m)" })],
  ]),

  practice([
    q("lire", S`Le graphique de \(y=x^2-3x-10\) coupe l'axe des \(x\) en deux points. Entre les deux racines de \(x^2-3x-10=0\).`, roots(5, -2), "Vérifie en factorisant.", [S`\((x-5)(x+2)=0\).`], S`\(x=5,\ -2\)`),
    q("compter", S`Combien de racines réelles \(x^2+6x+10=0\) a-t-elle?`, num(0), "Forme canonique (x + 3)² + 1.", [S`Minimum \(1>0\) : ne coupe pas l'axe des \(x\).`], S`\(0\)`),
    q("compter", S`Combien de racines réelles \(4x^2-12x+9=0\) a-t-elle?`, num(1), "(2x − 3)².", [S`Le sommet \((1.5,\,0)\) est sur l'axe.`], S`\(1\)`),
    q("réécrire", S`Résous \(x^2=3x+4\) en traçant \(y=x^2\) et \(y=3x+4\). Entre les deux racines.`, roots(4, -1), "x² − 3x − 4 = 0.", [S`\((x-4)(x+1)=0\).`], S`\(x=4,\ -1\)`),
    q("estimer", S`Estime la racine positive de \(x^2-7=0\) à une décimale près.`, num(2.6, 0.06), "√7.", [S`\(2.6^2=6.76\), \(2.7^2=7.29\) : environ \(2.65\).`], S`\(\approx2.6\)`),
  ]),

  ...hard([
    ["Combien de points d'intersection?", S`Pour quelles valeurs de \(k\) l'équation \(x^2-4x+k=0\) a-t-elle deux racines réelles, une seule ou aucune? Utilise le graphique de \(y=x^2-4x\).`,
      [S`<b>Réécrire.</b> \(x^2-4x=-k\) : les racines sont là où \(y=x^2-4x\) coupe la droite \(y=-k\).`,
        S`<b>Sommet.</b> \(y=x^2-4x=(x-2)^2-4\) : point le plus bas \((2,\,-4)\).`,
        S`<b>Compter.</b> Deux racines si \(-k>-4\), c'est-à-dire \(k<4\); une racine si \(k=4\); aucune si \(k>4\).`,
        S`<b>Vérification.</b> \(k=4\) : \(x^2-4x+4=(x-2)^2\), une racine double ✓`],
      S`deux racines pour k < 4, une pour k = 4, aucune pour k > 4`,
      plane({ view: { xmin: -2, xmax: 6, ymin: -6, ymax: 6 }, curves: [{ f: (x) => x * x - 4 * x, color: "violet" }], lines: [{ m: 0, b: -4, color: "blue", dash: true }, { m: 0, b: -2, color: "green", dash: true }, { m: 0, b: -5, color: "red", dash: true }], points: [{ x: 2, y: -4, label: "(2, −4)", color: "amber" }], step: { x: 1, y: 1 } })],
    ["Un intervalle de temps", S`La hauteur d'une plongeuse est \(H(t)=-5t^2+10t+15\) m. Quand la plongeuse est-elle plus bas que le tremplin de \(10\) m, mais encore au-dessus de l'eau?`,
      [S`<b>Hauteur du tremplin.</b> \(H=10\Rightarrow-5t^2+10t+5=0\Rightarrow t^2-2t-1=0\); d'après le graphique, \(t\approx2.41\) (la racine \(-0.41\) est avant le saut).`,
        S`<b>Eau.</b> \(H=0\Rightarrow t^2-2t-3=0\Rightarrow(t-3)(t+1)=0\Rightarrow t=3\).`,
        S`<b>Intervalle.</b> Entre environ \(2.41\) s et \(3\) s.`,
        S`<b>Vérification.</b> \(H(2.41)=-29.04+24.1+15\approx10.06\approx10\) ✓`],
      S`environ 2.41 s < t < 3 s`],
  ], [
    q("hard", S`Pour combien de valeurs entières de \(k\) entre \(0\) et \(10\) (inclusivement) l'équation \(x^2-6x+k=0\) a-t-elle deux racines réelles?`, num(9), "y = x² − 6x a pour minimum −9; il faut −k > −9.", [S`Deux racines lorsque \(k<9\) : \(k=0,1,\dots,8\).`], S`\(9\)`),
    q("hard", S`Les graphiques de \(y=x^2\) et \(y=x+6\) se coupent en deux points. Entre les deux coordonnées \(x\).`, roots(3, -2), "x² − x − 6 = 0.", [S`\((x-3)(x+2)=0\).`], S`\(3,\ -2\)`),
    q("hard", S`Estime la plus grande racine de \(x^2-2x-4=0\) à une décimale près.`, num(3.2, 0.06), "Sommet (1, −5); essaie 3.2 et 3.3.", [S`\(y(3.2)=-0.16\), \(y(3.3)=0.29\) : environ \(3.24\).`], S`\(\approx3.2\)`),
    q("hard", S`\(h(t)=-5t^2+30t\). Pendant combien de secondes l'objet est-il à plus de \(25\) m?`, num(4), "Résous −5t² + 30t = 25.", [S`\(t^2-6t+5=0\Rightarrow t=1,\ 5\).`, S`\(5-1=4\) s.`], S`\(4\)`),
    q("hard", S`La parabole \(y=a(x-2)^2-8\) coupe l'axe des \(x\) en \(x=0\). Entre la coordonnée \(x\) de son autre point d'intersection.`, num(4), "Symétrique par rapport à x = 2.", [S`Les racines sont symétriques par rapport à l'axe \(x=2\) : \(0\) et \(4\).`], S`\(4\)`),
  ]),

  wrapUp({
    qas: [
      ["Pourquoi les racines sont-elles les abscisses à l'origine?", "Dans les deux cas, ce sont les valeurs de x pour lesquelles ax² + bx + c est égal à 0."],
      ["Que dois-je faire avant de représenter une équation graphiquement?", "La réécrire pour qu'un membre soit 0, ou tracer les deux membres et trouver les points d'intersection."],
      ["Comment un graphique montre-t-il qu'il n'y a aucune racine réelle?", "La parabole n'atteint pas l'axe des x."],
      ["À quoi ressemble une racine double?", "Le sommet touche l'axe des x."],
      ["Les racines graphiques sont-elles exactes?", "Seulement si elles tombent sur le quadrillage; sinon, estime et vérifie par substitution."],
    ],
    summary: [
      "Racines de ax² + bx + c = 0 = zéros de y = ax² + bx + c.",
      "Deux racines réelles, une seule ou aucune : couper, toucher ou manquer l'axe.",
      "f(x) = k : intersection de y = f(x) et de y = k.",
      "Vérifie chaque racine graphique par substitution.",
    ],
    next: "la leçon 3.3 résout des équations du second degré de façon exacte en factorisant.",
  }),
];
