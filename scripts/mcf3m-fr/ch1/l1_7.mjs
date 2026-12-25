// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/l1_7.mjs — modifier i18n/, pas ce fichier.
// MCF3M 1.7 — Chapter 1 Review: functions, notation, domain/range, differences, transformations, vertex form.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, choice, roots, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "1.7 Révision du chapitre 1";

export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Révision du chapitre 1",
    overview: S`Cette révision réunit les idées du chapitre. Une fonction donne une sortie par entrée; la notation fonctionnelle la nomme et l'évalue; le domaine et l'image décrivent ses entrées et ses sorties; les différences finies permettent de reconnaître une relation du second degré dans une table; et la forme canonique \(y=a(x-h)^2+k\) montre comment la parabole est une transformation de \(y=x^2\). Les exemples combinent plusieurs de ces idées dans une même question, comme le fera un test de chapitre.`,
    goals: [
      "décider si une relation est une fonction dans toute représentation;",
      "évaluer et résoudre avec la notation fonctionnelle, y compris en contexte;",
      "donner le domaine et l'image, avec les restrictions d'un contexte;",
      "classer des relations à l'aide des différences finies et trouver \\(a\\);",
      "tracer \\(y=a(x-h)^2+k\\) et trouver son équation à partir de ses caractéristiques.",
    ],
    curriculum: "A2.1–A2.6, A1.1, A3.2 (révision du chapitre 1)",
    prior: [
      [S`Est-ce que \(x=y^2\) est une fonction?`, S`Non : \(x=4\) donne \(y=\pm2\).`],
      [S`Image de \(y=-(x-1)^2+3\)?`, S`\(\{y\in\mathbb{R}\mid y\le3\}\).`],
      [S`Deuxième différence de \(y=5x^2-x\) (pas de 1)?`, S`\(2a=10\).`],
    ],
    words: [
      ["Fonction", "exactement une sortie par entrée", "test de la droite verticale"],
      ["f(a) = b", "le point (a, b) est sur le graphique", "\\(f(2)=5\\)"],
      ["Domaine / image", "entrées / sorties", "\\(D=\\mathbb{R},\\ I:y\\ge k\\)"],
      ["Deuxième différence", "2a pour des pas de x de 1", "constante ⇒ second degré"],
      ["Forme canonique", "\\(a(x-h)^2+k\\), règle \\((x,y)\\to(x+h,ay+k)\\)", "sommet \\((h,k)\\)"],
    ],
  }),

  section("📌 Résumé du chapitre", S`
  ${table(["Leçon", "Grande idée", "Test rapide"], [
    ["1.1 Relations et fonctions", "une sortie pour chaque entrée", "x répété avec un y différent? une droite verticale coupe deux fois?"],
    ["1.2 Notation fonctionnelle", "f(a) est la sortie en a; résous f(x) = k pour trouver les entrées", "parenthèses pour les négatifs; une fonction du second degré peut donner deux entrées"],
    ["1.3 Domaine et image", "D = entrées, I = sorties; le contexte restreint les deux", "le sommet donne la limite de I"],
    ["1.4 Affine ou second degré", "1res différences constantes ⇒ affine; 2es constantes ⇒ second degré", "2e différence = 2a (pas de 1)"],
    ["1.5 Transformations", "a étire ou réfléchit, h déplace de côté, k déplace vers le haut ou le bas", "(x − h) : signe contraire"],
    ["1.6 Forme canonique", "(x, y) → (x + h, ay + k); sommet + point ⇒ équation", "régularité des pas a, 3a, 5a"],
  ])}
  ${keyIdea(S`Une parabole a trois descriptions qui doivent concorder : sa <b>table</b> (deuxièmes différences \(2a\)), son <b>graphique</b> (sommet, ouverture, largeur) et son <b>équation</b> \(a(x-h)^2+k\). Les comparer entre elles permet de repérer la plupart des erreurs.`)}`),

  widget("funcTransform", { letters: "dc", parent: "x2", parents: ["x2"], show: ["a", "d", "c"], init: { a: -1, k: 1, d: 2, c: 4 } }),

  examples([
    ["Test de fonction et image ensemble", S`Pour la relation \(y=-2(x-1)^2+8\) : (a) explique pourquoi c'est une fonction; (b) donne son domaine et son image; (c) trouve les entrées dont la sortie est \(0\).`,
      [S`<b>(a)</b> Pour chaque \(x\), l'expression donne une seule valeur, donc chaque droite verticale coupe la parabole une fois : c'est une fonction.`,
        S`<b>(b)</b> Domaine \(\{x\in\mathbb{R}\}\). Comme \(a=-2<0\), le sommet \((1,\,8)\) est un maximum : image \(\{y\in\mathbb{R}\mid y\le8\}\).`,
        S`<b>(c)</b> \(-2(x-1)^2+8=0\Rightarrow(x-1)^2=4\Rightarrow x-1=\pm2\Rightarrow x=3\) ou \(x=-1\).`,
        S`<b>Vérification.</b> \(-2(3-1)^2+8=-8+8=0\) ✓ et \(-2(-2)^2+8=0\) ✓. Les points d'intersection sont symétriques par rapport à \(x=1\) ✓`],
      S`(a) une sortie par x; (b) D = ℝ, I : y ≤ 8; (c) x = 3, x = −1`,
      plane({ view: { xmin: -3, xmax: 5, ymin: -3, ymax: 10 }, curves: [{ f: (x) => -2 * (x - 1) ** 2 + 8, color: "violet" }], points: [{ x: 1, y: 8, label: "(1, 8)", color: "amber" }, { x: 3, y: 0, label: "(3, 0)", color: "blue" }, { x: -1, y: 0, label: "(−1, 0)", color: "blue" }], step: { x: 1, y: 1 } })],

    ["Notation et transformation", S`\(f(x)=x^2\) et \(g(x)=f(x+3)-5\). Écris \(g\) sous forme canonique, trouve \(g(-1)\) et résous \(g(x)=11\).`,
      [S`<b>Traduire la notation.</b> \(f(x+3)=(x+3)^2\), donc \(g(x)=(x+3)^2-5\) : \(f\) déplacée de \(3\) vers la gauche et de \(5\) vers le bas, sommet \((-3,\,-5)\).`,
        S`<b>Évaluer.</b> \(g(-1)=(-1+3)^2-5=4-5=-1\).`,
        S`<b>Résoudre.</b> \((x+3)^2-5=11\Rightarrow(x+3)^2=16\Rightarrow x+3=\pm4\Rightarrow x=1\) ou \(x=-7\).`,
        S`<b>Vérification.</b> \(g(1)=16-5=11\) ✓, \(g(-7)=16-5=11\) ✓`],
      S`\(g(x)=(x+3)^2-5\); \(g(-1)=-1\); \(x=1\) ou \(x=-7\)`,
      plane({ view: { xmin: -9, xmax: 3, ymin: -6, ymax: 13 }, curves: [{ f: (x) => x * x, color: "gray" }, { f: (x) => (x + 3) ** 2 - 5, color: "violet" }], lines: [{ m: 0, b: 11, color: "green", dash: true }], points: [{ x: -3, y: -5, label: "(−3, −5)", color: "amber" }, { x: 1, y: 11, label: "(1, 11)", color: "green" }, { x: -7, y: 11, label: "(−7, 11)", color: "green" }, { x: -1, y: -1, label: "(−1, −1)", color: "blue" }], step: { x: 1, y: 2 } })],

    ["D'une table à la forme canonique", S`Une fonction du second degré prend les valeurs ci-dessous. Utilise les différences pour trouver \(a\), la symétrie pour trouver le sommet, puis écris l'équation.<br>\(x:\ 0,\,1,\,2,\,3,\,4,\,5\) &nbsp; \(y:\ 7,\,1,\,-1,\,1,\,7,\,17\)`,
      [S`<b>Différences.</b> Premières : \(-6,\,-2,\,2,\,6,\,10\). Deuxièmes : \(4,\,4,\,4,\,4\). Donc \(2a=4\Rightarrow a=2\).`,
        S`<b>Sommet par symétrie.</b> \(y=1\) en \(x=1\) et \(x=3\), donc l'axe est \(x=2\) et le sommet est \((2,\,-1)\).`,
        S`<b>Équation.</b> \(y=2(x-2)^2-1\).`,
        S`<b>Vérification.</b> \(x=5\) : \(2(9)-1=17\) ✓; \(x=0\) : \(2(4)-1=7\) ✓`],
      S`\(y=2(x-2)^2-1\)`,
      plane({ view: { xmin: -1, xmax: 6, ymin: -2, ymax: 18 }, curves: [{ f: (x) => 2 * (x - 2) ** 2 - 1, color: "violet" }], points: [{ x: 2, y: -1, label: "(2, −1)", color: "amber" }, { x: 0, y: 7, label: "(0, 7)", color: "blue" }, { x: 5, y: 17, label: "(5, 17)", color: "blue" }], step: { x: 1, y: 2 } })],

    ["Équation à partir d'un graphique", S`Une parabole coupe l'axe des \(x\) en \(-1\) et \(5\) et passe par \((1,\,-8)\). Trouve son équation sous forme canonique et son image.`,
      [S`<b>Axe.</b> À mi-chemin entre les abscisses à l'origine : \(x=\frac{-1+5}{2}=2\). Donc \(h=2\).`,
        S`<b>Modéliser.</b> \(y=a(x-2)^2+k\). Utilise \((5,\,0)\) : \(0=9a+k\). Utilise \((1,\,-8)\) : \(-8=a+k\).`,
        S`<b>Résoudre.</b> Soustrais : \(0-(-8)=9a-a\Rightarrow8=8a\Rightarrow a=1\), puis \(k=-9\).`,
        S`<b>Équation et image.</b> \(y=(x-2)^2-9\); ouverte vers le haut, de minimum \(-9\) : \(I=\{y\in\mathbb{R}\mid y\ge-9\}\).`,
        S`<b>Vérification.</b> \((-1-2)^2-9=0\) ✓ et \((1-2)^2-9=-8\) ✓`],
      S`\(y=(x-2)^2-9\); image \(y\ge-9\)`,
      plane({ view: { xmin: -3, xmax: 7, ymin: -10, ymax: 8 }, curves: [{ f: (x) => (x - 2) ** 2 - 9, color: "violet" }], points: [{ x: -1, y: 0, label: "(−1, 0)", color: "blue" }, { x: 5, y: 0, label: "(5, 0)", color: "blue" }, { x: 1, y: -8, label: "(1, −8)", color: "blue" }, { x: 2, y: -9, label: "(2, −9)", color: "amber" }], step: { x: 1, y: 2 } })],

    ["Un modèle avec des restrictions", S`La hauteur d'une plongeuse au-dessus de l'eau est \(H(t)=-5(t-0.5)^2+11.25\) mètres, \(t\) secondes après avoir quitté le tremplin. (a) Quelle est la hauteur du tremplin? (b) Quand la plongeuse entre-t-elle dans l'eau? (c) Donne le domaine et l'image.`,
      [S`<b>(a)</b> En \(t=0\) : \(H(0)=-5(0.25)+11.25=-1.25+11.25=10\) m.`,
        S`<b>(b)</b> \(H(t)=0\Rightarrow(t-0.5)^2=2.25\Rightarrow t-0.5=\pm1.5\Rightarrow t=2\) (la racine \(t=-1\) est avant le plongeon, donc rejetée).`,
        S`<b>(c)</b> Domaine \(\{t\in\mathbb{R}\mid 0\le t\le2\}\). Le maximum de \(11.25\) m se produit en \(t=0.5\) (à l'intérieur du domaine), et la hauteur la plus basse est \(0\) à l'entrée dans l'eau : image \(\{H\in\mathbb{R}\mid 0\le H\le11.25\}\).`,
        S`<b>Vérification.</b> \(H(2)=-5(2.25)+11.25=0\) ✓`],
      S`(a) 10 m; (b) t = 2 s; (c) D: 0 ≤ t ≤ 2, I: 0 ≤ H ≤ 11.25`,
      plane({ view: { xmin: -0.3, xmax: 2.5, ymin: -1, ymax: 13 }, curves: [{ f: (t) => -5 * (t - 0.5) ** 2 + 11.25, a: 0, b: 2, color: "violet" }], points: [{ x: 0, y: 10, label: "(0, 10)", color: "blue" }, { x: 0.5, y: 11.25, label: "(0.5, 11.25)", color: "amber" }, { x: 2, y: 0, label: "(2, 0)", color: "blue" }], step: { x: 0.5, y: 2 }, xlabel: "t (s)", ylabel: "H (m)" })],
  ]),

  practice([
    q("fonction", S`Quelle relation est une fonction?`, choice(["{(1, 2), (1, 3)}", "x² + y² = 4", "y = 2(x + 1)² − 3", "x = 7"], 2), "Test de la droite verticale.", [S`Une parabole ouverte vers le haut ou vers le bas réussit le test.`], S`\(y=2(x+1)^2-3\)`),
    q("notation", S`\(f(x)=-x^2+4x\). Trouve \(f(-3)\).`, num(-21), "Mets le −3 entre parenthèses.", [S`\(-9-12=-21\).`], S`\(-21\)`),
    q("image", S`Entre la valeur maximale de \(y=-\tfrac12(x+4)^2+6\).`, num(6), "a < 0 : le sommet est un maximum.", [S`\(k=6\).`], S`\(6\)`),
    q("différences", S`Une table du second degré avec un pas de 1 a une deuxième différence de \(10\). Entre \(a\).`, num(5), "2a = 10.", [S`\(a=5\).`], S`\(5\)`),
    q("résoudre", S`Résous \(3(x-1)^2-12=0\).`, roots(3, -1), "(x − 1)² = 4.", [S`\(x-1=\pm2\).`], S`\(x=3,\ -1\)`),
  ]),

  ...hard([
    ["Deux paraboles, un point", S`\(f(x)=(x-1)^2+2\) et \(g(x)=-(x-3)^2+k\). Trouve \(k\) pour que les graphiques se touchent exactement au point où \(x=2\), et confirme qu'il n'y a aucun autre point commun.`,
      [S`<b>Se toucher en \(x=2\) :</b> \(f(2)=1+2=3\), donc \(g(2)=-1+k=3\Rightarrow k=4\).`,
        S`<b>Autres points communs :</b> \((x-1)^2+2=-(x-3)^2+4\Rightarrow x^2-2x+3=-x^2+6x-5\Rightarrow2x^2-8x+8=0\Rightarrow(x-2)^2=0\).`,
        S`<b>Seulement \(x=2\) :</b> une racine double, donc les graphiques se touchent en \((2,\,3)\) et nulle part ailleurs.`],
      S`k = 4; le seul point commun est (2, 3)`,
      plane({ view: { xmin: -1, xmax: 6, ymin: -2, ymax: 8 }, curves: [{ f: (x) => (x - 1) ** 2 + 2, color: "violet" }, { f: (x) => -((x - 3) ** 2) + 4, color: "blue" }], points: [{ x: 2, y: 3, label: "(2, 3)", color: "amber" }], step: { x: 1, y: 1 } })],
    ["Une image restreinte", S`On utilise \(p(x)=2(x-3)^2-5\) seulement pour \(1\le x\le6\). Trouve l'image et explique quelle extrémité donne la plus grande valeur.`,
      [S`<b>Sommet à l'intérieur :</b> \(x=3\) est dans \([1,\,6]\), donc le minimum est \(-5\).`,
        S`<b>Extrémités :</b> \(p(1)=2(4)-5=3\); \(p(6)=2(9)-5=13\).`,
        S`<b>Image :</b> \(-5\le y\le13\). L'extrémité la plus éloignée de l'axe \(x=3\) (\(x=6\), distance 3) donne la plus grande valeur.`],
      S`−5 ≤ y ≤ 13; x = 6 est plus éloigné de l'axe`],
  ], [
    q("hard", S`Une parabole a pour sommet \((4,\,-2)\) et passe par \((6,\,6)\). Entre la coordonnée \(y\) du point où elle coupe cet axe.`, num(30), "Trouve d'abord a.", [S`\(6=4a-2\Rightarrow a=2\).`, S`\(y(0)=2(16)-2=30\).`], S`\(30\)`),
    q("hard", S`\(f(x)=x^2-2\). Résous \(f(x+1)=f(x)+9\).`, num(4), "Développe les deux membres.", [S`\((x+1)^2-2=x^2-2+9\Rightarrow2x+1=9\Rightarrow x=4\).`], S`\(4\)`),
    q("hard", S`En \(x=0,1,2,3\), une fonction du second degré prend les valeurs \(5,\,2,\,1,\,2\). Entre la valeur de \(y\) à son sommet.`, num(1), "Utilise la symétrie de la table.", [S`Valeurs \(2\) en \(x=1\) et \(x=3\) : axe \(x=2\), sommet \((2,\,1)\).`], S`\(1\)`),
    q("hard", S`\(f(x)=-2(x-3)^2+18\). Entre la coordonnée \(x\) positive du point où la courbe coupe cet axe.`, num(6), "Résous f(x) = 0.", [S`\((x-3)^2=9\Rightarrow x=0\) ou \(x=6\).`], S`\(6\)`),
    q("hard", S`Une parabole a pour sommet \((1,\,-8)\) et passe par \((3,\,0)\). Entre la coordonnée \(y\) du point où elle coupe cet axe.`, num(-6), "Trouve d'abord a.", [S`\(4a-8=0\Rightarrow a=2\); \(y(0)=2(1)-8=-6\).`], S`\(-6\)`),
  ]),

  wrapUp({
    qas: [
      ["Quel est le test de fonction le plus rapide?", "Cherche une entrée avec deux sorties (x répété, droite verticale, ± en isolant y)."],
      ["Comment trouver l'image d'une parabole?", "Trouve la valeur de y au sommet et le sens de l'ouverture (et vérifie les extrémités sur un domaine restreint)."],
      ["Quel est le lien entre les différences et l'équation?", "Deuxième différence = 2a (pas de 1), donc la table donne le facteur d'étirement."],
      ["Que fait la règle de transformation?", "(x, y) → (x + h, ay + k) envoie chaque point de y = x² sur le graphique transformé."],
      ["Combien de points déterminent une parabole sous forme canonique?", "Le sommet et un autre point."],
    ],
    summary: [
      "Fonction : une sortie par entrée.",
      "f(a), f(x) = k et leur sens en contexte.",
      "Domaine et image à partir de graphiques, d'équations et de contextes.",
      "Forme canonique, règle de transformation et équation à partir des caractéristiques.",
    ],
    next: "le chapitre 2 développe l'algèbre des expressions du second degré : développer et factoriser.",
  }),
];
