// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/l3_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M 3.1 — Standard and Factored Forms: y = a(x − r)(x − s), zeros, axis midway, vertex, sketching,
// converting between forms, what each form shows.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, expr, fexpr, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "3.1 Forme générale et forme factorisée";

export const blocks = () => [
  intro({
    icon: "🎛️",
    title: "Forme générale et forme factorisée",
    overview: S`Une fonction du second degré peut s'écrire sous <b>forme générale</b> \(y=ax^2+bx+c\) ou sous <b>forme factorisée</b> \(y=a(x-r)(x-s)\). Elles décrivent la même parabole, mais chacune montre d'un coup d'œil des caractéristiques différentes : la forme générale montre le point d'intersection avec l'axe des \(y\), \(c\), et la forme factorisée montre les zéros \(r\) et \(s\). Comme une parabole est symétrique, l'axe de symétrie se trouve exactement à mi-chemin entre les zéros, et la substitution de cette valeur de \(x\) donne le sommet. Avec ces faits, tu peux esquisser une parabole avec précision à partir de sa forme factorisée.`,
    goals: [
      "déterminer les zéros, le sens de l'ouverture et le point d'intersection de \\(y=a(x-r)(x-s)\\) avec l'axe des \\(y\\);",
      "trouver l'axe de symétrie \\(x=\\frac{r+s}2\\) et le sommet à partir des zéros;",
      "esquisser une parabole à partir de sa forme factorisée;",
      "passer de la forme générale à la forme factorisée et inversement, en factorisant ou en développant;",
      "écrire l'équation d'une parabole à partir de ses zéros et d'un autre point.",
    ],
    curriculum: "A2.9 (esquisser des graphiques de fonctions du second degré sous forme factorisée en utilisant les abscisses à l'origine pour déterminer le sommet), A2.10 (décrire les renseignements qu'on peut tirer des formes générale, canonique et factorisée)",
    prior: [
      [S`Factorise \(x^2-2x-15\).`, S`\((x-5)(x+3)\).`],
      [S`Qu'est-ce qui est à mi-chemin entre \(-3\) et \(5\)?`, S`\(\frac{-3+5}2=1\).`],
      [S`Évalue \((1-5)(1+3)\).`, S`\((-4)(4)=-16\).`],
    ],
    words: [
      ["Forme générale", "\\(y=ax^2+bx+c\\)", "\\(y=x^2-2x-15\\)"],
      ["Forme factorisée", "\\(y=a(x-r)(x-s)\\)", "\\(y=(x-5)(x+3)\\)"],
      ["Zéros / abscisses à l'origine", "valeurs de x où y = 0", "\\(x=5,\\ x=-3\\)"],
      ["Axe de symétrie", "\\(x=\\frac{r+s}2\\)", "\\(x=1\\)"],
      ["Sommet", "point situé sur l'axe : \\((h,\\ f(h))\\)", "\\((1,\\,-16)\\)"],
    ],
  }),

  section("📌 Ce que chaque forme t'apprend", S`
  ${table(["Forme", "Montre directement", "Exemple"], [
    ["Générale \\(ax^2+bx+c\\)", "sens de l'ouverture (signe de a), ordonnée à l'origine c", "\\(y=-2x^2+4x+6\\) : ouverte vers le bas, ordonnée à l'origine 6"],
    ["Factorisée \\(a(x-r)(x-s)\\)", "sens de l'ouverture, zéros r et s", "\\(y=-2(x-3)(x+1)\\) : zéros 3 et −1"],
    ["Canonique \\(a(x-h)^2+k\\)", "sens de l'ouverture, sommet (h, k)", "\\(y=-2(x-1)^2+8\\) : sommet (1, 8)"],
  ])}
  ${keyIdea(S`Pour \(y=a(x-r)(x-s)\) : les zéros sont \(r\) et \(s\); l'axe est \(x=\frac{r+s}{2}\); le sommet est \(\left(\frac{r+s}2,\ f\!\left(\frac{r+s}2\right)\right)\); l'intersection avec l'axe des \(y\) est \(a(-r)(-s)=a\,rs\).`)}
  ${plane({ view: { xmin: -3, xmax: 5, ymin: -2, ymax: 10 }, curves: [{ f: (x) => -2 * (x - 3) * (x + 1), color: "violet" }], vlines: [{ x: 1, color: "green", dash: true }], points: [{ x: 3, y: 0, label: "(3, 0)", color: "amber" }, { x: -1, y: 0, label: "(−1, 0)", color: "amber" }, { x: 1, y: 8, label: "sommet (1, 8)", color: "blue" }, { x: 0, y: 6, label: "(0, 6)", color: "gray" }], step: { x: 1, y: 1 } }, "y = −2(x − 3)(x + 1) = −2x² + 4x + 6 : zéros 3 et −1, axe x = 1, sommet (1, 8), ordonnée à l'origine 6.")}`),

  widget("quadForms", { init: [-2, -1, 3] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Les zéros de (x − 4)(x + 2) sont 4 et −2 — de signes contraires aux nombres dans les parenthèses.",
    "Un facteur comme (2x − 3) donne le zéro x = 3/2, pas 3.",
    "N'oublie pas le a devant : y = 3(x − 1)(x − 5) est plus étroite que y = (x − 1)(x − 5), mais elle a les mêmes zéros.",
    "On trouve le sommet en substituant la valeur de l'axe dans l'équation, pas en faisant la moyenne de valeurs de y.",
    "Si les deux zéros sont égaux, le sommet est sur l'axe des x.",
  ])}`),

  examples([
    ["Caractéristiques à partir de la forme factorisée", S`Pour \(y=(x-6)(x+2)\), trouve les zéros, l'axe de symétrie, le sommet et l'intersection avec l'axe des \(y\).`,
      [S`<b>Zéros.</b> Un produit est nul lorsqu'un facteur est nul : \(x-6=0\Rightarrow x=6\); \(x+2=0\Rightarrow x=-2\).`,
        S`<b>Axe.</b> Une parabole est symétrique, donc l'axe est à mi-chemin entre les zéros : \(x=\frac{6+(-2)}2=2\).`,
        S`<b>Sommet.</b> Substitue \(x=2\) : \(y=(2-6)(2+2)=(-4)(4)=-16\). Sommet \((2,\,-16)\).`,
        S`<b>Intersection avec l'axe des \(y\).</b> \(x=0\) : \(y=(-6)(2)=-12\).`,
        S`<b>Vérification.</b> \(a=1>0\), donc la parabole est ouverte vers le haut et le sommet est un minimum sous l'axe — ce qui concorde avec deux zéros ✓`],
      S`zéros 6 et −2; axe x = 2; sommet (2, −16); ordonnée à l'origine −12`,
      plane({ view: { xmin: -4, xmax: 8, ymin: -18, ymax: 8 }, curves: [{ f: (x) => (x - 6) * (x + 2), color: "violet" }], vlines: [{ x: 2, color: "green", dash: true }], points: [{ x: 6, y: 0, label: "(6, 0)", color: "amber" }, { x: -2, y: 0, label: "(−2, 0)", color: "amber" }, { x: 2, y: -16, label: "(2, −16)", color: "blue" }, { x: 0, y: -12, label: "(0, −12)", color: "gray" }], step: { x: 1, y: 2 } })],

    ["Esquisse avec un étirement", S`Esquisse \(y=-\tfrac12(x-1)(x-7)\) en trouvant ses points clés.`,
      [S`<b>Zéros.</b> \(x=1\) et \(x=7\).`,
        S`<b>Axe.</b> \(x=\frac{1+7}2=4\).`,
        S`<b>Sommet.</b> \(y=-\tfrac12(3)(-3)=\tfrac92=4.5\) : sommet \((4,\,4.5)\), un maximum car \(a<0\).`,
        S`<b>Intersection avec l'axe des \(y\).</b> \(y=-\tfrac12(-1)(-7)=-3.5\).`,
        S`<b>Esquisser et vérifier.</b> Place les quatre points et le symétrique de \((0,\,-3.5)\), qui est \((8,\,-3.5)\). Vérification : \(-\tfrac12(7)(1)=-3.5\) ✓`],
      S`zéros 1 et 7, sommet (4, 4.5), ordonnée à l'origine −3.5, ouverte vers le bas`,
      plane({ view: { xmin: -1, xmax: 9, ymin: -5, ymax: 6 }, curves: [{ f: (x) => -0.5 * (x - 1) * (x - 7), color: "violet" }], points: [{ x: 1, y: 0, label: "(1, 0)", color: "amber" }, { x: 7, y: 0, label: "(7, 0)", color: "amber" }, { x: 4, y: 4.5, label: "(4, 4.5)", color: "blue" }, { x: 0, y: -3.5, label: "(0, −3.5)", color: "gray" }, { x: 8, y: -3.5, label: "(8, −3.5)", color: "gray" }], step: { x: 1, y: 1 } })],

    ["De la forme générale à la forme factorisée", S`Écris \(y=2x^2-4x-30\) sous forme factorisée et sers-t'en pour trouver le sommet.`,
      [S`<b>Facteur commun.</b> \(y=2(x^2-2x-15)\).`,
        S`<b>Factoriser.</b> Produit \(-15\), somme \(-2\) : \(-5\) et \(3\). Donc \(y=2(x-5)(x+3)\).`,
        S`<b>Axe.</b> \(x=\frac{5+(-3)}2=1\).`,
        S`<b>Sommet.</b> \(y=2(1-5)(1+3)=2(-4)(4)=-32\). Sommet \((1,\,-32)\).`,
        S`<b>Vérifier avec la forme générale.</b> \(y(1)=2-4-30=-32\) ✓; intersection avec l'axe des \(y\) : \(-30\) dans les deux formes ✓`],
      S`\(y=2(x-5)(x+3)\); sommet \((1,\,-32)\)`,
      plane({ view: { xmin: -5, xmax: 7, ymin: -35, ymax: 15 }, curves: [{ f: (x) => 2 * x * x - 4 * x - 30, color: "violet" }], points: [{ x: 5, y: 0, label: "(5, 0)", color: "amber" }, { x: -3, y: 0, label: "(−3, 0)", color: "amber" }, { x: 1, y: -32, label: "(1, −32)", color: "blue" }], step: { x: 1, y: 5 } })],

    ["Un zéro fractionnaire", S`Pour \(y=(2x+3)(x-4)\), trouve les zéros, le sommet et la forme générale.`,
      [S`<b>Zéros.</b> \(2x+3=0\Rightarrow x=-\tfrac32\); \(x-4=0\Rightarrow x=4\).`,
        S`<b>Axe.</b> \(x=\frac{-1.5+4}2=1.25\).`,
        S`<b>Sommet.</b> \(y=(2(1.25)+3)(1.25-4)=(5.5)(-2.75)=-15.125\).`,
        S`<b>Forme générale.</b> \((2x+3)(x-4)=2x^2-8x+3x-12=2x^2-5x-12\).`,
        S`<b>Vérification.</b> \(y(1.25)=2(1.5625)-6.25-12=3.125-18.25=-15.125\) ✓`],
      S`zéros −1.5 et 4; sommet (1.25, −15.125); \(y=2x^2-5x-12\)`,
      plane({ view: { xmin: -3, xmax: 6, ymin: -17, ymax: 10 }, curves: [{ f: (x) => (2 * x + 3) * (x - 4), color: "violet" }], points: [{ x: -1.5, y: 0, label: "(−1.5, 0)", color: "amber" }, { x: 4, y: 0, label: "(4, 0)", color: "amber" }, { x: 1.25, y: -15.125, label: "(1.25, −15.1)", color: "blue" }], step: { x: 1, y: 3 } })],

    ["Équation à partir des zéros et d'un point", S`Une parabole a pour zéros \(-4\) et \(2\) et passe par \((0,\,16)\). Trouve son équation sous forme factorisée et sous forme générale, ainsi que son sommet.`,
      [S`<b>Forme factorisée avec \(a\) inconnu.</b> \(y=a(x+4)(x-2)\).`,
        S`<b>Utiliser \((0,\,16)\).</b> \(16=a(4)(-2)=-8a\Rightarrow a=-2\).`,
        S`<b>Équation.</b> \(y=-2(x+4)(x-2)=-2(x^2+2x-8)=-2x^2-4x+16\).`,
        S`<b>Sommet.</b> Axe \(x=\frac{-4+2}2=-1\); \(y=-2(3)(-3)=18\). Sommet \((-1,\,18)\).`,
        S`<b>Vérification.</b> Forme générale en \(x=-1\) : \(-2+4+16=18\) ✓`],
      S`\(y=-2(x+4)(x-2)=-2x^2-4x+16\); sommet \((-1,\,18)\)`,
      plane({ view: { xmin: -6, xmax: 4, ymin: -4, ymax: 20 }, curves: [{ f: (x) => -2 * (x + 4) * (x - 2), color: "violet" }], points: [{ x: -4, y: 0, label: "(−4, 0)", color: "amber" }, { x: 2, y: 0, label: "(2, 0)", color: "amber" }, { x: 0, y: 16, label: "(0, 16)", color: "gray" }, { x: -1, y: 18, label: "(−1, 18)", color: "blue" }], step: { x: 1, y: 2 } })],
  ]),

  practice([
    q("zéros", S`Entre l'axe de symétrie \(x=\ ?\) de \(y=(x-3)(x+9)\).`, num(-3), "À mi-chemin entre 3 et −9.", [S`\(\frac{3-9}2=-3\).`], S`\(-3\)`),
    q("sommet", S`Entre la coordonnée \(y\) du sommet de \(y=(x-2)(x-8)\).`, num(-9), "Axe x = 5.", [S`\((3)(-3)=-9\).`], S`\(-9\)`),
    q("intersection", S`Entre la coordonnée \(y\) du point où \(y=3(x+1)(x-4)\) coupe cet axe.`, num(-12), "x = 0.", [S`\(3(1)(-4)=-12\).`], S`\(-12\)`),
    q("convertir", S`Écris \(y=x^2+3x-28\) sous forme factorisée.`, fexpr("(x+7)*(x-4)"), "Produit −28, somme 3.", [S`\((x+7)(x-4)\).`], S`\((x+7)(x-4)\)`),
    q("équation", S`Une parabole a pour zéros \(1\) et \(5\) et passe par \((3,\,8)\). Entre \(a\).`, num(-2), "y = a(x − 1)(x − 5).", [S`\(8=a(2)(-2)=-4a\).`], S`\(-2\)`),
  ]),

  ...hard([
    ["Mêmes zéros, paraboles différentes", S`Trouve les équations des paraboles de zéros \(-1\) et \(5\) dont le sommet est (a) à \(9\) unités au-dessus de l'axe; (b) à \(18\) unités au-dessous de l'axe.`,
      [S`<b>Famille.</b> \(y=a(x+1)(x-5)\); axe \(x=2\), où \((x+1)(x-5)=(3)(-3)=-9\). Donc le sommet \(y\) est \(-9a\).`,
        S`<b>(a)</b> \(-9a=9\Rightarrow a=-1\): \(y=-(x+1)(x-5)\).`,
        S`<b>(b)</b> \(-9a=-18\Rightarrow a=2\): \(y=2(x+1)(x-5)\).`,
        S`<b>Vérification (b).</b> \(2(3)(-3)=-18\) ✓`],
      S`(a) y = −(x + 1)(x − 5); (b) y = 2(x + 1)(x − 5)`,
      plane({ view: { xmin: -3, xmax: 7, ymin: -20, ymax: 11 }, curves: [{ f: (x) => -(x + 1) * (x - 5), color: "violet" }, { f: (x) => 2 * (x + 1) * (x - 5), color: "blue" }], points: [{ x: 2, y: 9, label: "(2, 9)", color: "violet" }, { x: 2, y: -18, label: "(2, −18)", color: "blue" }], step: { x: 1, y: 3 } })],
    ["Une arche à partir de ses pieds", S`Les pieds d'une arche parabolique sont à \(12\) m l'un de l'autre et elle mesure \(9\) m de hauteur. Utilise la forme factorisée avec les pieds en \(x=0\) et \(x=12\) pour trouver son équation et la hauteur à \(2\) m d'un pied.`,
      [S`<b>Forme factorisée.</b> \(h=ax(x-12)\).`,
        S`<b>Point le plus haut.</b> En \(x=6\) : \(9=a(6)(-6)\Rightarrow a=-\tfrac14\).`,
        S`<b>En \(x=2\).</b> \(h=-\tfrac14(2)(-10)=5\) m.`,
        S`<b>Vérification.</b> \(h(10)=-\tfrac14(10)(-2)=5\) ✓ (symétrie).`],
      S`h = −¼x(x − 12); 5 m de hauteur à 2 m d'un pied`],
  ], [
    q("hard", S`\(y=a(x-r)(x-s)\) a pour sommet \((3,\,-8)\) et l'un de ses zéros est \(x=1\). Entre l'autre zéro.`, num(5), "Les zéros sont symétriques par rapport à x = 3.", [S`\(3+(3-1)=5\).`], S`\(5\)`),
    q("hard", S`Pour la parabole de la question précédente, entre \(a\).`, num(2), "y = a(x − 1)(x − 5) en x = 3.", [S`\(a(2)(-2)=-8\Rightarrow a=2\).`], S`\(2\)`),
    q("hard", S`Écris \(y=-3x^2+3x+18\) sous forme factorisée.`, fexpr("-3*(x-3)*(x+2)"), "Mets −3 en évidence.", [S`\(-3(x^2-x-6)=-3(x-3)(x+2)\).`], S`\(-3(x-3)(x+2)\)`),
    q("hard", S`Entre la coordonnée \(x\) du sommet de \(y=(3x-2)(x+4)\).`, num(-5 / 3, 0.001), "Zéros 2/3 et −4.", [S`\(\frac{\frac23-4}2=-\frac53\).`], S`\(-\frac53\)`),
    q("hard", S`Une parabole a pour zéros \(-2\) et \(6\) et coupe l'axe des \(y\) en \(18\). Entre la coordonnée \(y\) de son sommet.`, num(24), "Trouve a à partir de (0, 18).", [S`\(18=a(2)(-6)\Rightarrow a=-1.5\).`, S`Sommet en \(x=2\) : \(-1.5(4)(-4)=24\).`], S`\(24\)`),
  ]),

  wrapUp({
    qas: [
      ["Que montre la forme factorisée d'un coup d'œil?", "Les zéros r et s (et le sens de l'ouverture d'après le signe de a)."],
      ["Comment trouver l'axe de symétrie à partir des zéros?", "Fais leur moyenne : x = (r + s)/2."],
      ["Comment obtenir le sommet?", "Substitue la valeur de l'axe dans l'équation."],
      ["Que change a si les zéros restent les mêmes?", "La largeur et le sens de l'ouverture, donc la hauteur du sommet."],
      ["Comment passer de la forme factorisée à la forme générale?", "Développe; pour revenir en arrière, factorise."],
    ],
    summary: [
      "Forme factorisée y = a(x − r)(x − s) : zéros r et s.",
      "Axe x = (r + s)/2; sommet par substitution.",
      "La forme générale donne l'ordonnée à l'origine c; la forme factorisée donne a·r·s.",
      "Les zéros + un point déterminent a.",
    ],
    next: "la leçon 3.2 résout des équations du second degré en lisant les abscisses à l'origine sur un graphique.",
  }),
];
