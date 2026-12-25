// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/l3_6.mjs — modifier i18n/, pas ce fichier.
// MCF3M 3.6 — Chapter 3 Review: factored form, solving by graphing and factoring, problems, models from data.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, choice, roots, fexpr, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "3.6 Révision du chapitre 3";

export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Révision du chapitre 3",
    overview: S`Le chapitre 3 a relié trois idées : la <b>forme factorisée</b> \(y=a(x-r)(x-s)\) montre les zéros d'une parabole; les <b>racines</b> de \(ax^2+bx+c=0\) sont ces zéros, qu'on trouve graphiquement ou en factorisant; et des situations réelles et des ensembles de données mènent à des équations et à des modèles du second degré dont il faut interpréter les racines et les sommets. Cette révision mélange le tout, comme le fera un test de chapitre.`,
    goals: [
      "trouver les zéros, l'axe, le sommet et l'ordonnée à l'origine à partir de la forme factorisée;",
      "résoudre des équations du second degré graphiquement et en factorisant;",
      "poser et résoudre des problèmes du second degré et interpréter les racines;",
      "construire et juger un modèle du second degré à partir de données;",
      "choisir entre le graphique et la factorisation.",
    ],
    curriculum: "A1.4, A1.5, A1.8, A2.9, A2.10, A3.1–A3.3 (révision du chapitre 3)",
    prior: [
      [S`Zéros de \(y=-(x-1)(x+7)\)?`, S`\(1\) et \(-7\).`],
      [S`Résous \(x^2=9x\).`, S`\(x(x-9)=0\) : \(0\) ou \(9\).`],
      [S`Qu'est-ce qu'un résidu?`, S`La valeur réelle moins la valeur prédite.`],
    ],
    words: [
      ["Forme factorisée", "y = a(x − r)(x − s)", "zéros r, s"],
      ["Axe de symétrie", "x = (r + s)/2", "à mi-chemin entre les zéros"],
      ["Propriété du produit nul", "ab = 0 ⇒ a = 0 ou b = 0", "\\((x-2)(x+3)=0\\)"],
      ["Racine admissible", "une racine qui convient à la situation", "longueur positive"],
      ["Courbe la mieux ajustée", "modèle de la technologie qui utilise tous les points", "régression du second degré"],
    ],
  }),

  section("📌 Résumé du chapitre", S`
  ${table(["Leçon", "Idée clé"], [
    ["3.1 Forme générale et forme factorisée", "zéros r, s; axe (r + s)/2; sommet par substitution; ordonnée à l'origine a·r·s"],
    ["3.2 Résoudre graphiquement", "racines = abscisses à l'origine; 2, 1 ou 0 racines réelles; f(x) = k par intersection"],
    ["3.3 Résoudre en factorisant", "réécrire à 0, factoriser, propriété du produit nul, vérifier"],
    ["3.4 Problèmes", "définir, modéliser, résoudre, rejeter les racines impossibles, interpréter"],
    ["3.5 Modèles à partir de données", "zéros ou sommet + un point; résidus; prudence avec l'extrapolation"],
  ])}
  ${keyIdea(S`La factorisation donne des racines exactes lorsque l'expression se factorise sur les entiers; un graphique montre toujours combien il y a de racines et en donne des estimations. Lorsque ni l'une ni l'autre ne convient, la formule quadratique du chapitre 4 fonctionne toujours.`)}`),

  widget("quadForms", { init: [1, -3, 5] }),

  examples([
    ["De la forme factorisée à l'esquisse", S`Esquisse \(y=2(x+1)(x-5)\) : zéros, axe, sommet, intersection avec l'axe des \(y\).`,
      [S`<b>Zéros.</b> \(x=-1\) et \(x=5\).`,
        S`<b>Axe.</b> \(x=\frac{-1+5}2=2\).`,
        S`<b>Sommet.</b> \(y=2(3)(-3)=-18\) : \((2,\,-18)\).`,
        S`<b>Intersection avec l'axe des \(y\).</b> \(2(1)(-5)=-10\).`,
        S`<b>Vérification.</b> Le symétrique de \((0,\,-10)\) est \((4,\,-10)\) : \(2(5)(-1)=-10\) ✓`],
      S`zéros −1, 5; axe x = 2; sommet (2, −18); ordonnée à l'origine −10`,
      plane({ view: { xmin: -3, xmax: 7, ymin: -20, ymax: 10 }, curves: [{ f: (x) => 2 * (x + 1) * (x - 5), color: "violet" }], points: [{ x: -1, y: 0, label: "(−1, 0)", color: "amber" }, { x: 5, y: 0, label: "(5, 0)", color: "amber" }, { x: 2, y: -18, label: "(2, −18)", color: "blue" }, { x: 0, y: -10, label: "(0, −10)", color: "gray" }], step: { x: 1, y: 4 } })],

    ["Résoudre de deux façons", S`Résous \(x^2+2x=15\) en factorisant et confirme à l'aide d'un graphique.`,
      [S`<b>Réécrire.</b> \(x^2+2x-15=0\).`,
        S`<b>Factoriser.</b> \((x+5)(x-3)=0\Rightarrow x=-5\) ou \(x=3\).`,
        S`<b>Graphique.</b> \(y=x^2+2x-15\) coupe l'axe en \(-5\) et \(3\) ✓`,
        S`<b>Vérifier.</b> \(25-10=15\) ✓; \(9+6=15\) ✓`],
      S`\(x=-5\) ou \(x=3\)`,
      plane({ view: { xmin: -7, xmax: 5, ymin: -18, ymax: 10 }, curves: [{ f: (x) => x * x + 2 * x - 15, color: "violet" }], points: [{ x: -5, y: 0, label: "(−5, 0)", color: "amber" }, { x: 3, y: 0, label: "(3, 0)", color: "amber" }], step: { x: 1, y: 3 } })],

    ["Une équation avec un trinôme complexe", S`Résous \(6x^2+x=2\).`,
      [S`<b>Réécrire.</b> \(6x^2+x-2=0\).`,
        S`<b>Décomposer.</b> \(ac=-12\), \(b=1\) : \(4,-3\). \(6x^2+4x-3x-2=2x(3x+2)-1(3x+2)=(3x+2)(2x-1)\).`,
        S`<b>Résoudre.</b> \(x=-\tfrac23\) ou \(x=\tfrac12\).`,
        S`<b>Vérifier \(x=\tfrac12\).</b> \(6(\tfrac14)+\tfrac12=2\) ✓`],
      S`\(x=-\tfrac23\) ou \(x=\tfrac12\)`,
      plane({ view: { xmin: -1.5, xmax: 1.5, ymin: -3, ymax: 8 }, curves: [{ f: (x) => 6 * x * x + x - 2, color: "violet" }], points: [{ x: -2 / 3, y: 0, label: "(−0.67, 0)", color: "amber" }, { x: 0.5, y: 0, label: "(0.5, 0)", color: "amber" }], step: { x: 0.5, y: 1 } })],

    ["Un problème avec une racine rejetée", S`La longueur d'une affiche rectangulaire dépasse de \(3\) m le double de sa largeur, et son aire est de \(27\) m². Trouve ses dimensions.`,
      [S`<b>Définir.</b> Largeur \(w\), longueur \(2w+3\).`,
        S`<b>Modéliser.</b> \(w(2w+3)=27\Rightarrow2w^2+3w-27=0\).`,
        S`<b>Factoriser.</b> \(ac=-54\), \(b=3\) : \(9,-6\). \((2w+9)(w-3)=0\Rightarrow w=3\) (on rejette \(-4.5\)).`,
        S`<b>Réponse.</b> \(3\) m sur \(9\) m. Vérification : \(27\) ✓`],
      S`3 m sur 9 m`,
      plane({ view: { xmin: -6, xmax: 5, ymin: -32, ymax: 20 }, curves: [{ f: (w) => 2 * w * w + 3 * w - 27, color: "violet" }], points: [{ x: 3, y: 0, label: "(3, 0)", color: "amber" }, { x: -4.5, y: 0, label: "(−4.5, 0) rejeté", color: "red" }], step: { x: 1, y: 5 } })],

    ["Des données à un modèle", S`Les hauteurs d'une balle sont \((0,\,1.0)\), \((0.5,\,4.8)\), \((1,\,7.4)\), \((1.5,\,8.6)\), \((2,\,8.7)\), \((2.5,\,7.3)\), \((3,\,4.6)\). Construis un modèle sous forme canonique et prédis quand elle touche le sol.`,
      [S`<b>Estimer le sommet.</b> Environ \((1.75,\,8.9)\).`,
        S`<b>Trouver \(a\).</b> À l'aide de \((0,\,1.0)\) : \(1=a(3.0625)+8.9\Rightarrow a\approx-2.58\).`,
        S`<b>Modéliser.</b> \(h\approx-2.58(t-1.75)^2+8.9\).`,
        S`<b>Arrivée au sol.</b> \((t-1.75)^2=\frac{8.9}{2.58}\approx3.45\Rightarrow t\approx1.75+1.86=3.61\) s.`,
        S`<b>Vérifier un point.</b> \(t=3\) : \(-2.58(1.5625)+8.9\approx4.87\); valeur réelle \(4.6\) (résidu \(-0.27\)) ✓`],
      S`\(h\approx-2.58(t-1.75)^2+8.9\); touche le sol vers 3.6 s`,
      plane({ view: { xmin: -0.2, xmax: 4, ymin: -0.5, ymax: 10 }, curves: [{ f: (t) => -2.58 * (t - 1.75) ** 2 + 8.9, a: 0, b: 3.61, color: "violet" }], points: [[0, 1], [0.5, 4.8], [1, 7.4], [1.5, 8.6], [2, 8.7], [2.5, 7.3], [3, 4.6]].map(([x, y]) => ({ x, y, label: "", color: "blue" })), step: { x: 0.5, y: 1 }, xlabel: "t (s)", ylabel: "h (m)" })],
  ]),

  practice([
    q("formes", S`Écris \(y=x^2-4x-21\) sous forme factorisée.`, fexpr("(x-7)*(x+3)"), "Produit −21, somme −4.", [S`\((x-7)(x+3)\).`], S`\((x-7)(x+3)\)`),
    q("sommet", S`Entre la coordonnée \(y\) du sommet de \(y=(x-1)(x-9)\).`, num(-16), "Axe x = 5.", [S`\((4)(-4)=-16\).`], S`\(-16\)`),
    q("résoudre", S`Résous \(2x^2-18=0\).`, roots(3, -3), "2(x² − 9).", [S`\(x=\pm3\).`], S`\(\pm3\)`),
    q("compter", S`Combien de racines réelles \(x^2-10x+25=0\) a-t-elle?`, num(1), "Carré parfait.", [S`\((x-5)^2=0\).`], S`\(1\)`),
    q("problème", S`\(h(t)=-5t^2+15t+20\). Entre le temps (s) auquel l'objet arrive au sol.`, num(4), "−5(t² − 3t − 4).", [S`\(-5(t-4)(t+1)=0\Rightarrow t=4\).`], S`\(4\)`),
  ]),

  ...hard([
    ["Concevoir une équation", S`Écris une équation du second degré à coefficients entiers dont les racines sont \(\tfrac23\) et \(-4\), et vérifie-la.`,
      [S`<b>Facteurs.</b> \(x=\tfrac23\Rightarrow3x-2=0\); \(x=-4\Rightarrow x+4=0\).`,
        S`<b>Équation.</b> \((3x-2)(x+4)=0\Rightarrow3x^2+10x-8=0\).`,
        S`<b>Vérification.</b> \(3(\tfrac49)+10(\tfrac23)-8=\tfrac43+\tfrac{20}3-8=8-8=0\) ✓`],
      S`3x² + 10x − 8 = 0`],
    ["Une fenêtre de temps", S`\(h(t)=-5t^2+30t+8\). Pendant combien de temps l'objet est-il à plus de \(33\) m?`,
      [S`<b>Limites.</b> \(-5t^2+30t+8=33\Rightarrow t^2-6t+5=0\Rightarrow t=1,\ 5\).`,
        S`<b>Intervalle.</b> \(1<t<5\) : \(4\) s.`,
        S`<b>Vérification.</b> \(h(3)=-45+90+8=53>33\) ✓`],
      S`4 secondes`,
      plane({ view: { xmin: -0.3, xmax: 6.5, ymin: -2, ymax: 60 }, curves: [{ f: (t) => -5 * t * t + 30 * t + 8, a: 0, b: 6.25, color: "violet" }], lines: [{ m: 0, b: 33, color: "green", dash: true }], points: [{ x: 1, y: 33, label: "(1, 33)", color: "amber" }, { x: 5, y: 33, label: "(5, 33)", color: "amber" }], step: { x: 1, y: 10 } })],
  ], [
    q("hard", S`Une parabole a pour zéros \(-3\) et \(7\) et passe par \((5,\,-32)\). Entre la coordonnée \(y\) du point où elle coupe cet axe.`, num(-42), "Trouve a.", [S`\(-32=a(8)(-2)\Rightarrow a=2\).`, S`\(2(3)(-7)=-42\).`], S`\(-42\)`),
    q("hard", S`Résous \(3x^2=2(5x+4)\).`, roots(4, -2 / 3), "3x² − 10x − 8 = 0.", [S`\((3x+2)(x-4)=0\).`], S`\(x=4,\ -\tfrac23\)`),
    q("hard", S`Le produit de deux entiers positifs consécutifs dépasse leur somme de \(19\). Entre le plus petit.`, num(5), "n(n + 1) = (2n + 1) + 19.", [S`\(n^2+n=2n+20\Rightarrow n^2-n-20=0\Rightarrow(n-5)(n+4)=0\).`, S`\(n=5\); vérification \(5\times6=30=11+19\) ✓`], S`\(5\)`),
    q("hard", S`Un modèle \(y=a(x-4)^2+20\) passe par \((0,\,4)\). Entre la plus grande coordonnée \(x\) des points où il coupe cet axe.`, num(4 + Math.sqrt(20), 0.01), "a = −1.", [S`\(4=16a+20\Rightarrow a=-1\); \((x-4)^2=20\Rightarrow x=4+\sqrt{20}\approx8.47\).`], S`\(\approx8.47\)`),
    q("hard", S`Pour quel \(k\) l'équation \(x^2+kx+16=0\) a-t-elle exactement une racine, avec \(k>0\)?`, num(8), "Carré parfait.", [S`\((x+4)^2\Rightarrow k=8\).`], S`\(8\)`),
  ]),

  wrapUp({
    qas: [
      ["Quelles caractéristiques la forme factorisée donne-t-elle?", "Les zéros directement; l'axe et le sommet en découlent."],
      ["Quand utiliser un graphique plutôt que factoriser?", "Lorsque l'expression ne se factorise pas bien, ou pour compter et estimer les racines."],
      ["Pourquoi vérifier les racines?", "Pour repérer les erreurs et les réponses étrangères."],
      ["Que faire d'une racine qui n'a pas de sens?", "Rejette-la et dis pourquoi."],
      ["Comment juger un modèle de données?", "Vérifie les résidus avec des points que tu n'as pas utilisés, et évite d'extrapoler trop loin."],
    ],
    summary: [
      "Forme factorisée ↔ zéros; axe à mi-chemin; sommet par substitution.",
      "Racines = abscisses à l'origine; résoudre graphiquement ou en factorisant.",
      "Interpréter les racines en contexte.",
      "Construire des modèles à partir des zéros ou du sommet et d'un point.",
    ],
    next: "le chapitre 4 présente le passage à la forme canonique, la complétion du carré et la formule quadratique.",
  }),
];
