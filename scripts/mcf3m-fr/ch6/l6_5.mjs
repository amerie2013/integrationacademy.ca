// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/l6_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M 6.5 — Sinusoidal Models: Ferris wheels, tides, daylight and springs over time; reading max/min/period/axis;
// predicting with a given model; how the graph changes when conditions vary; solving problems from graphs.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { SG, sd, cd, P } from "./sfig.mjs";
import { tv } from "../lib.mjs";
const S = String.raw;

export const TITLE = "6.5 Les modèles sinusoïdaux";
const wheel = (r, hub, T) => (t) => hub - r * cd((360 * t) / T);
const tide = (t) => 3 * sd(30 * (t - 1)) + 5.5;
const day = (n) => 3.4 * sd((360 / 365) * (n - 80)) + 12.1;
const spring = (t) => 6 * sd(120 * t) + 40;
const r2 = (v) => Math.round(v * 100) / 100;

export const blocks = () => [
  intro({
    icon: "🎡",
    title: "Les modèles sinusoïdaux",
    overview: S`Une fonction <b>sinusoïdale</b> est toute onde qui a la forme lisse d'une courbe sinus. La hauteur sur une grande roue, les marées, les heures de clarté et un ressort qui oscille suivent toutes ces ondes au fil du temps. Pour utiliser un modèle, tu lis quatre éléments — le maximum, le minimum, la période et la position de départ — puis tu prédis : la hauteur à un moment donné, ou les moments où un niveau est atteint. Tu dois aussi dire comment l'onde change quand la situation change : une roue plus grande, une rotation plus rapide, une marée plus haute.`,
    goals: [
      "reconnaître des situations périodiques sinusoïdales et non sinusoïdales;",
      "esquisser le graphique de la hauteur en fonction du temps d'une roue à partir de son rayon, de la hauteur du moyeu et de la période;",
      "lire le max., le min., l'axe, l'amplitude et la période d'un modèle, d'une table ou d'un graphique;",
      "prédire des valeurs et trouver des temps à l'aide d'un modèle donné;",
      "décrire comment le graphique change quand les conditions changent.",
    ],
    curriculum: "C3.1 (recueillir des données qui peuvent être modélisées par une fonction sinusoïdale), C3.2 (reconnaître des fonctions périodiques et sinusoïdales dans des applications réelles), C3.5 (prédire les effets sur un modèle quand les conditions varient), C3.6 (poser et résoudre des problèmes à l'aide d'un graphique donné ou d'un modèle sinusoïdal)",
    prior: [
      [S`Une onde a un max. de \(26\) et un min. de \(2\). Trouve son axe et son amplitude.`, S`\(y=14\); \(12\).`],
      [S`Trouve \(8\sin(-90^\circ)+10\).`, S`\(2\).`],
      [S`Résous \(\sin\theta=0.5\) pour \(0^\circ\le\theta\le360^\circ\).`, S`\(30^\circ\), \(150^\circ\).`],
    ],
    words: [
      ["Fonction sinusoïdale", "une fonction périodique qui a la forme d'une onde sinus", "profondeur de la marée"],
      ["Période (en temps)", "durée d'un cycle", "80 s par tour"],
      ["Maximum / minimum", "la plus grande / la plus petite valeur de la quantité", "26 m / 2 m"],
      ["Axe", "le niveau du milieu, (max + min)/2", "la hauteur du moyeu"],
      ["Amplitude", "(max − min)/2", "le rayon de la roue"],
    ],
  }),

  section("📌 Construire un modèle à partir d'une situation", S`
  <p>Une grande roue de rayon \(12\) m a son moyeu à \(14\) m au-dessus du sol et fait un tour toutes les \(80\) s. Une personne monte à bord en bas. À chaque quart de tour (\(20\) s), on connaît la hauteur exacte :</p>
  ${tv([[0, 2], [20, 14], [40, 26], [60, 14], [80, 2], [100, 14], [120, 26]], "t (s)", "h (m)")}
  ${SG([{ f: wheel(12, 14, 80), color: "violet" }], { base: false, view: { xmin: 0, xmax: 160, ymin: 0, ymax: 28 }, step: { x: 20, y: 4 }, lines: [{ m: 0, b: 14, color: "green", dash: true, label: "axe : 14 m" }], xlabel: "t (s)", ylabel: "h (m)", cap: "Deux tours de roue" })}
  ${table(["Caractéristique de la situation", "Caractéristique du graphique"], [["rayon", "amplitude"], ["hauteur du moyeu", "axe"], ["moyeu + rayon / moyeu − rayon", "maximum / minimum"], ["durée d'un tour", "période"], ["endroit où la personne monte à bord", "point de départ du graphique"]])}
  ${keyIdea(S`Change la situation, et une caractéristique change : un plus grand rayon étire l'onde verticalement, un moyeu plus haut la déplace vers le haut, une roue plus rapide la comprime horizontalement (période plus courte), et un autre point de départ la déplace sur le côté.`)}`),

  widget("wheelLab", { init: [12, 14, 80] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "La période est un TEMPS (secondes, heures, jours), lu le long de l'axe horizontal.",
    "Amplitude = rayon, axe = hauteur du moyeu — et non l'inverse.",
    "Une personne qui monte à bord en bas part du minimum, et non de l'axe.",
    "Une rotation plus rapide signifie une période plus COURTE.",
    "Un motif qui se répète n'est pas toujours sinusoïdal : il doit avoir la forme lisse du sinus.",
  ])}`),

  examples([
    ["Esquisser un modèle de grande roue", S`Pour la roue ci-dessus (rayon \(12\) m, moyeu à \(14\) m, \(80\) s par tour, départ en bas), donne le max., le min., l'axe, l'amplitude et la période, et trouve la hauteur à \(t=30\) s.`,
      [S`<b>Max. et min.</b> \(14+12=26\) m et \(14-12=2\) m.`,
        S`<b>Axe, amplitude, période.</b> \(h=14\), \(12\) m, \(80\) s.`,
        S`<b>Angle de rotation à \(t=30\).</b> \(\frac{30}{80}\times360^\circ=135^\circ\) après le bas.`,
        S`<b>Hauteur.</b> La personne est à \(12\cos45^\circ\approx8.49\) m au-dessus du moyeu : \(14+8.49\approx22.49\) m. Sur le graphique, \(30\) s est entre \((20,14)\) et \((40,26)\) ✓`],
      S`max. 26 m, min. 2 m, axe h = 14, amplitude 12 m, période 80 s; h(30) ≈ 22.49 m`,
      SG([{ f: wheel(12, 14, 80), color: "violet" }], { base: false, view: { xmin: 0, xmax: 160, ymin: 0, ymax: 28 }, step: { x: 20, y: 4 }, points: [P(30, 22.49, "(30, 22.49)", "red"), P(40, 26), P(80, 2)], xlabel: "t (s)", ylabel: "h (m)" })],

    ["Changer les conditions", S`On remplace la roue par une autre de rayon \(15\) m, avec un moyeu à \(17\) m (départ encore à \(2\) m de hauteur), qui fait un tour toutes les \(60\) s. Décris comment le graphique change et esquisse les deux.`,
      [S`<b>Amplitude.</b> \(12\to15\) : l'onde est plus haute.`,
        S`<b>Axe et max.</b> Axe \(14\to17\); max. \(26\to32\) m; le min. reste \(2\) m.`,
        S`<b>Période.</b> \(80\to60\) s : les cycles sont plus étroits — \(4\) tours en \(240\) s au lieu de \(3\).`,
        S`<b>Vérification.</b> Le nouveau sommet est atteint à \(t=30\) s (un demi-tour) ✓`],
      S`plus haute (amplitude 15), axe 17, max. 32 m, période 60 s`,
      SG([{ f: wheel(12, 14, 80), color: "gray" }, { f: wheel(15, 17, 60), color: "violet" }], { base: false, view: { xmin: 0, xmax: 160, ymin: 0, ymax: 34 }, step: { x: 20, y: 4 }, points: [P(30, 32, "(30, 32)")], xlabel: "t (s)", ylabel: "h (m)", cap: "gris : ancienne roue · violet : nouvelle roue" })],

    ["Un modèle de marée", S`La profondeur de l'eau dans un port est de \(d(t)=3\sin(30(t-1))+5.5\) mètres, \(t\) heures après minuit. Trouve les profondeurs max. et min., la période, la profondeur à 6:00 du matin et le premier moment où la profondeur est de \(4\) m.`,
      [S`<b>Max./min.</b> \(5.5\pm3\) : \(8.5\) m et \(2.5\) m.`,
        S`<b>Période.</b> Un cycle quand \(30t\) augmente de \(360\) : \(\frac{360}{30}=12\) h.`,
        S`<b>En \(t=6\).</b> \(3\sin150^\circ+5.5=1.5+5.5=7\) m.`,
        S`<b>Profondeur de \(4\).</b> \(\sin(30(t-1))=-0.5\Rightarrow30(t-1)=210\Rightarrow t=8\) : 8:00 du matin (l'angle précédent \(-30\) donne \(t=0\), c'est-à-dire minuit — vérification : \(d(0)=3\sin(-30^\circ)+5.5=4\) ✓, donc minuit est le tout premier moment et 8:00 du matin, le suivant).`],
      S`max. 8.5 m, min. 2.5 m, période 12 h; d(6) = 7 m; profondeur de 4 m à minuit et de nouveau à 8:00 du matin`,
      SG([{ f: tide, color: "violet" }], { base: false, view: { xmin: 0, xmax: 24, ymin: 0, ymax: 10 }, step: { x: 2, y: 1 }, lines: [{ m: 0, b: 4, color: "green", dash: true, label: "d = 4" }], points: [P(6, 7, "(6, 7)"), P(8, 4, "(8, 4)", "red")], xlabel: "t (h)", ylabel: "d (m)" })],

    ["Les heures de clarté", S`Dans une ville canadienne, le nombre d'heures de clarté au jour \(n\) de l'année est modélisé par le graphique montré (jour le plus long \(n=172\), \(15.5\) h; jour le plus court \(n=355\), \(8.7\) h). Trouve l'amplitude, l'axe et la période, et explique ce que chacun signifie.`,
      [S`<b>Amplitude.</b> \(\frac{15.5-8.7}2=3.4\) h : la clarté varie de \(3.4\) h au-dessus et au-dessous de la moyenne.`,
        S`<b>Axe.</b> \(\frac{15.5+8.7}2=12.1\) h : la durée moyenne du jour.`,
        S`<b>Période.</b> \(365\) jours : le motif se répète chaque année.`,
        S`<b>Vérification.</b> \(355-172=183\) jours ≈ une demi-période ✓`],
      S`amplitude 3.4 h, axe 12.1 h, période 365 jours`,
      SG([{ f: day, color: "violet" }], { base: false, view: { xmin: 0, xmax: 365, ymin: 6, ymax: 18 }, step: { x: 30, y: 2 }, lines: [{ m: 0, b: 12.1, color: "green", dash: true, label: "12.1 h" }], points: [P(172, 15.5, "(172, 15.5)"), P(355, 8.7, "(355, 8.7)", "red")], xlabel: "jour", ylabel: "heures" })],

    ["Un ressort", S`Un poids accroché à un ressort oscille de sorte que sa hauteur au-dessus du plancher est de \(h(t)=6\sin(120t)+40\) cm après \(t\) secondes. Trouve les points le plus haut et le plus bas, la période et la hauteur à \(t=4\) s.`,
      [S`<b>Le plus haut/le plus bas.</b> \(40+6=46\) cm et \(40-6=34\) cm.`,
        S`<b>Période.</b> \(\frac{360}{120}=3\) s.`,
        S`<b>À \(t=4\).</b> \(120(4)=480^\circ\), et \(\sin480^\circ=\sin120^\circ\approx0.866\) : \(h\approx6(0.866)+40\approx45.20\) cm.`,
        S`<b>Vérification avec la période.</b> \(h(4)=h(1)\) puisque \(4-3=1\) : \(6\sin120^\circ+40\approx45.20\) ✓`],
      S`max. 46 cm, min. 34 cm, période 3 s, h(4) ≈ 45.20 cm`,
      SG([{ f: spring, color: "violet" }], { base: false, view: { xmin: 0, xmax: 6, ymin: 30, ymax: 50 }, step: { x: 0.5, y: 2 }, points: [P(4, r2(spring(4)), "(4, 45.20)", "red"), P(0.75, 46)], xlabel: "t (s)", ylabel: "h (cm)" })],
  ]),

  practice([
    q("max.", S`Une grande roue a un rayon de \(9\) m et son moyeu est à \(11\) m. Trouve la hauteur maximale.`, num(20), "moyeu + rayon.", [S`\(11+9=20\) m.`], S`\(20\)`),
    q("min", S`Pour la même roue, trouve la hauteur minimale.`, num(2), "moyeu − rayon.", [S`\(11-9=2\) m.`], S`\(2\)`),
    q("moitié", S`Une roue fait un tour toutes les \(45\) s. Combien de secondes prend-elle pour aller du bas au haut?`, num(22.5, 0.001), "Une demi-période.", [S`\(22.5\) s.`], S`\(22.5\)`),
    q("éval.", S`\(d(t)=2\sin(30t)+4\). Trouve \(d(3)\).`, num(6), "sin 90° = 1.", [S`\(2(1)+4=6\).`], S`\(6\)`),
    q("changement", S`Une grande roue accélère. Quelle caractéristique du graphique de la hauteur change?`, choice(["la période devient plus courte", "l'amplitude devient plus grande", "l'axe se déplace vers le haut", "le minimum se déplace vers le bas"], 0), "La vitesse influe sur la durée d'un tour.", [S`Moins de temps par tour : période plus courte.`], S`la période devient plus courte`),
  ]),

  ...hard([
    ["Deux roues", S`Roue A : rayon \(10\) m, moyeu à \(12\) m, \(60\) s par tour. Roue B : rayon \(7\) m, moyeu à \(9\) m, \(40\) s par tour. Une personne monte à bord de chacune en bas à \(t=0\). Laquelle est la plus haute à \(t=15\) s?`,
      [S`<b>Roue A.</b> \(\frac{15}{60}\) tour \(=90^\circ\) : à la hauteur du moyeu, \(12\) m.`,
        S`<b>Roue B.</b> \(\frac{15}{40}\) tour \(=135^\circ\) après le bas : \(9+7\cos45^\circ\approx13.95\) m.`,
        S`<b>Comparer.</b> \(13.95>12\) : la personne sur la roue B est plus haute d'environ \(1.95\) m.`],
      S`B (≈ 13.95 m vs 12 m)`,
      SG([{ f: wheel(10, 12, 60), color: "violet" }, { f: wheel(7, 9, 40), color: "green" }], { base: false, view: { xmin: 0, xmax: 120, ymin: 0, ymax: 24 }, step: { x: 15, y: 4 }, vlines: [{ x: 15, color: "red", dash: true, label: "t = 15" }], xlabel: "t (s)", ylabel: "h (m)", cap: "violet : roue A · vert : roue B" })],
    ["Heures sûres au port", S`Un bateau a besoin d'au moins \(7\) m d'eau. Avec \(d(t)=3\sin(30(t-1))+5.5\), quand peut-il utiliser le port pendant les \(12\) premières heures, et pendant combien de temps?`,
      [S`<b>Limites.</b> \(3\sin(30(t-1))+5.5=7\Rightarrow\sin(30(t-1))=0.5\).`,
        S`<b>Angles.</b> \(30(t-1)=30\) ou \(150\Rightarrow t=2\) ou \(t=6\).`,
        S`<b>Intervalle.</b> L'eau est plus profonde entre ces moments (marée haute à \(t=4\)) : de 2:00 à 6:00 du matin, \(4\) heures.`],
      S`2:00 a.m. – 6:00 a.m. (4 h)`,
      SG([{ f: tide, color: "violet" }], { base: false, view: { xmin: 0, xmax: 12, ymin: 0, ymax: 10 }, step: { x: 1, y: 1 }, lines: [{ m: 0, b: 7, color: "green", dash: true, label: "d = 7" }], points: [P(2, 7, "(2, 7)"), P(6, 7, "(6, 7)")], xlabel: "t (h)", ylabel: "d (m)" })],
  ], [
    q("hard", S`Pour \(h(t)=6\sin(120t)+40\), trouve \(h(5)\) (deux décimales).`, num(r2(spring(5)), 0.011), "600° − 360° = 240°.", [S`\(6\sin240^\circ+40\approx34.80\).`], S`\(34.80\)`),
    q("hard", S`La durée du jour varie de \(8.7\) h à \(15.5\) h. Trouve l'amplitude.`, num(3.4, 0.001), "(15.5 − 8.7)/2.", [S`\(3.4\) h.`], S`\(3.4\)`),
    q("hard", S`Rayon \(12\) m, moyeu à \(14\) m, \(80\) s par tour, départ en bas. Trouve la hauteur à \(t=70\) s (deux décimales).`, num(r2(wheel(12, 14, 80)(70)), 0.011), "315° après le bas.", [S`\(14-12\cos315^\circ\approx5.51\) m.`], S`\(5.51\)`),
    q("hard", S`La marée haute est à 3:00 et la période est de \(12.4\) h. Entre l'heure de la prochaine marée haute en heures après minuit.`, num(15.4, 0.001), "3 + 12.4.", [S`\(15.4\) h (3:24 p.m.).`], S`\(15.4\)`),
    q("hard", S`Une roue fait \(3\) tours par minute. Trouve sa période en secondes.`, num(20), "60 ÷ 3.", [S`\(20\) s.`], S`\(20\)`),
  ]),

  wrapUp({
    qas: [
      ["Comment construire le graphique d'une grande roue?", "Max. = moyeu + rayon, min. = moyeu − rayon, période = durée d'un tour; place les points des quarts de tour."],
      ["Que signifie chaque paramètre en contexte?", "Amplitude = rayon (ou la moitié de l'étendue), axe = niveau moyen, période = durée d'un cycle."],
      ["Comment prédire à l'aide d'un modèle?", "Remplace t; si t est grand, soustrais d'abord des périodes entières."],
      ["Comment trouver quand un niveau est atteint?", "Pose le modèle égal au niveau, trouve l'angle, puis t; vérifie avec le graphique."],
      ["Que se passe-t-il quand la roue est plus rapide ou plus grande?", "Plus rapide : période plus courte. Plus grand rayon : amplitude plus grande. Moyeu plus haut : axe plus haut."],
    ],
    summary: [
      "Sinusoïdal = graphique périodique lisse en forme de sinus.",
      "Lis le max., le min., l'axe, l'amplitude et la période.",
      "Prédis par substitution ou à l'aide de la période.",
      "Changer une condition change une caractéristique du graphique.",
    ],
    next: "la leçon 6.6 révise tout le chapitre.",
  }),
];
