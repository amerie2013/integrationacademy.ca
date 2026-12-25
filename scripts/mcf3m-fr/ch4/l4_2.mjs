// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/l4_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M 4.2 — Completing the Square: a = 1, a ≠ 1 (factor a from the x-terms), rational a, sketching from
// standard form with key features, and a max/min context.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, expr, hard, plane, fig } from "../lib.mjs";
import { areaBox } from "../figs.mjs";
const S = String.raw;

export const TITLE = "4.2 Compléter le carré";

export const blocks = () => [
  intro({
    icon: "🟩",
    title: "Compléter le carré",
    overview: S`<b>Compléter le carré</b> réécrit \(y=ax^2+bx+c\) sous la forme canonique \(y=a(x-h)^2+k\) en construisant un carré parfait à l'intérieur de l'expression. Le fait clé : \(x^2+bx\) devient un carré parfait lorsqu'on additionne \(\left(\frac b2\right)^2\) : \(x^2+6x+9=(x+3)^2\). Pour garder l'expression égale, il faut aussi soustraire ce qu'on additionne. Sous forme canonique, on voit d'un coup d'œil le sommet, l'axe, le maximum ou le minimum et l'image; on peut donc esquisser toute parabole à partir de sa forme générale.`,
    goals: [
      "expliquer pourquoi additionner \\(\\left(\\frac b2\\right)^2\\) fait de \\(x^2+bx\\) un carré parfait;",
      "compléter le carré lorsque \\(a=1\\);",
      "compléter le carré lorsque \\(a\\ne1\\), y compris avec des valeurs rationnelles simples comme \\(\\tfrac12\\) et \\(0.75\\);",
      "esquisser une parabole à partir de la forme générale et donner ses caractéristiques clés;",
      "trouver une valeur maximale ou minimale en contexte.",
    ],
    curriculum: "A2.8 (exprimer une fonction du second degré sous forme canonique à partir de la forme générale en complétant le carré, y compris les cas où b/a est un nombre rationnel simple), A2.11 (esquisser une fonction du second degré donnée sous forme générale en complétant le carré et déterminer ses caractéristiques clés)",
    prior: [
      [S`Factorise \(x^2+10x+25\).`, S`\((x+5)^2\).`],
      [S`Combien vaut \(\left(\frac{-8}2\right)^2\)?`, S`\(16\).`],
      [S`Sommet de \(y=-(x-1)^2+6\)?`, S`\((1,\,6)\), un maximum.`],
    ],
    words: [
      ["Trinôme carré parfait", "\\(x^2+bx+\\left(\\frac b2\\right)^2=\\left(x+\\frac b2\\right)^2\\)", "\\(x^2-8x+16=(x-4)^2\\)"],
      ["Compléter le carré", "additionner et soustraire \\(\\left(\\frac b2\\right)^2\\)", "\\(x^2+6x=(x+3)^2-9\\)"],
      ["Principe du zéro", "additionner \\(+n-n\\) ne change pas la valeur", "\\(+9-9\\)"],
      ["Valeur maximale / minimale", "le k du sommet", "\\(y\\le6\\)"],
      ["Valeur optimale", "la meilleure valeur (la plus grande ou la plus petite) dans un contexte", "la plus grande aire"],
    ],
  }),

  section("📌 Pourquoi on dit « compléter le carré »", S`
  <p>Imagine \(x^2+6x\) comme un carré de \(x\) sur \(x\) et une bande de \(6x\) séparée en deux bandes de \(3x\) placées sur deux côtés. Il manque un petit coin de \(3\times3\); en l'ajoutant (\(+9\)), on complète un carré de côté \(x+3\).</p>
  ${fig(areaBox(["x", "+3"], ["x", "+3"], [["x²", "3x"], ["3x", "9 (ajouté)"]], "x² + 6x + 9 = (x + 3)²"), "Le coin manquant est (b/2)² = 9.")}
  ${table(["Étape (a = 1)", "\\(y=x^2-10x+18\\)"], [
    ["1. Prendre la moitié de b et l'élever au carré", "\\(\\left(\\frac{-10}2\\right)^2=25\\)"],
    ["2. L'additionner et la soustraire", "\\(y=x^2-10x+25-25+18\\)"],
    ["3. Écrire le carré parfait", "\\(y=(x-5)^2-7\\)"],
  ])}
  ${keyIdea(S`Si \(a\ne1\), mets d'abord \(a\) en évidence seulement dans les termes en \(x^2\) et en \(x\) : \(y=a\left(x^2+\frac bax\right)+c\). Complète le carré à l'intérieur de la parenthèse, puis multiplie le nombre soustrait par \(a\) lorsque tu le sors.`)}`),

  widget("completeSquare", { init: [1, -10, 18] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Prends d'abord la moitié de b, PUIS élève au carré : pour x² − 10x, additionne 25, pas 100.",
    "Garde le signe : x² − 10x + 25 = (x − 5)², et non (x + 5)².",
    "Avec a ≠ 1, il faut multiplier le nombre soustrait par a lorsqu'il sort de la parenthèse.",
    "Ne mets pas a en évidence dans la constante c.",
    "Vérifie en développant ta forme canonique pour retrouver la forme générale.",
  ])}`),

  examples([
    ["a = 1", S`Écris \(y=x^2+8x+5\) sous forme canonique et donne le sommet et l'image.`,
      [S`<b>La moitié de \(b\), au carré.</b> \(\left(\frac82\right)^2=16\).`,
        S`<b>Additionner et soustraire 16.</b> \(y=x^2+8x+16-16+5\).`,
        S`<b>Carré parfait.</b> \(y=(x+4)^2-11\).`,
        S`<b>Caractéristiques.</b> Sommet \((-4,\,-11)\); ouverte vers le haut; image \(y\ge-11\).`,
        S`<b>Vérification.</b> \((x+4)^2-11=x^2+8x+16-11=x^2+8x+5\) ✓`],
      S`\(y=(x+4)^2-11\); sommet (−4, −11); image y ≥ −11`,
      plane({ view: { xmin: -9, xmax: 2, ymin: -12, ymax: 8 }, curves: [{ f: (x) => x * x + 8 * x + 5, color: "violet" }], points: [{ x: -4, y: -11, label: "(−4, −11)", color: "amber" }, { x: 0, y: 5, label: "(0, 5)", color: "blue" }], step: { x: 1, y: 2 } })],

    ["a ≠ 1", S`Écris \(y=3x^2-12x+7\) sous forme canonique.`,
      [S`<b>Mettre 3 en évidence dans les termes en \(x\).</b> \(y=3(x^2-4x)+7\).`,
        S`<b>Compléter à l'intérieur.</b> \(\left(\frac{-4}2\right)^2=4\) : \(y=3(x^2-4x+4-4)+7\).`,
        S`<b>Sortir \(-4\) (fois 3).</b> \(y=3(x-2)^2-12+7=3(x-2)^2-5\).`,
        S`<b>Vérification.</b> \(3(x^2-4x+4)-5=3x^2-12x+12-5=3x^2-12x+7\) ✓`,
        S`<b>Graphique.</b> Sommet \((2,\,-5)\), plus étroite que \(y=x^2\), coupe l'axe des \(y\) en \(7\).`],
      S`\(y=3(x-2)^2-5\)`,
      plane({ view: { xmin: -1, xmax: 5, ymin: -6, ymax: 9 }, curves: [{ f: (x) => 3 * x * x - 12 * x + 7, color: "violet" }], points: [{ x: 2, y: -5, label: "(2, −5)", color: "amber" }, { x: 0, y: 7, label: "(0, 7)", color: "blue" }, { x: 4, y: 7, label: "(4, 7)", color: "blue" }], step: { x: 1, y: 1 } })],

    ["Un a négatif", S`Écris \(y=-2x^2-12x-11\) sous forme canonique et trouve son maximum.`,
      [S`<b>Mettre \(-2\) en évidence.</b> \(y=-2(x^2+6x)-11\).`,
        S`<b>Compléter.</b> \(9\) : \(y=-2(x^2+6x+9-9)-11\).`,
        S`<b>Sortir \(-9\).</b> \(-2(-9)=+18\) : \(y=-2(x+3)^2+18-11=-2(x+3)^2+7\).`,
        S`<b>Maximum.</b> \(7\) en \(x=-3\).`,
        S`<b>Vérifier en \(x=0\).</b> \(-2(9)+7=-11\) ✓`],
      S`\(y=-2(x+3)^2+7\); maximum 7`,
      plane({ view: { xmin: -7, xmax: 1, ymin: -12, ymax: 9 }, curves: [{ f: (x) => -2 * x * x - 12 * x - 11, color: "violet" }], points: [{ x: -3, y: 7, label: "(−3, 7)", color: "amber" }, { x: 0, y: -11, label: "(0, −11)", color: "blue" }], step: { x: 1, y: 2 } })],

    ["Un a rationnel", S`Écris \(y=\tfrac12x^2+3x+1\) sous forme canonique.`,
      [S`<b>Mettre \(\tfrac12\) en évidence.</b> \(\tfrac12x^2+3x=\tfrac12(x^2+6x)\), puisque \(3\div\tfrac12=6\).`,
        S`<b>Compléter.</b> \(y=\tfrac12(x^2+6x+9-9)+1\).`,
        S`<b>Sortir le terme.</b> \(\tfrac12(-9)=-4.5\) : \(y=\tfrac12(x+3)^2-3.5\).`,
        S`<b>Vérification.</b> \(\tfrac12(x^2+6x+9)-3.5=\tfrac12x^2+3x+4.5-3.5\) ✓`,
        S`<b>Graphique.</b> Sommet \((-3,\,-3.5)\), plus large que \(y=x^2\).`],
      S`\(y=\tfrac12(x+3)^2-3.5\)`,
      plane({ view: { xmin: -8, xmax: 2, ymin: -5, ymax: 5 }, curves: [{ f: (x) => 0.5 * x * x + 3 * x + 1, color: "violet" }], points: [{ x: -3, y: -3.5, label: "(−3, −3.5)", color: "amber" }, { x: 0, y: 1, label: "(0, 1)", color: "blue" }], step: { x: 1, y: 1 } })],

    ["Esquisser à partir de la forme générale", S`Esquisse \(y=x^2-6x+5\) : complète le carré, puis donne le sommet, l'axe, les points d'intersection avec les axes et les intervalles où \(y\) est négatif.`,
      [S`<b>Forme canonique.</b> \(y=(x-3)^2-9+5=(x-3)^2-4\) : sommet \((3,\,-4)\), axe \(x=3\).`,
        S`<b>Intersections avec l'axe des \(x\).</b> \((x-3)^2=4\Rightarrow x=1\) ou \(x=5\).`,
        S`<b>Intersection avec l'axe des \(y\).</b> \(5\).`,
        S`<b>Signe.</b> La parabole est ouverte vers le haut, donc elle est sous l'axe entre les zéros : \(y<0\) pour \(1<x<5\).`,
        S`<b>Croissance et décroissance.</b> Décroissante pour \(x<3\), croissante pour \(x>3\).`],
      S`sommet (3, −4); zéros 1, 5; ordonnée à l'origine 5; négative pour 1 < x < 5`,
      plane({ view: { xmin: -1, xmax: 7, ymin: -5, ymax: 7 }, curves: [{ f: (x) => x * x - 6 * x + 5, color: "violet" }], vlines: [{ x: 3, color: "green", dash: true }], points: [{ x: 3, y: -4, label: "(3, −4)", color: "amber" }, { x: 1, y: 0, label: "(1, 0)", color: "blue" }, { x: 5, y: 0, label: "(5, 0)", color: "blue" }, { x: 0, y: 5, label: "(0, 5)", color: "gray" }], step: { x: 1, y: 1 } })],
  ]),

  practice([
    q("a1", S`Écris \(y=x^2-4x+9\) sous forme canonique.`, expr("(x-2)^2+5", false), "Additionne et soustrais 4.", [S`\((x-2)^2-4+9\).`], S`\((x-2)^2+5\)`),
    q("a1", S`Entre la valeur minimale de \(y=x^2+10x+30\).`, num(5), "(x + 5)² + 5.", [S`\(30-25=5\).`], S`\(5\)`),
    q("a2", S`Écris \(y=2x^2+8x+3\) sous forme canonique.`, expr("2*(x+2)^2-5", false), "2(x² + 4x + 4 − 4) + 3.", [S`\(2(x+2)^2-8+3\).`], S`\(2(x+2)^2-5\)`),
    q("négatif", S`Entre la valeur maximale de \(y=-x^2+6x+1\).`, num(10), "−(x − 3)² + 10.", [S`\(-(x^2-6x+9)+9+1\).`], S`\(10\)`),
    q("lequel", S`Quel nombre complète le carré pour \(x^2-14x\)?`, choice(["49", "196", "14", "7"], 0), "(−14/2)².", [S`\((-7)^2=49\).`], S`\(49\)`),
  ]),

  ...hard([
    ["Un coefficient rationnel", S`Écris \(y=0.75x^2-3x+5\) sous forme canonique et donne le sommet.`,
      [S`<b>Mettre 0.75 en évidence.</b> \(-3\div0.75=-4\) : \(y=0.75(x^2-4x)+5\).`,
        S`<b>Compléter.</b> \(y=0.75(x^2-4x+4-4)+5=0.75(x-2)^2-3+5\).`,
        S`<b>Forme canonique.</b> \(y=0.75(x-2)^2+2\); sommet \((2,\,2)\).`,
        S`<b>Vérifier en \(x=0\).</b> \(0.75(4)+2=5\) ✓`],
      S`y = 0.75(x − 2)² + 2; sommet (2, 2)`,
      plane({ view: { xmin: -2, xmax: 6, ymin: -1, ymax: 9 }, curves: [{ f: (x) => 0.75 * x * x - 3 * x + 5, color: "violet" }], points: [{ x: 2, y: 2, label: "(2, 2)", color: "amber" }, { x: 0, y: 5, label: "(0, 5)", color: "blue" }], step: { x: 1, y: 1 } })],
    ["Un b impair", S`Écris \(y=x^2+5x+2\) sous forme canonique.`,
      [S`<b>La moitié de 5, au carré.</b> \(\left(\frac52\right)^2=\frac{25}4\).`,
        S`<b>Compléter.</b> \(y=\left(x+\frac52\right)^2-\frac{25}4+2=\left(x+\frac52\right)^2-\frac{17}4\).`,
        S`<b>Sommet.</b> \((-2.5,\,-4.25)\). Vérification en \(x=0\) : \(6.25-4.25=2\) ✓`],
      S`y = (x + 2.5)² − 4.25`],
  ], [
    q("hard", S`Écris \(y=-3x^2+18x-20\) sous forme canonique.`, expr("-3*(x-3)^2+7", false), "−3(x² − 6x) − 20.", [S`\(-3(x-3)^2+27-20\).`], S`\(-3(x-3)^2+7\)`),
    q("hard", S`Entre la coordonnée \(y\) du sommet de \(y=\tfrac12x^2-4x+3\).`, num(-5), "½(x − 4)² − 8 + 3.", [S`\(\tfrac12(x^2-8x+16)-8+3\).`], S`\(-5\)`),
    q("hard", S`Entre la coordonnée \(x\) du sommet de \(y=x^2-7x+1\) (forme décimale).`, num(3.5, 1e-9), "La moitié de −7.", [S`\((x-3.5)^2-11.25\).`], S`\(3.5\)`),
    q("hard", S`Pour quel \(c\) le sommet de \(y=x^2-12x+c\) est-il sur l'axe des \(x\)?`, num(36), "(x − 6)² + (c − 36).", [S`\(c-36=0\).`], S`\(36\)`),
    q("hard", S`L'aire d'un jardin est \(A=-2x^2+40x\). Entre la plus grande aire possible.`, num(200), "−2(x − 10)² + 200.", [S`\(-2(x^2-20x+100)+200\).`], S`\(200\)`),
  ]),

  wrapUp({
    qas: [
      ["Quel nombre complète le carré pour x² + bx?", "(b/2)² : la moitié de b, au carré."],
      ["Pourquoi l'additionner ET le soustraire?", "Pour que la valeur de l'expression ne change pas (principe du zéro)."],
      ["Que se passe-t-il de différent lorsque a ≠ 1?", "Mets d'abord a en évidence dans les termes en x, et multiplie le nombre soustrait par a en le sortant."],
      ["Comment vérifier ma forme canonique?", "Développe-la pour retrouver la forme générale."],
      ["Pourquoi la forme canonique est-elle utile?", "Elle montre tout de suite le sommet, la valeur maximale ou minimale et l'image."],
    ],
    summary: [
      "x² + bx + (b/2)² = (x + b/2)².",
      "a ≠ 1 : y = a(x² + (b/a)x) + c, puis compléter à l'intérieur.",
      "La forme canonique donne le sommet, l'axe, le maximum ou le minimum et l'image.",
      "Vérifie toujours en développant.",
    ],
    next: "la leçon 4.3 complète le carré dans ax² + bx + c = 0, en général, pour obtenir la formule quadratique.",
  }),
];
