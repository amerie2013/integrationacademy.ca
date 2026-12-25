// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/l6_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M 6.3 — Vertical Transformations of the Sine Function: y = a sin x (stretch, reflection), y = sin x + c (shift),
// y = a sin x + c; mapping key points (x, y) → (x, ay + c); amplitude, axis, max/min, range; equation from a graph.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { SG, sd, sinF, P } from "./sfig.mjs";
import { tv } from "../lib.mjs";
const S = String.raw;

export const TITLE = "6.3 Les transformations verticales de la fonction sinus";
const V = (ymin, ymax, ys = 1) => ({ view: { xmin: 0, xmax: 360, ymin, ymax }, step: { x: 90, y: ys } });

export const blocks = () => [
  intro({
    icon: "↕️",
    title: "Les transformations verticales de la fonction sinus",
    overview: S`L'onde \(y=\sin x\) oscille toujours entre \(-1\) et \(1\) autour de \(y=0\). Les vraies ondes sont plus hautes, plus basses ou centrées plus haut. Multiplier par \(a\) étire l'onde verticalement (et la retourne si \(a<0\)); ajouter \(c\) la déplace vers le haut ou vers le bas. Dans \(y=a\sin x+c\), l'amplitude est \(|a|\) et l'axe est \(y=c\) — tu peux donc lire la taille et le centre d'une onde directement dans son équation.`,
    goals: [
      "décrire l'effet de a sur y = a sin x (étirement, compression, réflexion);",
      "décrire l'effet de c sur y = sin x + c;",
      "transformer les points clés avec (x, y) → (x, ay + c) et esquisser y = a sin x + c;",
      "donner l'amplitude, l'axe, le maximum, le minimum et l'image à partir de l'équation;",
      "écrire y = a sin x + c à partir d'un graphique ou d'une description.",
    ],
    curriculum: "C2.5 (déterminer, par l'exploration, les effets de a et de c dans y = a sin x + c et les décrire comme des étirements, des réflexions et des translations), C2.6 (esquisser les graphiques de y = a sin x + c en appliquant des transformations à y = sin x)",
    prior: [
      [S`Énumère les cinq points clés de \(y=\sin x\) sur \(0^\circ\)–\(360^\circ\).`, S`\((0,0),(90,1),(180,0),(270,-1),(360,0)\).`],
      [S`Quel est l'effet de \(y=f(x)+3\) sur le graphique de \(y=f(x)\)?`, S`Le déplace de \(3\) vers le haut.`],
      [S`Quel est l'effet de \(y=-f(x)\)?`, S`Réflexion par rapport à l'axe des \(x\).`],
    ],
    words: [
      ["Étirement vertical", "multiplier chaque valeur de y par |a| > 1", "y = 3 sin x"],
      ["Compression verticale", "multiplier par 0 < |a| < 1", "y = 0.5 sin x"],
      ["Réflexion", "a < 0 retourne l'onde par rapport à son axe", "y = −2 sin x"],
      ["Translation verticale", "ajouter c déplace l'onde vers le haut (c > 0) ou vers le bas", "y = sin x − 2"],
      ["Amplitude / axe", "|a| / y = c", "y = −2 sin x + 1 : 2 et y = 1"],
    ],
  }),

  section("📌 L'effet de a et de c", S`
  ${SG([{ f: sinF(3), color: "violet" }, { f: sinF(1, 0, 2), color: "green" }], { ...V(-4, 4), cap: "gris : y = sin x · violet : y = 3 sin x · vert : y = sin x + 2" })}
  ${table(["Équation", "Amplitude", "Axe", "Max.", "Min.", "Image"], [
    ["\\(y=\\sin x\\)", "1", "y = 0", "1", "−1", "−1 ≤ y ≤ 1"],
    ["\\(y=3\\sin x\\)", "3", "y = 0", "3", "−3", "−3 ≤ y ≤ 3"],
    ["\\(y=\\sin x+2\\)", "1", "y = 2", "3", "1", "1 ≤ y ≤ 3"],
    ["\\(y=a\\sin x+c\\)", "|a|", "y = c", "c + |a|", "c − |a|", "c − |a| ≤ y ≤ c + |a|"],
  ])}
  ${keyIdea(S`Les points clés se transforment selon \((x,\,y)\to(x,\,ay+c)\) : multiplie d'abord la valeur de \(y\) par \(a\), puis ajoute \(c\). Les valeurs de \(x\) — et donc la période \(360^\circ\) — ne changent pas.`)}`),

  widget("sinTransform", { letters: "dc", fn: "sin", init: { a: 2, k: 1, d: 0, c: 1 } }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Étire avant de déplacer : valeur de y × a, PUIS + c.",
    "L'amplitude est |a|, jamais négative.",
    "Si a < 0, l'onde commence par DESCENDRE à partir de l'axe, donc le maximum passe à 270°.",
    "c déplace l'axe, sans changer l'amplitude.",
    "La période reste 360° : a et c changent seulement les valeurs de y.",
  ])}`),

  examples([
    ["Un étirement vertical", S`Esquisse \(y=3\sin x\) pour \(0^\circ\le x\le360^\circ\) à l'aide des points clés, et donne son amplitude et son image.`,
      [S`<b>Transformation.</b> \((x,y)\to(x,3y)\).`,
        S`<b>Points clés.</b> \((0,0)\), \((90,3)\), \((180,0)\), \((270,-3)\), \((360,0)\).`,
        S`<b>Propriétés.</b> Amplitude \(3\); axe \(y=0\); image \(-3\le y\le3\).`,
        S`<b>Vérification.</b> À \(x=30^\circ\) : \(3\sin30^\circ=1.5\), trois fois \(0.5\) ✓`],
      S`amplitude 3, image −3 ≤ y ≤ 3`,
      SG([{ f: sinF(3), color: "violet" }], { ...V(-4, 4), points: [P(90, 3), P(270, -3, null, "red")] })],

    ["Une translation verticale", S`Esquisse \(y=\sin x-2\) et donne l'axe, le maximum, le minimum et l'image.`,
      [S`<b>Transformation.</b> \((x,y)\to(x,y-2)\).`,
        S`<b>Points clés.</b> \((0,-2)\), \((90,-1)\), \((180,-2)\), \((270,-3)\), \((360,-2)\).`,
        S`<b>Propriétés.</b> Axe \(y=-2\); max. \(-1\); min. \(-3\); l'amplitude est toujours \(1\).`,
        S`<b>Image.</b> \(-3\le y\le-1\) — toute l'onde est sous l'axe des \(x\).`],
      S`axe y = −2, max. −1, min. −3, image −3 ≤ y ≤ −1`,
      SG([{ f: sinF(1, 0, -2), color: "violet" }], { ...V(-4, 2), lines: [{ m: 0, b: -2, color: "green", dash: true, label: "y = −2" }] })],

    ["Réflexion, étirement et translation", S`Esquisse \(y=-2\sin x+1\). Donne les points clés, les points max. et min. et l'image.`,
      [S`<b>Transformation.</b> \((x,y)\to(x,-2y+1)\).`,
        S`<b>Points clés.</b> \(0\to1\); \(1\to-1\); \(0\to1\); \(-1\to3\); \(0\to1\) : \((0,1)\), \((90,-1)\), \((180,1)\), \((270,3)\), \((360,1)\).`,
        S`<b>Max. et min.</b> Maximum \((270,\,3)\), minimum \((90,\,-1)\) — la réflexion les a échangés.`,
        S`<b>Image.</b> Amplitude \(2\), axe \(y=1\) : \(-1\le y\le3\).`],
      S`max. (270, 3), min. (90, −1), image −1 ≤ y ≤ 3`,
      SG([{ f: sinF(-2, 0, 1), color: "violet" }], { ...V(-2, 4), lines: [{ m: 0, b: 1, color: "green", dash: true, label: "y = 1" }], points: [P(90, -1, null, "red"), P(270, 3)] })],

    ["Équation à partir d'un graphique", S`Une onde sinusoïdale sur \(0^\circ\le x\le360^\circ\) a un maximum de \(7\) à \(x=90^\circ\), un minimum de \(-1\) à \(x=270^\circ\) et passe par \((0,3)\). Écris son équation sous la forme \(y=a\sin x+c\).`,
      [S`<b>Axe.</b> \(c=\frac{7+(-1)}2=3\).`,
        S`<b>Amplitude.</b> \(\frac{7-(-1)}2=4\).`,
        S`<b>Signe de a.</b> Le max. est à \(90^\circ\), comme pour \(\sin x\), donc il n'y a pas de réflexion : \(a=4\).`,
        S`<b>Équation et vérification.</b> \(y=4\sin x+3\) : à \(x=90^\circ\), \(4+3=7\) ✓; à \(x=0\), \(3\) ✓`],
      S`y = 4 sin x + 3`,
      SG([{ f: sinF(4, 0, 3), color: "violet" }], { ...V(-2, 8), lines: [{ m: 0, b: 3, color: "green", dash: true, label: "y = 3" }], points: [P(0, 3), P(90, 7), P(270, -1, null, "red")] })],

    ["Une roue qui tourne", S`Une roue à eau a un rayon de \(3\) m et son moyeu est à \(5\) m au-dessus du fond du canal. La hauteur d'une pale est \(h=3\sin x+5\), où \(x\) est l'angle de rotation à partir de la hauteur du moyeu. Trouve la hauteur après \(210^\circ\), et les angles dans \(0^\circ\le x\le360^\circ\) où la pale est à \(6.5\) m de hauteur.`,
      [S`<b>Hauteur à \(210^\circ\).</b> \(h=3\sin210^\circ+5=3(-0.5)+5=3.5\) m.`,
        S`<b>Poser l'équation.</b> \(3\sin x+5=6.5\Rightarrow\sin x=0.5\).`,
        S`<b>Résoudre.</b> \(x=30^\circ\) ou \(x=180-30=150^\circ\).`,
        S`<b>Vérification.</b> \(3\sin150^\circ+5=3(0.5)+5=6.5\) ✓`],
      S`h(210°) = 3.5 m; x = 30° ou 150°`,
      SG([{ f: sinF(3, 0, 5), color: "violet" }], { base: false, ...V(0, 9), lines: [{ m: 0, b: 6.5, color: "green", dash: true, label: "h = 6.5" }], points: [P(30, 6.5, "30°"), P(150, 6.5, "150°"), P(210, 3.5, "(210, 3.5)", "red")], xlabel: "x (°)", ylabel: "h (m)" })],
  ]),

  practice([
    q("amp.", S`Donne l'amplitude de \(y=-5\sin x+2\).`, num(5), "|a|.", [S`\(|-5|=5\).`], S`\(5\)`),
    q("max.", S`Trouve la valeur maximale de \(y=2\sin x-3\).`, num(-1), "c + |a|.", [S`\(-3+2=-1\).`], S`\(-1\)`),
    q("min", S`Trouve la valeur minimale de \(y=4\sin x+1\).`, num(-3), "c − |a|.", [S`\(1-4=-3\).`], S`\(-3\)`),
    q("transformer", S`Le point \((90,\,1)\) de \(y=\sin x\) devient \((90,\,y)\) sur \(y=2\sin x+5\). Trouve \(y\).`, num(7), "2(1) + 5.", [S`\(2(1)+5=7\).`], S`\(7\)`),
    q("image", S`Quelle équation a pour image \(1\le y\le5\)?`, choice(["y = 2 sin x + 3", "y = 3 sin x + 2", "y = 4 sin x + 1", "y = sin x + 4"], 0), "Axe 3, amplitude 2.", [S`\(3-2=1\) et \(3+2=5\).`], S`y = 2 sin x + 3`),
  ]),

  ...hard([
    ["Une onde réfléchie à partir d'un graphique", S`Une onde sinusoïdale a un maximum de \(9\), un minimum de \(1\), et son minimum est à \(x=90^\circ\). Écris \(y=a\sin x+c\).`,
      [S`<b>Axe.</b> \(c=\frac{9+1}2=5\).`,
        S`<b>Amplitude.</b> \(\frac{9-1}2=4\).`,
        S`<b>Réflexion.</b> \(\sin x\) a son MAX. à \(90^\circ\); cette onde y a son MIN., donc \(a=-4\).`,
        S`<b>Vérification.</b> \(y=-4\sin90^\circ+5=1\) ✓`],
      S`y = −4 sin x + 5`,
      SG([{ f: sinF(-4, 0, 5), color: "violet" }], { ...V(-1, 10, 2), points: [P(90, 1, null, "red"), P(270, 9)] })],
    ["Combien de temps au-dessus d'un niveau?", S`La hauteur d'une personne sur une roue est \(h=6\sin x+8\) (en mètres), où \(x\) est l'angle de rotation. Pour quels angles dans \(0^\circ\le x\le360^\circ\) la personne est-elle à plus de \(11\) m, et à quelle fraction de tour cela correspond-il?`,
      [S`<b>Limites.</b> \(6\sin x+8=11\Rightarrow\sin x=0.5\Rightarrow x=30^\circ,150^\circ\).`,
        S`<b>Au-dessus.</b> Entre ces angles, l'onde est plus haute : \(30^\circ<x<150^\circ\).`,
        S`<b>Fraction.</b> \(\frac{150-30}{360}=\frac{120}{360}=\frac13\) de tour.`],
      S`30° < x < 150°; un tiers de chaque tour`,
      SG([{ f: sinF(6, 0, 8), color: "violet" }], { base: false, ...V(0, 16, 2), lines: [{ m: 0, b: 11, color: "green", dash: true, label: "h = 11" }], points: [P(30, 11, "30°"), P(150, 11, "150°")] })],
  ], [
    q("hard", S`Trouve \(y\) quand \(x=270^\circ\) pour \(y=-3\sin x+4\).`, num(7), "sin 270° = −1.", [S`\(-3(-1)+4=7\).`], S`\(7\)`),
    q("hard", S`\(y=a\sin x+c\) a un max. de \(10\), un min. de \(2\) et \(a>0\). Trouve \(a\).`, num(4), "(10 − 2)/2.", [S`\(a=4\).`], S`\(4\)`),
    q("hard", S`Pour cette même onde, trouve \(c\).`, num(6), "(10 + 2)/2.", [S`\(c=6\).`], S`\(6\)`),
    q("hard", S`Trouve max − min pour \(y=2.5\sin x-1\).`, num(5, 0.001), "Le double de l'amplitude.", [S`\(2(2.5)=5\).`], S`\(5\)`),
    q("hard", S`Résous \(2\sin x+1=2\) pour \(90^\circ\le x\le360^\circ\).`, num(150), "sin x = 0.5.", [S`\(x=30^\circ\) ou \(150^\circ\); seul \(150^\circ\) est dans l'intervalle.`], S`\(150\)`),
  ]),

  wrapUp({
    qas: [
      ["Quel est l'effet de a dans y = a sin x + c?", "Il étire l'onde verticalement d'un facteur |a| et la réfléchit si a < 0. Amplitude = |a|."],
      ["Quel est l'effet de c?", "Il déplace l'onde vers le haut ou vers le bas; l'axe devient y = c."],
      ["Comment transformer les points clés?", "(x, y) → (x, ay + c) : multiplie, puis ajoute."],
      ["Comment trouver a et c à partir d'un graphique?", "c = (max + min)/2, |a| = (max − min)/2; a < 0 si l'onde commence par descendre à partir de x = 0."],
      ["La période change-t-elle?", "Non — a et c changent seulement les valeurs de y; la période reste 360°."],
    ],
    summary: [
      "Amplitude |a|, axe y = c.",
      "Max. c + |a|, min. c − |a|.",
      "a < 0 donne une réflexion : max. à 270°, min. à 90°.",
      "Points clés : (x, y) → (x, ay + c).",
    ],
    next: "la leçon 6.4 déplace l'onde sinusoïdale vers la gauche et vers la droite : y = sin(x − d).",
  }),
];
