// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/l2_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M 2.4 — Factoring Complex Trinomials ax² + bx + c (a ≠ 1): decomposition (product ac, sum b) with grouping,
// GCF first, negative leading coefficient, x-intercepts, context.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, fexpr, hard, plane, fig } from "../lib.mjs";
import { areaBox } from "../figs.mjs";
const S = String.raw;

export const TITLE = "2.4 Factoriser des trinômes complexes";

export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Factoriser des trinômes complexes",
    overview: S`Lorsque le coefficient dominant \(a\) n'est pas \(1\) (et n'est pas un facteur commun), comme dans \(3x^2+13x-10\), la recherche produit–somme change un peu : cherche deux nombres dont le produit est \(a\times c\) et la somme est \(b\). Utilise-les pour séparer le terme du milieu en deux morceaux, puis factorise par groupement. Cette méthode de <b>décomposition</b> fonctionne toujours lorsque le trinôme se factorise, et elle explique pourquoi : les quatre morceaux sont exactement les quatre cases du modèle d'aire.`,
    goals: [
      "expliquer pourquoi la décomposition utilise le produit \\(ac\\) et la somme \\(b\\);",
      "factoriser \\(ax^2+bx+c\\) en décomposant le terme du milieu et en groupant;",
      "mettre un facteur commun (même négatif) en évidence avant de décomposer;",
      "vérifier une factorisation en développant et à l'aide des zéros du graphique;",
      "appliquer la factorisation à un contexte d'aire ou de projectile.",
    ],
    curriculum: "A1.3 (factoriser des expressions du second degré, y compris celles où a ≠ 1, p. ex. 3x² + 13x − 10, en choisissant et en appliquant une stratégie appropriée)",
    prior: [
      [S`Factorise par groupement : \(2x^2+6x+5x+15\).`, S`\(2x(x+3)+5(x+3)=(x+3)(2x+5)\).`],
      [S`Quels deux nombres ont pour produit \(-30\) et pour somme \(13\)?`, S`\(15\) et \(-2\).`],
      [S`Développe \((3x-2)(x+5)\).`, S`\(3x^2+13x-10\).`],
    ],
    words: [
      ["Trinôme complexe", "un trinôme de coefficient dominant a ≠ 1", "\\(6x^2+x-2\\)"],
      ["Produit ac", "coefficient dominant × constante", "\\(6\\times(-2)=-12\\)"],
      ["Décomposition", "séparer bx en deux termes à l'aide de la paire", "\\(x=4x-3x\\)"],
      ["Groupement", "factoriser chaque paire, puis la parenthèse commune", "\\(2x(3x+2)-1(3x+2)\\)"],
      ["Complètement factorisée", "aucun facteur commun ne reste dans une parenthèse", "\\(2(2x+1)(x-3)\\)"],
    ],
  }),

  section("📌 Pourquoi le produit est ac", S`
  <p>Développe \((px+r)(qx+s)=pqx^2+(ps+qr)x+rs\). Les deux morceaux du milieu \(ps\) et \(qr\) ont pour somme \(b\), et leur produit est \(ps\cdot qr=(pq)(rs)=a\cdot c\). Le terme du milieu se sépare donc toujours en deux nombres de <b>produit \(ac\)</b> et de <b>somme \(b\)</b>.</p>
  ${table(["Étape", "Pour \\(6x^2+x-2\\)"], [
    ["1. Facteur commun?", "aucun (6, 1 et −2 n'ont rien en commun)"],
    ["2. Produit ac et somme b", "\\(ac=6(-2)=-12\\), \\(b=1\\)"],
    ["3. Trouver la paire", "\\(4\\) et \\(-3\\) : \\(4(-3)=-12\\), \\(4-3=1\\)"],
    ["4. Séparer le terme du milieu", "\\(6x^2+4x-3x-2\\)"],
    ["5. Grouper", "\\(2x(3x+2)-1(3x+2)=(3x+2)(2x-1)\\)"],
  ])}
  ${fig(areaBox(["3x", "+2"], ["2x", "−1"], [["6x²", "4x"], ["−3x", "−2"]], "6x² + x − 2 = (2x − 1)(3x + 2)"), "Les morceaux 4x et −3x sont les deux cases du milieu du modèle d'aire.")}
  ${keyIdea(S`Vérifie chaque factorisation en développant. Il est aussi utile de vérifier les zéros : \((2x-1)(3x+2)=0\) en \(x=\tfrac12\) et \(x=-\tfrac23\); substituer l'un ou l'autre dans \(6x^2+x-2\) doit donner \(0\).`)}`),

  widget("decompositionLab", { init: [6, 1, -2] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Utilise le produit a·c, pas seulement c : pour 3x² + 10x + 8, cherche le produit 24, pas 8.",
    "Après le groupement, les deux parenthèses doivent être identiques; si elles diffèrent seulement par le signe, mets un facteur négatif en évidence dans la deuxième paire.",
    "Mets d'abord tout facteur commun en évidence, sinon les parenthèses en contiendront encore un : 4x² + 10x + 4 = 2(2x + 1)(x + 2).",
    "Divise avec soin lorsque tu groupes : 6x² − 9x = 3x(2x − 3), et non 3x(2x − 9).",
    "(2x − 1)(3x + 2) ≠ (2x + 2)(3x − 1); écris les facteurs à partir des parenthèses, pas à partir de la paire.",
  ])}`),

  examples([
    ["La décomposition, étape par étape", S`Factorise \(3x^2+13x-10\).`,
      [S`<b>Facteur commun?</b> \(3,\,13,\,-10\) n'en ont aucun.`,
        S`<b>Cibles.</b> Produit \(ac=3(-10)=-30\); somme \(b=13\). Signes opposés, le plus grand positif : \(15\) et \(-2\) (\(15-2=13\)).`,
        S`<b>Séparer le terme du milieu.</b> \(3x^2+15x-2x-10\).`,
        S`<b>Grouper.</b> \(3x(x+5)-2(x+5)=(x+5)(3x-2)\).`,
        S`<b>Vérification.</b> \((x+5)(3x-2)=3x^2-2x+15x-10=3x^2+13x-10\) ✓. Les zéros \(x=-5\) et \(x=\tfrac23\) correspondent au graphique ✓`],
      S`\((x+5)(3x-2)\)`,
      plane({ view: { xmin: -7, xmax: 2, ymin: -26, ymax: 10 }, curves: [{ f: (x) => 3 * x * x + 13 * x - 10, color: "violet" }], points: [{ x: -5, y: 0, label: "(−5, 0)", color: "amber" }, { x: 2 / 3, y: 0, label: "(0.67, 0)", color: "amber" }], step: { x: 1, y: 4 } })],

    ["Deux morceaux négatifs", S`Factorise \(4x^2-17x+15\).`,
      [S`<b>Cibles.</b> \(ac=60\), \(b=-17\) : deux nombres négatifs. Paires de \(60\) : \(-3,-20\) (somme \(-23\)), \(-4,-15\) (\(-19\)), \(-5,-12\) (\(-17\)) ✓`,
        S`<b>Séparer.</b> \(4x^2-5x-12x+15\).`,
        S`<b>Grouper.</b> \(x(4x-5)-3(4x-5)\). Mettre \(-3\) (et non \(3\)) en évidence rend les parenthèses identiques.`,
        S`<b>Factoriser.</b> \((4x-5)(x-3)\).`,
        S`<b>Vérification.</b> \(4x^2-12x-5x+15\) ✓. Zéros \(1.25\) et \(3\) ✓`],
      S`\((4x-5)(x-3)\)`,
      fig(areaBox(["x", "−3"], ["4x", "−5"], [["4x²", "−12x"], ["−5x", "+15"]], "4x² − 17x + 15"), "Les deux cases du milieu, −12x et −5x, donnent −17x.")],

    ["Facteur commun d'abord", S`Factorise complètement : \(12x^2+2x-4\).`,
      [S`<b>PGFC.</b> \(2\) : \(12x^2+2x-4=2(6x^2+x-2)\).`,
        S`<b>Trinôme.</b> \(ac=-12\), \(b=1\) : \(4\) et \(-3\).`,
        S`<b>Séparer et grouper.</b> \(6x^2+4x-3x-2=2x(3x+2)-1(3x+2)=(3x+2)(2x-1)\).`,
        S`<b>Complètement factorisée.</b> \(2(3x+2)(2x-1)\).`,
        S`<b>Vérifier en \(x=1\).</b> \(12+2-4=10\) et \(2(5)(1)=10\) ✓`],
      S`\(2(3x+2)(2x-1)\)`,
      plane({ view: { xmin: -2, xmax: 1.5, ymin: -6, ymax: 12 }, curves: [{ f: (x) => 12 * x * x + 2 * x - 4, color: "violet" }], points: [{ x: 0.5, y: 0, label: "(0.5, 0)", color: "amber" }, { x: -2 / 3, y: 0, label: "(−0.67, 0)", color: "amber" }, { x: 1, y: 10, label: "(1, 10)", color: "blue" }], step: { x: 0.5, y: 2 } })],

    ["Coefficient dominant négatif", S`Factorise complètement : \(-2x^2+7x+15\).`,
      [S`<b>Mettre \(-1\) en évidence.</b> \(-(2x^2-7x-15)\).`,
        S`<b>Cibles.</b> \(ac=-30\), \(b=-7\) : \(-10\) et \(3\).`,
        S`<b>Séparer et grouper.</b> \(2x^2-10x+3x-15=2x(x-5)+3(x-5)=(x-5)(2x+3)\).`,
        S`<b>Résultat.</b> \(-(x-5)(2x+3)\).`,
        S`<b>Vérification.</b> \(-(2x^2+3x-10x-15)=-2x^2+7x+15\) ✓. La parabole est ouverte vers le bas, de zéros \(5\) et \(-1.5\).`],
      S`\(-(x-5)(2x+3)\)`,
      plane({ view: { xmin: -3, xmax: 7, ymin: -10, ymax: 25 }, curves: [{ f: (x) => -2 * x * x + 7 * x + 15, color: "violet" }], points: [{ x: 5, y: 0, label: "(5, 0)", color: "amber" }, { x: -1.5, y: 0, label: "(−1.5, 0)", color: "amber" }], step: { x: 1, y: 5 } })],

    ["Un modèle de plongeon", S`La hauteur d'une plongeuse au-dessus de l'eau est \(h(t)=-5t^2+5t+10\) m. Factorise complètement et trouve quand la plongeuse entre dans l'eau.`,
      [S`<b>PGFC.</b> \(-5\) : \(h(t)=-5(t^2-t-2)\).`,
        S`<b>Trinôme.</b> Produit \(-2\), somme \(-1\) : \(-2\) et \(1\). Donc \(t^2-t-2=(t-2)(t+1)\).`,
        S`<b>Forme factorisée.</b> \(h(t)=-5(t-2)(t+1)\).`,
        S`<b>Zéros.</b> \(t=2\) ou \(t=-1\). Le temps ne peut pas être négatif, donc la plongeuse entre dans l'eau à \(t=2\) s.`,
        S`<b>Vérification.</b> \(h(2)=-20+10+10=0\) ✓; \(h(0)=10\) : le tremplin est à \(10\) m de hauteur.`],
      S`\(-5(t-2)(t+1)\); entre dans l'eau à 2 s`,
      plane({ view: { xmin: -0.3, xmax: 2.5, ymin: -1, ymax: 13 }, curves: [{ f: (t) => -5 * t * t + 5 * t + 10, a: 0, b: 2, color: "violet" }], points: [{ x: 0, y: 10, label: "(0, 10)", color: "blue" }, { x: 2, y: 0, label: "(2, 0)", color: "amber" }], step: { x: 0.5, y: 1 }, xlabel: "t (s)", ylabel: "h (m)" })],
  ]),

  practice([
    q("décomposition", S`Factorise \(2x^2+11x+12\).`, fexpr("(2*x+3)*(x+4)"), "ac = 24, b = 11 : 3 et 8.", [S`\(2x^2+3x+8x+12=x(2x+3)+4(2x+3)\).`], S`\((2x+3)(x+4)\)`),
    q("décomposition", S`Factorise \(3x^2-7x+2\).`, fexpr("(3*x-1)*(x-2)"), "ac = 6, b = −7.", [S`\(-1,-6\): \(3x^2-x-6x+2=x(3x-1)-2(3x-1)\).`], S`\((3x-1)(x-2)\)`),
    q("décomposition", S`Factorise \(5x^2+3x-2\).`, fexpr("(5*x-2)*(x+1)"), "ac = −10, b = 3.", [S`\(5,-2\): \(5x^2+5x-2x-2=5x(x+1)-2(x+1)\).`], S`\((5x-2)(x+1)\)`),
    q("PGFC", S`Factorise complètement : \(6x^2-15x-9\).`, fexpr("3*(2*x+1)*(x-3)"), "PGFC 3 d'abord.", [S`\(3(2x^2-5x-3)=3(2x+1)(x-3)\).`], S`\(3(2x+1)(x-3)\)`),
    q("paire", S`Pour factoriser \(4x^2+4x-15\) par décomposition, quelle paire sépare le terme du milieu?`, choice(["10 et −6", "15 et −1", "5 et −3", "12 et −8"], 0), "Produit −60, somme 4.", [S`\(10(-6)=-60\), \(10-6=4\).`], S`\(10\) et \(-6\)`),
  ]),

  ...hard([
    ["Grands coefficients", S`Factorise \(12x^2-7x-12\).`,
      [S`<b>Cibles.</b> \(ac=-144\), \(b=-7\) : \(-16\) et \(9\).`,
        S`<b>Séparer.</b> \(12x^2-16x+9x-12=4x(3x-4)+3(3x-4)=(3x-4)(4x+3)\).`,
        S`<b>Vérification.</b> \(12x^2+9x-16x-12\) ✓`],
      S`(3x − 4)(4x + 3)`,
      fig(areaBox(["4x", "+3"], ["3x", "−4"], [["12x²", "9x"], ["−16x", "−12"]], "12x² − 7x − 12"), "")],
    ["Trouver le coefficient manquant", S`Pour quels entiers positifs \(b\) est-ce que \(2x^2+bx+6\) se factorise sur les entiers?`,
      [S`<b>Produit.</b> \(ac=12\). Paires positives : \((1,12),(2,6),(3,4)\).`,
        S`<b>Sommes.</b> \(13,\,8,\,7\).`,
        S`<b>Réponse.</b> \(b=7,\,8,\,13\); p. ex. \(b=7\) : \((2x+3)(x+2)\).`],
      S`b = 7, 8 ou 13`],
  ], [
    q("hard", S`Factorise \(6x^2-x-15\).`, fexpr("(2*x+3)*(3*x-5)"), "ac = −90, b = −1 : −10 et 9.", [S`\(6x^2-10x+9x-15=2x(3x-5)+3(3x-5)\).`], S`\((2x+3)(3x-5)\)`),
    q("hard", S`Factorise complètement : \(-6x^2-x+2\).`, fexpr("-(3*x+2)*(2*x-1)"), "Mets −1 en évidence.", [S`\(-(6x^2+x-2)=-(3x+2)(2x-1)\).`], S`\(-(3x+2)(2x-1)\)`),
    q("hard", S`Factorise complètement : \(8x^2+20x+8\).`, fexpr("4*(2*x+1)*(x+2)"), "PGFC 4.", [S`\(4(2x^2+5x+2)=4(2x+1)(x+2)\).`], S`\(4(2x+1)(x+2)\)`),
    q("hard", S`Entre le zéro positif de \(10x^2-x-3\).`, num(0.6, 1e-9), "Factorise d'abord.", [S`\(ac=-30\) : \(-6\) et \(5\) : \((5x-3)(2x+1)\).`, S`Zéro positif \(x=\tfrac35=0.6\).`], S`\(0.6\)`),
    q("hard", S`Combien d'entiers positifs \(b\) rendent \(3x^2+bx+4\) factorisable sur les entiers?`, num(3), "ac = 12.", [S`Sommes des paires positives de \(12\) : \(13,\,8,\,7\).`], S`\(3\)`),
  ]),

  wrapUp({
    qas: [
      ["Pourquoi utiliser le produit ac plutôt que c?", "Parce que les morceaux du milieu ps et qr ont pour produit (pq)(rs) = ac."],
      ["Que faire après avoir séparé le terme du milieu?", "Groupe les quatre termes deux par deux et mets la parenthèse commune en évidence."],
      ["Et si les parenthèses ne sont pas identiques?", "Vérifie les signes : mets un facteur négatif en évidence dans la deuxième paire."],
      ["Dois-je d'abord chercher un PGFC?", "Toujours : les nombres restent petits et la réponse est complètement factorisée."],
      ["Comment vérifier?", "Développe, ou substitue le zéro d'un facteur dans le trinôme."],
    ],
    summary: [
      "ax² + bx + c : trouve m, n tels que mn = ac et m + n = b.",
      "Sépare bx = mx + nx, puis groupe.",
      "Mets d'abord un PGFC (ou −1) en évidence.",
      "Vérifie en développant et à l'aide des zéros.",
    ],
    next: "la leçon 2.5 utilise des modèles particuliers : différences de carrés et trinômes carrés parfaits.",
  }),
];
