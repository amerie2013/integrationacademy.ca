// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/l2_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M 2.2 — Common Factoring: GCF of terms, factoring out a monomial, a negative common factor, a binomial
// common factor, grouping, and a height model.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, fexpr, hard, plane, fig } from "../lib.mjs";
import { areaBox } from "../figs.mjs";
const S = String.raw;

export const TITLE = "2.2 Mise en évidence d'un facteur commun";

export const blocks = () => [
  intro({
    icon: "🧲",
    title: "Mise en évidence d'un facteur commun",
    overview: S`<b>Factoriser</b>, c'est développer à l'envers : on réécrit une somme sous forme de produit. La première chose à chercher est toujours le <b>plus grand facteur commun</b> (PGFC) : le plus grand nombre et la plus grande puissance de la variable qui divisent chaque terme. Le mettre en évidence laisse une parenthèse plus simple, et une forme factorisée montre tout de suite où une expression vaut zéro. La mise en évidence est aussi la première étape de toutes les méthodes de factorisation plus difficiles de ce chapitre.`,
    goals: [
      "trouver le PGFC de deux monômes ou plus;",
      "mettre en évidence un PGFC qui est un monôme, même négatif, et vérifier en développant;",
      "mettre en évidence un facteur commun qui est un binôme;",
      "factoriser un polynôme de quatre termes par groupement;",
      "utiliser une forme factorisée pour trouver où une quantité (comme une hauteur) vaut zéro.",
    ],
    curriculum: "A1.3 (factoriser des expressions du second degré à une variable en choisissant et en appliquant une stratégie appropriée), A1.2 (le développement comme processus inverse)",
    prior: [
      [S`Quel est le PGFC de \(18\) et de \(24\)?`, S`\(6\).`],
      [S`Développe \(5x(x-3)\).`, S`\(5x^2-15x\).`],
      [S`Combien vaut \(x^3\div x\)?`, S`\(x^2\).`],
    ],
    words: [
      ["Factoriser", "écrire sous forme de produit", "\\(6x+9=3(2x+3)\\)"],
      ["PGFC", "plus grand facteur commun de tous les termes", "le PGFC de \\(8x^2\\) et de \\(12x\\) est \\(4x\\)"],
      ["Facteur commun binôme", "la même parenthèse apparaît dans chaque terme", "\\(x(a+2)+5(a+2)\\)"],
      ["Groupement", "groupe les termes deux par deux, mets un facteur commun en évidence dans chaque paire, puis la parenthèse", "\\(x^2+3x+2x+6\\)"],
      ["Complètement factorisée", "aucun facteur ne peut être factorisé davantage", "\\(2x(x-5)\\), et non \\(x(2x-10)\\)"],
    ],
  }),

  section("📌 Mettre le plus grand facteur commun en évidence", S`
  <p>Pour factoriser \(8x^2+12x\) : le PGFC de \(8\) et de \(12\) est \(4\); les deux termes contiennent \(x\), donc le PGFC est \(4x\). Divise chaque terme par \(4x\) pour remplir la parenthèse : \(8x^2\div4x=2x\) et \(12x\div4x=3\). Donc \(8x^2+12x=4x(2x+3)\).</p>
  ${fig(areaBox(["2x", "+3"], ["4x"], [["8x²", "12x"]], "8x² + 12x = 4x(2x + 3)"), "Factoriser revient à trouver les côtés d'un rectangle dont on connaît l'aire.")}
  ${table(["Expression", "PGFC", "Forme factorisée"], [
    ["\\(6x^2-15x\\)", "\\(3x\\)", "\\(3x(2x-5)\\)"],
    ["\\(-4x^2-20\\)", "\\(-4\\)", "\\(-4(x^2+5)\\)"],
    ["\\(10x^2+5x\\)", "\\(5x\\)", "\\(5x(2x+1)\\)"],
    ["\\(x(x-3)+2(x-3)\\)", "\\((x-3)\\)", "\\((x-3)(x+2)\\)"],
  ])}
  ${keyIdea(S`Vérifie toujours une factorisation en la développant. Si le coefficient dominant est négatif, on met habituellement en évidence un PGFC négatif pour que la parenthèse commence par un terme positif; chaque signe à l'intérieur change alors.`)}`),

  widget("commonFactor", {}),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Lorsqu'un terme entier est le PGFC, il reste un 1 : 3x + 3 = 3(x + 1), et non 3(x).",
    "Mets en évidence le PLUS GRAND facteur : 12x² + 18x = 6x(2x + 3); 2x(6x + 9) n'est pas complètement factorisée.",
    "Mettre un facteur négatif en évidence change chaque signe dans la parenthèse : −2x² + 8x = −2x(x − 4).",
    "Dans un groupement, les deux parenthèses doivent être identiques avant d'être mises en évidence.",
    "x(x + 4) + (x + 4) cache un 1 : c'est (x + 4)(x + 1).",
  ])}`),

  examples([
    ["Trouver le PGFC et factoriser", S`Factorise complètement : \(18x^2-24x\).`,
      [S`<b>Nombres.</b> Les facteurs de \(18\) sont \(1,2,3,6,9,18\); ceux de \(24\) : \(1,2,3,4,6,8,12,24\). Le plus grand facteur commun est \(6\).`,
        S`<b>Variable.</b> \(x^2\) et \(x\) ont en commun un facteur \(x\) (la plus petite puissance). Donc le PGFC est \(6x\).`,
        S`<b>Diviser chaque terme.</b> \(18x^2\div6x=3x\) et \(-24x\div6x=-4\). Donc \(18x^2-24x=6x(3x-4)\).`,
        S`<b>Complètement factorisée?</b> \(3\) et \(4\) n'ont aucun facteur commun, et \(-4\) n'a pas de \(x\) : oui.`,
        S`<b>Vérifier en développant.</b> \(6x\cdot3x-6x\cdot4=18x^2-24x\) ✓`],
      S`\(6x(3x-4)\)`,
      fig(areaBox(["3x", "−4"], ["6x"], [["18x²", "−24x"]], "18x² − 24x"), "Le PGFC 6x est le côté commun.")],

    ["Une expression à trois termes", S`Factorise \(10x^2+15x-35\).`,
      [S`<b>PGFC.</b> \(10,\,15,\,35\) ont en commun \(5\); le dernier terme n'a pas de \(x\), donc le PGFC est simplement \(5\).`,
        S`<b>Diviser.</b> \(10x^2\div5=2x^2\), \(15x\div5=3x\), \(-35\div5=-7\).`,
        S`<b>Forme factorisée.</b> \(5(2x^2+3x-7)\).`,
        S`<b>Vérification.</b> \(5(2x^2)+5(3x)+5(-7)=10x^2+15x-35\) ✓`,
        S`<b>Remarque.</b> La parenthèse est un trinôme; les prochaines leçons montrent comment factoriser davantage certains trinômes (celui-ci, \(2x^2+3x-7\), ne se factorise pas sur les entiers).`],
      S`\(5(2x^2+3x-7)\)`,
      fig(areaBox(["2x²", "+3x", "−7"], ["5"], [["10x²", "15x", "−35"]], "10x² + 15x − 35"), "Le facteur commun 5 est le côté commun des trois morceaux.")],

    ["Un facteur commun négatif dans un modèle de hauteur", S`On lance une balle vers le haut : \(h(t)=-5t^2+30t\). Factorise \(h(t)\) avec un PGFC négatif et sers-t'en pour trouver quand la balle est au niveau du sol.`,
      [S`<b>PGFC.</b> \(5\) et \(t\) divisent les deux termes; le coefficient dominant est négatif, donc mets \(-5t\) en évidence.`,
        S`<b>Diviser.</b> \(-5t^2\div(-5t)=t\) et \(30t\div(-5t)=-6\). Donc \(h(t)=-5t(t-6)\).`,
        S`<b>Vérification.</b> \(-5t(t)-5t(-6)=-5t^2+30t\) ✓`,
        S`<b>Utiliser les facteurs.</b> Un produit est nul lorsqu'un facteur est nul : \(-5t=0\Rightarrow t=0\), ou \(t-6=0\Rightarrow t=6\).`,
        S`<b>Sens.</b> La balle quitte le sol à \(0\) s et retombe à \(6\) s. Le graphique coupe l'axe des \(t\) à ces deux endroits ✓`],
      S`\(h(t)=-5t(t-6)\); au niveau du sol à \(t=0\) et \(t=6\) s`,
      plane({ view: { xmin: -0.5, xmax: 7, ymin: -5, ymax: 50 }, curves: [{ f: (t) => -5 * t * t + 30 * t, a: 0, b: 6, color: "violet" }], points: [{ x: 0, y: 0, label: "(0, 0)", color: "amber" }, { x: 6, y: 0, label: "(6, 0)", color: "amber" }, { x: 3, y: 45, label: "(3, 45)", color: "blue" }], step: { x: 1, y: 5 }, xlabel: "t (s)", ylabel: "h (m)" })],

    ["Un facteur commun binôme", S`Factorise \(3x(x+4)-5(x+4)\).`,
      [S`<b>Observer les termes.</b> Les deux termes sont \(3x(x+4)\) et \(-5(x+4)\). Les deux contiennent le facteur \((x+4)\).`,
        S`<b>Le mettre en évidence.</b> Considère \((x+4)\) comme un seul bloc \(B\) : \(3xB-5B=B(3x-5)\).`,
        S`<b>Résultat.</b> \((x+4)(3x-5)\).`,
        S`<b>Vérifier en développant.</b> \((x+4)(3x-5)=3x^2-5x+12x-20=3x^2+7x-20\), et l'expression de départ est \(3x^2+12x-5x-20=3x^2+7x-20\) ✓`,
        S`<b>Vérifier avec le graphique.</b> Les deux formes valent zéro en \(x=-4\) et en \(x=\tfrac53\) ✓`],
      S`\((x+4)(3x-5)\)`,
      plane({ view: { xmin: -6, xmax: 3, ymin: -26, ymax: 10 }, curves: [{ f: (x) => 3 * x * x + 7 * x - 20, color: "violet" }], points: [{ x: -4, y: 0, label: "(−4, 0)", color: "amber" }, { x: 5 / 3, y: 0, label: "(1.67, 0)", color: "amber" }], step: { x: 1, y: 4 } })],

    ["Factoriser par groupement", S`Factorise \(2x^2-6x+5x-15\) par groupement.`,
      [S`<b>Grouper deux par deux.</b> \((2x^2-6x)+(5x-15)\).`,
        S`<b>Facteur commun de chaque paire.</b> \(2x^2-6x=2x(x-3)\) et \(5x-15=5(x-3)\).`,
        S`<b>Parenthèses identiques.</b> Les deux paires contiennent \((x-3)\), donc \(2x(x-3)+5(x-3)=(x-3)(2x+5)\).`,
        S`<b>Vérifier en développant.</b> \((x-3)(2x+5)=2x^2+5x-6x-15=2x^2-x-15\), et l'expression de départ se simplifie en \(2x^2-x-15\) ✓`,
        S`<b>Pourquoi c'est important.</b> Le groupement est exactement la façon de factoriser les trinômes \(ax^2+bx+c\) à la leçon 2.4 : décompose le terme du milieu, puis groupe.`],
      S`\((x-3)(2x+5)\)`,
      fig(areaBox(["2x", "+5"], ["x", "−3"], [["2x²", "5x"], ["−6x", "−15"]], "(x − 3)(2x + 5)"), "Le groupement reconstruit les quatre morceaux du modèle d'aire.")],
  ]),

  practice([
    q("PGFC", S`Factorise complètement : \(14x^2+21x\).`, fexpr("7*x*(2*x+3)"), "PGFC 7x.", [S`\(7x(2x+3)\).`], S`\(7x(2x+3)\)`),
    q("PGFC", S`Factorise complètement : \(-3x^2+12x\) (mets en évidence un PGFC négatif).`, fexpr("-3*x*(x-4)"), "PGFC −3x.", [S`\(-3x(x-4)\).`], S`\(-3x(x-4)\)`),
    q("PGFC", S`Quel est le PGFC de \(16x^2\), \(24x\) et \(40\)?`, choice(["8", "8x", "4", "16x"], 0), "Le dernier terme n'a pas de x.", [S`Le PGFC de \(16,24,40\) est \(8\); ce ne sont pas tous les termes qui ont \(x\).`], S`\(8\)`),
    q("binôme", S`Factorise \(x(x-2)+7(x-2)\).`, fexpr("(x-2)*(x+7)"), "Parenthèse commune (x − 2).", [S`\((x-2)(x+7)\).`], S`\((x-2)(x+7)\)`),
    q("groupement", S`Factorise par groupement : \(x^2+4x+3x+12\).`, fexpr("(x+4)*(x+3)"), "x(x + 4) + 3(x + 4).", [S`\((x+4)(x+3)\).`], S`\((x+4)(x+3)\)`),
  ]),

  ...hard([
    ["Factoriser, puis évaluer astucieusement", S`Factorise \(x^2-17x\) et utilise le résultat pour l'évaluer en \(x=117\) sans calculatrice.`,
      [S`<b>Factoriser.</b> \(x^2-17x=x(x-17)\).`,
        S`<b>Évaluer.</b> \(117(117-17)=117\times100=11\,700\).`,
        S`<b>Vérifier.</b> \(117^2=13\,689\); \(13\,689-1989=11\,700\) ✓`],
      S`x(x − 17) = 11 700 en x = 117`],
    ["Groupement avec des négatifs", S`Factorise \(6x^2-4x-9x+6\).`,
      [S`<b>Grouper.</b> \((6x^2-4x)+(-9x+6)\).`,
        S`<b>Factoriser chaque paire.</b> \(2x(3x-2)\) et \(-3(3x-2)\) : mets \(-3\) en évidence pour que les parenthèses soient identiques.`,
        S`<b>Parenthèse commune.</b> \((3x-2)(2x-3)\).`,
        S`<b>Vérification.</b> \(6x^2-9x-4x+6\) ✓`],
      S`(3x − 2)(2x − 3)`,
      fig(areaBox(["2x", "−3"], ["3x", "−2"], [["6x²", "−9x"], ["−4x", "+6"]], "(3x − 2)(2x − 3)"), "")],
  ], [
    q("hard", S`Factorise complètement : \(12x^3-18x^2\).`, fexpr("6*x^2*(2*x-3)"), "PGFC 6x².", [S`\(6x^2(2x-3)\).`], S`\(6x^2(2x-3)\)`),
    q("hard", S`Factorise \(5x(2x-1)-(2x-1)\).`, fexpr("(2*x-1)*(5*x-1)"), "Le deuxième terme est −1·(2x − 1).", [S`\((2x-1)(5x-1)\).`], S`\((2x-1)(5x-1)\)`),
    q("hard", S`Factorise par groupement : \(3x^2+12x-2x-8\).`, fexpr("(x+4)*(3*x-2)"), "3x(x + 4) − 2(x + 4).", [S`\((x+4)(3x-2)\).`], S`\((x+4)(3x-2)\)`),
    q("hard", S`Un rectangle a une aire de \(8x^2+20x\) et une largeur de \(4x\). Entre sa longueur.`, { kind: "expr", value: "2*x+5", simplified: true }, "Aire ÷ largeur.", [S`\(8x^2+20x=4x(2x+5)\).`], S`\(2x+5\)`),
    q("hard", S`La hauteur d'une fusée est \(h=-4.9t^2+49t\). Factorise et entre le temps (s) auquel elle retombe au sol.`, num(10), "Mets −4.9t en évidence.", [S`\(-4.9t(t-10)=0\Rightarrow t=10\).`], S`\(10\)`),
  ]),

  wrapUp({
    qas: [
      ["Que dois-je toujours chercher en premier pour factoriser?", "Un plus grand facteur commun à tous les termes."],
      ["Comment vérifier ma factorisation?", "Développe-la; tu dois retrouver l'expression de départ."],
      ["Quand mettre un facteur négatif en évidence?", "Habituellement lorsque le premier terme est négatif, pour que la parenthèse commence par un terme positif."],
      ["Qu'est-ce que le groupement?", "Groupe les termes deux par deux, mets le facteur commun de chaque paire en évidence, puis la parenthèse commune."],
      ["Pourquoi la forme factorisée est-elle utile?", "Un produit est nul lorsqu'un facteur est nul; elle montre donc les zéros d'un coup d'œil."],
    ],
    summary: [
      "PGFC = plus grand nombre × plus petite puissance de chaque variable commune.",
      "Divise chaque terme par le PGFC pour remplir la parenthèse.",
      "On peut mettre une parenthèse commune en évidence comme un seul terme.",
      "Groupement : deux paires → deux parenthèses identiques → produit.",
    ],
    next: "la leçon 2.3 factorise les trinômes de la forme x² + bx + c.",
  }),
];
