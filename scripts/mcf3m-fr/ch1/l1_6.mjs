// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/l1_6.mjs — modifier i18n/, pas ce fichier.
// MCF3M 1.6 — Graphing Quadratics in Vertex Form: combining a, h and k, the mapping rule (x, y) → (x + h, ay + k),
// the step pattern, equation from vertex + point, domain/range and a context.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, expr, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "1.6 Tracer une parabole à partir de la forme canonique";
const P0 = { f: (x) => x * x, color: "gray" };

export const blocks = () => [
  intro({
    icon: "🎯",
    title: "Tracer une parabole à partir de la forme canonique",
    overview: S`L'équation \(f(x)=a(x-h)^2+k\) s'appelle la <b>forme canonique</b>; on y lit directement le sommet \((h,\,k)\). Combiner les trois transformations de la leçon 1.5 donne une façon rapide et fiable d'esquisser toute parabole : place le sommet, puis éloigne-toi de lui en suivant la régularité \(1,\,3,\,5\) multipliée par \(a\). Dans l'autre sens, un sommet et un autre point suffisent pour trouver l'équation d'une parabole, y compris celles qui modélisent des arches et des sauts réels.`,
    goals: [
      "donner le sommet, l'axe de symétrie, le sens de l'ouverture et le facteur d'étirement à partir de \\(a(x-h)^2+k\\);",
      "appliquer la règle de transformation \\((x,\\,y)\\to(x+h,\\,ay+k)\\) aux points clés de \\(y=x^2\\);",
      "esquisser \\(y=a(x-h)^2+k\\) à l'aide de la régularité des pas \\(a,\\,3a,\\,5a\\);",
      "donner le domaine et l'image, ainsi que le nombre de points d'intersection avec l'axe des \\(x\\), à partir de la forme canonique;",
      "déterminer l'équation d'une parabole à partir de son sommet et d'un autre point, y compris en contexte.",
    ],
    curriculum: "A2.6 (esquisser le graphique de g(x) = a(x − h)² + k en appliquant une ou plusieurs transformations au graphique de f(x) = x²), A2.4 (restrictions sur le domaine et l'image en contexte), A3.2 (déterminer l'équation d'un modèle du second degré à l'aide du sommet et des transformations)",
    prior: [
      [S`Que fait \(h=-3\) à \(y=x^2\)?`, S`Elle est déplacée de \(3\) unités vers la gauche; la parenthèse est \((x+3)\).`],
      [S`Trouve l'image de \((2,\,4)\) par \(y=-x^2\).`, S`\((2,\,-4)\).`],
      [S`Résous \(4=a(2)^2\).`, S`\(a=1\).`],
    ],
    words: [
      ["Forme canonique", "\\(y=a(x-h)^2+k\\)", "\\(y=2(x-1)^2-8\\)"],
      ["Sommet", "\\((h,\\,k)\\), le point où la courbe change de direction", "\\((1,\\,-8)\\)"],
      ["Axe de symétrie", "la droite verticale \\(x=h\\)", "\\(x=1\\)"],
      ["Règle de transformation", "\\((x,\\,y)\\to(x+h,\\,ay+k)\\)", "\\((2,4)\\to(3,\\,0)\\)"],
      ["Régularité des pas", "à partir du sommet : 1, 2, 3 de côté → a, 4a, 9a vers le haut", "a = 2 : 2, 8, 18 vers le haut"],
    ],
  }),

  section("📌 Une seule règle pour les trois transformations", S`
  <p>Applique d'abord l'étirement ou la réflexion (multiplie \(y\) par \(a\)), puis les translations (ajoute \(h\) à \(x\) et \(k\) à \(y\)). En une ligne, la <b>règle de transformation</b> est</p>
  <p style="text-align:center;font-size:1.15em;">\((x,\,y)\ \to\ (x+h,\ a\,y+k)\)</p>
  ${table(["Point de y = x²", "Multiplier y par a = 2", "Puis déplacer h = 1, k = −8"], [
    ["\\((0,\\,0)\\)", "\\((0,\\,0)\\)", "\\((1,\\,-8)\\) sommet"],
    ["\\((\\pm1,\\,1)\\)", "\\((\\pm1,\\,2)\\)", "\\((2,\\,-6)\\), \\((0,\\,-6)\\)"],
    ["\\((\\pm2,\\,4)\\)", "\\((\\pm2,\\,8)\\)", "\\((3,\\,0)\\), \\((-1,\\,0)\\)"],
  ])}
  ${keyIdea(S`<b>Régularité des pas.</b> Pour \(y=x^2\), s'éloigner de \(1,\,2,\,3\) unités du sommet fait monter le graphique de \(1,\,4,\,9\). Pour \(y=a(x-h)^2+k\), ces montées deviennent \(a,\,4a,\,9a\) : de façon équivalente, des pas consécutifs de \(a,\,3a,\,5a\).`)}
  ${plane({ view: { xmin: -4, xmax: 6, ymin: -9, ymax: 6 }, curves: [P0, { f: (x) => 2 * (x - 1) ** 2 - 8, color: "violet" }], vlines: [{ x: 1, color: "green", dash: true }], points: [{ x: 1, y: -8, label: "(1, −8)", color: "amber" }, { x: 2, y: -6, label: "(2, −6)", color: "violet" }, { x: 3, y: 0, label: "(3, 0)", color: "violet" }, { x: -1, y: 0, label: "(−1, 0)", color: "violet" }], step: { x: 1, y: 1 } }, "y = 2(x − 1)² − 8 à partir de y = x² : étirement de facteur 2, 1 vers la droite, 8 vers le bas.")}`),

  widget("funcTransform", { letters: "dc", parent: "x2", parents: ["x2"], show: ["a", "d", "c"], init: { a: 2, k: 1, d: 1, c: -3 } }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Lis h avec le signe contraire : y = −(x + 5)² + 2 a pour sommet (−5, 2).",
    "Multiplie par a AVANT d'ajouter k : (2, 4) → (2 + h, 4a + k), et non (2 + h, 4 + k)·a.",
    "a étire les distances verticales à partir du sommet, pas à partir de l'axe des x.",
    "Ouverte vers le haut avec k > 0 : AUCUNE abscisse à l'origine; ouverte vers le bas avec k > 0 : deux.",
    "Pour trouver a, utilise un point qui n'est pas le sommet.",
  ])}`),

  examples([
    ["Lire les caractéristiques", S`Pour \(f(x)=-3(x+2)^2+5\), donne le sommet, l'axe de symétrie, le sens de l'ouverture, le facteur d'étirement, le domaine, l'image et le nombre de points d'intersection avec l'axe des \(x\).`,
      [S`<b>Reconnaître la forme.</b> Compare avec \(a(x-h)^2+k\) : \(x+2=x-(-2)\), donc \(a=-3\), \(h=-2\), \(k=5\).`,
        S`<b>Sommet et axe.</b> Sommet \((h,\,k)=(-2,\,5)\); axe de symétrie \(x=-2\).`,
        S`<b>Forme.</b> \(a<0\) : ouverte vers le bas; \(|a|=3\) : étirement vertical de facteur \(3\) (plus étroite que \(y=x^2\)).`,
        S`<b>Domaine et image.</b> \(D=\{x\in\mathbb{R}\}\); le sommet est un maximum, donc \(I=\{y\in\mathbb{R}\mid y\le5\}\).`,
        S`<b>Intersections avec l'axe des \(x\).</b> Le point le plus haut est au-dessus de l'axe des \(x\) et la parabole est ouverte vers le bas, donc elle coupe l'axe <b>deux fois</b>.`,
        S`<b>Vérification.</b> \(f(-1)=-3(1)^2+5=2\) et \(f(-3)=2\) : symétrie par rapport à \(x=-2\) ✓. \(f(0)=-12+5=-7<0\), donc le graphique a bien traversé l'axe ✓`],
      S`sommet (−2, 5), axe x = −2, ouverte vers le bas, étirement 3, D = ℝ, I : y ≤ 5, deux abscisses à l'origine`,
      plane({ view: { xmin: -6, xmax: 2, ymin: -8, ymax: 7 }, curves: [{ f: (x) => -3 * (x + 2) ** 2 + 5, color: "violet" }], vlines: [{ x: -2, color: "green", dash: true }], points: [{ x: -2, y: 5, label: "(−2, 5)", color: "amber" }, { x: -1, y: 2, label: "(−1, 2)", color: "violet" }, { x: -3, y: 2, label: "(−3, 2)", color: "violet" }, { x: 0, y: -7, label: "(0, −7)", color: "blue" }], step: { x: 1, y: 1 } })],

    ["Esquisser avec la règle de transformation", S`Esquisse \(g(x)=\tfrac12(x-3)^2-2\) en trouvant l'image des cinq points clés de \(y=x^2\).`,
      [S`<b>Paramètres.</b> \(a=\tfrac12\), \(h=3\), \(k=-2\). Règle : \((x,\,y)\to\left(x+3,\ \tfrac12y-2\right)\).`,
        S`<b>Transformer.</b> \((0,0)\to(3,\,-2)\); \((1,1)\to(4,\,-1.5)\); \((-1,1)\to(2,\,-1.5)\); \((2,4)\to(5,\,0)\); \((-2,4)\to(1,\,0)\).`,
        S`<b>Interpréter.</b> Sommet \((3,\,-2)\), ouverte vers le haut, comprimée d'un facteur \(\tfrac12\) (plus large). Les points \((1,\,0)\) et \((5,\,0)\) sont sur l'axe des \(x\).`,
        S`<b>Vérifier par substitution.</b> \(g(5)=\tfrac12(2)^2-2=2-2=0\) ✓, \(g(4)=\tfrac12-2=-1.5\) ✓`,
        S`<b>Point supplémentaire.</b> Pour voir plus large : \((\pm3,\,9)\to(6,\,2.5)\) et \((0,\,2.5)\), donc la courbe coupe l'axe des \(y\) en \(2.5\) ✓`],
      S`sommet (3, −2); points (2, −1.5), (4, −1.5), (1, 0), (5, 0); ordonnée à l'origine 2.5`,
      plane({ view: { xmin: -1, xmax: 7, ymin: -3, ymax: 4 }, curves: [{ f: (x) => 0.5 * (x - 3) ** 2 - 2, color: "violet" }], points: [{ x: 3, y: -2, label: "(3, −2)", color: "amber" }, { x: 4, y: -1.5, label: "(4, −1.5)", color: "violet" }, { x: 1, y: 0, label: "(1, 0)", color: "violet" }, { x: 5, y: 0, label: "(5, 0)", color: "violet" }, { x: 0, y: 2.5, label: "(0, 2.5)", color: "blue" }], step: { x: 1, y: 1 } })],

    ["L'ordre des transformations en mots", S`Décris, dans l'ordre, les transformations qui font passer de \(y=x^2\) à \(y=-2(x-4)^2+7\), et donne l'image de \((-1,\,1)\).`,
      [S`<b>D'abord l'étirement et la réflexion.</b> \(a=-2\) : un étirement vertical de facteur \(2\) et une réflexion par rapport à l'axe des \(x\). Le point devient \((-1,\,-2)\).`,
        S`<b>Translation horizontale.</b> \(h=4\) : \(4\) unités vers la droite. Le point devient \((3,\,-2)\).`,
        S`<b>Translation verticale.</b> \(k=7\) : \(7\) unités vers le haut. Le point devient \((3,\,5)\).`,
        S`<b>Même réponse en une ligne.</b> \((x,\,y)\to(x+4,\,-2y+7)\) : \((-1,\,1)\to(3,\,-2+7)=(3,\,5)\) ✓`,
        S`<b>Vérifier par substitution.</b> \(-2(3-4)^2+7=-2+7=5\) ✓`,
        S`<b>Pourquoi cet ordre.</b> Déplacer d'abord vers le haut, puis étirer, étirerait aussi le \(7\) en \(-14\) — un graphique différent. Étire avant de déplacer.`],
      S`étirement de facteur 2, réflexion par rapport à l'axe des x, 4 vers la droite, 7 vers le haut; (−1, 1) → (3, 5)`,
      plane({ view: { xmin: -2, xmax: 8, ymin: -4, ymax: 9 }, curves: [P0, { f: (x) => -2 * (x - 4) ** 2 + 7, color: "violet" }], points: [{ x: -1, y: 1, label: "(−1, 1)", color: "gray" }, { x: 3, y: 5, label: "(3, 5)", color: "amber" }, { x: 4, y: 7, label: "(4, 7)", color: "violet" }], step: { x: 1, y: 1 } })],

    ["Équation à partir du sommet et d'un point", S`Une parabole a pour sommet \((-1,\,-6)\) et passe par \((1,\,2)\). Trouve son équation sous forme canonique et son point d'intersection avec l'axe des \(y\).`,
      [S`<b>Partir du sommet.</b> \(h=-1\), \(k=-6\) : \(y=a(x+1)^2-6\). Seul \(a\) est inconnu.`,
        S`<b>Substituer l'autre point.</b> \((1,\,2)\) : \(2=a(1+1)^2-6=4a-6\).`,
        S`<b>Résoudre.</b> \(4a=8\Rightarrow a=2\). Donc \(y=2(x+1)^2-6\).`,
        S`<b>Intersection avec l'axe des \(y\).</b> \(x=0\) : \(2(1)^2-6=-4\).`,
        S`<b>Vérification.</b> Le symétrique de \((1,\,2)\) par rapport à \(x=-1\) est \((-3,\,2)\) : \(2(-2)^2-6=2\) ✓`],
      S`\(y=2(x+1)^2-6\); ordonnée à l'origine \(-4\)`,
      plane({ view: { xmin: -5, xmax: 3, ymin: -7, ymax: 5 }, curves: [{ f: (x) => 2 * (x + 1) ** 2 - 6, color: "violet" }], points: [{ x: -1, y: -6, label: "(−1, −6)", color: "amber" }, { x: 1, y: 2, label: "(1, 2)", color: "blue" }, { x: -3, y: 2, label: "(−3, 2)", color: "violet" }, { x: 0, y: -4, label: "(0, −4)", color: "violet" }], step: { x: 1, y: 1 } })],

    ["L'arche d'un pont", S`Une arche parabolique a une portée de \(40\) m au niveau du sol et une hauteur de \(16\) m au centre. Place l'origine au pied gauche et trouve son équation, puis trouve la hauteur à \(5\) m de l'un ou l'autre des pieds.`,
      [S`<b>Modéliser.</b> Pieds en \((0,\,0)\) et \((40,\,0)\); le centre est à mi-chemin, \(x=20\), donc le sommet est \((20,\,16)\) : \(h(x)=a(x-20)^2+16\).`,
        S`<b>Trouver \(a\).</b> Utilise \((0,\,0)\) : \(0=a(0-20)^2+16=400a+16\Rightarrow a=-\tfrac{16}{400}=-0.04\).`,
        S`<b>Équation.</b> \(h(x)=-0.04(x-20)^2+16\), domaine \(0\le x\le40\), image \(0\le h\le16\).`,
        S`<b>Hauteur à 5 m.</b> \(h(5)=-0.04(-15)^2+16=-0.04(225)+16=-9+16=7\) m. Par symétrie, \(h(35)=7\) m aussi.`,
        S`<b>Vérification.</b> \(h(40)=-0.04(400)+16=0\) ✓ (pied droit).`],
      S`\(h(x)=-0.04(x-20)^2+16\); 7 m de hauteur, à 5 m de chaque pied`,
      plane({ view: { xmin: -2, xmax: 42, ymin: -2, ymax: 20 }, curves: [{ f: (x) => -0.04 * (x - 20) ** 2 + 16, a: 0, b: 40, color: "violet" }], points: [{ x: 20, y: 16, label: "(20, 16)", color: "amber" }, { x: 5, y: 7, label: "(5, 7)", color: "blue" }, { x: 35, y: 7, label: "(35, 7)", color: "blue" }], step: { x: 5, y: 2 }, xlabel: "x (m)", ylabel: "h (m)" })],
  ]),

  practice([
    q("caractéristiques", S`Entre la coordonnée \(y\) du sommet de \(y=4(x-7)^2-11\).`, num(-11), "Sommet (h, k).", [S`Sommet \((7,\,-11)\).`], S`\(-11\)`),
    q("caractéristiques", S`En combien de points l'axe des \(x\) est-il coupé par \(y=-\tfrac13(x+2)^2-4\)?`, num(0), "Ouverte vers le bas à partir d'un sommet situé sous l'axe.", [S`Maximum \(-4<0\) : le graphique n'atteint jamais l'axe des \(x\).`], S`\(0\)`),
    q("transformer", S`Avec \(y=3(x+1)^2-5\), le point \((2,\,4)\) de \(y=x^2\) a pour image \((p,\,q)\). Entre \(q\).`, num(7), "(x, y) → (x − 1, 3y − 5).", [S`\(3(4)-5=7\), donc \((1,\,7)\).`], S`\(7\)`),
    q("équation", S`Une parabole a pour sommet \((2,\,1)\) et passe par \((4,\,13)\). Entre son équation.`, expr("3*(x-2)^2+1", false), "y = a(x − 2)² + 1; substitue (4, 13).", [S`\(13=4a+1\Rightarrow a=3\).`], S`\(y=3(x-2)^2+1\)`),
    q("image", S`Quelle est l'image de \(y=-(x-6)^2+2\)?`, choice(["y ≤ 2", "y ≥ 2", "y ≤ 6", "y ≥ −6"], 0), "Ouverte vers le bas; le maximum est k.", [S`\(\{y\in\mathbb{R}\mid y\le2\}\).`], S`\(y\le2\)`),
  ]),

  ...hard([
    ["Un tir au basketball", S`Un ballon quitte les mains d'une joueuse en \((0,\,2)\) (mètres) et atteint sa hauteur maximale de \(4.5\) m à une distance horizontale de \(5\) m. Le panier est à \(3.05\) m de hauteur et à \(8.5\) m de distance. Le ballon est-il à la hauteur du panier lorsqu'il arrive à cette distance?`,
      [S`<b>Forme canonique :</b> \(h(x)=a(x-5)^2+4.5\).`,
        S`<b>Utiliser \((0,\,2)\) :</b> \(2=25a+4.5\Rightarrow a=-0.1\).`,
        S`<b>En \(x=8.5\) :</b> \(h=-0.1(3.5)^2+4.5=-0.1(12.25)+4.5=-1.225+4.5=3.275\) m.`,
        S`<b>Comparer :</b> \(3.275>3.05\) : à la distance du panier, le ballon est à environ \(0.23\) m au-dessus du panier, donc ce tir est un peu trop long.`],
      S`h(x) = −0.1(x − 5)² + 4.5 donne 3.275 m à 8.5 m : environ 0.23 m au-dessus du panier`,
      plane({ view: { xmin: -0.5, xmax: 11, ymin: -0.5, ymax: 5.5 }, curves: [{ f: (x) => -0.1 * (x - 5) ** 2 + 4.5, a: 0, b: 11, color: "violet" }], lines: [{ m: 0, b: 3.05, color: "red", dash: true }], points: [{ x: 0, y: 2, label: "(0, 2)", color: "blue" }, { x: 5, y: 4.5, label: "(5, 4.5)", color: "amber" }, { x: 8.5, y: 3.275, label: "(8.5, 3.28)", color: "red" }], step: { x: 1, y: 1 }, xlabel: "x (m)", ylabel: "h (m)" })],
    ["Quel k donne une abscisse à l'origine donnée?", S`Pour \(y=2(x-3)^2+k\), trouve \(k\) pour que \(x=1\) soit sur l'axe des \(x\), puis trouve l'autre point d'intersection.`,
      [S`<b>Substituer \((1,\,0)\) :</b> \(0=2(1-3)^2+k=8+k\Rightarrow k=-8\).`,
        S`<b>Symétrie :</b> l'axe est \(x=3\); \(x=1\) est à \(2\) unités à gauche, donc l'autre point d'intersection est à \(2\) unités à droite, \(x=5\).`,
        S`<b>Vérification :</b> \(2(5-3)^2-8=0\) ✓`],
      S`k = −8; l'autre abscisse à l'origine est x = 5`],
  ], [
    q("hard", S`Une parabole a pour sommet \((-3,\,8)\) et coupe l'axe des \(y\) en \(-10\). Entre \(a\).`, num(-2), "Substitue (0, −10).", [S`\(-10=a(3)^2+8\Rightarrow9a=-18\Rightarrow a=-2\).`], S`\(-2\)`),
    q("hard", S`\(y=a(x-h)^2+k\) passe par \((1,\,5)\), \((5,\,5)\) et \((3,\,-3)\), où \((3,-3)\) est le sommet. Entre \(a\).`, num(2), "Axe x = 3; utilise (1, 5).", [S`\(5=a(1-3)^2-3\Rightarrow4a=8\Rightarrow a=2\).`], S`\(2\)`),
    q("hard", S`Une arche \(h(x)=-0.5(x-6)^2+18\) (en mètres) repose sur le sol. Entre la largeur de sa base.`, num(12), "Résous h(x) = 0.", [S`\((x-6)^2=36\Rightarrow x=0\) ou \(x=12\).`, S`Largeur \(=12\) m.`], S`\(12\)`),
    q("hard", S`\(y=a(x+1)^2+k\) passe par \((1,\,5)\) et \((3,\,29)\). Entre \(k\).`, num(-3), "Deux équations en a et k.", [S`\(4a+k=5\), \(16a+k=29\Rightarrow12a=24\Rightarrow a=2\), \(k=-3\).`], S`\(-3\)`),
    q("hard", S`Une arche \(h(x)=-0.5(x-6)^2+k\) (en mètres) mesure \(12\) m de largeur à la base. Entre sa hauteur \(k\).`, num(18), "Les pieds sont en x = 0 et x = 12.", [S`\(h(0)=0\Rightarrow-0.5(36)+k=0\Rightarrow k=18\).`], S`\(18\)`),
  ]),

  wrapUp({
    qas: [
      ["Que puis-je lire directement dans la forme canonique?", "Le sommet (h, k), l'axe x = h, le sens de l'ouverture (signe de a) et le facteur d'étirement |a|."],
      ["Quelle est la règle de transformation?", "(x, y) → (x + h, ay + k) : multiplie y par a, puis déplace."],
      ["Comment esquisser rapidement?", "Place le sommet, puis éloigne-toi de 1, 2, 3 unités et monte de a, 4a, 9a (descends si a < 0)."],
      ["Comment trouver l'équation à partir d'un graphique?", "Lis le sommet, écris y = a(x − h)² + k, puis substitue un autre point pour trouver a."],
      ["Comment connaître le nombre d'abscisses à l'origine sans résoudre?", "Compare le sens de l'ouverture au signe de k : vers le haut avec k < 0 ou vers le bas avec k > 0 en donne deux; k = 0 en donne une; sinon, aucune."],
    ],
    summary: [
      "Forme canonique y = a(x − h)² + k : sommet (h, k), axe x = h.",
      "Transforme dans l'ordre : étirement et réflexion, puis translations.",
      "Régularité des pas à partir du sommet : a, 3a, 5a.",
      "Le sommet + un point déterminent la parabole.",
    ],
    next: "la leçon 1.7 révise tout le chapitre à l'aide de problèmes variés.",
  }),
];
