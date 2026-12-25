// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/l6_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M 6.4 — Horizontal Translations of the Sine Function: y = sin(x − d), phase shift, combining with a and c:
// y = a sin(x − d) + c; mapping (x, y) → (x + d, ay + c); equation from a graph; a wheel boarding at the bottom.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { SG, sinF, P } from "./sfig.mjs";
const S = String.raw;

export const TITLE = "6.4 Les translations horizontales de la fonction sinus";
const V = (xmin, xmax, ymin, ymax, ys = 1) => ({ view: { xmin, xmax, ymin, ymax }, step: { x: 90, y: ys } });

export const blocks = () => [
  intro({
    icon: "↔️",
    title: "Les translations horizontales de la fonction sinus",
    overview: S`Deux personnes sur la même grande roue suivent la même onde — l'une est simplement un peu en retard sur l'autre. Faire glisser une onde vers la gauche ou la droite est une <b>translation horizontale</b>, aussi appelée <b>déphasage</b>. Dans \(y=\sin(x-d)\), l'onde se déplace de \(d\) unités vers la droite (vers la gauche si \(d<0\)). Avec les changements verticaux de la leçon 6.3, \(y=a\sin(x-d)+c\) peut représenter n'importe quelle onde sinusoïdale de période \(360^\circ\).`,
    goals: [
      "décrire l'effet de d dans y = sin(x − d) comme une translation horizontale (déphasage);",
      "transformer les points clés avec (x, y) → (x + d, ay + c);",
      "esquisser y = a sin(x − d) + c et donner ses propriétés;",
      "écrire une équation à partir d'un graphique en utilisant la position d'un maximum;",
      "utiliser un déphasage pour modéliser une roue qui part du bas.",
    ],
    curriculum: "C2.5 (déterminer l'effet de d dans y = sin(x − d) et le décrire comme une translation horizontale), C2.6 (esquisser les graphiques de y = a sin(x − d) + c en appliquant des transformations), C3.2 (reconnaître des fonctions sinusoïdales tirées d'applications réelles)",
    prior: [
      [S`Quel est l'effet de \(y=f(x-3)\) sur le graphique de \(y=f(x)\)?`, S`Le déplace de \(3\) vers la droite.`],
      [S`Donne l'amplitude et l'axe de \(y=-2\sin x+1\).`, S`\(2\); \(y=1\).`],
      [S`Où est le maximum de \(y=\sin x\) sur \(0^\circ\)–\(360^\circ\)?`, S`\((90,\,1)\).`],
    ],
    words: [
      ["Translation horizontale", "faire glisser le graphique vers la gauche ou la droite", "y = sin(x − 60°)"],
      ["Déphasage", "la translation horizontale d d'une sinusoïde", "60° vers la droite"],
      ["y = sin(x − d)", "d > 0 : droite; d < 0 : gauche", "sin(x + 45°) : 45° vers la gauche"],
      ["Forme générale", "y = a sin(x − d) + c", "amplitude |a|, déphasage d, axe y = c"],
      ["Règle de transformation", "(x, y) → (x + d, ay + c)", "(90, 1) → (90 + d, a + c)"],
    ],
  }),

  section("📌 Faire glisser l'onde", S`
  ${SG([{ f: sinF(1, 60), color: "violet" }, { f: sinF(1, -45), color: "green" }], { ...V(-90, 450, -1.5, 1.5, 0.5), cap: "gris : y = sin x · violet : y = sin(x − 60°), 60° vers la droite · vert : y = sin(x + 45°), 45° vers la gauche" })}
  <p>Dans \(y=\sin(x-60^\circ)\), la valeur de \(y\) que \(\sin x\) avait à \(x=90^\circ\) apparaît maintenant à \(x=150^\circ\) : il faut \(x-60=90\). Tout se produit \(60^\circ\) plus tard, donc le graphique se déplace vers la droite.</p>
  ${table(["Équation", "Translation", "Points clés"], [
    ["\\(y=\\sin(x-60^\\circ)\\)", "60° vers la droite", "(60, 0), (150, 1), (240, 0), (330, −1), (420, 0)"],
    ["\\(y=\\sin(x+45^\\circ)\\)", "45° vers la gauche", "(−45, 0), (45, 1), (135, 0), (225, −1), (315, 0)"],
    ["\\(y=a\\sin(x-d)+c\\)", "d vers la droite", "(x, y) → (x + d, ay + c)"],
  ])}
  ${keyIdea(S`Le signe à l'intérieur est l'opposé de la direction : \(x-d\) se déplace vers la DROITE de \(d\), \(x+d\) se déplace vers la GAUCHE. L'amplitude, l'axe et la période ne changent pas avec \(d\).`)}`),

  widget("keyPointMapper", { letters: "dc", fn: "sin", init: { a: 1, k: 1, d: 60, c: 0 } }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "y = sin(x − 30°) se déplace de 30° vers la DROITE, et non vers la gauche.",
    "y = sin(x + 30°) a d = −30°.",
    "Ajoute d aux valeurs de x; multiplie et ajoute pour les valeurs de y.",
    "Le déphasage déplace le maximum de 90° à 90° + d.",
    "Une translation de 360° donne le même graphique, donc plusieurs valeurs de d sont possibles; utilise celle qui est demandée.",
  ])}`),

  examples([
    ["Translation vers la droite", S`Esquisse \(y=\sin(x-60^\circ)\) pour \(0^\circ\le x\le420^\circ\). Donne les points maximum et minimum et les zéros.`,
      [S`<b>Transformation.</b> \((x,y)\to(x+60,\,y)\).`,
        S`<b>Points clés.</b> \((60,0)\), \((150,1)\), \((240,0)\), \((330,-1)\), \((420,0)\).`,
        S`<b>Max. et min.</b> Max. \((150,\,1)\), min. \((330,\,-1)\).`,
        S`<b>Zéros.</b> \(60^\circ\), \(240^\circ\), \(420^\circ\). Vérification : \(\sin(150-60)=\sin90^\circ=1\) ✓`],
      S`max. (150, 1), min. (330, −1), zéros 60°, 240°, 420°`,
      SG([{ f: sinF(1, 60), color: "violet" }], { ...V(0, 450, -1.5, 1.5, 0.5), points: [P(150, 1), P(330, -1, null, "red"), P(60, 0, "60°"), P(240, 0, "240°")] })],

    ["Translation vers la gauche", S`Esquisse \(y=\sin(x+45^\circ)\) et trouve \(y\) à \(x=0^\circ\).`,
      [S`<b>Réécrire.</b> \(x+45=x-(-45)\), donc \(d=-45\) : \(45^\circ\) vers la gauche.`,
        S`<b>Points clés.</b> \((-45,0)\), \((45,1)\), \((135,0)\), \((225,-1)\), \((315,0)\).`,
        S`<b>À \(x=0\).</b> \(\sin45^\circ\approx0.71\).`,
        S`<b>Vérification.</b> Le max. est passé de \(90^\circ\) à \(45^\circ\), \(45^\circ\) plus tôt ✓`],
      S`max. (45, 1), min. (225, −1); y(0) ≈ 0.71`,
      SG([{ f: sinF(1, -45), color: "violet" }], { ...V(-90, 360, -1.5, 1.5, 0.5), points: [P(45, 1), P(225, -1, null, "red"), P(0, 0.71, "(0, 0.71)", "green")] })],

    ["Les trois transformations", S`Esquisse \(y=2\sin(x-30^\circ)+1\) et donne l'amplitude, le déphasage, l'axe, les points maximum et minimum et l'image.`,
      [S`<b>Lire l'équation.</b> \(a=2\), \(d=30\), \(c=1\) : amplitude \(2\), \(30^\circ\) vers la droite, axe \(y=1\).`,
        S`<b>Transformation.</b> \((x,y)\to(x+30,\,2y+1)\) : \((30,1)\), \((120,3)\), \((210,1)\), \((300,-1)\), \((390,1)\).`,
        S`<b>Max. et min.</b> \((120,\,3)\) et \((300,\,-1)\).`,
        S`<b>Image.</b> \(-1\le y\le3\). Vérification : \(2\sin(120-30)+1=3\) ✓`],
      S`amplitude 2, 30° vers la droite, axe y = 1, max. (120, 3), min. (300, −1), image −1 ≤ y ≤ 3`,
      SG([{ f: sinF(2, 30, 1), color: "violet" }], { ...V(0, 420, -2, 4), lines: [{ m: 0, b: 1, color: "green", dash: true, label: "y = 1" }], points: [P(120, 3), P(300, -1, null, "red")] })],

    ["Équation à partir d'un graphique", S`Une onde sinusoïdale a un maximum à \((150,\,5)\) et le minimum suivant à \((330,\,-1)\). Écris-la sous la forme \(y=a\sin(x-d)+c\) avec \(a>0\).`,
      [S`<b>Axe et amplitude.</b> \(c=\frac{5+(-1)}2=2\), \(a=\frac{5-(-1)}2=3\).`,
        S`<b>Déphasage.</b> \(\sin x\) a son sommet à \(90^\circ\); cette onde a son sommet à \(150^\circ\) : \(d=150-90=60\).`,
        S`<b>Équation.</b> \(y=3\sin(x-60^\circ)+2\).`,
        S`<b>Vérifier le minimum.</b> \(3\sin(330-60)+2=3\sin270^\circ+2=-1\) ✓`],
      S`y = 3 sin(x − 60°) + 2`,
      SG([{ f: sinF(3, 60, 2), color: "violet" }], { ...V(0, 420, -2, 6), lines: [{ m: 0, b: 2, color: "green", dash: true, label: "y = 2" }], points: [P(150, 5), P(330, -1, null, "red")] })],

    ["Une roue qui part du bas", S`Une grande roue a un rayon de \(8\) m et son moyeu est à une hauteur de \(10\) m. Une personne monte à bord en bas. Explique pourquoi \(h=8\sin(x-90^\circ)+10\) modélise la hauteur après une rotation de \(x\) degrés, et trouve la hauteur après \(150^\circ\).`,
      [S`<b>Taille et centre.</b> Amplitude \(8\) (rayon), axe \(h=10\) (moyeu).`,
        S`<b>Départ.</b> À \(x=0\) : \(8\sin(-90^\circ)+10=-8+10=2\) m — en bas ✓`,
        S`<b>En haut.</b> Le max. est à \(90+90=180^\circ\) : un demi-tour plus tard, \(18\) m ✓`,
        S`<b>Après \(150^\circ\).</b> \(8\sin60^\circ+10\approx16.93\) m.`],
      S`h(0) = 2 m (en bas), h(180) = 18 m (en haut), h(150) ≈ 16.93 m`,
      SG([{ f: sinF(8, 90, 10), color: "violet" }], { base: false, ...V(0, 720, 0, 20, 2), lines: [{ m: 0, b: 10, color: "green", dash: true, label: "moyeu 10 m" }], points: [P(0, 2), P(180, 18), P(150, 16.93, "(150, 16.93)", "red")], xlabel: "x (°)", ylabel: "h (m)" })],
  ]),

  practice([
    q("max.", S`Trouve la coordonnée \(x\) du maximum de \(y=\sin(x-40^\circ)\) dans \(0^\circ\le x\le360^\circ\).`, num(130), "90° + 40°.", [S`\(130^\circ\).`], S`\(130\)`),
    q("zéro", S`Trouve le premier zéro positif de \(y=\sin(x+30^\circ)\).`, num(150), "Zéros à −30°, 150°, 330°.", [S`\(180-30=150^\circ\).`], S`\(150\)`),
    q("d", S`Écris \(y=\sin(x+75^\circ)\) sous la forme \(y=\sin(x-d)\). Trouve \(d\).`, num(-75), "x + 75 = x − (−75).", [S`\(d=-75\) : \(75^\circ\) vers la gauche.`], S`\(-75\)`),
    q("val. max.", S`Trouve la valeur maximale de \(y=3\sin(x-20^\circ)-1\).`, num(2), "c + |a|.", [S`\(-1+3=2\).`], S`\(2\)`),
    q("lequel", S`Quelle équation est \(y=\sin x\) déplacée de \(50^\circ\) vers la droite?`, choice(["y = sin(x − 50°)", "y = sin(x + 50°)", "y = sin x − 50", "y = sin x + 50"], 0), "Signe opposé à l'intérieur.", [S`\(x-50\) se déplace vers la droite.`], S`y = sin(x − 50°)`),
  ]),

  ...hard([
    ["Un demi-tour équivaut à une réflexion", S`À l'aide des points clés, montre que \(y=\sin(x-180^\circ)\) a le même graphique que \(y=-\sin x\).`,
      [S`<b>Translation de 180° vers la droite.</b> \((0,0)\to(180,0)\), \((90,1)\to(270,1)\), \((180,0)\to(360,0)\), \((270,-1)\to(450,-1)\); une période vers la gauche donne \((90,-1)\).`,
        S`<b>Réflexion.</b> \(y=-\sin x\) : \((0,0),(90,-1),(180,0),(270,1),(360,0)\).`,
        S`<b>Comparer.</b> Les deux ont un max. de \(1\) à \(270^\circ\), un min. de \(-1\) à \(90^\circ\) et des zéros à \(0,180,360\) : c'est le même graphique.`],
      S`sin(x − 180°) = −sin x`,
      SG([{ f: sinF(1, 180), color: "violet" }], { ...V(0, 360, -1.5, 1.5, 0.5), points: [P(90, -1, null, "red"), P(270, 1)] })],
    ["En haut de la roue", S`Pour la personne \(h=8\sin(x-90^\circ)+10\), trouve les angles \(0^\circ\le x\le360^\circ\) où elle est à au moins \(14\) m de hauteur.`,
      [S`<b>Limites.</b> \(8\sin(x-90)+10=14\Rightarrow\sin(x-90)=0.5\).`,
        S`<b>Trouver l'angle à l'intérieur.</b> \(x-90=30\) ou \(150\).`,
        S`<b>Revenir à x.</b> \(x=120^\circ\) ou \(240^\circ\); le haut (\(180^\circ\)) est entre les deux, donc \(120^\circ\le x\le240^\circ\).`],
      S`120° ≤ x ≤ 240°`,
      SG([{ f: sinF(8, 90, 10), color: "violet" }], { base: false, ...V(0, 360, 0, 20, 2), lines: [{ m: 0, b: 14, color: "green", dash: true, label: "h = 14" }], points: [P(120, 14, "120°"), P(240, 14, "240°")] })],
  ], [
    q("hard", S`Trouve la coordonnée \(x\) du minimum de \(y=2\sin(x-45^\circ)+3\) dans \(0^\circ\le x\le360^\circ\).`, num(315), "270° + 45°.", [S`\(315^\circ\).`], S`\(315\)`),
    q("hard", S`Trouve \(y\) à \(x=0\) pour \(y=\sin(x+120^\circ)\) (deux décimales).`, num(0.87, 0.011), "sin 120°.", [S`\(\sin120^\circ\approx0.87\).`], S`\(0.87\)`),
    q("hard", S`Où est le maximum de \(y=-\sin(x-30^\circ)+2\) dans \(0^\circ\le x\le360^\circ\)?`, num(300), "Réflexion : max. là où le sinus vaut −1.", [S`\(x-30=270\Rightarrow x=300^\circ\).`], S`\(300\)`),
    q("hard", S`Trouve le plus petit \(d\) positif tel que \(y=\sin(x-d)\) a un maximum à \(x=400^\circ\).`, num(310), "90 + d = 400.", [S`\(d=310^\circ\).`], S`\(310\)`),
    q("hard", S`Trouve \(y\) à \(x=90^\circ\) pour \(y=4\sin(x-60^\circ)+1\).`, num(3), "sin 30° = 0.5.", [S`\(4(0.5)+1=3\).`], S`\(3\)`),
  ]),

  wrapUp({
    qas: [
      ["Quel est l'effet de d dans y = sin(x − d)?", "Il déplace l'onde de d unités vers la droite (vers la gauche si d < 0)."],
      ["Pourquoi x − 60° déplace-t-il le graphique vers la droite?", "Il faut x − 60 = 90 pour atteindre le sommet, donc le sommet est à x = 150° : 60° plus tard."],
      ["Quelle est la règle de transformation?", "(x, y) → (x + d, ay + c)."],
      ["Comment trouver d à partir d'un graphique?", "d = (x d'un maximum) − 90° quand a > 0."],
      ["Comment modéliser une roue avec un départ en bas?", "h = r sin(x − 90°) + moyeu : le minimum est à x = 0."],
    ],
    summary: [
      "y = a sin(x − d) + c : amplitude |a|, déphasage d, axe y = c.",
      "x − d : droite; x + d : gauche.",
      "(x, y) → (x + d, ay + c).",
      "d ne change ni l'amplitude, ni l'axe, ni la période.",
    ],
    next: "la leçon 6.5 utilise des fonctions sinusoïdales pour modéliser des données réelles.",
  }),
];
