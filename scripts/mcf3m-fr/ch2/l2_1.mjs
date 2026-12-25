// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/l2_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M 2.1 — Expanding and Simplifying Quadratic Expressions: distributive law, binomial products with the area
// model, special products, simplifying combinations, and a picture-frame context.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, expr, hard, plane, fig } from "../lib.mjs";
import { areaBox } from "../figs.mjs";
const S = String.raw;

export const TITLE = "2.1 Développer et simplifier des expressions du second degré";

export const blocks = () => [
  intro({
    icon: "🧮",
    title: "Développer et simplifier des expressions du second degré",
    overview: S`<b>Développer</b>, c'est enlever les parenthèses en multipliant; <b>simplifier</b>, c'est regrouper les termes semblables pour que le résultat soit sous la forme générale \(ax^2+bx+c\). Tout développement est une application soignée de la distributivité : chaque terme d'une parenthèse multiplie chaque terme de l'autre. Un modèle d'aire (un rectangle découpé en morceaux) garde la trace de chaque produit, et les produits remarquables \((a\pm b)^2\) et \((a+b)(a-b)\) offrent des raccourcis. Dans ce chapitre, développer est l'inverse de factoriser; c'est donc la base de tout ce qui suit.`,
    goals: [
      "développer le produit d'un monôme et d'un binôme, et celui de deux binômes;",
      "utiliser un modèle d'aire pour organiser les quatre produits de deux binômes;",
      "développer des carrés parfaits \\((a\\pm b)^2\\) et des différences de carrés \\((a+b)(a-b)\\);",
      "simplifier des expressions qui combinent plusieurs produits, en faisant attention aux signes;",
      "écrire une expression du second degré pour une situation réelle (comme un cadre) et la simplifier.",
    ],
    curriculum: "A1.2 (représenter des situations à l'aide d'expressions du second degré à une variable; développer et simplifier des expressions du second degré à une variable)",
    prior: [
      [S`Simplifie \(3x-5+2x+8\).`, S`\(5x+3\) : regroupe les termes en \(x\) et les constantes.`],
      [S`Simplifie \(x\cdot x\) et \((-2x)(3x)\).`, S`\(x^2\) et \(-6x^2\).`],
      [S`Développe \(-4(x-3)\).`, S`\(-4x+12\) : le \(-4\) multiplie les deux termes.`],
    ],
    words: [
      ["Développer", "effectuer les multiplications pour enlever les parenthèses", "\\(2(x+5)=2x+10\\)"],
      ["Termes semblables", "termes ayant la même partie littérale", "\\(3x^2\\) et \\(-x^2\\)"],
      ["Forme générale", "\\(ax^2+bx+c\\), puissances décroissantes", "\\(2x^2-5x+3\\)"],
      ["Binôme", "une expression à deux termes", "\\(x-4\\)"],
      ["Modèle d'aire", "un rectangle dont les côtés sont les facteurs et dont l'aire est le produit", "\\((x+2)(x+3)\\)"],
    ],
  }),

  section("📌 La distributivité et le modèle d'aire", S`
  <p>Pour deux binômes, chaque terme du premier multiplie chaque terme du second; il y a donc <b>quatre</b> produits. En dessinant les facteurs comme côtés d'un rectangle, on voit les quatre morceaux d'un coup; le développement est l'aire totale.</p>
  ${fig(areaBox(["x", "+5"], ["x", "+3"], [["x²", "5x"], ["3x", "15"]], "(x + 3)(x + 5)"), "(x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15")}
  ${table(["Produit", "Modèle", "Exemple"], [
    ["monôme × binôme", "\\(a(b+c)=ab+ac\\)", "\\(2x(x-4)=2x^2-8x\\)"],
    ["binôme × binôme", "\\((a+b)(c+d)=ac+ad+bc+bd\\)", "\\((x+2)(x-7)=x^2-5x-14\\)"],
    ["carré parfait", "\\((a+b)^2=a^2+2ab+b^2\\)", "\\((x+6)^2=x^2+12x+36\\)"],
    ["carré parfait", "\\((a-b)^2=a^2-2ab+b^2\\)", "\\((2x-1)^2=4x^2-4x+1\\)"],
    ["différence de carrés", "\\((a+b)(a-b)=a^2-b^2\\)", "\\((x+9)(x-9)=x^2-81\\)"],
  ])}
  ${keyIdea(S`Deux expressions sont <b>équivalentes</b> si elles donnent la même valeur pour chaque \(x\). Pour vérifier rapidement un développement, substitue un nombre (comme \(x=2\)) dans les deux formes; les deux résultats doivent être égaux. Leurs graphiques forment la même courbe.`)}`),

  widget("areaModel", { init: [2, -3, 1, 4] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "(x + 4)² n'est PAS x² + 16 : il manque le terme du milieu 2(4)x = 8x.",
    "Un signe moins devant une parenthèse change CHAQUE signe à l'intérieur : −(x − 3)(x + 2) = −(x² − x − 6) = −x² + x + 6.",
    "Développe d'abord, puis multiplie par le nombre devant : 3(x + 1)² = 3(x² + 2x + 1), et non (3x + 3)².",
    "x · x = x², mais x + x = 2x; ne confonds pas exposants et coefficients.",
    "Regroupe seulement les termes semblables : 2x² et 2x ne s'additionnent pas.",
  ])}`),

  examples([
    ["Monômes et binômes", S`Développe et simplifie \(3x(2x-5)-4(x-7)\).`,
      [S`<b>Règle.</b> La distributivité \(a(b+c)=ab+ac\) : le terme à l'extérieur multiplie chaque terme à l'intérieur. Traite \(-4\) comme un seul nombre, signe compris.`,
        S`<b>Premier produit.</b> \(3x\cdot2x=6x^2\) et \(3x\cdot(-5)=-15x\), donc \(3x(2x-5)=6x^2-15x\).`,
        S`<b>Deuxième produit.</b> \(-4\cdot x=-4x\) et \(-4\cdot(-7)=+28\), donc \(-4(x-7)=-4x+28\).`,
        S`<b>Regrouper les termes semblables.</b> \(6x^2-15x-4x+28=6x^2-19x+28\).`,
        S`<b>Vérifier avec \(x=2\).</b> Expression de départ : \(3(2)(4-5)-4(2-7)=-6+20=14\). Expression simplifiée : \(6(4)-19(2)+28=24-38+28=14\) ✓`],
      S`\(6x^2-19x+28\)`,
      fig(areaBox(["2x", "−5"], ["3x"], [["6x²", "−15x"]], "3x(2x − 5)"), "Le modèle d'aire du premier produit.")],

    ["Deux binômes avec un modèle d'aire", S`Développe \((2x+3)(x-4)\).`,
      [S`<b>Plan.</b> Chacun des deux termes de \(2x+3\) multiplie chacun des deux termes de \(x-4\) : quatre produits. Place-les dans un modèle d'aire \(2\times2\).`,
        S`<b>Les quatre produits.</b> \(2x\cdot x=2x^2\); \(2x\cdot(-4)=-8x\); \(3\cdot x=3x\); \(3\cdot(-4)=-12\).`,
        S`<b>Regrouper.</b> Les deux produits du milieu sont des termes semblables : \(-8x+3x=-5x\). Donc \((2x+3)(x-4)=2x^2-5x-12\).`,
        S`<b>Vérifier avec \(x=1\).</b> Expression de départ : \((5)(-3)=-15\). Expression développée : \(2-5-12=-15\) ✓`,
        S`<b>Vérifier avec le graphique.</b> Les deux formes valent zéro en \(x=4\) et en \(x=-\tfrac32\), là où une parenthèse vaut zéro; le graphique de \(y=2x^2-5x-12\) coupe l'axe à ces endroits ✓`],
      S`\(2x^2-5x-12\)`,
      fig(areaBox(["x", "−4"], ["2x", "+3"], [["2x²", "−8x"], ["3x", "−12"]], "(2x + 3)(x − 4)"), "Quatre produits; les deux du milieu se combinent en −5x.")],

    ["Un carré parfait", S`Développe \((3x-2)^2\) et explique pourquoi la réponse a trois termes.`,
      [S`<b>Sens.</b> \((3x-2)^2=(3x-2)(3x-2)\) : un binôme multiplié par lui-même.`,
        S`<b>Modèle d'aire.</b> Produits : \(9x^2\), \(-6x\), \(-6x\), \(+4\). Les deux produits du milieu sont égaux, car les facteurs sont identiques.`,
        S`<b>Regrouper.</b> \(9x^2-12x+4\).`,
        S`<b>Modèle.</b> \((a-b)^2=a^2-2ab+b^2\) avec \(a=3x\), \(b=2\) : \(9x^2-2(3x)(2)+4\) donne le même résultat.`,
        S`<b>Pourquoi trois termes?</b> Les deux produits du milieu sont des termes semblables et se combinent en un seul. Une erreur fréquente, \((3x)^2-2^2=9x^2-4\), les oublie. Vérification en \(x=1\) : \((1)^2=1\) et \(9-12+4=1\) ✓, alors que \(9-4=5\) ✗`],
      S`\(9x^2-12x+4\)`,
      fig(areaBox(["3x", "−2"], ["3x", "−2"], [["9x²", "−6x"], ["−6x", "+4"]], "(3x − 2)²"), "Les deux morceaux −6x forment le terme du milieu −12x.")],

    ["Simplifier une combinaison", S`Développe et simplifie \(2(x+3)^2-(x-1)(x+1)\).`,
      [S`<b>Priorité des opérations.</b> Développe d'abord chaque produit; multiplie ensuite par \(2\) et applique le signe moins.`,
        S`<b>Première partie.</b> \((x+3)^2=x^2+6x+9\), donc \(2(x+3)^2=2x^2+12x+18\).`,
        S`<b>Deuxième partie.</b> \((x-1)(x+1)=x^2-1\) (différence de carrés). Le signe moins devant change les deux signes : \(-(x^2-1)=-x^2+1\).`,
        S`<b>Regrouper.</b> \(2x^2+12x+18-x^2+1=x^2+12x+19\).`,
        S`<b>Vérifier avec \(x=0\).</b> Départ : \(2(9)-(-1)(1)=18+1=19\). Simplifiée : \(19\) ✓. Avec \(x=-1\) : départ \(2(4)-0=8\); simplifiée \(1-12+19=8\) ✓`],
      S`\(x^2+12x+19\)`,
      plane({ view: { xmin: -12, xmax: 2, ymin: -20, ymax: 25 }, curves: [{ f: (x) => x * x + 12 * x + 19, color: "violet" }], points: [{ x: 0, y: 19, label: "(0, 19)", color: "amber" }, { x: -1, y: 8, label: "(−1, 8)", color: "amber" }], step: { x: 1, y: 5 } })],

    ["Un cadre", S`Une photo de \(30\) cm sur \(20\) cm est entourée d'un cadre de \(x\) cm de largeur. Écris et simplifie une expression pour (a) l'aire totale et (b) l'aire du cadre seul. Trouve l'aire du cadre lorsque \(x=3\).`,
      [S`<b>Modéliser.</b> Le cadre ajoute \(x\) de chaque côté, donc les dimensions extérieures sont \(30+2x\) sur \(20+2x\).`,
        S`<b>(a) Aire totale.</b> \((30+2x)(20+2x)=600+60x+40x+4x^2=4x^2+100x+600\).`,
        S`<b>(b) Aire du cadre.</b> Aire totale moins la photo : \(4x^2+100x+600-600=4x^2+100x\).`,
        S`<b>En \(x=3\).</b> \(4(9)+100(3)=36+300=336\) cm².`,
        S`<b>Vérifier directement.</b> Extérieur \(36\times26=936\); photo \(600\); cadre \(936-600=336\) cm² ✓`],
      S`(a) \(4x^2+100x+600\); (b) \(4x^2+100x\); 336 cm² lorsque x = 3`,
      fig(areaBox(["30", "+2x"], ["20", "+2x"], [["600", "40x"], ["60x", "4x²"]], "(30 + 2x)(20 + 2x)"), "La photo est le morceau de 600; le cadre est tout le reste.")],
  ]),

  practice([
    q("développer", S`Développe et simplifie \(-2x(x-6)+5x\).`, expr("-2*x^2+17*x"), "Distribue −2x, puis regroupe.", [S`\(-2x^2+12x+5x=-2x^2+17x\).`], S`\(-2x^2+17x\)`),
    q("binômes", S`Développe \((x-7)(x+2)\).`, expr("x^2-5*x-14"), "Quatre produits.", [S`\(x^2+2x-7x-14\).`], S`\(x^2-5x-14\)`),
    q("binômes", S`Développe \((4x+1)(2x-3)\).`, expr("8*x^2-10*x-3"), "8x² − 12x + 2x − 3.", [S`\(8x^2-12x+2x-3=8x^2-10x-3\).`], S`\(8x^2-10x-3\)`),
    q("carré", S`Développe \((x+8)^2\).`, expr("x^2+16*x+64"), "a² + 2ab + b².", [S`\(x^2+2(8)x+64\).`], S`\(x^2+16x+64\)`),
    q("contexte", S`Un jardin carré de côté \(x\) m est bordé d'un sentier de \(1\) m de largeur sur chaque côté. Écris l'aire totale du jardin et du sentier sous forme générale.`, expr("x^2+4*x+4"), "Côté extérieur x + 2.", [S`\((x+2)^2=x^2+4x+4\).`], S`\(x^2+4x+4\)`),
  ]),

  ...hard([
    ["Un raccourci de calcul", S`Montre que \((x+5)^2-(x-5)^2=20x\), et sers-t'en pour évaluer \(105^2-95^2\) sans calculatrice.`,
      [S`<b>Développer les deux.</b> \((x+5)^2=x^2+10x+25\) et \((x-5)^2=x^2-10x+25\).`,
        S`<b>Soustraire.</b> \(x^2+10x+25-x^2+10x-25=20x\).`,
        S`<b>Choisir \(x=100\).</b> \(105^2-95^2=(100+5)^2-(100-5)^2=20(100)=2000\).`,
        S`<b>Vérification.</b> \(11025-9025=2000\) ✓`],
      S`20x; 105² − 95² = 2000`],
    ["Choisir la constante", S`Trouve \(k\) pour que \((2x+k)(x-3)\) n'ait aucun terme en \(x\), et donne l'expression obtenue.`,
      [S`<b>Développer avec \(k\).</b> \(2x^2-6x+kx-3k=2x^2+(k-6)x-3k\).`,
        S`<b>Aucun terme en \(x\) :</b> \(k-6=0\Rightarrow k=6\).`,
        S`<b>Résultat :</b> \(2x^2-18\). Vérification : \((2x+6)(x-3)=2x^2-6x+6x-18\) ✓`],
      S`k = 6, ce qui donne 2x² − 18`,
      fig(areaBox(["x", "−3"], ["2x", "+k"], [["2x²", "−6x"], ["kx", "−3k"]], "(2x + k)(x − 3)"), "Les termes en x, −6x et kx, doivent s'annuler.")],
  ], [
    q("hard", S`Développe et simplifie \(3(2x-1)^2-2(3x+2)(3x-2)\).`, expr("-6*x^2-12*x+11"), "Développe chaque produit avant de multiplier par la constante.", [S`\(3(4x^2-4x+1)=12x^2-12x+3\); \(2(9x^2-4)=18x^2-8\).`, S`\(12x^2-12x+3-18x^2+8=-6x^2-12x+11\).`], S`\(-6x^2-12x+11\)`),
    q("hard", S`\((ax+3)^2=16x^2+bx+9\). Si \(a>0\), entre \(b\).`, num(24), "a² = 16.", [S`\(a=4\); \(b=2(4)(3)=24\).`], S`\(24\)`),
    q("hard", S`Un rectangle mesure \((x+5)\) sur \((x-2)\); on y découpe un carré de côté \((x-3)\). Entre l'aire restante sous forme générale.`, expr("9*x-19"), "Soustrais les deux aires.", [S`\(x^2+3x-10-(x^2-6x+9)=9x-19\).`], S`\(9x-19\)`),
    q("hard", S`Trouve \(k\) si \((x+k)(x-4)=x^2+2x-24\).`, num(6), "Compare les termes en x ou les constantes.", [S`\(-4k=-24\Rightarrow k=6\); vérification : \(k-4=2\) ✓`], S`\(6\)`),
    q("hard", S`Une photo de \(12\) sur \(8\) cm a un cadre de largeur \(x\). L'aire du cadre est \(4x^2+40x\). Entre \(x\) si l'aire du cadre est de \(44\) cm².`, num(1), "4x² + 40x = 44 ⇒ x² + 10x − 11 = 0.", [S`\((x+11)(x-1)=0\); \(x>0\Rightarrow x=1\).`], S`\(1\)`),
  ]),

  wrapUp({
    qas: [
      ["Combien y a-t-il de produits dans (a + b)(c + d)?", "Quatre : chaque terme du premier fois chaque terme du second."],
      ["Pourquoi (x + 4)² n'est-il pas x² + 16?", "Élever un binôme au carré donne le terme du milieu 2ab = 8x; vérifie avec x = 1 : 25 ≠ 17."],
      ["Que se passe-t-il avec un signe moins devant un produit?", "Développe d'abord le produit entre parenthèses, puis change chaque signe."],
      ["Comment vérifier un développement?", "Substitue une valeur comme x = 2 dans les deux formes; les résultats doivent être égaux."],
      ["Pourquoi apprendre à développer avant de factoriser?", "Factoriser défait le développement; bien connaître les modèles dans un sens permet de les inverser facilement."],
    ],
    summary: [
      "Distribue chaque terme : (a + b)(c + d) = ac + ad + bc + bd.",
      "(a ± b)² = a² ± 2ab + b²; (a + b)(a − b) = a² − b².",
      "Développe d'abord les produits, puis multiplie par les constantes et regroupe les termes semblables.",
      "Vérifie en substituant une valeur.",
    ],
    next: "la leçon 2.2 inverse la distributivité : mettre un facteur commun en évidence.",
  }),
];
