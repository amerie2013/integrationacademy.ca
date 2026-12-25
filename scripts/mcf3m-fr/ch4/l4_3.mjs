// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/l4_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M 4.3 — The Quadratic Formula: development by completing the square (numeric example beside the general case),
// using the formula, exact and decimal roots, rearranging first, choosing a strategy, a context.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, roots, rootsT, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "4.3 La formule quadratique";

export const blocks = () => [
  intro({
    icon: "🧮",
    title: "La formule quadratique",
    overview: S`La factorisation fonctionne seulement lorsqu'une expression se sépare en facteurs simples, et un graphique donne des estimations. La <b>formule quadratique</b> fonctionne toujours : les racines de \(ax^2+bx+c=0\) sont \[x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}.\] Elle vient de la complétion du carré dans l'équation générale, exactement avec les étapes de la leçon 4.2. Cette leçon suit ce développement en parallèle avec un exemple numérique, puis utilise la formule pour trouver des racines exactes et décimales, et la compare à la factorisation et au graphique.`,
    goals: [
      "suivre le développement de la formule quadratique en complétant le carré, étape par étape, en parallèle avec un exemple numérique;",
      "déterminer \\(a\\), \\(b\\) et \\(c\\) après avoir écrit une équation sous la forme \\(ax^2+bx+c=0\\);",
      "utiliser la formule pour trouver des racines exactes (avec radicaux) et des approximations décimales;",
      "vérifier des racines par substitution ou à l'aide d'un graphique;",
      "choisir entre la factorisation, le graphique et la formule, et décrire les avantages de chaque méthode.",
    ],
    curriculum: "A1.6 (explorer le développement algébrique de la formule quadratique et l'appliquer pour résoudre des équations du second degré, à l'aide de la technologie), A1.8 (déterminer les racines réelles d'équations du second degré et décrire les avantages et les inconvénients du graphique, de la factorisation et de la formule quadratique)",
    prior: [
      [S`Complète le carré : \(x^2+6x+2\).`, S`\((x+3)^2-7\).`],
      [S`Simplifie \(\sqrt{48}\).`, S`\(4\sqrt3\).`],
      [S`Résous \((x-2)^2=5\).`, S`\(x=2\pm\sqrt5\).`],
    ],
    words: [
      ["Formule quadratique", "\\(x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)", "racines de \\(ax^2+bx+c=0\\)"],
      ["Coefficients", "a, b, c dans la forme générale", "\\(2x^2-3x-5\\): a = 2, b = −3, c = −5"],
      ["Discriminant", "\\(b^2-4ac\\), l'expression sous le radical", "prochaine leçon"],
      ["Racine exacte", "une racine écrite avec un radical", "\\(2+\\sqrt5\\)"],
      ["Racine approchée", "une valeur décimale arrondie", "\\(\\approx4.24\\)"],
    ],
  }),

  section("📌 D'où vient la formule", S`
  ${table(["Étape", "Numérique : \\(2x^2+8x+3=0\\)", "Général : \\(ax^2+bx+c=0\\)"], [
    ["Diviser par a", "\\(x^2+4x+\\tfrac32=0\\)", "\\(x^2+\\tfrac bax+\\tfrac ca=0\\)"],
    ["Déplacer la constante", "\\(x^2+4x=-\\tfrac32\\)", "\\(x^2+\\tfrac bax=-\\tfrac ca\\)"],
    ["Additionner (la moitié du coefficient de x)²", "\\(x^2+4x+4=-\\tfrac32+4\\)", "\\(x^2+\\tfrac bax+\\tfrac{b^2}{4a^2}=\\tfrac{b^2}{4a^2}-\\tfrac ca\\)"],
    ["Écrire le carré", "\\((x+2)^2=\\tfrac52\\)", "\\(\\left(x+\\tfrac b{2a}\\right)^2=\\tfrac{b^2-4ac}{4a^2}\\)"],
    ["Prendre la racine carrée des deux membres", "\\(x+2=\\pm\\sqrt{\\tfrac52}\\)", "\\(x+\\tfrac b{2a}=\\pm\\tfrac{\\sqrt{b^2-4ac}}{2a}\\)"],
    ["Isoler x", "\\(x=-2\\pm\\sqrt{2.5}\\)", "\\(x=\\tfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}\\)"],
  ])}
  ${keyIdea(S`Pour utiliser la formule : (1) écris l'équation sous la forme \(ax^2+bx+c=0\); (2) note \(a,b,c\) avec leurs signes; (3) substitue, avec des parenthèses; (4) simplifie d'abord le discriminant \(b^2-4ac\); (5) donne les racines exactes ou décimales, selon la question.`)}
  ${plane({ view: { xmin: -5, xmax: 1, ymin: -6, ymax: 6 }, curves: [{ f: (x) => 2 * x * x + 8 * x + 3, color: "violet" }], points: [{ x: -2 + Math.sqrt(2.5), y: 0, label: "(−0.42, 0)", color: "amber" }, { x: -2 - Math.sqrt(2.5), y: 0, label: "(−3.58, 0)", color: "amber" }], step: { x: 1, y: 1 } }, "Les racines −2 ± √2.5 ≈ −0.42 et −3.58 sont les abscisses à l'origine de y = 2x² + 8x + 3.")}`),

  widget("formulaLab", { init: [2, 8, 3] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "On divise tout le numérateur −b ± √(…) par 2a, pas seulement la racine carrée.",
    "Si b est négatif, −b est positif : pour b = −5, −b = 5.",
    "Élève b au carré avec son signe : (−5)² = 25, et non −25.",
    "Réécris d'abord l'équation avec = 0; la formule ne s'applique pas à 2x² = 3x + 1 telle quelle.",
    "Un discriminant négatif signifie aucune racine réelle — on ne peut pas prendre sa racine carrée.",
  ])}`),

  examples([
    ["Des racines entières", S`Résous \(x^2-2x-15=0\) avec la formule et vérifie en factorisant.`,
      [S`<b>Coefficients.</b> \(a=1\), \(b=-2\), \(c=-15\).`,
        S`<b>Discriminant.</b> \(b^2-4ac=(-2)^2-4(1)(-15)=4+60=64\).`,
        S`<b>Formule.</b> \(x=\frac{2\pm\sqrt{64}}{2}=\frac{2\pm8}2\), donc \(x=5\) ou \(x=-3\).`,
        S`<b>Vérifier en factorisant.</b> \((x-5)(x+3)=0\) ✓`,
        S`<b>Conclusion.</b> Lorsque le discriminant est un carré parfait, l'équation se factorise aussi sur les entiers.`],
      S`\(x=5\) ou \(x=-3\)`,
      plane({ view: { xmin: -5, xmax: 7, ymin: -17, ymax: 8 }, curves: [{ f: (x) => x * x - 2 * x - 15, color: "violet" }], points: [{ x: 5, y: 0, label: "(5, 0)", color: "amber" }, { x: -3, y: 0, label: "(−3, 0)", color: "amber" }], step: { x: 1, y: 3 } })],

    ["Des racines irrationnelles", S`Résous \(2x^2-6x+1=0\). Donne les racines exactes et les valeurs décimales avec deux décimales.`,
      [S`<b>Coefficients.</b> \(a=2\), \(b=-6\), \(c=1\).`,
        S`<b>Discriminant.</b> \(36-8=28\).`,
        S`<b>Formule.</b> \(x=\frac{6\pm\sqrt{28}}{4}=\frac{6\pm2\sqrt7}{4}=\frac{3\pm\sqrt7}{2}\).`,
        S`<b>Valeurs décimales.</b> \(\sqrt7\approx2.6458\) : \(x\approx2.82\) ou \(x\approx0.18\).`,
        S`<b>Vérification.</b> \(2(2.82)^2-6(2.82)+1\approx15.90-16.92+1\approx-0.02\approx0\) ✓ (arrondi)`],
      S`\(x=\frac{3\pm\sqrt7}{2}\approx2.82,\ 0.18\)`,
      plane({ view: { xmin: -1, xmax: 4, ymin: -4, ymax: 6 }, curves: [{ f: (x) => 2 * x * x - 6 * x + 1, color: "violet" }], points: [{ x: (3 + Math.sqrt(7)) / 2, y: 0, label: "(2.82, 0)", color: "amber" }, { x: (3 - Math.sqrt(7)) / 2, y: 0, label: "(0.18, 0)", color: "amber" }], step: { x: 1, y: 1 } })],

    ["Réécrire d'abord", S`Résous \(3x^2=5x+4\) avec deux décimales.`,
      [S`<b>Forme générale.</b> \(3x^2-5x-4=0\) : \(a=3\), \(b=-5\), \(c=-4\).`,
        S`<b>Discriminant.</b> \(25-4(3)(-4)=25+48=73\).`,
        S`<b>Formule.</b> \(x=\frac{5\pm\sqrt{73}}{6}\); \(\sqrt{73}\approx8.544\).`,
        S`<b>Racines.</b> \(x\approx\frac{13.544}6\approx2.26\) ou \(x\approx\frac{-3.544}6\approx-0.59\).`,
        S`<b>Vérification.</b> \(3(2.26)^2\approx15.32\) et \(5(2.26)+4=15.30\) ✓`],
      S`\(x\approx2.26\) ou \(x\approx-0.59\)`,
      plane({ view: { xmin: -2, xmax: 4, ymin: -7, ymax: 10 }, curves: [{ f: (x) => 3 * x * x - 5 * x - 4, color: "violet" }], points: [{ x: (5 + Math.sqrt(73)) / 6, y: 0, label: "(2.26, 0)", color: "amber" }, { x: (5 - Math.sqrt(73)) / 6, y: 0, label: "(−0.59, 0)", color: "amber" }], step: { x: 1, y: 2 } })],

    ["Lorsqu'il n'y a aucune racine réelle", S`Applique la formule à \(x^2+2x+5=0\).`,
      [S`<b>Coefficients.</b> \(a=1\), \(b=2\), \(c=5\).`,
        S`<b>Discriminant.</b> \(4-20=-16\).`,
        S`<b>Interpréter.</b> Aucun nombre réel n'a pour carré \(-16\), donc il n'y a aucune racine réelle.`,
        S`<b>Vérifier avec le graphique.</b> \(y=(x+1)^2+4\) a pour minimum \(4>0\) : elle ne coupe jamais l'axe des \(x\) ✓`],
      S`aucune racine réelle`,
      plane({ view: { xmin: -4, xmax: 2, ymin: -1, ymax: 10 }, curves: [{ f: (x) => x * x + 2 * x + 5, color: "violet" }], points: [{ x: -1, y: 4, label: "(−1, 4)", color: "amber" }], step: { x: 1, y: 1 } })],

    ["Le vol d'une balle", S`On botte un ballon : \(h(t)=-4.9t^2+15t+0.5\) m. Quand touche-t-il le sol (deux décimales)?`,
      [S`<b>Équation.</b> \(-4.9t^2+15t+0.5=0\) : \(a=-4.9\), \(b=15\), \(c=0.5\). Elle ne se factorise pas bien, donc utilise la formule.`,
        S`<b>Discriminant.</b> \(225-4(-4.9)(0.5)=225+9.8=234.8\); \(\sqrt{234.8}\approx15.323\).`,
        S`<b>Formule.</b> \(t=\frac{-15\pm15.323}{-9.8}\) : \(t\approx-0.03\) ou \(t\approx3.09\).`,
        S`<b>Interpréter.</b> On rejette le temps négatif : le ballon touche le sol après environ \(3.09\) s.`,
        S`<b>Vérification.</b> \(h(3.09)\approx-46.79+46.35+0.5=0.06\approx0\) ✓`],
      S`environ 3.09 s`,
      plane({ view: { xmin: -0.3, xmax: 3.6, ymin: -1, ymax: 13 }, curves: [{ f: (t) => -4.9 * t * t + 15 * t + 0.5, a: 0, b: 3.094, color: "violet" }], points: [{ x: 3.094, y: 0, label: "(3.09, 0)", color: "amber" }, { x: 0, y: 0.5, label: "(0, 0.5)", color: "blue" }], step: { x: 0.5, y: 2 }, xlabel: "t (s)", ylabel: "h (m)" })],
  ]),

  practice([
    q("entières", S`Résous \(x^2+3x-10=0\) avec la formule. Entre les deux racines.`, roots(2, -5), "D = 49.", [S`\(x=\frac{-3\pm7}2\).`], S`\(2,\ -5\)`),
    q("discriminant", S`Pour \(2x^2-5x+1=0\), entre la valeur de \(b^2-4ac\).`, num(17), "(−5)² − 4(2)(1).", [S`\(25-8=17\).`], S`\(17\)`),
    q("décimales", S`Résous \(x^2-4x+1=0\). Entre les deux racines avec deux décimales.`, rootsT(0.01, 2 + Math.sqrt(3), 2 - Math.sqrt(3)), "x = 2 ± √3.", [S`\(\frac{4\pm\sqrt{12}}2=2\pm\sqrt3\).`], S`\(3.73,\ 0.27\)`),
    q("réécrire", S`Résous \(2x^2=3x+2\). Entre les deux racines.`, roots(2, -0.5), "2x² − 3x − 2 = 0.", [S`\(D=25\): \(x=\frac{3\pm5}4\).`], S`\(2,\ -0.5\)`),
    q("aucun", S`Combien de racines réelles \(3x^2+x+2=0\) a-t-elle?`, num(0), "D = 1 − 24.", [S`\(D=-23<0\).`], S`\(0\)`),
  ]),

  ...hard([
    ["Forme exacte avec un radical", S`Résous \(x^2+6x+4=0\) de façon exacte et simplifie.`,
      [S`<b>Discriminant.</b> \(36-16=20\).`,
        S`<b>Formule.</b> \(x=\frac{-6\pm\sqrt{20}}2=\frac{-6\pm2\sqrt5}2=-3\pm\sqrt5\).`,
        S`<b>Vérifier en complétant le carré.</b> \((x+3)^2=5\Rightarrow x=-3\pm\sqrt5\) ✓`],
      S`x = −3 ± √5`,
      plane({ view: { xmin: -7, xmax: 1, ymin: -6, ymax: 6 }, curves: [{ f: (x) => x * x + 6 * x + 4, color: "violet" }], points: [{ x: -3 + Math.sqrt(5), y: 0, label: "(−0.76, 0)", color: "amber" }, { x: -3 - Math.sqrt(5), y: 0, label: "(−5.24, 0)", color: "amber" }], step: { x: 1, y: 1 } })],
    ["Puissance dans un circuit", S`La puissance d'un appareil est \(P=24I-1.5I^2\) watts pour un courant de \(I\) ampères. Pour quels courants la puissance est-elle de \(90\) W?`,
      [S`<b>Équation.</b> \(-1.5I^2+24I-90=0\Rightarrow I^2-16I+60=0\).`,
        S`<b>Formule.</b> \(D=256-240=16\) : \(I=\frac{16\pm4}2=10\) ou \(6\).`,
        S`<b>Vérification.</b> \(P(6)=144-54=90\) ✓; \(P(10)=240-150=90\) ✓`],
      S`I = 6 A ou I = 10 A`],
  ], [
    q("hard", S`Résous \(5x^2-2x-1=0\). Entre les deux racines avec deux décimales.`, rootsT(0.01, (2 + Math.sqrt(24)) / 10, (2 - Math.sqrt(24)) / 10), "D = 4 + 20 = 24.", [S`\(x=\frac{2\pm\sqrt{24}}{10}\approx0.69,\ -0.29\).`], S`\(0.69,\ -0.29\)`),
    q("hard", S`Résous \(x(x-3)=2x+1\). Entre la plus grande racine avec deux décimales.`, num((5 + Math.sqrt(29)) / 2, 0.01), "x² − 5x − 1 = 0.", [S`\(x=\frac{5\pm\sqrt{29}}2\).`], S`\(\approx5.19\)`),
    q("hard", S`\(h(t)=-5t^2+20t+3\). Entre le temps d'arrivée au sol (s) avec deux décimales.`, num((20 + Math.sqrt(460)) / 10, 0.01), "D = 400 + 60 = 460.", [S`\(t=\frac{-20-\sqrt{460}}{-10}\approx4.14\).`], S`\(\approx4.14\)`),
    q("hard", S`Les racines de \(x^2+bx+c=0\) sont \(4\pm\sqrt3\). Entre \(c\).`, num(13), "Produit des racines.", [S`\((4+\sqrt3)(4-\sqrt3)=16-3=13\).`], S`\(13\)`),
    q("hard", S`Résous \(0.5x^2+2x-3=0\). Entre la racine positive avec deux décimales.`, num(-2 + Math.sqrt(10), 0.01), "Multiplie par 2 : x² + 4x − 6 = 0.", [S`\(x=-2\pm\sqrt{10}\).`], S`\(\approx1.16\)`),
  ]),

  wrapUp({
    qas: [
      ["D'où vient la formule quadratique?", "De la complétion du carré dans ax² + bx + c = 0."],
      ["Quand l'utiliser?", "Lorsque l'expression ne se factorise pas facilement, ou qu'il faut des racines décimales."],
      ["Pourquoi mettre des parenthèses en substituant?", "Pour que b et c négatifs gardent leur signe : (−5)² = 25."],
      ["Et si b² − 4ac < 0?", "Il n'y a aucune racine réelle."],
      ["Comment se comparent les trois méthodes?", "La factorisation est rapide lorsqu'elle fonctionne; le graphique montre l'allure mais donne des estimations; la formule fonctionne toujours et est exacte."],
    ],
    summary: [
      "x = (−b ± √(b² − 4ac)) / (2a).",
      "Réécris avec = 0 et lis a, b, c avec leurs signes.",
      "Simplifie les radicaux pour des racines exactes; arrondis pour des décimales.",
      "Rejette les racines qui n'ont aucun sens dans le contexte.",
    ],
    next: "la leçon 4.4 utilise le discriminant pour compter les racines sans résoudre.",
  }),
];
