// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/l6_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M 6.2 — The Sine Function: sine of an angle of rotation (y / r), the graph of y = sin x on 0°–360° and beyond,
// key properties, related angles by symmetry, solving sin x = k from the graph.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { SG, sd, cd, P } from "./sfig.mjs";
import { tv } from "../lib.mjs";
const S = String.raw;

export const TITLE = "6.2 La fonction sinus";
const circle = (R, ang, lab) => SG([], {
  base: false, view: { xmin: -R * 1.3, xmax: R * 1.3, ymin: -R * 1.3, ymax: R * 1.3 }, step: { x: R / 2, y: R / 2 },
  segs: [{ pts: Array.from({ length: 73 }, (_, i) => [R * cd(i * 5), R * sd(i * 5)]), color: "gray" }, { pts: [[0, 0], [R * cd(ang), R * sd(ang)]], color: "violet" }, { pts: [[R * cd(ang), 0], [R * cd(ang), R * sd(ang)]], color: "red" }],
  points: [P(Math.round(R * cd(ang) * 100) / 100, Math.round(R * sd(ang) * 100) / 100, lab)],
});
const r2 = (v) => Math.round(v * 100) / 100;

export const blocks = () => [
  intro({
    icon: "〰️",
    title: "La fonction sinus",
    overview: S`Au chapitre 5, le sinus d'un angle était opposé ÷ hypoténuse dans un triangle rectangle, donc l'angle devait être aigu. Pour décrire tout ce qui tourne, on élargit l'idée : on fait tourner un rayon de longueur \(r\) d'un angle \(x\) à partir de l'axe des \(x\) positif; l'extrémité est \((x_P,\,y_P)\), et \(\sin x=\frac{y_P}{r}\). Maintenant, chaque angle a un sinus, et le graphique de \(y=\sin x\) est l'onde lisse qui modélise les roues, les marées et le son.`,
    goals: [
      "définir sin x pour tout angle de rotation par y/r;",
      "faire une table de valeurs et tracer y = sin x pour 0° ≤ x ≤ 360°;",
      "donner la période, l'amplitude, l'axe, le max., le min., les zéros, le domaine et l'image de y = sin x;",
      "utiliser la symétrie pour relier les sinus d'angles situés dans différents quadrants;",
      "lire les solutions de sin x = k sur le graphique.",
    ],
    curriculum: "C2.3 (établir des liens entre le rapport sinus et la fonction sinus en représentant la relation entre les angles de 0° à 360° et les rapports sinus correspondants), C2.4 (définir la fonction sinus et décrire ses propriétés clés)",
    prior: [
      [S`Dans un triangle rectangle d'hypoténuse \(10\) et d'angle \(30^\circ\), trouve le côté opposé.`, S`\(10\sin30^\circ=5\).`],
      [S`Trouve \(\sin60^\circ\) à deux décimales près.`, S`\(0.87\).`],
      [S`Si \(\sin\theta=0.6\), trouve l'angle aigu \(\theta\).`, S`\(\theta\approx36.87^\circ\).`],
    ],
    words: [
      ["Angle de rotation", "angle balayé dans le sens antihoraire à partir de l'axe des x positif", "150°"],
      ["sin x (angle quelconque)", "ordonnée ÷ rayon du point obtenu par rotation", "sin 150° = 0.5"],
      ["Fonction sinus", "y = sin x", "une onde de période 360°"],
      ["Zéros", "valeurs de x où sin x = 0", "0°, 180°, 360°"],
      ["Angle aigu associé", "l'angle aigu entre le rayon et l'axe des x", "30° pour 150°"],
    ],
  }),

  section("📌 D'un rayon qui tourne à une onde", S`
  ${circle(10, 150, "(−8.66, 5)")}
  <p>Pour une rotation de \(150^\circ\) sur un cercle de rayon \(10\), l'extrémité est \((-8.66,\,5)\), donc \(\sin150^\circ=\frac5{10}=0.5\). Quand le rayon tourne, la hauteur \(y_P\) monte, descend, devient négative et revient — exactement une onde par tour.</p>
  ${tv([[0, 0], [30, 0.5], [60, 0.87], [90, 1], [120, 0.87], [150, 0.5], [180, 0], [210, -0.5], [240, -0.87], [270, -1], [300, -0.87], [330, -0.5], [360, 0]], "x (°)", "sin x")}
  ${SG([{ f: sd, color: "violet" }], { base: false, view: { xmin: 0, xmax: 360, ymin: -1.5, ymax: 1.5 }, step: { x: 30, y: 0.5 }, points: [P(90, 1, "(90°, 1)"), P(270, -1, "(270°, −1)", "red")], cap: "y = sin x pour 0° ≤ x ≤ 360°" })}
  ${table(["Propriété", "y = sin x"], [["période", "360°"], ["amplitude", "1"], ["axe", "y = 0"], ["maximum", "1 à x = 90° (+ 360°n)"], ["minimum", "−1 à x = 270° (+ 360°n)"], ["zéros", "0°, 180°, 360° (tous les 180°)"], ["domaine / image", "tous les x réels / −1 ≤ y ≤ 1"]])}
  ${keyIdea(S`Cinq points clés permettent de tracer un cycle : \((0,0)\), \((90,1)\), \((180,0)\), \((270,-1)\), \((360,0)\). Par symétrie, \(\sin(180^\circ-x)=\sin x\) et \(\sin(180^\circ+x)=-\sin x\).`)}`),

  widget("unitWave", { fn: "sin" }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Mets la calculatrice en mode DEGRÉS.",
    "sin x est négatif entre 180° et 360° (le point est sous l'axe des x).",
    "sin⁻¹ donne seulement UN angle (entre −90° et 90°); le graphique montre le deuxième, 180° − x.",
    "La période de y = sin x est 360°, et non 180° (180° est l'écart entre les zéros).",
    "sin x ne dépasse jamais 1 et ne descend jamais sous −1.",
  ])}`),

  examples([
    ["Sinus d'un angle de rotation", S`On fait tourner un rayon de longueur \(10\) de \(150^\circ\) à partir de l'axe des \(x\) positif. Trouve l'extrémité et \(\sin150^\circ\). Compare avec \(\sin30^\circ\).`,
      [S`<b>Angle aigu associé.</b> Le rayon fait un angle de \(180-150=30^\circ\) avec l'axe des \(x\) négatif.`,
        S`<b>Coordonnées.</b> Hauteur \(10\sin30^\circ=5\) (au-dessus de l'axe); distance horizontale \(10\cos30^\circ\approx8.66\) vers la gauche : \((-8.66,\,5)\).`,
        S`<b>Sinus.</b> \(\sin150^\circ=\frac{y}{r}=\frac5{10}=0.5\).`,
        S`<b>Comparer.</b> \(\sin30^\circ=0.5\) aussi — des points symétriques ont la même hauteur.`],
      S`(−8.66, 5); sin 150° = 0.5 = sin 30°`,
      circle(10, 150, "(−8.66, 5)")],

    ["Table et graphique", S`Complète une table de valeurs de \(y=\sin x\) pour \(x=0^\circ,45^\circ,\dots,360^\circ\) et trace le graphique.`,
      [S`<b>Valeurs.</b> \(0,\ 0.71,\ 1,\ 0.71,\ 0,\ -0.71,\ -1,\ -0.71,\ 0\).`,
        S`<b>Régularité.</b> Monte à \(1\) à \(90^\circ\), revient à \(0\) à \(180^\circ\), descend à \(-1\) à \(270^\circ\), revient à \(0\) à \(360^\circ\).`,
        S`<b>Graphique.</b> Place les neuf points et relie-les par une courbe lisse (arrondie en haut et en bas, sans pointe).`,
        S`<b>Vérification.</b> Les valeurs de \(180^\circ\) à \(360^\circ\) sont les opposées de celles de \(0^\circ\) à \(180^\circ\) ✓`],
      S`une onde lisse qui part de (0, 0), monte à (90, 1), descend à (270, −1) et revient à (360, 0)`,
      SG([{ f: sd, color: "violet" }], { base: false, view: { xmin: 0, xmax: 360, ymin: -1.5, ymax: 1.5 }, step: { x: 45, y: 0.5 }, points: [0, 45, 90, 135, 180, 225, 270, 315, 360].map((x) => P(x, r2(sd(x)), false)) })],

    ["Propriétés sur deux cycles", S`Pour \(y=\sin x\), \(0^\circ\le x\le720^\circ\), énumère les points maximums, les points minimums et les zéros, et donne l'image.`,
      [S`<b>Maximums.</b> \(x=90^\circ\) et \(90+360=450^\circ\) : \((90,1)\), \((450,1)\).`,
        S`<b>Minimums.</b> \((270,-1)\) et \((630,-1)\).`,
        S`<b>Zéros.</b> Tous les \(180^\circ\) : \(0,180,360,540,720\).`,
        S`<b>Image.</b> \(-1\le y\le1\); l'axe est \(y=0\) et l'amplitude, \(1\).`],
      S`max. (90, 1), (450, 1); min. (270, −1), (630, −1); zéros 0, 180, 360, 540, 720; image −1 ≤ y ≤ 1`,
      SG([{ f: sd, color: "violet" }], { base: false, view: { xmin: 0, xmax: 720, ymin: -1.5, ymax: 1.5 }, step: { x: 90, y: 0.5 }, points: [P(90, 1), P(450, 1), P(270, -1, null, "red"), P(630, -1, null, "red")] })],

    ["Utiliser la symétrie", S`Sans calculatrice (utilise \(\sin30^\circ=0.5\), \(\sin60^\circ\approx0.87\)), trouve \(\sin120^\circ\), \(\sin210^\circ\) et \(\sin300^\circ\).`,
      [S`<b>\(120^\circ\).</b> \(180-120=60\) : point symétrique au-dessus de l'axe, donc \(\sin120^\circ=\sin60^\circ\approx0.87\).`,
        S`<b>\(210^\circ\).</b> \(210=180+30\) : point sous l'axe, donc \(\sin210^\circ=-\sin30^\circ=-0.5\).`,
        S`<b>\(300^\circ\).</b> \(360-300=60\), sous l'axe : \(\sin300^\circ\approx-0.87\).`,
        S`<b>Vérification sur le graphique.</b> Les points \((120,0.87)\), \((210,-0.5)\), \((300,-0.87)\) sont sur l'onde ✓`],
      S`sin 120° ≈ 0.87, sin 210° = −0.5, sin 300° ≈ −0.87`,
      SG([{ f: sd, color: "violet" }], { base: false, view: { xmin: 0, xmax: 360, ymin: -1.5, ymax: 1.5 }, step: { x: 30, y: 0.5 }, points: [P(120, 0.87), P(210, -0.5, null, "red"), P(300, -0.87, null, "red")] })],

    ["Résoudre sin x = k", S`Résous \(\sin x=0.6\) pour \(0^\circ\le x\le360^\circ\).`,
      [S`<b>Calculatrice.</b> \(x=\sin^{-1}0.6\approx36.87^\circ\).`,
        S`<b>Deuxième solution.</b> La droite \(y=0.6\) coupe la première bosse deux fois, symétriquement par rapport à \(90^\circ\) : \(180-36.87=143.13^\circ\).`,
        S`<b>Aucune autre.</b> Entre \(180^\circ\) et \(360^\circ\), \(\sin x<0\).`,
        S`<b>Vérification.</b> \(\sin143.13^\circ\approx0.6\) ✓`],
      S`x ≈ 36.87° ou 143.13°`,
      SG([{ f: sd, color: "violet" }], { base: false, view: { xmin: 0, xmax: 360, ymin: -1.5, ymax: 1.5 }, step: { x: 45, y: 0.5 }, lines: [{ m: 0, b: 0.6, color: "green", dash: true, label: "y = 0.6" }], points: [P(36.87, 0.6, "36.87°"), P(143.13, 0.6, "143.13°")] })],
  ]),

  practice([
    q("val.", S`Trouve \(\sin270^\circ\).`, num(-1), "Point le plus bas.", [S`\(-1\).`], S`\(-1\)`),
    q("rel.", S`Trouve \(\sin150^\circ\).`, num(0.5, 0.001), "Même valeur que sin 30°.", [S`\(0.5\).`], S`\(0.5\)`),
    q("zéros", S`Combien de zéros \(y=\sin x\) a-t-elle pour \(0^\circ\le x\le360^\circ\)?`, num(3), "Tous les 180°.", [S`\(0,180,360\).`], S`\(3\)`),
    q("max.", S`À quelle valeur de \(x\) dans \(0^\circ\le x\le360^\circ\) la fonction \(\sin x\) atteint-elle son maximum?`, num(90), "Sommet de la bosse.", [S`\(90^\circ\).`], S`\(90\)`),
    q("image", S`Quelle est l'image de \(y=\sin x\)?`, choice(["−1 ≤ y ≤ 1", "0 ≤ y ≤ 1", "0 ≤ y ≤ 360", "tous les nombres réels"], 0), "Amplitude 1 autour de y = 0.", [S`\(-1\le y\le1\).`], S`−1 ≤ y ≤ 1`),
  ]),

  ...hard([
    ["Un point sur une roue", S`Une roue de rayon \(12\) m tourne autour de son moyeu. Un repère part à la hauteur du moyeu, à droite, et tourne dans le sens antihoraire. À quelle distance au-dessus ou au-dessous du moyeu est-il après une rotation de \(225^\circ\)? de \(480^\circ\)?`,
      [S`<b>Hauteur par rapport au moyeu.</b> \(y=12\sin x\).`,
        S`<b>\(225^\circ\).</b> \(12\sin225^\circ=-12\sin45^\circ\approx-8.49\) : \(8.49\) m au-dessous du moyeu.`,
        S`<b>\(480^\circ\).</b> \(480-360=120\) : \(12\sin120^\circ\approx10.39\) m au-dessus.`],
      S`8.49 m au-dessous; 10.39 m au-dessus`,
      circle(12, 225, "(−8.49, −8.49)")],
    ["Valeur négative", S`Résous \(\sin x=-0.4\) pour \(0^\circ\le x\le360^\circ\).`,
      [S`<b>Angle associé.</b> \(\sin^{-1}0.4\approx23.58^\circ\).`,
        S`<b>Où le sinus est négatif.</b> Sous l'axe : \(180+23.58=203.58^\circ\) et \(360-23.58=336.42^\circ\).`,
        S`<b>Vérification.</b> \(\sin203.58^\circ\approx-0.4\) ✓`],
      S`x ≈ 203.58° ou 336.42°`,
      SG([{ f: sd, color: "violet" }], { base: false, view: { xmin: 0, xmax: 360, ymin: -1.5, ymax: 1.5 }, step: { x: 45, y: 0.5 }, lines: [{ m: 0, b: -0.4, color: "green", dash: true, label: "y = −0.4" }], points: [P(203.58, -0.4, "203.58°"), P(336.42, -0.4, "336.42°")] })],
  ], [
    q("hard", S`Trouve \(\sin330^\circ\).`, num(-0.5, 0.001), "360 − 30, sous l'axe.", [S`\(-\sin30^\circ=-0.5\).`], S`\(-0.5\)`),
    q("hard", S`\(\sin x=0.8\) a pour solutions \(53.13^\circ\) et \(x_2\) dans \(0^\circ\le x\le360^\circ\). Trouve \(x_2\) (deux décimales).`, num(126.87, 0.011), "180° − 53.13°.", [S`\(126.87^\circ\).`], S`\(126.87\)`),
    q("hard", S`Combien de solutions \(\sin x=0.3\) a-t-elle pour \(0^\circ\le x\le720^\circ\)?`, num(4), "Deux par cycle.", [S`Deux cycles, deux solutions chacun : \(4\).`], S`\(4\)`),
    q("hard", S`Trouve \(\sin1110^\circ\).`, num(0.5, 0.001), "Soustrais 3 × 360°.", [S`\(1110-1080=30\): \(0.5\).`], S`\(0.5\)`),
    q("hard", S`On fait tourner un rayon de \(5\) de \(240^\circ\). Trouve la coordonnée \(y\) de son extrémité (deux décimales).`, num(-4.33, 0.011), "5 sin 240°.", [S`\(5\sin240^\circ=-5\sin60^\circ\approx-4.33\).`], S`\(-4.33\)`),
  ]),

  wrapUp({
    qas: [
      ["Comment définit-on sin x pour un angle quelconque?", "On fait tourner un rayon r de x; sin x = ordonnée ÷ r."],
      ["Quels sont les cinq points clés?", "(0, 0), (90, 1), (180, 0), (270, −1), (360, 0)."],
      ["Quelle est la période de y = sin x?", "360° : l'onde se répète à chaque tour complet."],
      ["Pourquoi sin x = k a-t-elle habituellement deux solutions dans un cycle?", "La droite horizontale coupe la bosse (ou le creux) deux fois, symétriquement par rapport à 90° (ou 270°)."],
      ["Quand sin x est-il négatif?", "Pour 180° < x < 360°, quand le point est sous l'axe des x."],
    ],
    summary: [
      "sin x = y/r pour tout angle de rotation.",
      "y = sin x : période 360°, amplitude 1, axe y = 0, image −1 ≤ y ≤ 1.",
      "sin(180° − x) = sin x; sin(180° + x) = −sin x.",
      "sin x = k : x₁ = sin⁻¹k, x₂ = 180° − x₁ (pour k > 0).",
    ],
    next: "la leçon 6.3 étire l'onde sinusoïdale et la déplace vers le haut et vers le bas : y = a sin x + c.",
  }),
];
