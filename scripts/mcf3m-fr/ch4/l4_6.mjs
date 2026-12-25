// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/l4_6.mjs — modifier i18n/, pas ce fichier.
// MCF3M 4.6 — Chapter 4 Review: converting forms, completing the square, quadratic formula, discriminant, max/min.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, choice, expr, rootsT, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "4.6 Révision du chapitre 4";

export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Révision du chapitre 4",
    overview: S`Le chapitre 4 a complété la boîte à outils du second degré. On relie la forme canonique et la forme générale en développant et en complétant le carré; compléter le carré dans l'équation générale donne la formule quadratique; le discriminant \(b^2-4ac\) compte les racines; et le sommet donne la meilleure valeur dans les problèmes de maximum et de minimum. Cette révision mélange ces habiletés et te demande de choisir la meilleure méthode.`,
    goals: [
      "passer de la forme canonique à la forme générale et inversement;",
      "compléter le carré, y compris avec a ≠ 1;",
      "résoudre toute équation du second degré avec la formule;",
      "utiliser le discriminant pour compter les racines et trouver des paramètres;",
      "résoudre des problèmes de maximum et de minimum.",
    ],
    curriculum: "A1.6–A1.8, A2.7, A2.8, A2.10, A2.11, A3.3 (révision du chapitre 4)",
    prior: [
      [S`Développe \(2(x-1)^2+3\).`, S`\(2x^2-4x+5\).`],
      [S`Discriminant de \(x^2+x+1\)?`, S`\(-3\) : aucune racine réelle.`],
      [S`Axe de \(y=3x^2-12x\)?`, S`\(x=2\).`],
    ],
    words: [
      ["Forme canonique", "\\(a(x-h)^2+k\\)", "sommet (h, k)"],
      ["Complétion du carré", "additionner et soustraire (b/2)²", "\\(x^2+6x=(x+3)^2-9\\)"],
      ["Formule quadratique", "\\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)", "fonctionne toujours"],
      ["Discriminant", "\\(b^2-4ac\\)", "nombre de racines"],
      ["Valeur optimale", "max. ou min. au sommet", "plus grand revenu"],
    ],
  }),

  section("📌 Choisir une méthode", S`
  ${table(["Tâche", "Meilleure méthode"], [
    ["Trouver le sommet à partir de la forme générale", "compléter le carré (ou factorisation partielle)"],
    ["Résoudre lorsque l'expression se factorise", "la factorisation"],
    ["Résoudre lorsqu'elle ne se factorise pas ou qu'il faut des décimales", "formule quadratique"],
    ["Combien de racines?", "le discriminant"],
    ["Meilleure valeur dans un contexte", "sommet (compléter le carré ou moyenne des zéros)"],
  ])}
  ${keyIdea(S`Toutes les méthodes concordent : pour \(y=x^2-4x+1\), compléter le carré donne \((x-2)^2-3\), la formule donne \(2\pm\sqrt3\), le discriminant \(12>0\) indique deux racines, et le sommet \((2,\,-3)\) est le minimum.`)}`),

  widget("formulaLab", { init: [1, -4, 1] }),

  examples([
    ["De la forme générale à la forme canonique et à l'esquisse", S`Écris \(y=2x^2+12x+13\) sous forme canonique; donne le sommet, l'image et le nombre de points d'intersection avec l'axe des \(x\).`,
      [S`<b>Compléter le carré.</b> \(2(x^2+6x+9-9)+13=2(x+3)^2-18+13=2(x+3)^2-5\).`,
        S`<b>Caractéristiques.</b> Sommet \((-3,\,-5)\); ouverte vers le haut; image \(y\ge-5\).`,
        S`<b>Points d'intersection.</b> Minimum sous l'axe et ouverte vers le haut : deux. Vérification avec \(D=144-104=40>0\) ✓`,
        S`<b>Vérification.</b> \(y(0)=2(9)-5=13\) ✓`],
      S`\(y=2(x+3)^2-5\); sommet (−3, −5); y ≥ −5; deux abscisses à l'origine`,
      plane({ view: { xmin: -7, xmax: 1, ymin: -6, ymax: 14 }, curves: [{ f: (x) => 2 * x * x + 12 * x + 13, color: "violet" }], points: [{ x: -3, y: -5, label: "(−3, −5)", color: "amber" }, { x: 0, y: 13, label: "(0, 13)", color: "blue" }], step: { x: 1, y: 2 } })],

    ["La formule avec des racines exactes", S`Résous \(x^2-6x+4=0\) de façon exacte, puis avec deux décimales.`,
      [S`<b>Discriminant.</b> \(36-16=20\).`,
        S`<b>Formule.</b> \(x=\frac{6\pm\sqrt{20}}2=3\pm\sqrt5\).`,
        S`<b>Valeurs décimales.</b> \(\approx5.24\) et \(\approx0.76\).`,
        S`<b>Vérifier en complétant le carré.</b> \((x-3)^2=5\) ✓`],
      S`\(x=3\pm\sqrt5\approx5.24,\ 0.76\)`,
      plane({ view: { xmin: -1, xmax: 7, ymin: -6, ymax: 6 }, curves: [{ f: (x) => x * x - 6 * x + 4, color: "violet" }], points: [{ x: 3 + Math.sqrt(5), y: 0, label: "(5.24, 0)", color: "amber" }, { x: 3 - Math.sqrt(5), y: 0, label: "(0.76, 0)", color: "amber" }, { x: 3, y: -5, label: "(3, −5)", color: "blue" }], step: { x: 1, y: 1 } })],

    ["Le discriminant avec un paramètre", S`Pour quelles valeurs de \(k\) l'équation \(x^2-2kx+9=0\) n'a-t-elle aucune racine réelle?`,
      [S`<b>Discriminant.</b> \(D=4k^2-36\).`,
        S`<b>Aucune racine.</b> \(4k^2-36<0\Rightarrow k^2<9\Rightarrow-3<k<3\).`,
        S`<b>Vérifier \(k=0\).</b> \(x^2+9=0\) : aucune racine réelle ✓. \(k=3\) : \((x-3)^2\), une racine.`],
      S`−3 < k < 3`,
      plane({ view: { xmin: -5, xmax: 7, ymin: -2, ymax: 14 }, curves: [{ f: (x) => x * x + 9, color: "red" }, { f: (x) => x * x - 6 * x + 9, color: "violet" }], points: [{ x: 3, y: 0, label: "k = 3: (3, 0)", color: "violet" }], step: { x: 1, y: 2 } })],

    ["Revenu maximal", S`Une boulangerie vend \(240\) pains par jour à \(5\) dollars. Chaque hausse de \(0.25\) dollar fait perdre \(8\) ventes. Trouve le prix qui maximise le revenu.`,
      [S`<b>Modéliser.</b> \(R=(5+0.25x)(240-8x)\).`,
        S`<b>Zéros.</b> \(x=-20\) et \(x=30\); sommet \(x=5\).`,
        S`<b>Optimum.</b> Prix de \(5+1.25=6.25\) dollars; \(200\) pains; revenu de \(1250\) dollars.`,
        S`<b>Vérification.</b> Revenu actuel \(5\times240=1200<1250\) ✓`],
      S`6.25 dollars (revenu de 1250 dollars)`,
      plane({ view: { xmin: -21, xmax: 31, ymin: -50, ymax: 1400 }, curves: [{ f: (x) => (5 + 0.25 * x) * (240 - 8 * x), a: -20, b: 30, color: "violet" }], points: [{ x: 5, y: 1250, label: "(5, 1250)", color: "amber" }, { x: 0, y: 1200, label: "(0, 1200)", color: "blue" }], step: { x: 5, y: 200 } })],

    ["Peut-elle atteindre la cible?", S`La hauteur d'une fusée est \(h(t)=-4.9t^2+39.2t\). Peut-elle atteindre \(80\) m? Trouve son maximum.`,
      [S`<b>Discriminant.</b> \(-4.9t^2+39.2t-80=0\) : \(D=39.2^2-4(4.9)(80)=1536.64-1568=-31.36<0\). Non.`,
        S`<b>Maximum.</b> Zéros \(0\) et \(8\) : sommet \(t=4\), \(h=-78.4+156.8=78.4\) m.`,
        S`<b>Cohérence.</b> \(78.4<80\) ✓`],
      S`non; maximum de 78.4 m à 4 s`,
      plane({ view: { xmin: -0.3, xmax: 8.5, ymin: -2, ymax: 90 }, curves: [{ f: (t) => -4.9 * t * t + 39.2 * t, a: 0, b: 8, color: "violet" }], lines: [{ m: 0, b: 80, color: "red", dash: true }], points: [{ x: 4, y: 78.4, label: "(4, 78.4)", color: "amber" }], step: { x: 1, y: 10 }, xlabel: "t (s)", ylabel: "h (m)" })],
  ]),

  practice([
    q("développer", S`Écris \(y=-(x+2)^2+7\) sous forme générale.`, expr("-x^2-4*x+3"), "−(x² + 4x + 4) + 7.", [S`\(-x^2-4x+3\).`], S`\(-x^2-4x+3\)`),
    q("carré", S`Écris \(y=x^2+12x+40\) sous forme canonique.`, expr("(x+6)^2+4", false), "Additionne et soustrais 36.", [S`\((x+6)^2+4\).`], S`\((x+6)^2+4\)`),
    q("formule", S`Résous \(2x^2+3x-4=0\). Entre les deux racines avec deux décimales.`, rootsT(0.01, (-3 + Math.sqrt(41)) / 4, (-3 - Math.sqrt(41)) / 4), "D = 9 + 32.", [S`\(x=\frac{-3\pm\sqrt{41}}4\).`], S`\(0.85,\ -2.35\)`),
    q("discriminant", S`Combien de racines réelles \(5x^2-4x+1=0\) a-t-elle?`, num(0), "D = 16 − 20.", [S`\(D=-4\).`], S`\(0\)`),
    q("max.", S`Entre la valeur maximale de \(y=-2x^2+16x-20\).`, num(12), "Sommet x = 4.", [S`\(-32+64-20=12\).`], S`\(12\)`),
  ]),

  ...hard([
    ["Concevoir une parabole", S`Trouve \(b\) pour que la valeur minimale de \(y=x^2+bx+5\) soit égale à \(1\), avec \(b<0\).`,
      [S`<b>Compléter le carré.</b> \(y=\left(x+\frac b2\right)^2+5-\frac{b^2}4\).`,
        S`<b>Minimum.</b> \(5-\frac{b^2}4=1\Rightarrow b^2=16\Rightarrow b=-4\).`,
        S`<b>Vérification.</b> \(x^2-4x+5=(x-2)^2+1\) ✓`],
      S`b = −4`],
    ["Combiner les outils", S`Pour \(y=-3x^2+12x+k\) : trouve \(k\) pour que le maximum soit \(20\), puis trouve les zéros exacts.`,
      [S`<b>Sommet.</b> Axe \(x=2\) : \(y=-12+24+k=12+k=20\Rightarrow k=8\).`,
        S`<b>Zéros.</b> \(-3x^2+12x+8=0\) : \(D=144+96=240\); \(x=\frac{-12\pm\sqrt{240}}{-6}=2\mp\frac{2\sqrt{15}}3\).`,
        S`<b>Valeurs décimales.</b> \(\approx4.58\) et \(\approx-0.58\).`],
      S`k = 8; zéros 2 ± (2√15)/3 ≈ 4.58, −0.58`,
      plane({ view: { xmin: -2, xmax: 6, ymin: -6, ymax: 22 }, curves: [{ f: (x) => -3 * x * x + 12 * x + 8, color: "violet" }], points: [{ x: 2, y: 20, label: "(2, 20)", color: "amber" }, { x: 2 + (2 * Math.sqrt(15)) / 3, y: 0, label: "(4.58, 0)", color: "blue" }, { x: 2 - (2 * Math.sqrt(15)) / 3, y: 0, label: "(−0.58, 0)", color: "blue" }], step: { x: 1, y: 4 } })],
  ], [
    q("hard", S`Écris \(y=\tfrac14x^2-2x+1\) sous forme canonique et entre la valeur minimale.`, num(-3), "¼(x − 4)² − 4 + 1.", [S`\(\tfrac14(x^2-8x+16)-4+1\).`], S`\(-3\)`),
    q("hard", S`Entre le plus petit entier \(k\) pour lequel \(kx^2+4x+1=0\) n'a aucune racine réelle.`, num(5), "16 − 4k < 0.", [S`\(k>4\).`], S`\(5\)`),
    q("hard", S`\(h(t)=-5t^2+24t+1\). Entre le moment de l'arrivée au sol avec deux décimales.`, num((24 + Math.sqrt(596)) / 10, 0.01), "D = 576 + 20.", [S`\(t=\frac{-24-\sqrt{596}}{-10}\approx4.84\).`], S`\(\approx4.84\)`),
    q("hard", S`Un rectangle a un périmètre de \(50\) cm. Entre l'aire maximale (cm²).`, num(156.25, 1e-9), "x(25 − x).", [S`\(x=12.5\): \(156.25\).`], S`\(156.25\)`),
    q("hard", S`Les racines de \(2x^2+bx-3=0\) sont opposées (même grandeur, signes contraires). Entre \(b\).`, num(0), "Axe en x = 0.", [S`Racines symétriques \(\Rightarrow\) axe \(x=0\Rightarrow b=0\).`], S`\(0\)`),
  ]),

  wrapUp({
    qas: [
      ["Quel est le lien entre la forme canonique et la forme générale?", "Développe la forme canonique; complète le carré dans la forme générale."],
      ["D'où vient la formule quadratique?", "De la complétion du carré dans ax² + bx + c = 0."],
      ["Que m'apprend le discriminant?", "Le nombre de racines réelles (et si l'expression se factorise)."],
      ["Comment trouver un revenu maximal?", "Modélise R = (prix)(quantité) et trouve le sommet."],
      ["Quelle méthode est la meilleure?", "Factorise si c'est facile; sinon, utilise la formule; utilise D pour compter; le sommet pour l'optimum."],
    ],
    summary: [
      "Canonique ↔ générale : développer / compléter le carré.",
      "Formule : x = (−b ± √(b² − 4ac)) / 2a.",
      "D > 0, = 0, < 0 : deux racines, une seule, aucune.",
      "L'optimum est au sommet.",
    ],
    next: "le chapitre 5 aborde la trigonométrie des triangles acutangles.",
  }),
];
