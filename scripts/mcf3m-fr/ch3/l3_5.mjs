// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/l3_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M 3.5 — Quadratic Models from Data: scatter plots, choosing a quadratic model, using zeros (factored form)
// or vertex (vertex form) plus a point, comparing with a curve of best fit, predicting and judging reasonableness.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane, tv } from "../lib.mjs";
const S = String.raw;

export const TITLE = "3.5 Modèles du second degré à partir de données";
const dots = (arr, color = "blue") => arr.map(([x, y]) => ({ x, y, label: "", color }));

export const blocks = () => [
  intro({
    icon: "🔬",
    title: "Modèles du second degré à partir de données",
    overview: S`Les mesures réelles — la trajectoire d'une balle lancée, la distance d'arrêt d'une voiture, le profit d'une entreprise — suivent souvent une parabole, mais jamais exactement. Pour construire un <b>modèle du second degré</b>, place les données dans un plan, décide si une parabole convient, puis utilise les caractéristiques visibles pour écrire une équation : deux zéros donnent la forme factorisée \(y=a(x-r)(x-s)\), et un sommet donne la forme canonique \(y=a(x-h)^2+k\). Un autre point des données permet de trouver \(a\). La technologie peut trouver une <b>courbe la mieux ajustée</b>; comparer les deux montre la qualité d'un modèle construit à la main.`,
    goals: [
      "tracer un nuage de points et décider si un modèle du second degré est raisonnable;",
      "écrire un modèle sous forme factorisée à partir de zéros estimés et d'un point;",
      "écrire un modèle sous forme canonique à partir d'un sommet estimé et d'un point;",
      "comparer un modèle construit à la main à une courbe la mieux ajustée à l'aide des résidus;",
      "utiliser un modèle pour prédire, et juger si une prédiction est raisonnable.",
    ],
    curriculum: "A3.1 (recueillir des données qui peuvent être modélisées par une fonction du second degré et les représenter graphiquement), A3.2 (déterminer l'équation de la fonction du second degré qui modélise le mieux un ensemble de données à l'aide de propriétés comme les abscisses à l'origine et le sommet, et la comparer à une courbe la mieux ajustée obtenue par la technologie)",
    prior: [
      [S`Trouve \(a\) si \(y=a(x-2)(x-8)\) passe par \((5,\,18)\).`, S`\(18=a(3)(-3)\Rightarrow a=-2\).`],
      [S`Trouve \(a\) si \(y=a(x-1)^2+4\) passe par \((3,\,12)\).`, S`\(12=4a+4\Rightarrow a=2\).`],
      [S`Que t'apprennent des deuxièmes différences constantes?`, S`Les données suivent une relation du second degré.`],
    ],
    words: [
      ["Nuage de points", "un graphique de points de données", "hauteur en fonction du temps"],
      ["Modèle du second degré", "une équation y = ax² + bx + c qui s'ajuste aux données", "\\(h=-4.9t^2+20t+1\\)"],
      ["Courbe la mieux ajustée", "la courbe la plus proche de tous les points, trouvée par la technologie", "régression du second degré"],
      ["Résidu", "valeur réelle − valeur du modèle", "\\(12.4-12.0=0.4\\)"],
      ["Extrapolation", "prédire à l'extérieur de l'étendue des données — moins fiable", "t = 10 s pour des données allant jusqu'à 4 s"],
    ],
  }),

  section("📌 Des données au modèle", S`
  ${table(["Caractéristique visible", "Utilise", "Ensuite"], [
    ["deux abscisses à l'origine r, s", "\\(y=a(x-r)(x-s)\\)", "substitue un autre point des données pour trouver a"],
    ["un sommet (h, k)", "\\(y=a(x-h)^2+k\\)", "substitue un autre point des données pour trouver a"],
    ["ni l'un ni l'autre clairement visible", "les différences finies ou la technologie", "compare avec une esquisse"],
  ])}
  ${keyIdea(S`Un bon modèle a de petits <b>résidus</b> (réel − prédit) qui ne sont pas tous du même côté. Un modèle construit à la main dépend du point utilisé pour \(a\); une courbe la mieux ajustée utilise tous les points. Les prédictions à l'intérieur de l'étendue des données (interpolation) sont plus fiables que celles à l'extérieur (extrapolation).`)}
  ${plane({ view: { xmin: -0.5, xmax: 9, ymin: -2, ymax: 18 }, curves: [{ f: (x) => -((x - 4) ** 2) + 16, a: 0, b: 8, color: "violet" }], points: dots([[0, 0.4], [1, 6.8], [2, 12.3], [3, 15.2], [4, 15.8], [5, 15.1], [6, 12.2], [7, 7.1], [8, 0.3]]), step: { x: 1, y: 2 } }, "Des données proches du modèle y = −(x − 4)² + 16; les points sont juste au-dessus et au-dessous de la courbe.")}`),

  widget("quadFit", {}),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Pour trouver a, utilise un point des données qui n'est NI sur l'axe NI le sommet; sinon, l'équation donne 0 = 0.",
    "Les zéros ou les sommets estimés sont des approximations — dis « modèle », pas « équation exacte ».",
    "Vérifie le modèle avec un point que tu n'as pas utilisé.",
    "Ne te fie pas aux prédictions loin à l'extérieur des données (une balle modélisée pourrait « voler » pour toujours).",
    "Regarde d'abord le nuage de points : des données qui montent de plus en plus vite peuvent être exponentielles, et non du second degré.",
  ])}`),

  examples([
    ["Modèle à partir des zéros", S`On a noté la hauteur (m) d'une petite fusée :` + tv([[0, 0], [1, 34], [2, 61], [3, 74], [4, 82], [5, 76], [6, 59], [7, 36], [8, 1]], "t (s)", "h (m)") + S`Construis un modèle à l'aide des zéros, et teste-le en \(t=2\).`,
      [S`<b>Zéros.</b> La fusée part en \(t=0\) et retombe près de \(t=8\). Utilise \(h=a\,t(t-8)\).`,
        S`<b>Trouver \(a\).</b> Utilise un point du milieu, \((4,\,82)\) : \(82=a(4)(-4)=-16a\Rightarrow a\approx-5.1\).`,
        S`<b>Modéliser.</b> \(h=-5.1t(t-8)\).`,
        S`<b>Tester en \(t=2\).</b> \(h=-5.1(2)(-6)=61.2\); valeur réelle \(61\). Résidu \(61-61.2=-0.2\) ✓ petit.`,
        S`<b>Interpréter.</b> Maximum en \(t=4\), environ \(82\) m; le modèle s'ajuste bien à l'intérieur des données.`],
      S`\(h\approx-5.1t(t-8)\)`,
      plane({ view: { xmin: -0.5, xmax: 9, ymin: -5, ymax: 95 }, curves: [{ f: (t) => -5.1 * t * (t - 8), a: 0, b: 8, color: "violet" }], points: dots([[0, 0], [1, 34], [2, 61], [3, 74], [4, 82], [5, 76], [6, 59], [7, 36], [8, 1]]), step: { x: 1, y: 10 }, xlabel: "t (s)", ylabel: "h (m)" })],

    ["Modèle à partir d'un sommet", S`Le jet d'une fontaine (distance horizontale \(x\) m, hauteur \(y\) m) passe par \((0,\,0.5)\), \((1,\,2.3)\), \((2,\,3.4)\), \((3,\,3.6)\), \((4,\,3.1)\), \((5,\,1.8)\). Construis un modèle sous forme canonique.`,
      [S`<b>Estimer le sommet.</b> Les plus grandes valeurs sont près de \(x=3\) : prends environ \((2.8,\,3.7)\) comme sommet.`,
        S`<b>Forme.</b> \(y=a(x-2.8)^2+3.7\).`,
        S`<b>Trouver \(a\).</b> Utilise \((0,\,0.5)\) : \(0.5=a(7.84)+3.7\Rightarrow a=\frac{-3.2}{7.84}\approx-0.41\).`,
        S`<b>Modéliser.</b> \(y\approx-0.41(x-2.8)^2+3.7\).`,
        S`<b>Tester en \(x=5\).</b> \(-0.41(4.84)+3.7\approx1.72\); valeur réelle \(1.8\) : résidu \(\approx0.08\) ✓`],
      S`\(y\approx-0.41(x-2.8)^2+3.7\)`,
      plane({ view: { xmin: -0.5, xmax: 6.5, ymin: -0.5, ymax: 4.5 }, curves: [{ f: (x) => -0.41 * (x - 2.8) ** 2 + 3.7, a: 0, b: 6, color: "violet" }], points: dots([[0, 0.5], [1, 2.3], [2, 3.4], [3, 3.6], [4, 3.1], [5, 1.8]]), step: { x: 1, y: 0.5 } })],

    ["Une parabole est-elle raisonnable?", S`Une tasse de thé refroidit : les températures (°C) à \(t=0,5,10,15,20\) min sont \(90,\,72,\,58,\,48,\,40\). Un modèle du second degré est-il raisonnable?`,
      [S`<b>Différences.</b> Premières : \(-18,-14,-10,-8\). Deuxièmes : \(4,4,2\) — à peu près constantes, mais pas exactement.`,
        S`<b>Forme au fil du temps.</b> Une parabole ouverte vers le haut finirait par remonter; le thé se réchaufferait donc tout seul. C'est impossible.`,
        S`<b>Conclusion.</b> Une fonction du second degré s'ajuste assez bien à ces cinq points, mais elle prédirait plus tard des valeurs absurdes. Une courbe de refroidissement se stabilise à la température de la pièce; c'est une régularité exponentielle (chapitre 7).`,
        S`<b>Leçon à retenir.</b> Vérifie à la fois les nombres et le sens physique d'un modèle.`],
      S`seulement pour une courte durée; une courbe de refroidissement est mieux modélisée par une fonction exponentielle`,
      plane({ view: { xmin: -1, xmax: 45, ymin: 0, ymax: 100 }, curves: [{ f: (t) => 0.06 * (t - 30) ** 2 + 36, a: 0, b: 45, color: "red" }], points: dots([[0, 90], [5, 72], [10, 58], [15, 48], [20, 40]]), step: { x: 5, y: 10 }, xlabel: "t (min)", ylabel: "T (°C)" })],

    ["Comparer avec une courbe la mieux ajustée", S`Pour les données de la fusée de l'exemple 1, la technologie donne la courbe la mieux ajustée \(h=-5.05t^2+40.6t+0.2\). Compare sa prédiction en \(t=6\) avec le modèle construit à la main \(h=-5.1t(t-8)\) et la valeur réelle \(59\).`,
      [S`<b>À la main.</b> \(-5.1(6)(-2)=61.2\); résidu \(59-61.2=-2.2\).`,
        S`<b>Mieux ajustée.</b> \(-5.05(36)+40.6(6)+0.2=-181.8+243.6+0.2=62.0\); résidu \(59-62.0=-3.0\).`,
        S`<b>Comparer.</b> Les deux surestiment ici, mais la courbe la mieux ajustée équilibre les erreurs sur les neuf points, alors que le modèle construit à la main a été forcé de passer par un point.`,
        S`<b>Conclusion.</b> Les deux modèles sont proches (à environ \(1\) m près), donc le modèle construit à la main est une approximation raisonnable.`],
      S`à la main 61.2 m, mieux ajustée 62.0 m, réel 59 m; les deux sont raisonnables`,
      plane({ view: { xmin: -0.5, xmax: 9, ymin: -5, ymax: 95 }, curves: [{ f: (t) => -5.1 * t * (t - 8), a: 0, b: 8, color: "violet" }, { f: (t) => -5.05 * t * t + 40.6 * t + 0.2, a: 0, b: 8.05, color: "green" }], points: dots([[6, 59]], "red"), step: { x: 1, y: 10 }, xlabel: "t (s)", ylabel: "h (m)" })],

    ["Prédire et juger", S`La distance d'arrêt \(d\) (m) d'une voiture à la vitesse \(v\) (km/h) est modélisée par \(d=0.006v^2+0.2v\) pour \(30\le v\le110\). Prédis \(d\) à \(80\) km/h et à \(160\) km/h, et commente.`,
      [S`<b>À 80 km/h.</b> \(0.006(6400)+0.2(80)=38.4+16=54.4\) m.`,
        S`<b>À 160 km/h.</b> \(0.006(25\,600)+32=153.6+32=185.6\) m.`,
        S`<b>Juger.</b> \(80\) est à l'intérieur de l'étendue des données (interpolation) : fiable. \(160\) est loin à l'extérieur (extrapolation) : le modèle pourrait ne plus être valable (les pneus et les freins se comportent autrement), donc sois prudent.`,
        S`<b>Sens.</b> Doubler la vitesse de \(80\) à \(160\) fait plus que tripler la distance d'arrêt — le terme en \(v^2\) domine.`],
      S`environ 54 m (fiable) et 186 m (extrapolation, moins fiable)`,
      plane({ view: { xmin: 0, xmax: 170, ymin: 0, ymax: 200 }, curves: [{ f: (v) => 0.006 * v * v + 0.2 * v, a: 30, b: 110, color: "violet" }, { f: (v) => 0.006 * v * v + 0.2 * v, a: 110, b: 165, color: "gray" }], points: [{ x: 80, y: 54.4, label: "(80, 54.4)", color: "amber" }, { x: 160, y: 185.6, label: "(160, 185.6)", color: "red" }], step: { x: 20, y: 20 }, xlabel: "v", ylabel: "d" })],
  ]),

  practice([
    q("zéros", S`Des données ont des zéros près de \(x=0\) et \(x=10\) et passent par \((5,\,50)\). Entre \(a\) dans \(y=ax(x-10)\).`, num(-2), "50 = a(5)(−5).", [S`\(a=-2\).`], S`\(-2\)`),
    q("sommet", S`Des données ont un sommet près de \((3,\,20)\) et passent par \((0,\,2)\). Entre \(a\) dans \(y=a(x-3)^2+20\).`, num(-2), "2 = 9a + 20.", [S`\(9a=-18\).`], S`\(-2\)`),
    q("résidu", S`Un modèle prédit \(42.5\); la valeur réelle est \(41.3\). Entre le résidu.`, num(-1.2, 1e-9), "réel − prédit.", [S`\(41.3-42.5=-1.2\).`], S`\(-1.2\)`),
    q("raisonnable", S`Quelle prédiction est la moins fiable pour un modèle construit à partir de données avec \(0\le x\le10\)?`, choice(["x = 25", "x = 5", "x = 9.5", "x = 0.5"], 0), "Extrapolation.", [S`\(25\) est loin à l'extérieur des données.`], S`\(x=25\)`),
    q("prédire", S`À l'aide de \(h=-4.9t^2+19.6t+2\), prédis la hauteur (m) en \(t=2\).`, num(21.6, 0.01), "Substitue.", [S`\(-19.6+39.2+2=21.6\).`], S`\(21.6\)`),
  ]),

  ...hard([
    ["Construire et utiliser un modèle", S`Le câble d'un pont est suspendu entre deux tours distantes de \(80\) m; son point le plus bas, à mi-chemin, est à \(5\) m au-dessus de la route et le haut des tours est à \(45\) m. Modélise le câble et trouve sa hauteur à \(10\) m d'une tour.`,
      [S`<b>Axes.</b> Place la tour de gauche en \(x=0\) : sommet \((40,\,5)\), point \((0,\,45)\).`,
        S`<b>Trouver \(a\).</b> \(45=a(1600)+5\Rightarrow a=0.025\).`,
        S`<b>Modéliser.</b> \(y=0.025(x-40)^2+5\).`,
        S`<b>En \(x=10\).</b> \(0.025(900)+5=22.5+5=27.5\) m.`],
      S`y = 0.025(x − 40)² + 5; 27.5 m de hauteur à 10 m d'une tour`,
      plane({ view: { xmin: -2, xmax: 82, ymin: 0, ymax: 50 }, curves: [{ f: (x) => 0.025 * (x - 40) ** 2 + 5, a: 0, b: 80, color: "violet" }], points: [{ x: 40, y: 5, label: "(40, 5)", color: "amber" }, { x: 10, y: 27.5, label: "(10, 27.5)", color: "blue" }], step: { x: 10, y: 5 } })],
    ["Deux choix pour a", S`Les données d'un projectile ont des zéros en \(0\) et \(6\). Le point \((1,\,24)\) donne une valeur de \(a\); le point \((3,\,46)\) en donne une autre. Trouve les deux et décide quel modèle est le meilleur si l'on a aussi mesuré \((5,\,25)\).`,
      [S`<b>À partir de \((1,\,24)\).</b> \(24=a(1)(-5)\Rightarrow a=-4.8\).`,
        S`<b>À partir de \((3,\,46)\).</b> \(46=a(3)(-3)\Rightarrow a\approx-5.11\).`,
        S`<b>Tester \((5,\,25)\).</b> Modèle 1 : \(-4.8(5)(-1)=24\) (résidu \(1\)); modèle 2 : \(-5.11(5)(-1)\approx25.6\) (résidu \(-0.6\)).`,
        S`<b>Décider.</b> Le modèle 2 a le plus petit résidu au point de test, donc il s'ajuste mieux.`],
      S`a = −4.8 ou a ≈ −5.11; le second s'ajuste mieux à (5, 25)`],
  ], [
    q("hard", S`Un modèle parabolique a pour zéros \(2\) et \(14\) et passe par \((8,\,72)\). Entre \(a\).`, num(-2), "72 = a(6)(−6).", [S`\(a=-2\).`], S`\(-2\)`),
    q("hard", S`Pour le modèle \(y=-2(x-2)(x-14)\), prédis \(y\) en \(x=4\).`, num(40), "−2(2)(−10).", [S`\(40\).`], S`\(40\)`),
    q("hard", S`Un modèle sous forme canonique \(y=a(x-6)^2+30\) passe par \((2,\,22)\). Prédis \(y\) en \(x=11\).`, num(17.5, 0.01), "Trouve d'abord a.", [S`\(22=16a+30\Rightarrow a=-0.5\).`, S`\(-0.5(25)+30=17.5\).`], S`\(17.5\)`),
    q("hard", S`Deux modèles prédisent \(31.4\) et \(29.8\) en un point où la valeur réelle est \(30.5\). Entre la valeur absolue du plus petit résidu.`, num(0.7, 1e-9), "Compare |30.5 − 31.4| et |30.5 − 29.8|.", [S`\(0.9\) et \(0.7\) : le plus petit est \(0.7\).`], S`\(0.7\)`),
    q("hard", S`Un câble est modélisé par \(y=0.02(x-50)^2+3\) entre des tours situées en \(x=0\) et \(x=100\). Entre la hauteur des tours.`, num(53), "x = 0.", [S`\(0.02(2500)+3=53\).`], S`\(53\)`),
  ]),

  wrapUp({
    qas: [
      ["Comment savoir qu'une parabole convient?", "Le nuage de points a la forme d'une parabole et les deuxièmes différences sont à peu près constantes — et la forme a un sens physique."],
      ["Quelle forme utiliser?", "La forme factorisée si les zéros sont visibles, la forme canonique si le sommet est visible."],
      ["Comment trouver a?", "Substitue un point des données qui n'est ni un zéro ni le sommet."],
      ["Qu'est-ce qu'un résidu?", "La valeur réelle moins la valeur prédite; de petits résidus répartis des deux côtés indiquent un bon ajustement."],
      ["Pourquoi être prudent avec l'extrapolation?", "La régularité peut changer à l'extérieur de l'étendue des données."],
    ],
    summary: [
      "Place les points, décide, puis modélise avec les zéros ou le sommet et un autre point.",
      "Vérifie le modèle avec d'autres points des données (résidus).",
      "La courbe la mieux ajustée utilise tous les points.",
      "L'interpolation est fiable; l'extrapolation est risquée.",
    ],
    next: "la leçon 3.6 révise le chapitre 3.",
  }),
];
