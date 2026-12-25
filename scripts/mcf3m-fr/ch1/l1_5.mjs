// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/l1_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M 1.5 — Transformations of Quadratic Functions: the roles of k (vertical translation), h (horizontal
// translation), and a (vertical stretch/compression, reflection in the x-axis), one parameter at a time.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, txt, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "1.5 Transformations des fonctions du second degré";
const P0 = { f: (x) => x * x, color: "gray" };

export const blocks = () => [
  intro({
    icon: "🔀",
    title: "Transformations des fonctions du second degré",
    overview: S`Chaque parabole de ce cours est la parabole de base \(f(x)=x^2\) déplacée, étirée ou retournée. Dans \(g(x)=a(x-h)^2+k\), chaque lettre a un seul rôle : \(k\) fait glisser le graphique vers le haut ou le bas, \(h\) le fait glisser vers la gauche ou la droite, et \(a\) l'étire, le comprime ou le réfléchit verticalement. Cette leçon étudie les trois paramètres un à la fois, à l'aide des points clés de \(y=x^2\) et de la raison derrière chaque règle.`,
    goals: [
      "décrire l'effet de \\(k\\) dans \\(y=x^2+k\\) comme une translation verticale;",
      "décrire l'effet de \\(h\\) dans \\(y=(x-h)^2\\) comme une translation horizontale, et expliquer le signe;",
      "décrire l'effet de \\(a\\) dans \\(y=ax^2\\) comme un étirement vertical ou une compression verticale, avec une réflexion lorsque \\(a<0\\);",
      "associer les points clés de \\(y=x^2\\) à ceux du graphique transformé;",
      "écrire l'équation d'une parabole transformée à partir d'une description ou d'un graphique.",
    ],
    curriculum: "A2.5 (déterminer, par l'exploration, le rôle de a, h et k dans f(x) = a(x − h)² + k et décrire ces rôles comme des transformations de f(x) = x² : translations, réflexions par rapport à l'axe des x, étirements verticaux et compressions verticales)",
    prior: [
      [S`Donne les points de \(y=x^2\) pour \(x=-2,-1,0,1,2\).`, S`\((-2,4),(-1,1),(0,0),(1,1),(2,4)\).`],
      [S`Quels sont le sommet et l'axe de symétrie de \(y=x^2\)?`, S`Sommet \((0,\,0)\); axe \(x=0\).`],
      [S`Évalue \((x-3)^2\) en \(x=3\).`, S`\(0\).`],
    ],
    words: [
      ["Transformation", "un changement de position, de taille ou d'orientation d'un graphique", "déplacement, étirement, réflexion"],
      ["Translation verticale", "chaque point monte ou descend de k", "\\(y=x^2+3\\) : 3 vers le haut"],
      ["Translation horizontale", "chaque point se déplace de h vers la gauche ou la droite", "\\(y=(x-2)^2\\) : 2 vers la droite"],
      ["Étirement vertical / compression verticale", "chaque coordonnée y est multipliée par |a|", "\\(y=3x^2\\) : étirement de facteur 3"],
      ["Réflexion par rapport à l'axe des x", "chaque coordonnée y change de signe (a < 0)", "\\(y=-x^2\\)"],
    ],
  }),

  section("📌 Les points clés de y = x²", S`
  <p>Utilise cinq points de la fonction de base : \((0,0)\), \((\pm1,\,1)\), \((\pm2,\,4)\). À partir du sommet, la régularité est <b>1 de côté, 1 vers le haut; 2 de côté, 4 vers le haut</b>. Chaque transformation déplace ces points selon une règle.</p>
  ${table(["Équation", "Transformation de y = x²", "Règle pour les points", "Sommet"], [
    ["\\(y=x^2+k\\)", "translation verticale de k (vers le haut si k > 0, vers le bas si k < 0)", "\\((x,\\,y)\\to(x,\\,y+k)\\)", "\\((0,\\,k)\\)"],
    ["\\(y=(x-h)^2\\)", "translation horizontale de h (vers la droite si h > 0, vers la gauche si h < 0)", "\\((x,\\,y)\\to(x+h,\\,y)\\)", "\\((h,\\,0)\\)"],
    ["\\(y=ax^2\\)", "étirement vertical de facteur |a| si |a| > 1, compression si 0 < |a| < 1; réflexion par rapport à l'axe des x si a < 0", "\\((x,\\,y)\\to(x,\\,ay)\\)", "\\((0,\\,0)\\)"],
  ])}
  ${keyIdea(S`Pourquoi \(y=(x-3)^2\) se déplace-t-elle vers la <b>droite</b>? Son sommet est là où la parenthèse vaut zéro, \(x-3=0\), donc \(x=3\). Le nouveau graphique atteint chaque sortie \(3\) unités plus loin que \(y=x^2\), donc chaque point se déplace de \(3\) vers la droite. Le signe dans la parenthèse semble contraire à la direction.`)}
  ${plane({ view: { xmin: -4, xmax: 6, ymin: -2, ymax: 8 }, curves: [P0, { f: (x) => (x - 3) ** 2, color: "violet" }, { f: (x) => x * x + 2, color: "blue" }], points: [{ x: 3, y: 0, label: "(3, 0)", color: "violet" }, { x: 0, y: 2, label: "(0, 2)", color: "blue" }], step: { x: 1, y: 1 } }, "Gris y = x²; bleu y = x² + 2 (2 vers le haut); violet y = (x − 3)² (3 vers la droite).")}`),

  widget("transformLab", { init: [-2, 1, 3] }),

  section("⚠️ Surveille les signes", S`
  ${watchOut([
    "y = (x + 4)² se déplace de 4 vers la GAUCHE, car x + 4 = x − (−4), donc h = −4.",
    "y = x² − 5 se déplace de 5 vers le BAS (k = −5); le signe à l'extérieur de la parenthèse agit directement.",
    "a multiplie les coordonnées y, pas les coordonnées x : (2, 4) → (2, 4a).",
    "y = −x² est une réflexion, PAS un déplacement vers le bas : le sommet reste en (0, 0).",
    "0 < a < 1 élargit la parabole (compression), a > 1 la rétrécit (étirement).",
  ])}`),

  examples([
    ["Translation verticale", S`Décris le graphique de \(g(x)=x^2-4\) comme une transformation de \(f(x)=x^2\), donne l'image des cinq points clés, puis indique le sommet et l'image de la fonction.`,
      [S`<b>Règle.</b> \(g(x)=f(x)-4\) : chaque sortie de \(f\) diminue de \(4\), donc chaque point se déplace de \(4\) unités vers le <b>bas</b> : \((x,\,y)\to(x,\,y-4)\).`,
        S`<b>Points images.</b> \((0,0)\to(0,-4)\), \((1,1)\to(1,-3)\), \((-1,1)\to(-1,-3)\), \((2,4)\to(2,0)\), \((-2,4)\to(-2,0)\).`,
        S`<b>Sommet et axe.</b> Le sommet passe de \((0,\,0)\) à \((0,\,-4)\); l'axe de symétrie reste \(x=0\).`,
        S`<b>Image.</b> La plus petite sortie est maintenant \(-4\) : \(\{y\in\mathbb{R}\mid y\ge-4\}\).`,
        S`<b>Vérifier par substitution.</b> \(g(2)=4-4=0\) ✓, donc \((2,\,0)\) est bien sur \(g\). Le graphique montre aussi les nouveaux points d'intersection avec l'axe des \(x\), en \(\pm2\) ✓`],
      S`translation de 4 unités vers le bas; sommet (0, −4); image y ≥ −4`,
      plane({ view: { xmin: -4, xmax: 4, ymin: -5, ymax: 6 }, curves: [P0, { f: (x) => x * x - 4, color: "violet" }], points: [{ x: 0, y: -4, label: "(0, −4)", color: "amber" }, { x: 2, y: 0, label: "(2, 0)", color: "violet" }, { x: -2, y: 0, label: "(−2, 0)", color: "violet" }, { x: 1, y: -3, label: "(1, −3)", color: "violet" }], step: { x: 1, y: 1 } })],

    ["Translation horizontale", S`Décris \(g(x)=(x+2)^2\) comme une transformation de \(f(x)=x^2\). Trouve son sommet, son axe de symétrie et les images de \((1,1)\) et \((2,4)\).`,
      [S`<b>Écrire sous la forme \((x-h)^2\).</b> \(x+2=x-(-2)\), donc \(h=-2\).`,
        S`<b>Raison.</b> Le sommet est là où la parenthèse est égale à zéro : \(x+2=0\Rightarrow x=-2\). Chaque sortie de \(f\) se produit maintenant \(2\) unités plus tôt, donc chaque point se déplace de \(2\) unités vers la <b>gauche</b> : \((x,\,y)\to(x-2,\,y)\).`,
        S`<b>Points images.</b> \((1,\,1)\to(-1,\,1)\) et \((2,\,4)\to(0,\,4)\). Sommet \((0,0)\to(-2,\,0)\); axe \(x=-2\).`,
        S`<b>Vérifier par substitution.</b> \(g(0)=(0+2)^2=4\) ✓, donc \((0,\,4)\) est sur le graphique. \(g(-1)=1\) ✓`,
        S`<b>Remarque.</b> La forme et l'image \(y\ge0\) ne changent pas; seule la position change.`],
      S`translation de 2 unités vers la gauche; sommet (−2, 0); axe x = −2; (1, 1) → (−1, 1), (2, 4) → (0, 4)`,
      plane({ view: { xmin: -6, xmax: 3, ymin: -1, ymax: 7 }, curves: [P0, { f: (x) => (x + 2) ** 2, color: "violet" }], vlines: [{ x: -2, color: "green", dash: true }], points: [{ x: -2, y: 0, label: "(−2, 0)", color: "amber" }, { x: 0, y: 4, label: "(0, 4)", color: "violet" }, { x: -1, y: 1, label: "(−1, 1)", color: "violet" }], step: { x: 1, y: 1 } })],

    ["Étirement vertical", S`Trace \(g(x)=3x^2\) et \(h(x)=\tfrac12x^2\) à l'aide des points clés, et compare-les à \(y=x^2\).`,
      [S`<b>Règle.</b> \(y=ax^2\) multiplie chaque coordonnée \(y\) par \(a\) : \((x,\,y)\to(x,\,ay)\). Le sommet \((0,0)\) ne bouge pas, car \(a\times0=0\).`,
        S`<b>\(g(x)=3x^2\) (étirement de facteur 3).</b> \((1,1)\to(1,3)\), \((2,4)\to(2,12)\). À partir du sommet : 1 de côté, 3 vers le haut. Le graphique est <b>plus étroit</b>.`,
        S`<b>\(h(x)=\tfrac12x^2\) (compression de facteur \(\tfrac12\)).</b> \((1,1)\to(1,\,0.5)\), \((2,4)\to(2,\,2)\). À partir du sommet : 1 de côté, \(\tfrac12\) vers le haut. Le graphique est <b>plus large</b>.`,
        S`<b>Vérifier par substitution.</b> \(g(2)=3(4)=12\) ✓ et \(h(2)=\tfrac12(4)=2\) ✓`,
        S`<b>Comparer.</b> Même sommet et même axe pour les trois; plus \(|a|\) est grand, plus les branches montent vite ✓`],
      S`3x² : étirement de facteur 3 (plus étroit); ½x² : compression de facteur ½ (plus large); sommet (0, 0) pour les deux`,
      plane({ view: { xmin: -4, xmax: 4, ymin: -1, ymax: 13 }, curves: [P0, { f: (x) => 3 * x * x, color: "violet" }, { f: (x) => 0.5 * x * x, color: "blue" }], points: [{ x: 2, y: 12, label: "(2, 12)", color: "violet" }, { x: 2, y: 2, label: "(2, 2)", color: "blue" }, { x: 2, y: 4, label: "(2, 4)", color: "gray" }], step: { x: 1, y: 1 } })],

    ["Réflexion et étirement", S`Décris \(g(x)=-2x^2\) comme des transformations de \(f(x)=x^2\), trouve l'image des points clés et donne l'image de la fonction.`,
      [S`<b>Décomposer \(a=-2\).</b> La grandeur \(|a|=2\) donne un étirement vertical de facteur \(2\); le signe négatif donne une réflexion par rapport à l'axe des \(x\).`,
        S`<b>Règle pour les points.</b> \((x,\,y)\to(x,\,-2y)\) : \((1,1)\to(1,-2)\), \((-1,1)\to(-1,-2)\), \((2,4)\to(2,-8)\), \((-2,4)\to(-2,-8)\).`,
        S`<b>Forme.</b> La parabole est ouverte vers le <b>bas</b>; à partir du sommet, la régularité est 1 de côté, 2 vers le bas; 2 de côté, 8 vers le bas.`,
        S`<b>Image.</b> Le sommet \((0,0)\) est maintenant le point le plus haut : \(\{y\in\mathbb{R}\mid y\le0\}\).`,
        S`<b>Vérification.</b> \(g(-2)=-2(4)=-8\) ✓. L'ordre de l'étirement et de la réflexion n'a pas d'importance ici : les deux multiplient la coordonnée \(y\) ✓`],
      S`étirement vertical de facteur 2 et réflexion par rapport à l'axe des x; image y ≤ 0`,
      plane({ view: { xmin: -4, xmax: 4, ymin: -9, ymax: 5 }, curves: [P0, { f: (x) => -2 * x * x, color: "violet" }], points: [{ x: 1, y: -2, label: "(1, −2)", color: "violet" }, { x: 2, y: -8, label: "(2, −8)", color: "violet" }, { x: -2, y: -8, label: "(−2, −8)", color: "violet" }], step: { x: 1, y: 1 } })],

    ["Équation à partir d'un graphique", S`Chaque parabole rouge est \(y=x^2\) après une transformation. Écris son équation : (a) sommet \((5,\,0)\), même forme; (b) sommet \((0,\,0)\), passe par \((2,\,-2)\).`,
      [S`<b>(a) Plan.</b> La forme est inchangée et le sommet est passé de \((0,0)\) à \((5,0)\) : une translation horizontale de \(5\) vers la droite, donc \(h=5\).`,
        S`<b>(a) Équation.</b> \(y=(x-5)^2\). Vérification : \(x=6\) donne \(1\), donc \((6,\,1)\) est sur la courbe — c'est l'image de \((1,1)\) ✓`,
        S`<b>(b) Plan.</b> Le sommet n'a pas bougé, donc seul \(a\) a changé : \(y=ax^2\).`,
        S`<b>(b) Trouver \(a\).</b> Substitue \((2,\,-2)\) : \(-2=a(2)^2=4a\Rightarrow a=-\tfrac12\). Donc \(y=-\tfrac12x^2\) : une compression de facteur \(\tfrac12\) et une réflexion.`,
        S`<b>(b) Vérification.</b> \(x=-2\) : \(-\tfrac12(4)=-2\) ✓ — le point symétrique \((-2,\,-2)\) est aussi sur la courbe.`],
      S`(a) \(y=(x-5)^2\); (b) \(y=-\tfrac12x^2\)`,
      plane({ view: { xmin: -4, xmax: 8, ymin: -5, ymax: 6 }, curves: [{ f: (x) => (x - 5) ** 2, color: "red" }, { f: (x) => -0.5 * x * x, color: "red" }], points: [{ x: 5, y: 0, label: "(5, 0)", color: "amber" }, { x: 6, y: 1, label: "(6, 1)", color: "red" }, { x: 2, y: -2, label: "(2, −2)", color: "amber" }], step: { x: 1, y: 1 } })],
  ]),

  practice([
    q("k", S`Le graphique de \(y=x^2\) subit une translation de 6 unités vers le bas. Entre la coordonnée \(y\) du nouveau sommet.`, num(-6), "y = x² − 6.", [S`Sommet \((0,\,-6)\).`], S`\(-6\)`),
    q("h", S`Dans quelle direction \(y=(x+7)^2\) se déplace-t-elle par rapport à \(y=x^2\)?`, choice(["7 vers la gauche", "7 vers la droite", "7 vers le haut", "7 vers le bas"], 0), "Où la parenthèse vaut-elle zéro?", [S`\(x+7=0\Rightarrow x=-7\) : 7 vers la gauche.`], S`7 vers la gauche`),
    q("a", S`Le point \((3,\,9)\) de \(y=x^2\) est transformé par \(y=-4x^2\). Entre la nouvelle coordonnée \(y\).`, num(-36), "Multiplie y par a.", [S`\(9\times(-4)=-36\).`], S`\(-36\)`),
    q("a", S`Est-ce que \(y=0.4x^2\) est un étirement vertical ou une compression verticale de \(y=x^2\)? Écris étirement ou compression.`, txt("compression", "Compression", "une compression", "a compression"), "Compare |a| à 1.", [S`\(0<0.4<1\) : compression (plus large).`], S`compression`),
    q("équation", S`\(y=ax^2\) passe par \((-3,\,18)\). Entre \(a\).`, num(2), "Substitue le point.", [S`\(18=9a\Rightarrow a=2\).`], S`\(2\)`),
  ]),

  ...hard([
    ["Même point, règle différente?", S`Montre que déplacer \(y=x^2\) de \(9\) vers le haut ne donne <b>pas</b> le même graphique que \(y=(x+3)^2\), même si les deux passent par \((0,\,9)\). Trouve ensuite tous les points communs aux deux graphiques.`,
      [S`<b>Les sommets sont différents :</b> \(y=x^2+9\) a pour sommet \((0,\,9)\); \(y=(x+3)^2\) a pour sommet \((-3,\,0)\). Des sommets différents, donc des graphiques différents.`,
        S`<b>Points communs :</b> résous \(x^2+9=(x+3)^2=x^2+6x+9\Rightarrow0=6x\Rightarrow x=0\).`,
        S`<b>Conclusion :</b> elles se coupent seulement en \((0,\,9)\). Deux transformations différentes peuvent produire des graphiques qui se croisent en un point sans être identiques.`],
      S`sommets différents (0, 9) et (−3, 0); seul point commun (0, 9)`,
      plane({ view: { xmin: -7, xmax: 4, ymin: -1, ymax: 16 }, curves: [{ f: (x) => x * x + 9, color: "violet" }, { f: (x) => (x + 3) ** 2, color: "blue" }], points: [{ x: 0, y: 9, label: "(0, 9)", color: "amber" }, { x: -3, y: 0, label: "(−3, 0)", color: "blue" }], step: { x: 1, y: 2 } })],
    ["Trouver a à partir de deux points", S`Une parabole \(y=a(x-h)^2\) a son sommet sur l'axe des \(x\) et passe par \((1,\,8)\) et \((5,\,8)\). Trouve \(h\) et \(a\).`,
      [S`<b>Symétrie :</b> les points ont le même \(y\), donc l'axe est à mi-chemin : \(h=\frac{1+5}{2}=3\).`,
        S`<b>Trouver \(a\) :</b> \(8=a(1-3)^2=4a\Rightarrow a=2\).`,
        S`<b>Vérification :</b> \(2(5-3)^2=8\) ✓. Équation \(y=2(x-3)^2\).`],
      S`h = 3, a = 2: y = 2(x − 3)²`],
  ], [
    q("hard", S`\(y=a(x-4)^2\) passe par \((1,\,-27)\). Entre \(a\).`, num(-3), "(1 − 4)² = 9.", [S`\(-27=9a\Rightarrow a=-3\).`], S`\(-3\)`),
    q("hard", S`Le point \((-2,\,4)\) de \(y=x^2\) a pour image \((-2,\,4+k)\) et se retrouve sur l'axe des \(x\). Entre \(k\).`, num(-4), "4 + k = 0.", [S`\(k=-4\).`], S`\(-4\)`),
    q("hard", S`Une parabole \(y=(x-h)^2\) passe par \((7,\,9)\) et la coordonnée \(x\) de son sommet est positive et inférieure à \(7\). Entre \(h\).`, num(4), "(7 − h)² = 9 donne deux choix.", [S`\(7-h=\pm3\Rightarrow h=4\) ou \(h=10\). Seul \(h=4\) est inférieur à \(7\).`], S`\(4\)`),
    q("hard", S`\(y=ax^2\) et \(y=-x^2+12\) se coupent où \(x=\pm2\). Entre \(a\).`, num(2), "Sorties égales en x = 2.", [S`\(4a=-4+12=8\Rightarrow a=2\).`], S`\(2\)`),
    q("hard", S`\(y=(x-h)^2\) coupe l'axe des \(y\) en \(49\) et son sommet est à droite de l'axe des \(y\). Entre \(h\).`, num(7), "y(0) = h².", [S`\(h^2=49\), \(h>0\Rightarrow h=7\).`], S`\(7\)`),
  ]),

  wrapUp({
    qas: [
      ["Pourquoi (x − h)² se déplace-t-elle vers la droite lorsque h > 0?", "Le sommet est là où x − h = 0, c'est-à-dire x = h; chaque sortie se produit h unités plus loin."],
      ["Que fait k?", "Il ajoute k à chaque sortie : le graphique monte (k > 0) ou descend (k < 0)."],
      ["Que fait a?", "Il multiplie chaque coordonnée y : |a| > 1 étire, |a| < 1 comprime, a < 0 réfléchit par rapport à l'axe des x."],
      ["Est-ce que a change le sommet de y = ax²?", "Non : (0, 0) reste (0, 0)."],
      ["Comment trouver a à partir d'un graphique?", "Substitue dans l'équation un point autre que le sommet et isole a."],
    ],
    summary: [
      "k : translation verticale (x, y) → (x, y + k).",
      "h : translation horizontale (x, y) → (x + h, y); le signe dans la parenthèse est contraire.",
      "a : étirement ou compression verticale de facteur |a|, réflexion par rapport à l'axe des x si a < 0.",
      "Points clés de y = x² : (0, 0), (±1, 1), (±2, 4).",
    ],
    next: "la leçon 1.6 combine les trois paramètres pour tracer y = a(x − h)² + k d'un seul coup.",
  }),
];
