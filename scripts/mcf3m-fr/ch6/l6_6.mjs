// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/l6_6.mjs — modifier i18n/, pas ce fichier.
// MCF3M 6.6 — Chapter 6 Review: periodic properties, y = sin x, y = a sin(x − d) + c, sinusoidal models.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, choice, hard } from "../lib.mjs";
import { SG, sd, cd, sinF, repeat, P } from "./sfig.mjs";
const S = String.raw;

export const TITLE = "6.6 Révision du chapitre 6";
const saw = repeat([[0, 1], [3, 7], [5, 1]], 5, 4);
const wheel = (r, hub, T) => (t) => hub - r * cd((360 * t) / T);

export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Révision du chapitre 6",
    overview: S`Le chapitre 6 a commencé par des motifs quelconques qui se répètent, puis s'est concentré sur l'onde sinus. Tu sais maintenant lire un graphique périodique (période, axe, amplitude), tracer \(y=\sin x\), la transformer en \(y=a\sin(x-d)+c\) et utiliser des modèles sinusoïdaux pour les roues, les marées, la durée du jour et les ressorts. Cette révision mélange tout cela; chaque exemple te demande de relier un graphique, une équation et une situation.`,
    goals: [
      "trouver la période, le max., le min., l'axe et l'amplitude de graphiques périodiques;",
      "utiliser les propriétés clés et la symétrie de y = sin x;",
      "tracer et décrire y = a sin(x − d) + c;",
      "écrire des équations à partir de graphiques;",
      "résoudre des problèmes avec des modèles sinusoïdaux.",
    ],
    curriculum: "C2.1–C2.6, C3.1–C3.6 (révision du chapitre 6)",
    prior: [
      [S`L'axe et l'amplitude à partir d'un max. de \(M\) et d'un min. de \(m\)?`, S`\(y=\frac{M+m}2\); \(\frac{M-m}2\).`],
      [S`Les points clés de \(y=\sin x\)?`, S`\((0,0),(90,1),(180,0),(270,-1),(360,0)\).`],
      [S`La règle de transformation pour \(y=a\sin(x-d)+c\)?`, S`\((x,y)\to(x+d,\,ay+c)\).`],
    ],
    words: [
      ["Période", "longueur d'un cycle", "360° pour sin x"],
      ["Amplitude", "|a| = (max − min)/2", "rayon d'une roue"],
      ["Axe", "y = c = (max + min)/2", "hauteur du moyeu"],
      ["Déphasage", "d : vers la droite si positif", "y = sin(x − 60°)"],
      ["Modèle sinusoïdal", "une fonction périodique du temps en forme de sinus", "marées"],
    ],
  }),

  section("📌 Résumé", S`
  ${table(["Leçon", "Idée clé"], [
    ["6.1", "périodique : f(x + p) = f(x); axe (max + min)/2; amplitude (max − min)/2"],
    ["6.2", "sin x = y/r; y = sin x a une période de 360°, image −1 ≤ y ≤ 1"],
    ["6.3", "y = a sin x + c : amplitude |a|, axe y = c, a < 0 donne une réflexion"],
    ["6.4", "y = sin(x − d) : d vers la droite; (x, y) → (x + d, ay + c)"],
    ["6.5", "modèles : rayon ↔ amplitude, moyeu ↔ axe, durée d'un tour ↔ période"],
  ])}
  ${keyIdea(S`Pour toute onde sinusoïdale, trouve d'abord l'axe et l'amplitude à partir du max. et du min.; trouve ensuite le déphasage à partir de la position d'un maximum (\(d=x_{\max}-90^\circ\) quand \(a>0\)).`)}`),

  widget("fitSinusoid", { letters: "dc", target: { fn: "sin", a: 3, k: 1, d: 45, c: 2 } }),

  examples([
    ["Lire un graphique périodique", S`Un motif monte de \(1\) à \(7\) en \(3\) s, redescend à \(1\) en \(2\) s, puis se répète. Trouve la période, l'axe et l'amplitude, ainsi que \(f(23)\).`,
      [S`<b>Période.</b> \(3+2=5\) s.`,
        S`<b>Axe et amplitude.</b> \(y=\frac{7+1}2=4\); \(\frac{7-1}2=3\).`,
        S`<b>Enlever les périodes.</b> \(23=4\times5+3\Rightarrow f(23)=f(3)\).`,
        S`<b>Lire.</b> \(t=3\) est le haut de la montée : \(f(23)=7\).`],
      S`période 5 s, axe y = 4, amplitude 3, f(23) = 7`,
      SG([], { base: false, segs: [saw], view: { xmin: 0, xmax: 20, ymin: 0, ymax: 8 }, step: { x: 1, y: 1 }, lines: [{ m: 0, b: 4, color: "green", dash: true, label: "y = 4" }], xlabel: "t (s)" })],

    ["Sinus d'un angle quelconque", S`Trouve \(\sin240^\circ\) et résous \(\sin x=-\frac{\sqrt3}2\) pour \(0^\circ\le x\le360^\circ\).`,
      [S`<b>Angle associé.</b> \(240=180+60\), sous l'axe : \(\sin240^\circ=-\sin60^\circ\approx-0.87\).`,
        S`<b>Équation.</b> \(\sin x\approx-0.87\) exige un angle associé de \(60^\circ\) là où le sinus est négatif.`,
        S`<b>Solutions.</b> \(180+60=240^\circ\) et \(360-60=300^\circ\).`,
        S`<b>Vérification.</b> Les deux points sont dans le creux de l'onde, symétriques par rapport à \(270^\circ\) ✓`],
      S`sin 240° ≈ −0.87; x = 240° ou 300°`,
      SG([{ f: sd, color: "violet" }], { base: false, view: { xmin: 0, xmax: 360, ymin: -1.5, ymax: 1.5 }, step: { x: 60, y: 0.5 }, lines: [{ m: 0, b: -0.87, color: "green", dash: true }], points: [P(240, -0.87, "240°"), P(300, -0.87, "300°")] })],

    ["Tracer une onde transformée", S`Trace \(y=-3\sin(x-45^\circ)+2\) pour \(45^\circ\le x\le405^\circ\). Donne les points max. et min. et l'image.`,
      [S`<b>Transformation.</b> \((x,y)\to(x+45,\,-3y+2)\).`,
        S`<b>Points clés.</b> \((45,2)\), \((135,-1)\), \((225,2)\), \((315,5)\), \((405,2)\).`,
        S`<b>Max. et min.</b> Max. \((315,\,5)\); min. \((135,\,-1)\) (la réflexion les échange).`,
        S`<b>Image.</b> \(-1\le y\le5\).`],
      S`max. (315, 5), min. (135, −1), image −1 ≤ y ≤ 5`,
      SG([{ f: sinF(-3, 45, 2), color: "violet" }], { view: { xmin: 0, xmax: 420, ymin: -2, ymax: 6 }, step: { x: 45, y: 1 }, lines: [{ m: 0, b: 2, color: "green", dash: true, label: "y = 2" }], points: [P(135, -1, null, "red"), P(315, 5)] })],

    ["Équation à partir d'un graphique", S`Une onde a un minimum à \((20,\,-4)\) et le maximum suivant à \((200,\,6)\). Écris-la sous la forme \(y=a\sin(x-d)+c\) avec \(a>0\).`,
      [S`<b>Axe et amplitude.</b> \(c=\frac{6+(-4)}2=1\), \(a=\frac{6-(-4)}2=5\).`,
        S`<b>Déphasage.</b> Avec \(a>0\), le max. de \(\sin\) à \(90^\circ\) passe à \(200^\circ\) : \(d=110\).`,
        S`<b>Équation.</b> \(y=5\sin(x-110^\circ)+1\).`,
        S`<b>Vérifier le minimum.</b> À \(x=20\) : \(5\sin(-90^\circ)+1=-4\) ✓`],
      S`y = 5 sin(x − 110°) + 1`,
      SG([{ f: sinF(5, 110, 1), color: "violet" }], { base: false, view: { xmin: 0, xmax: 400, ymin: -5, ymax: 7 }, step: { x: 40, y: 1 }, points: [P(20, -4, null, "red"), P(200, 6)] })],

    ["Un problème de modélisation", S`Une roue de rayon \(6\) m, avec un moyeu à \(8\) m, fait un tour toutes les \(48\) s; la personne monte à bord en bas. Esquisse un tour et trouve la durée totale par tour pendant laquelle la personne est au-dessus de \(11\) m.`,
      [S`<b>Graphique.</b> \((0,2)\), \((12,8)\), \((24,14)\), \((36,8)\), \((48,2)\).`,
        S`<b>Au-dessus de \(11\) m.</b> \(11\) est à \(3\) m au-dessus du moyeu, soit \(\frac36=\frac12\) du rayon : cela se produit \(60^\circ\) de chaque côté du haut (\(\cos60^\circ=0.5\)).`,
        S`<b>Intervalle d'angles.</b> De \(120^\circ\) à \(240^\circ\) après le bas : \(120^\circ\) du tour.`,
        S`<b>Temps.</b> \(\frac{120}{360}\times48=16\) s, de \(t=16\) à \(t=32\) s.`],
      S`16 s par tour (de 16 s à 32 s)`,
      SG([{ f: wheel(6, 8, 48), color: "violet" }], { base: false, view: { xmin: 0, xmax: 48, ymin: 0, ymax: 16 }, step: { x: 4, y: 2 }, lines: [{ m: 0, b: 11, color: "green", dash: true, label: "h = 11" }], points: [P(16, 11, "(16, 11)"), P(32, 11, "(32, 11)")], xlabel: "t (s)", ylabel: "h (m)" })],
  ]),

  practice([
    q("amp.", S`Trouve l'amplitude d'une onde de max. \(13\) et de min. \(-3\).`, num(8), "(13 + 3)/2.", [S`\(8\).`], S`\(8\)`),
    q("axe", S`Trouve \(k\) si l'axe de \(y=-4\sin(x+30^\circ)-2\) est \(y=k\).`, num(-2), "c.", [S`\(-2\).`], S`\(-2\)`),
    q("déphasage", S`Trouve la coordonnée \(x\) du maximum de \(y=\sin(x-75^\circ)\) dans \(0^\circ\le x\le360^\circ\).`, num(165), "90 + 75.", [S`\(165^\circ\).`], S`\(165\)`),
    q("sin", S`Trouve \(\sin210^\circ\).`, num(-0.5, 0.001), "Sous l'axe, angle associé de 30°.", [S`\(-0.5\).`], S`\(-0.5\)`),
    q("modèle", S`Le graphique de la hauteur d'une roue a une période de \(30\) s. Combien de tours complets la roue fait-elle en \(4\) minutes?`, num(8), "240 ÷ 30.", [S`\(8\).`], S`\(8\)`),
  ]),

  ...hard([
    ["Deux descriptions, une seule onde", S`Montre que \(y=2\sin(x-90^\circ)+3\) a son minimum à \(x=0^\circ\), et trouve tous les \(x\) dans \(0^\circ\le x\le360^\circ\) tels que \(y=4\).`,
      [S`<b>Minimum.</b> \(2\sin(-90^\circ)+3=1=c-|a|\) ✓`,
        S`<b>Équation.</b> \(\sin(x-90)=0.5\Rightarrow x-90=30\) ou \(150\).`,
        S`<b>Solutions.</b> \(x=120^\circ\) ou \(240^\circ\).`],
      S`min. (0, 1); x = 120° ou 240°`,
      SG([{ f: sinF(2, 90, 3), color: "violet" }], { base: false, view: { xmin: 0, xmax: 360, ymin: 0, ymax: 6 }, step: { x: 60, y: 1 }, lines: [{ m: 0, b: 4, color: "green", dash: true, label: "y = 4" }], points: [P(0, 1), P(120, 4, "120°"), P(240, 4, "240°")] })],
    ["Modifier une marée", S`Une marée est modélisée par \(d(t)=2.5\sin(30t)+6\). Une onde de tempête élève l'eau de \(1.2\) m et augmente l'oscillation de \(20\%\). Écris le nouveau modèle et donne son max. et son min.`,
      [S`<b>Amplitude.</b> \(2.5\times1.2=3\).`,
        S`<b>Axe.</b> \(6+1.2=7.2\).`,
        S`<b>Modèle.</b> \(d(t)=3\sin(30t)+7.2\); max. \(10.2\) m, min. \(4.2\) m. La période (\(12\) h) ne change pas.`],
      S`d(t) = 3 sin(30t) + 7.2; max. 10.2 m, min. 4.2 m`],
  ], [
    q("hard", S`Une onde a un max. à \((110,\,9)\) et un min. \(-3\). Trouve \(d\) pour \(y=a\sin(x-d)+c\), \(a>0\).`, num(20), "110 − 90.", [S`\(d=20\).`], S`\(20\)`),
    q("hard", S`Trouve la valeur minimale de \(y=-2.5\sin(x-10^\circ)+4\).`, num(1.5, 0.001), "4 − 2.5.", [S`\(1.5\).`], S`\(1.5\)`),
    q("hard", S`\(f\) a une période de \(8\) et \(f(3)=-1\). Trouve \(f(-29)\).`, num(-1), "Ajoute 4 périodes.", [S`\(-29+32=3\).`], S`\(-1\)`),
    q("hard", S`Une roue de rayon \(10\) m, moyeu à \(12\) m, \(40\) s par tour, départ en bas. Quelle est la hauteur à \(t=10\) s?`, num(12), "Un quart de tour.", [S`À la hauteur du moyeu : \(12\) m.`], S`\(12\)`),
    q("hard", S`Combien de solutions \(3\sin x+1=2\) a-t-elle pour \(0^\circ\le x\le720^\circ\)?`, num(4), "sin x = 1/3, deux par cycle.", [S`\(4\).`], S`\(4\)`),
  ]),

  wrapUp({
    qas: [
      ["Quelle est la première étape pour tout graphique périodique?", "Trouver le max. et le min.; l'axe et l'amplitude en découlent."],
      ["Comment trouver d?", "d = abscisse d'un maximum − 90° (quand a > 0)."],
      ["Quel est l'effet d'un a négatif?", "Il réfléchit l'onde par rapport à son axe : le max. passe à 270° + d."],
      ["Comment résoudre sin x = k sur 0°–360°?", "Trouve l'angle associé; place-le dans les deux quadrants où le sinus a le bon signe."],
      ["Que signifient les éléments d'un modèle de roue?", "Rayon = amplitude, moyeu = axe, durée d'un tour = période, point d'embarquement = départ."],
    ],
    summary: [
      "Axe (max + min)/2; amplitude (max − min)/2.",
      "y = sin x : période 360°, image −1 ≤ y ≤ 1.",
      "y = a sin(x − d) + c: (x, y) → (x + d, ay + c).",
      "Modèles : prédis par substitution et à l'aide de la période.",
    ],
    next: "le chapitre 7 passe aux fonctions exponentielles.",
  }),
];
