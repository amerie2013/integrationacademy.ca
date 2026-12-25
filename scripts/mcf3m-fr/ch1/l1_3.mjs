// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/l1_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M 1.3 — Domain and Range: set notation, reading from graphs (closed/open ends), linear and quadratic
// functions from equations, restrictions in real contexts.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "1.3 Domaine et image";

export const blocks = () => [
  intro({
    icon: "📏",
    title: "Domaine et image",
    overview: S`Le <b>domaine</b> d'une fonction est l'ensemble des entrées qu'elle accepte, et l'<b>image</b> est l'ensemble des sorties qu'elle produit réellement. Pour une droite ou une parabole donnée par une équation, chaque \(x\) réel est permis, mais les sorties d'une parabole s'arrêtent à son sommet. Dans une situation réelle, le contexte ajoute des limites : le modèle de la hauteur d'une balle n'a de sens que du lancer jusqu'à l'atterrissage. Cette leçon montre comment trouver et écrire le domaine et l'image à partir de listes, de graphiques, d'équations et de contextes.`,
    goals: [
      "donner le domaine et l'image d'une relation représentée par des points, un graphique ou une équation;",
      "écrire le domaine et l'image en notation ensembliste, comme \\(\\{x\\in\\mathbb{R}\\mid -2\\le x<5\\}\\);",
      "expliquer pourquoi toute fonction affine a pour image \\(\\mathbb{R}\\) (sauf si elle est horizontale) et pourquoi l'image de toute fonction du second degré est limitée par son sommet;",
      "trouver l'image de \\(f(x)=a(x-h)^2+k\\) à partir du signe de \\(a\\) et de la valeur de \\(k\\);",
      "expliquer et énoncer les restrictions sur le domaine et l'image dans des contextes réels.",
    ],
    curriculum: "A2.3 (expliquer le sens des termes domaine et image, et décrire le domaine et l'image de fonctions affines et du second degré), A2.4 (expliquer les restrictions sur le domaine et l'image d'une fonction du second degré dans des contextes tirés d'applications réelles)",
    prior: [
      [S`Quel est le sommet de \(y=(x-3)^2+2\)?`, S`\((3,\,2)\).`],
      [S`Est-ce que \(y=-x^2\) est ouverte vers le haut ou vers le bas?`, S`Vers le bas, car le coefficient de \(x^2\) est négatif.`],
      [S`Que signifie le symbole \(\mathbb{R}\)?`, S`L'ensemble de tous les nombres réels.`],
    ],
    words: [
      ["Domaine", "ensemble de toutes les entrées possibles (valeurs de x)", "\\(\\{x\\in\\mathbb{R}\\}\\)"],
      ["Image", "ensemble de toutes les sorties (valeurs de y) produites", "\\(\\{y\\in\\mathbb{R}\\mid y\\ge-4\\}\\)"],
      ["Notation ensembliste", "\\(\\{x\\in\\mathbb{R}\\mid\\text{condition}\\}\\), se lit « x dans R tel que… »", "\\(\\{x\\in\\mathbb{R}\\mid x>0\\}\\)"],
      ["Point plein / point vide", "extrémité incluse (●, ≤) ou non incluse (○, <)", "\\(-2\\le x<5\\)"],
      ["Restriction", "une limite sur x ou y imposée par la situation", "temps \\(t\\ge0\\), hauteur \\(h\\ge0\\)"],
    ],
  }),

  section("📌 Lire le domaine et l'image sur un graphique", S`
  <p>Écrase le graphique sur l'axe des \(x\) : l'ombre obtenue est le <b>domaine</b>. Écrase-le sur l'axe des \(y\) : cette ombre est l'<b>image</b>. Un point plein inclut l'extrémité (\(\le\)); un point vide l'exclut (\(<\)); une flèche signifie que le graphique continue.</p>
  ${table(["Fonction", "Domaine", "Image", "Pourquoi"], [
    ["\\(y=2x-3\\)", "\\(\\{x\\in\\mathbb{R}\\}\\)", "\\(\\{y\\in\\mathbb{R}\\}\\)", "une droite oblique atteint toutes les hauteurs"],
    ["\\(y=5\\)", "\\(\\{x\\in\\mathbb{R}\\}\\)", "\\(\\{5\\}\\)", "une droite horizontale a une seule sortie"],
    ["\\(y=(x-1)^2+3\\)", "\\(\\{x\\in\\mathbb{R}\\}\\)", "\\(\\{y\\in\\mathbb{R}\\mid y\\ge3\\}\\)", "ouverte vers le haut : le sommet est le point le plus bas"],
    ["\\(y=-2(x+4)^2+6\\)", "\\(\\{x\\in\\mathbb{R}\\}\\)", "\\(\\{y\\in\\mathbb{R}\\mid y\\le6\\}\\)", "ouverte vers le bas : le sommet est le point le plus haut"],
  ])}
  ${keyIdea(S`Pour \(f(x)=a(x-h)^2+k\) : le domaine est toujours \(\{x\in\mathbb{R}\}\). Si \(a>0\), l'image est \(\{y\in\mathbb{R}\mid y\ge k\}\); si \(a<0\), l'image est \(\{y\in\mathbb{R}\mid y\le k\}\). La coordonnée \(y\) du sommet est la limite.`)}
  ${plane({ view: { xmin: -4, xmax: 6, ymin: -2, ymax: 8 }, curves: [{ f: (x) => (x - 1) ** 2 + 3, color: "violet" }], lines: [{ m: 0, b: 3, color: "green", dash: true }], points: [{ x: 1, y: 3, label: "sommet (1, 3)", color: "amber" }], step: { x: 1, y: 1 } }, "y = (x − 1)² + 3 : tous les x sont permis, mais aucune sortie n'est inférieure à 3, donc l'image est y ≥ 3.")}`),

  widget("domainRangeLab", { start: "quad" }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Ne détermine pas l'image à partir des extrémités seulement : une parabole sur −1 ≤ x ≤ 4 peut atteindre son sommet entre les deux.",
    "L'image utilise y, le domaine utilise x — ne mélange pas les lettres en notation ensembliste.",
    "Un point vide à une extrémité signifie < (ou >), et non ≤.",
    "Dans un contexte, la formule est souvent définie pour tous les x, mais pas la situation (temps avant le lancer, longueurs négatives).",
    "Écris le plus petit nombre en premier : −2 ≤ x ≤ 5, et non 5 ≥ x ≥ −2 écrit à l'envers.",
  ])}`),

  examples([
    ["À partir d'un ensemble de points", S`Donne le domaine et l'image de \(\{(-4,\,1),\,(-1,\,3),\,(0,\,1),\,(2,\,-5),\,(6,\,3)\}\). Est-ce une fonction?`,
      [S`<b>Définitions.</b> Le domaine est l'ensemble des premières coordonnées et l'image est l'ensemble des deuxièmes coordonnées. On écrit chaque valeur une seule fois, habituellement en ordre croissant.`,
        S`<b>Domaine.</b> Premières coordonnées : \(-4,\,-1,\,0,\,2,\,6\). Donc \(D=\{-4,\,-1,\,0,\,2,\,6\}\).`,
        S`<b>Image.</b> Deuxièmes coordonnées : \(1,\,3,\,1,\,-5,\,3\). En écrivant chacune une seule fois, en ordre : \(I=\{-5,\,1,\,3\}\).`,
        S`<b>Fonction?</b> Aucune valeur de \(x\) ne se répète, donc chaque entrée a une seule sortie : c'est une fonction. Les sorties répétées \(1\) et \(3\) sont permises.`,
        S`<b>Vérifier avec le graphique.</b> Les cinq points sont sur cinq droites verticales différentes ✓, et leurs hauteurs sont seulement \(-5\), \(1\) et \(3\) ✓`],
      S`D = {−4, −1, 0, 2, 6}, I = {−5, 1, 3}; c'est une fonction.`,
      plane({ view: { xmin: -5, xmax: 7, ymin: -6, ymax: 5 }, points: [{ x: -4, y: 1, label: "(−4, 1)" }, { x: -1, y: 3, label: "(−1, 3)" }, { x: 0, y: 1, label: "(0, 1)" }, { x: 2, y: -5, label: "(2, −5)" }, { x: 6, y: 3, label: "(6, 3)" }], step: { x: 1, y: 1 } })],

    ["Un graphique avec des extrémités", S`Le graphique est le segment qui va d'un point plein en \((-3,\,-2)\) à un point vide en \((4,\,5)\). Donne le domaine et l'image en notation ensembliste.`,
      [S`<b>Lire les extrémités.</b> Le graphique commence en \(x=-3\) par un point plein (inclus) et se termine en \(x=4\) par un point vide (non inclus).`,
        S`<b>Domaine.</b> Chaque \(x\) à partir de \(-3\) jusqu'à \(4\), sans l'inclure : \(\{x\in\mathbb{R}\mid -3\le x<4\}\).`,
        S`<b>Image.</b> Le segment monte régulièrement, donc ses valeurs de \(y\) vont de \(-2\) (inclus) à \(5\) (non inclus) : \(\{y\in\mathbb{R}\mid -2\le y<5\}\).`,
        S`<b>Pourquoi l'ordre est important.</b> Comme le segment est toujours croissant, la plus petite sortie est à l'extrémité gauche et la plus grande à l'extrémité droite. (Ce n'est pas vrai pour une parabole; voir l'exemple suivant.)`,
        S`<b>Vérification.</b> La droite passant par les extrémités a pour pente \(\frac{5-(-2)}{4-(-3)}=\frac77=1\), donc \(y=x+1\). En \(x=-3\) : \(y=-2\) ✓; quand \(x\to4\) : \(y\to5\) ✓`],
      S`\(D=\{x\in\mathbb{R}\mid -3\le x<4\}\), \(I=\{y\in\mathbb{R}\mid -2\le y<5\}\)`,
      plane({ view: { xmin: -5, xmax: 6, ymin: -4, ymax: 7 }, segs: [{ pts: [[-3, -2], [4, 5]], color: "violet" }], points: [{ x: -3, y: -2, label: "(−3, −2) ●", color: "violet" }, { x: 4, y: 5, label: "(4, 5) ○", color: "red" }], step: { x: 1, y: 1 } })],

    ["Image d'une fonction du second degré à partir de son équation", S`Donne le domaine et l'image de (a) \(f(x)=2(x+3)^2-7\) et (b) \(g(x)=-\tfrac12(x-4)^2+9\). Explique chaque image.`,
      [S`<b>Domaine.</b> On peut substituer tout \(x\) réel dans un polynôme, donc les deux domaines sont \(\{x\in\mathbb{R}\}\).`,
        S`<b>(a) Image.</b> \((x+3)^2\ge0\) pour tout \(x\), car un carré n'est jamais négatif. Multiplie par \(2>0\) : \(2(x+3)^2\ge0\). Soustrais \(7\) : \(f(x)\ge-7\). La valeur \(-7\) est atteinte en \(x=-3\). Donc \(I=\{y\in\mathbb{R}\mid y\ge-7\}\).`,
        S`<b>(b) Image.</b> \((x-4)^2\ge0\). Multiplier par \(-\tfrac12<0\) inverse l'inégalité : \(-\tfrac12(x-4)^2\le0\). Ajoute \(9\) : \(g(x)\le9\), et \(9\) est atteint en \(x=4\). Donc \(I=\{y\in\mathbb{R}\mid y\le9\}\).`,
        S`<b>Raccourci.</b> La valeur de \(y\) au sommet est la limite et le signe de \(a\) donne la direction : vers le haut (\(\ge\)) pour \(a>0\), vers le bas (\(\le\)) pour \(a<0\).`,
        S`<b>Vérifier sur les graphiques.</b> \(f\) a son point le plus bas en \((-3,\,-7)\) et \(g\) son point le plus haut en \((4,\,9)\) ✓`],
      S`les deux domaines \(\{x\in\mathbb{R}\}\); \(I_f=\{y\in\mathbb{R}\mid y\ge-7\}\), \(I_g=\{y\in\mathbb{R}\mid y\le9\}\)`,
      plane({ view: { xmin: -7, xmax: 9, ymin: -9, ymax: 11 }, curves: [{ f: (x) => 2 * (x + 3) ** 2 - 7, color: "violet" }, { f: (x) => -0.5 * (x - 4) ** 2 + 9, color: "blue" }], points: [{ x: -3, y: -7, label: "(−3, −7)", color: "violet" }, { x: 4, y: 9, label: "(4, 9)", color: "blue" }], step: { x: 1, y: 2 } })],

    ["Une parabole sur un domaine restreint", S`\(p(x)=(x-1)^2-4\) est représentée seulement pour \(-2\le x\le5\). Trouve l'image.`,
      [S`<b>Attention.</b> L'image ne va pas simplement de \(p(-2)\) à \(p(5)\) : le sommet est à l'intérieur de l'intervalle et donne la plus petite valeur.`,
        S`<b>Sommet.</b> \((1,\,-4)\). Comme \(-2\le1\le5\), le sommet fait partie du graphique, donc la sortie minimale est \(-4\).`,
        S`<b>Extrémités.</b> \(p(-2)=(-3)^2-4=5\) et \(p(5)=(4)^2-4=12\).`,
        S`<b>Plus grande sortie.</b> La plus grande valeur aux extrémités est \(12\) (en \(x=5\)), car \(x=5\) est plus loin de l'axe \(x=1\) que \(x=-2\).`,
        S`<b>Image.</b> \(\{y\in\mathbb{R}\mid -4\le y\le12\}\). Vérification : le point le plus bas du graphique est \((1,\,-4)\) et le plus haut est \((5,\,12)\) ✓`],
      S`\(I=\{y\in\mathbb{R}\mid -4\le y\le12\}\)`,
      plane({ view: { xmin: -3, xmax: 6, ymin: -6, ymax: 14 }, curves: [{ f: (x) => (x - 1) ** 2 - 4, a: -2, b: 5, color: "violet" }], points: [{ x: -2, y: 5, label: "(−2, 5)", color: "violet" }, { x: 5, y: 12, label: "(5, 12)", color: "violet" }, { x: 1, y: -4, label: "(1, −4)", color: "amber" }], step: { x: 1, y: 2 } })],

    ["Les restrictions en contexte", S`On botte un ballon de soccer à partir du sol. Sa hauteur est \(h(t)=-4.9t^2+19.6t\) mètres après \(t\) secondes. Trouve un domaine et une image raisonnables.`,
      [S`<b>La formule et la situation.</b> En tant qu'équation, \(h\) accepte tout \(t\) réel. Mais le temps commence au botté (\(t\ge0\)) et le modèle s'arrête lorsque le ballon touche le sol (\(h=0\)).`,
        S`<b>Quand touche-t-il le sol?</b> \(-4.9t^2+19.6t=0\Rightarrow-4.9t(t-4)=0\Rightarrow t=0\) ou \(t=4\). Le domaine est donc \(\{t\in\mathbb{R}\mid 0\le t\le4\}\).`,
        S`<b>Point le plus haut.</b> Les zéros sont \(0\) et \(4\); par symétrie, le sommet est donc en \(t=2\) : \(h(2)=-4.9(4)+19.6(2)=-19.6+39.2=19.6\) m.`,
        S`<b>Image.</b> La hauteur va de \(0\) jusqu'à \(19.6\), puis revient à \(0\) : \(\{h\in\mathbb{R}\mid 0\le h\le19.6\}\).`,
        S`<b>Vérification.</b> En dehors de \(0\le t\le4\), par exemple \(t=5\) : \(h=-122.5+98=-24.5\), une hauteur négative — impossible, ce qui confirme la restriction ✓`],
      S`\(D=\{t\in\mathbb{R}\mid 0\le t\le4\}\), \(I=\{h\in\mathbb{R}\mid 0\le h\le19.6\}\)`,
      plane({ view: { xmin: -0.5, xmax: 5, ymin: -2, ymax: 22 }, curves: [{ f: (t) => -4.9 * t * t + 19.6 * t, a: 0, b: 4, color: "violet" }], points: [{ x: 0, y: 0, label: "(0, 0)", color: "gray" }, { x: 2, y: 19.6, label: "(2, 19.6)", color: "amber" }, { x: 4, y: 0, label: "(4, 0)", color: "gray" }], step: { x: 1, y: 2 }, xlabel: "t (s)", ylabel: "h (m)" })],
  ]),

  practice([
    q("points", S`Combien d'éléments y a-t-il dans le domaine de \(\{(2,\,7),\,(3,\,7),\,(2,\,9),\,(5,\,0)\}\)?`, num(3), "Écris chaque x une seule fois.", [S`\(D=\{2,\,3,\,5\}\).`], S`\(3\)`),
    q("second degré", S`Quelle est l'image de \(y=3(x-2)^2+5\)?`, choice(["y ≥ 5", "y ≤ 5", "y ≥ 2", "tous les nombres réels"], 0), "a > 0, donc le sommet (2, 5) est le minimum.", [S`Plus petite sortie \(5\) : \(\{y\in\mathbb{R}\mid y\ge5\}\).`], S`\(y\ge5\)`),
    q("second degré", S`\(f(x)=-(x+1)^2+k\) a pour image \(y\le-3\). Trouve \(k\).`, num(-3), "La limite de l'image est la valeur de y au sommet.", [S`\(a<0\), donc le maximum est \(k=-3\).`], S`\(-3\)`),
    q("restreint", S`\(y=x^2\) sur \(-3\le x\le2\). Entre la plus grande valeur de l'image.`, num(9), "Compare (−3)² et 2².", [S`\(9>4\), et le minimum est \(0\) en \(x=0\). Image \(0\le y\le9\).`], S`\(9\)`),
    q("contexte", S`La hauteur d'une fusée est \(h(t)=-5t^2+40t\) m. Le domaine est \(0\le t\le T\). Entre \(T\).`, num(8), "Quand a-t-on de nouveau h = 0?", [S`\(-5t(t-8)=0\Rightarrow t=8\).`], S`\(8\)`),
  ]),

  ...hard([
    ["Créer une fonction à partir de son image", S`Écris une fonction du second degré sous la forme \(f(x)=a(x-h)^2+k\) qui a pour image \(\{y\in\mathbb{R}\mid y\le6\}\), pour axe de symétrie \(x=-2\), et qui passe par \((0,\,-2)\).`,
      [S`<b>Image \(y\le6\) :</b> la parabole est ouverte vers le bas, de maximum \(6\), donc \(a<0\) et \(k=6\).`,
        S`<b>Axe \(x=-2\) :</b> \(h=-2\), donc \(f(x)=a(x+2)^2+6\).`,
        S`<b>Utiliser \((0,\,-2)\) :</b> \(-2=a(2)^2+6\Rightarrow4a=-8\Rightarrow a=-2\). (Négatif, comme il se doit ✓)`,
        S`<b>Réponse :</b> \(f(x)=-2(x+2)^2+6\). Vérification : \(f(0)=-8+6=-2\) ✓`],
      S`f(x) = −2(x + 2)² + 6`,
      plane({ view: { xmin: -6, xmax: 3, ymin: -4, ymax: 8 }, curves: [{ f: (x) => -2 * (x + 2) ** 2 + 6, color: "violet" }], lines: [{ m: 0, b: 6, color: "green", dash: true }], points: [{ x: -2, y: 6, label: "(−2, 6)", color: "amber" }, { x: 0, y: -2, label: "(0, −2)", color: "blue" }], step: { x: 1, y: 1 } })],
    ["Clôturer un enclos", S`Un agriculteur a \(40\) m de clôture pour trois côtés d'un enclos rectangulaire adossé au mur d'une grange. Si \(x\) est la largeur de chaque côté perpendiculaire au mur, l'aire est \(A(x)=x(40-2x)\). Donne le domaine et l'image dans ce contexte.`,
      [S`<b>Les longueurs doivent être positives :</b> \(x>0\) et \(40-2x>0\Rightarrow x<20\). Domaine \(\{x\in\mathbb{R}\mid 0<x<20\}\).`,
        S`<b>Aire maximale :</b> les zéros de \(A\) sont \(0\) et \(20\), donc le sommet est en \(x=10\) : \(A(10)=10(20)=200\) m².`,
        S`<b>Image :</b> les aires sont positives et d'au plus \(200\) : \(\{A\in\mathbb{R}\mid 0<A\le200\}\). (Les extrémités sont exclues, car \(x=0\) et \(x=20\) ne donnent aucun enclos.)`],
      S`D: 0 < x < 20; I: 0 < A ≤ 200 (m²)`],
  ], [
    q("hard", S`\(f(x)=2(x-3)^2-8\) sur \(0\le x\le4\). Entre la plus grande valeur de \(f\).`, num(10), "Vérifie les deux extrémités et le sommet.", [S`\(f(0)=18-8=10\), \(f(4)=2-8=-6\), sommet \(f(3)=-8\).`, S`Plus grande valeur \(=10\).`], S`\(10\)`),
    q("hard", S`Pour quelle valeur de \(k\) est-ce que \(y=-3x^2+k\) a la même image que \(y=-(x-5)^2+12\)?`, num(12), "Les deux sont ouvertes vers le bas : compare les maximums.", [S`Les deux images sont \(y\le\) (max); \(k=12\).`], S`\(12\)`),
    q("hard", S`La hauteur d'une balle est \(h(t)=-5t^2+10t+15\) m. Entre la plus grande valeur de l'image (en mètres) pour \(t\ge0\).`, num(20), "Sommet en t = 1.", [S`\(h(1)=-5+10+15=20\).`], S`\(20\)`),
    q("hard", S`\(y=-(x-2)^2+7\) sur \(-1\le x\le4\). Entre la plus petite valeur de \(y\).`, num(-2), "Ouverte vers le bas : le minimum est à l'extrémité la plus éloignée de x = 2.", [S`\(y(-1)=-9+7=-2\), \(y(4)=-4+7=3\).`, S`Minimum \(-2\).`], S`\(-2\)`),
    q("hard", S`Un rectangle a un périmètre de \(36\) m. Entre sa plus grande aire possible (m²).`, num(81), "A(x) = x(18 − x).", [S`Zéros \(0\) et \(18\) : sommet en \(x=9\), \(A=81\).`], S`\(81\)`),
  ]),

  wrapUp({
    qas: [
      ["Quel est le domaine de toute fonction du second degré écrite sous forme d'équation?", "Tous les nombres réels, {x ∈ ℝ}; les restrictions viennent seulement d'un contexte ou d'un intervalle donné."],
      ["Comment trouver rapidement l'image d'une fonction du second degré?", "Utilise la valeur k de y au sommet : y ≥ k si elle est ouverte vers le haut, y ≤ k si elle est ouverte vers le bas."],
      ["Qu'est-ce qui change sur un intervalle restreint?", "Vérifie les extrémités ET le sommet (s'il est à l'intérieur); les sorties extrêmes viennent de là."],
      ["Pourquoi le temps ne peut-il pas être négatif dans un modèle?", "Le modèle commence au début de l'événement (t = 0); les temps antérieurs n'ont aucun sens dans la situation."],
      ["Comment montrer qu'une extrémité n'est pas incluse?", "Utilise un point vide sur le graphique et < ou > en notation ensembliste."],
    ],
    summary: [
      "Domaine = toutes les entrées; image = toutes les sorties.",
      "Fonction affine : D et I sont ℝ (sauf si elle est horizontale); second degré : D = ℝ, I limitée par le sommet.",
      "Notation ensembliste : {x ∈ ℝ | condition}.",
      "Les contextes restreignent D et I aux valeurs qui ont du sens.",
    ],
    next: "la leçon 1.4 compare les relations affines et du second degré à l'aide de tables de valeurs et de différences finies.",
  }),
];
