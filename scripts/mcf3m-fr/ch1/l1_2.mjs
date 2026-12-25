// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/l1_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M 1.2 — Function Notation: reading f(x), evaluating linear and quadratic functions (numbers, negatives,
// expressions), reading values from a graph, solving f(x) = k, and interpreting values in context.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane, roots, expr } from "../lib.mjs";
const S = String.raw;

export const TITLE = "1.2 La notation fonctionnelle";

export const blocks = () => [
  intro({
    icon: "🏷️",
    title: "La notation fonctionnelle",
    overview: S`Écrire \(f(x)=2x^2-3x+1\) au lieu de \(y=2x^2-3x+1\) fait deux choses à la fois : cela donne un nom à la fonction, \(f\), et montre l'entrée entre parenthèses. Ainsi, \(f(4)\) signifie « la sortie de \(f\) lorsque l'entrée est \(4\) », et \(f(4)=21\) note les deux nombres en un seul énoncé court. Dans cette leçon, tu évalues des fonctions affines et du second degré, tu lis des valeurs sur des graphiques, tu remontes d'une sortie à l'entrée et tu interprètes les résultats dans des situations réelles.`,
    goals: [
      "lire et écrire des énoncés comme \\(f(3)=7\\) et expliquer ce que chaque nombre signifie;",
      "évaluer des fonctions affines et du second degré pour des entiers, des nombres négatifs, des fractions et des expressions;",
      "lire \\(f(a)\\) sur un graphique et trouver les entrées pour lesquelles \\(f(x)\\) est égal à une valeur donnée;",
      "résoudre \\(f(x)=k\\) pour des fonctions affines et des fonctions du second degré simples;",
      "interpréter des valeurs de fonctions dans un contexte (unités, sens, vraisemblance).",
    ],
    curriculum: "A2.2 (substituer des valeurs dans des fonctions affines et du second degré exprimées en notation fonctionnelle et les évaluer, y compris des fonctions tirées d'applications réelles)",
    prior: [
      [S`Évalue \(3(-2)^2-4(-2)\).`, S`\(3(4)+8=20\). Élève d'abord au carré, puis multiplie.`],
      [S`Résous \(5x-7=18\).`, S`\(5x=25\), donc \(x=5\).`],
      [S`Quels nombres vérifient \(x^2=36\)?`, S`\(x=6\) et \(x=-6\).`],
    ],
    words: [
      ["f(x)", "la sortie de la fonction f pour l'entrée x (se lit « f de x »)", "\\(f(x)=x^2+1\\)"],
      ["Évaluer", "remplacer x par une valeur et simplifier", "\\(f(3)=3^2+1=10\\)"],
      ["Argument", "ce qui se trouve entre les parenthèses", "dans \\(f(a+1)\\), l'argument est \\(a+1\\)"],
      ["Point du graphique", "f(a) = b signifie que (a, b) est sur le graphique", "\\(f(3)=10\\Rightarrow(3,\\,10)\\)"],
      ["Résoudre f(x) = k", "trouver chaque entrée dont la sortie est k", "\\(x^2+1=10\\Rightarrow x=\\pm3\\)"],
    ],
  }),

  section("📌 Lire la notation fonctionnelle", S`
  <p>\(f(x)\) ne signifie <b>pas</b> « \(f\) fois \(x\) ». La lettre \(f\) est le nom de la règle et les parenthèses contiennent l'entrée. On utilise souvent d'autres lettres : \(g(x)\), \(h(t)\) pour la hauteur au temps \(t\), \(C(n)\) pour le coût de \(n\) articles.</p>
  ${table(["Énoncé", "Entrée", "Sortie", "Point du graphique"], [
    ["\\(f(2)=9\\)", "2", "9", "\\((2,\\,9)\\)"],
    ["\\(g(-1)=0\\)", "−1", "0", "\\((-1,\\,0)\\) : une abscisse à l'origine"],
    ["\\(h(0)=1.5\\)", "0", "1.5", "\\((0,\\,1.5)\\) : l'ordonnée à l'origine"],
  ])}
  ${keyIdea(S`Pour évaluer, remplace <b>chaque</b> \(x\) par l'entrée <b>entre parenthèses</b>, puis suis la priorité des opérations. Pour résoudre \(f(x)=k\), pose la règle égale à \(k\) et trouve \(x\) — il peut y avoir zéro, une ou deux réponses.`)}
  ${plane({ view: { xmin: -3, xmax: 5, ymin: -3, ymax: 9 }, curves: [{ f: (x) => x * x - 2 * x - 1, color: "violet" }], vlines: [{ x: 4, color: "blue", dash: true }], lines: [{ m: 0, b: 2, color: "green", dash: true }], points: [{ x: 4, y: 7, label: "f(4) = 7", color: "blue" }, { x: 3, y: 2, label: "(3, 2)", color: "green" }, { x: -1, y: 2, label: "(−1, 2)", color: "green" }], step: { x: 1, y: 1 } }, "f(x) = x² − 2x − 1. En montant à partir de x = 4, on lit f(4) = 7; en suivant y = 2, on trouve les deux solutions de f(x) = 2.")}`),

  widget("notationLab", { init: [1, -2, -1] }),

  section("⚠️ Substituer avec soin", S`
  ${watchOut([
    "Mets les entrées négatives entre parenthèses : pour f(x) = x², f(−3) = (−3)² = 9, et non −3² = −9.",
    "f(2) + 3 (ajouter 3 à la sortie) est différent de f(2 + 3) = f(5) (changer l'entrée).",
    "2f(x) double la sortie; f(2x) double l'entrée — ce sont des fonctions différentes.",
    "f(a) = b et f(b) = a sont des énoncés différents; garde les entrées et les sorties à leur place.",
    "Une équation du second degré f(x) = k peut avoir deux réponses; cherche toujours les deux.",
  ])}`),

  examples([
    ["Évaluer une fonction du second degré", S`Pour \(f(x)=2x^2-3x+1\), trouve \(f(3)\), \(f(-2)\) et \(f\!\left(\tfrac12\right)\).`,
      [S`<b>Méthode.</b> Remplace chaque \(x\) par l'entrée entre parenthèses. Élève d'abord au carré, multiplie ensuite, puis additionne ou soustrais.`,
        S`<b>\(f(3)\):</b> \(2(3)^2-3(3)+1=2(9)-9+1=18-9+1=10\).`,
        S`<b>\(f(-2)\) :</b> \(2(-2)^2-3(-2)+1=2(4)+6+1=15\). Grâce aux parenthèses, \((-2)^2=4\), et \(-3(-2)=+6\).`,
        S`<b>\(f\!\left(\tfrac12\right)\) :</b> \(2\left(\tfrac14\right)-\tfrac32+1=\tfrac12-\tfrac32+1=0\). Donc \(\tfrac12\) est un zéro de \(f\).`,
        S`<b>Lire comme des points.</b> Les résultats sont les points \((3,\,10)\), \((-2,\,15)\) et \(\left(\tfrac12,\,0\right)\) du graphique de \(f\).`,
        S`<b>Vérifier sur le graphique.</b> La parabole passe par les trois points marqués et coupe l'axe des \(x\) en \(x=\tfrac12\), ce qui concorde avec \(f\!\left(\tfrac12\right)=0\) ✓`],
      S`\(f(3)=10\), \(f(-2)=15\), \(f\!\left(\tfrac12\right)=0\)`,
      plane({ view: { xmin: -3, xmax: 4, ymin: -2, ymax: 17 }, curves: [{ f: (x) => 2 * x * x - 3 * x + 1, color: "violet" }], points: [{ x: 3, y: 10, label: "(3, 10)", color: "amber" }, { x: -2, y: 15, label: "(−2, 15)", color: "amber" }, { x: 0.5, y: 0, label: "(0.5, 0)", color: "amber" }], step: { x: 1, y: 2 } })],

    ["Une expression comme entrée", S`Pour \(g(x)=x^2-4x\), trouve et simplifie \(g(a+1)\). Sers-t'en ensuite pour trouver \(g(3)\).`,
      [S`<b>Règle.</b> L'argument est maintenant \(a+1\). On remplace chaque \(x\) par toute la parenthèse \((a+1)\).`,
        S`<b>Substituer.</b> \(g(a+1)=(a+1)^2-4(a+1)\).`,
        S`<b>Développer.</b> \((a+1)^2=a^2+2a+1\) et \(-4(a+1)=-4a-4\).`,
        S`<b>Réduire les termes semblables.</b> \(a^2+2a+1-4a-4=a^2-2a-3\). Donc \(g(a+1)=a^2-2a-3\).`,
        S`<b>Utiliser le résultat.</b> \(g(3)\) signifie \(a+1=3\), donc \(a=2\) : \(2^2-2(2)-3=4-4-3=-3\).`,
        S`<b>Vérifier directement.</b> \(g(3)=3^2-4(3)=9-12=-3\) ✓. Le point \((3,\,-3)\) est sur le graphique de \(g\).`],
      S`\(g(a+1)=a^2-2a-3\); \(g(3)=-3\)`,
      plane({ view: { xmin: -2, xmax: 6, ymin: -5, ymax: 6 }, curves: [{ f: (x) => x * x - 4 * x, color: "violet" }], points: [{ x: 3, y: -3, label: "(3, −3)", color: "amber" }, { x: 2, y: -4, label: "(2, −4)", color: "gray" }], step: { x: 1, y: 1 } })],

    ["Lire des valeurs sur un graphique", S`Le graphique représente \(y=h(x)\). Trouve \(h(0)\), \(h(4)\) et chaque \(x\) tel que \(h(x)=3\).`,
      [S`<b>Règle.</b> \(h(a)\) est la coordonnée \(y\) du point du graphique au-dessus (ou au-dessous) de \(x=a\). Pour résoudre \(h(x)=3\), trace la droite horizontale \(y=3\) et lis les coordonnées \(x\) des points où elle coupe le graphique.`,
        S`<b>\(h(0)\).</b> Monte à partir de \(x=0\) : le graphique est en \(y=-1\), donc \(h(0)=-1\) (l'ordonnée à l'origine, sur l'axe des \(y\)).`,
        S`<b>\(h(4)\).</b> Monte à partir de \(x=4\) : le graphique est en \(y=7\), donc \(h(4)=7\).`,
        S`<b>\(h(x)=3\).</b> La droite \(y=3\) coupe la courbe deux fois, à environ \(x=-2.8\) et \(x=2.8\). Une droite horizontale peut couper une parabole deux fois, donc deux entrées partagent la sortie \(3\).`,
        S`<b>Vérification exacte avec la règle.</b> Cette courbe est \(h(x)=\tfrac12x^2-1\) : elle passe par \((0,\,-1)\), et \(h(4)=\tfrac12(16)-1=7\) ✓. Résoudre \(\tfrac12x^2-1=3\) donne \(\tfrac12x^2=4\), donc \(x^2=8\) et \(x=\pm\sqrt8=\pm2\sqrt2\approx\pm2.83\) ✓`,
        S`<b>Conclusion.</b> La lecture d'un graphique est rapide, mais seulement approximative (\(x\approx\pm2.8\)). La règle donne des valeurs exactes (\(x=\pm2\sqrt2\)), et les deux méthodes concordent.`],
      S`\(h(0)=-1\), \(h(4)=7\), \(h(x)=3\) en \(x=\pm2\sqrt2\approx\pm2.83\)`,
      plane({ view: { xmin: -5, xmax: 5, ymin: -2, ymax: 9 }, curves: [{ f: (x) => 0.5 * x * x - 1, color: "violet" }], lines: [{ m: 0, b: 3, color: "green", dash: true }], points: [{ x: 0, y: -1, label: "(0, −1)", color: "amber" }, { x: 4, y: 7, label: "(4, 7)", color: "amber" }, { x: Math.sqrt(8), y: 3, label: "(2.83, 3)", color: "green" }, { x: -Math.sqrt(8), y: 3, label: "(−2.83, 3)", color: "green" }], step: { x: 1, y: 1 } })],

    ["Résoudre f(x) = k", S`Pour \(f(x)=-3x+7\) et \(g(x)=x^2-5\) : (a) résous \(f(x)=-8\); (b) résous \(g(x)=11\); (c) résous \(g(x)=-9\).`,
      [S`<b>Règle.</b> \(f(x)=k\) demande la ou les entrées dont la sortie est \(k\). Remplace \(f(x)\) par sa règle et résous l'équation.`,
        S`<b>(a) Fonction affine.</b> \(-3x+7=-8\Rightarrow-3x=-15\Rightarrow x=5\). Vérification : \(f(5)=-15+7=-8\) ✓. Une droite non horizontale coupe chaque droite horizontale une seule fois, donc il y a exactement une réponse.`,
        S`<b>(b) Second degré.</b> \(x^2-5=11\Rightarrow x^2=16\Rightarrow x=4\) ou \(x=-4\). Vérification : \(g(4)=16-5=11\) ✓ et \(g(-4)=16-5=11\) ✓.`,
        S`<b>(c) Aucune solution.</b> \(x^2-5=-9\Rightarrow x^2=-4\). Un carré n'est jamais négatif, donc il n'y a pas de \(x\) réel.`,
        S`<b>Vérifier avec le graphique.</b> Le point le plus bas de \(g\) est \((0,\,-5)\). La droite \(y=11\) est au-dessus et coupe la parabole deux fois; la droite \(y=-9\) est au-dessous et ne la touche pas ✓`],
      S`(a) \(x=5\); (b) \(x=\pm4\); (c) aucune solution réelle`,
      plane({ view: { xmin: -6, xmax: 6, ymin: -11, ymax: 14 }, curves: [{ f: (x) => x * x - 5, color: "violet" }], lines: [{ m: 0, b: 11, color: "green", dash: true }, { m: 0, b: -9, color: "red", dash: true }], points: [{ x: 4, y: 11, label: "(4, 11)", color: "green" }, { x: -4, y: 11, label: "(−4, 11)", color: "green" }, { x: 0, y: -5, label: "(0, −5)", color: "amber" }], step: { x: 1, y: 2 } })],

    ["La notation fonctionnelle en contexte", S`La hauteur d'un drone, en mètres, \(t\) secondes après le décollage est \(H(t)=-2t^2+16t\). (a) Trouve et interprète \(H(3)\). (b) Est-ce que \(H(10)\) a un sens? (c) Quand le drone est-il à \(30\) m de hauteur?`,
      [S`<b>(a)</b> \(H(3)=-2(9)+16(3)=-18+48=30\). Sens : <b>3 secondes</b> après le décollage, le drone est à <b>30 m</b> au-dessus du sol. L'entrée est en secondes, la sortie en mètres.`,
        S`<b>(b)</b> \(H(10)=-2(100)+160=-40\). Une hauteur négative est impossible, donc le modèle ne s'applique pas à \(t=10\) : le drone a atterri avant.`,
        S`<b>(c) Résoudre \(H(t)=30\).</b> \(-2t^2+16t=30\Rightarrow-2t^2+16t-30=0\Rightarrow t^2-8t+15=0\).`,
        S`<b>Factoriser.</b> \(t^2-8t+15=(t-3)(t-5)=0\), donc \(t=3\) ou \(t=5\).`,
        S`<b>Interpréter et vérifier.</b> Le drone passe à \(30\) m en montant à \(3\) s et en descendant à \(5\) s. Vérification : \(H(5)=-50+80=30\) ✓. Le graphique montre que la droite \(H=30\) coupe la courbe deux fois ✓`],
      S`(a) H(3) = 30 : 30 m de hauteur après 3 s; (b) non, H(10) = −40 est impossible; (c) à t = 3 s et à t = 5 s`,
      plane({ view: { xmin: 0, xmax: 9, ymin: -2, ymax: 36 }, curves: [{ f: (t) => -2 * t * t + 16 * t, a: 0, b: 8, color: "violet" }], lines: [{ m: 0, b: 30, color: "green", dash: true }], points: [{ x: 3, y: 30, label: "(3, 30)", color: "amber" }, { x: 5, y: 30, label: "(5, 30)", color: "amber" }, { x: 8, y: 0, label: "sol (8, 0)", color: "gray" }], step: { x: 1, y: 4 }, xlabel: "t (s)", ylabel: "H (m)" })],
  ]),

  practice([
    q("évaluer", S`Si \(f(x)=3x^2-x+4\), trouve \(f(-2)\).`, num(18), "Mets le −2 entre parenthèses : 3(−2)² − (−2) + 4.", [S`\(3(4)+2+4=18\).`], S`\(18\)`),
    q("évaluer", S`Si \(g(x)=5-2x\), trouve \(g(-3)+g(1)\).`, num(14), "Évalue chacune, puis additionne.", [S`\(g(-3)=11\), \(g(1)=3\); \(11+3=14\).`], S`\(14\)`),
    q("expression", S`Si \(f(x)=x^2+3x\), simplifie \(f(2a)\).`, expr("4*a^2+6*a"), "Remplace chaque x par (2a).", [S`\((2a)^2+3(2a)=4a^2+6a\).`], S`\(4a^2+6a\)`),
    q("résoudre", S`Résous \(p(x)=2x^2-7=43\). Entre les deux valeurs.`, roots(5, -5), "2x² = 50.", [S`\(x^2=25\Rightarrow x=\pm5\).`], S`\(x=\pm5\)`),
    q("contexte", S`Le coût d'impression de \(n\) affiches est de \(C(n)=0.75n+20\) dollars. Pour combien d'affiches a-t-on \(C(n)=65\)?`, num(60), "Résous 0.75n + 20 = 65.", [S`\(0.75n=45\Rightarrow n=60\).`], S`\(60\)`),
  ]),

  ...hard([
    ["Trouver les coefficients", S`Une fonction du second degré \(f(x)=ax^2+bx+3\) vérifie \(f(1)=4\) et \(f(-2)=19\). Trouve \(a\) et \(b\), puis \(f(3)\).`,
      [S`<b>Utiliser \(f(1)=4\) :</b> \(a+b+3=4\Rightarrow a+b=1\).`,
        S`<b>Utiliser \(f(-2)=19\) :</b> \(4a-2b+3=19\Rightarrow4a-2b=16\Rightarrow2a-b=8\).`,
        S`<b>Additionner les deux équations :</b> \((a+b)+(2a-b)=1+8\Rightarrow3a=9\Rightarrow a=3\), puis \(b=1-3=-2\).`,
        S`<b>Donc</b> \(f(x)=3x^2-2x+3\) et \(f(3)=27-6+3=24\).`,
        S`<b>Vérification :</b> \(f(1)=3-2+3=4\) ✓, \(f(-2)=12+4+3=19\) ✓`],
      S`a = 3, b = −2, f(3) = 24`,
      plane({ view: { xmin: -3, xmax: 4, ymin: -2, ymax: 28 }, curves: [{ f: (x) => 3 * x * x - 2 * x + 3, color: "violet" }], points: [{ x: 1, y: 4, label: "(1, 4)", color: "amber" }, { x: -2, y: 19, label: "(−2, 19)", color: "amber" }, { x: 3, y: 24, label: "(3, 24)", color: "blue" }], step: { x: 1, y: 4 } })],
    ["Quand deux fonctions sont-elles égales?", S`Pour \(f(x)=x^2-2x\) et \(g(x)=x+4\), résous \(f(x)=g(x)\) et donne les points d'intersection des graphiques.`,
      [S`<b>Poser les sorties égales :</b> \(x^2-2x=x+4\Rightarrow x^2-3x-4=0\).`,
        S`<b>Factoriser :</b> \((x-4)(x+1)=0\Rightarrow x=4\) ou \(x=-1\).`,
        S`<b>Sorties :</b> \(g(4)=8\) et \(g(-1)=3\). Vérification dans \(f\) : \(f(4)=16-8=8\) ✓, \(f(-1)=1+2=3\) ✓`,
        S`<b>Sens :</b> la parabole et la droite se coupent en \((4,\,8)\) et \((-1,\,3)\).`],
      S`x = 4 ou x = −1; les graphiques se coupent en (4, 8) et (−1, 3)`],
  ], [
    q("hard", S`\(f(x)=x^2-6x+k\) et \(f(2)=-3\). Trouve \(f(-1)\).`, num(12), "Trouve d'abord k à partir de f(2) = −3.", [S`\(4-12+k=-3\Rightarrow k=5\).`, S`\(f(-1)=1+6+5=12\).`], S`\(12\)`),
    q("hard", S`Pour \(f(x)=2x+1\), résous \(f(x^2)=f(3x)+8\). Entre les deux racines.`, roots(4, -1), "f(x²) = 2x² + 1 et f(3x) = 6x + 1.", [S`\(2x^2+1=6x+1+8\Rightarrow2x^2-6x-8=0\Rightarrow x^2-3x-4=0\).`, S`\((x-4)(x+1)=0\Rightarrow x=4\) ou \(x=-1\). Vérification de \(x=4\) : \(f(16)=33\) et \(f(12)+8=25+8=33\) ✓`], S`\(x=4,\ -1\)`),
    q("hard", S`\(h(t)=-5t^2+30t+2\) est une hauteur en mètres. Entre le temps (s) auquel la hauteur est de \(42\) m pendant la <b>descente</b>.`, num(4), "Résous −5t² + 30t + 2 = 42.", [S`\(-5t^2+30t-40=0\Rightarrow t^2-6t+8=0\Rightarrow(t-2)(t-4)=0\).`, S`La descente correspond au temps le plus grand, \(t=4\).`], S`\(4\)`),
    q("hard", S`\(f(x)=x^2+bx+c\) avec \(f(0)=-6\) et \(f(2)=0\). Trouve \(f(-3)\).`, num(0), "f(0) donne c.", [S`\(c=-6\); \(4+2b-6=0\Rightarrow b=1\).`, S`\(f(-3)=9-3-6=0\).`], S`\(0\)`),
    q("hard", S`\(g(x)=3x-4\). Résous \(g(g(x))=11\).`, num(3), "g(g(x)) = 3(3x − 4) − 4.", [S`\(9x-16=11\Rightarrow x=3\).`, S`Vérification : \(g(3)=5\), \(g(5)=11\) ✓`], S`\(3\)`),
  ]),

  wrapUp({
    qas: [
      ["Est-ce que f(x) signifie f fois x?", "Non. f est le nom de la fonction et x est l'entrée; f(x) est la sortie."],
      ["Que m'apprend f(5) = 2 sur le graphique?", "Le point (5, 2) est sur le graphique de f."],
      ["Pourquoi mettre les entrées négatives entre parenthèses?", "Pour que le signe soit aussi élevé au carré : (−3)² = 9, alors que −3² = −9."],
      ["Combien de réponses f(x) = k peut-il avoir?", "Une droite en donne habituellement une; une parabole peut en donner deux, une ou aucune."],
      ["Comment savoir si une valeur a du sens dans le contexte?", "Vérifie les unités et la situation réelle : une hauteur négative ou une fraction de personne signifie que le modèle ne s'applique pas à cet endroit."],
    ],
    summary: [
      "f(a) = sortie pour l'entrée a; c'est le point (a, f(a)).",
      "Substitue entre parenthèses, puis suis la priorité des opérations.",
      "f(x) = k : pose la règle égale à k et résous; une fonction du second degré peut donner deux réponses.",
      "Interprète toujours les valeurs avec leurs unités dans un contexte.",
    ],
    next: "la leçon 1.3 étudie le domaine et l'image d'une fonction : quelles entrées sont permises et quelles sorties sont produites.",
  }),
];
