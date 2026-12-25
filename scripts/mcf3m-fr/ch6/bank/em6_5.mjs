// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/bank/em6_5.mjs — modifier i18n/, pas ce fichier.
// 6.5 Sinusoidal Models — 20 easy + 20 medium
import { mc, ms, num, tf, fill, sd, cd, P, n2, tgraph } from "./sk.mjs";
const S = String.raw;
const wheel = (r, hub, T) => (t) => hub - r * cd((360 * t) / T);

export const E = [
  num(S`Une roue a un rayon de $17$ m et son moyeu est à $19$ m. Entre la hauteur maximale.`, 36, "19 + 17."),
  num(S`Une roue a un rayon de $17$ m et son moyeu est à $19$ m. Entre la hauteur minimale.`, 2, "19 − 17."),
  num(S`Une roue fait un tour toutes les $64$ s. Combien de temps prend-elle pour aller du bas au haut (s)?`, 32, "Une demi-période."),
  num(S`Une roue fait un tour toutes les $64$ s. Combien de temps prend-elle pour aller du bas à la hauteur du moyeu (s)?`, 16, "Un quart de période."),
  mc("Pour une grande roue, l'amplitude du graphique de la hauteur est égale …", "au rayon", ["la hauteur du moyeu", "au diamètre", "à la durée d'un tour"], "Distance du moyeu à un siège."),
  mc("Pour une grande roue, l'axe du graphique de la hauteur est …", "la hauteur du moyeu", ["au sol", "en haut", "au rayon"], "Hauteur moyenne."),
  num(S`$d(t)=4\sin(30t)+6$. Entre la profondeur maximale.`, 10, "6 + 4."),
  num(S`$d(t)=4\sin(30t)+6$. Entre la période en heures.`, 12, "360/30."),
  num(S`$d(t)=4\sin(30t)+6$. Entre $d(3)$.`, 10, "sin 90° = 1."),
  num(S`$d(t)=4\sin(30t)+6$. Entre $d(6)$.`, 6, "sin 180° = 0."),
  tf("Une roue plus rapide a une période plus longue.", false, "Plus courte."),
  tf("Élever le moyeu d'une roue déplace tout le graphique de la hauteur vers le haut.", true, "L'axe monte."),
  fill("La durée d'un cycle complet d'un modèle sinusoïdal s'appelle la ____.", ["période", "period"], "Période."),
  mc("Le graphique montre la hauteur d'une personne sur une roue. Quelle est la période?", "40 s", ["20 s", "80 s", "10 s"], "De bas en bas.", tgraph(wheel(8, 10, 40), { xmin: 0, xmax: 80, ymin: 0, ymax: 20 }, { x: 10, y: 2 }, { xlabel: "t (s)", ylabel: "h (m)" })),
  num("Le graphique montre la hauteur d'une personne sur une roue. Entre le rayon de la roue.", 8, "(18 − 2)/2.", tgraph(wheel(8, 10, 40), { xmin: 0, xmax: 80, ymin: 0, ymax: 20 }, { x: 10, y: 2 }, { xlabel: "t (s)", ylabel: "h (m)" })),
  num(S`La hauteur d'un ressort est $h(t)=3\sin(180t)+20$ cm. Entre la plus petite hauteur.`, 17, "20 − 3."),
  num(S`La hauteur d'un ressort est $h(t)=3\sin(180t)+20$ cm. Entre la période en secondes.`, 2, "360/180."),
  mc("Quelle situation est le mieux modélisée par une fonction sinusoïdale?", "la hauteur d'un siège sur une roue qui tourne", ["le solde d'un prêt", "la distance entre une voiture et la maison lors d'un trajet en ligne droite", "le nombre d'habitants d'une ville en croissance"], "Mouvement lisse qui se répète."),
  num(S`La durée du jour varie de $9$ h à $15$ h. Entre l'amplitude.`, 3, "(15 − 9)/2."),
  num(S`La durée du jour varie de $9$ h à $15$ h. Entre la valeur de l'axe.`, 12, "(15 + 9)/2."),
];

export const M = [
  n2(S`Roue : rayon $10$ m, moyeu à $12$ m, $60$ s par tour, départ en bas. Entre la hauteur à $t=10$ s.`, wheel(10, 12, 60)(10), "60° après le bas : 12 − 10 cos 60°."),
  n2(S`Même roue : entre la hauteur à $t=45$ s.`, wheel(10, 12, 60)(45), "270° : à la hauteur du moyeu."),
  n2(S`Même roue : entre la hauteur à $t=100$ s.`, wheel(10, 12, 60)(100), "100 − 60 = 40 s: 240°."),
  num(S`$d(t)=2.5\sin(30t)+5$. Entre le premier moment (h) où la profondeur est de $7.5$ m.`, 3, "sin(30t) = 1."),
  num(S`$d(t)=2.5\sin(30t)+5$. Entre le premier moment (h) où la profondeur est de $2.5$ m.`, 9, "sin(30t) = −1."),
  num(S`$d(t)=2.5\sin(30t)+5$. Entre le premier moment après $t=0$ où $d=6.25$ m.`, 1, "sin(30t) = 0.5 → 30t = 30."),
  n2(S`$h(t)=15\sin(9t)+18$. Entre $h(30)$.`, 15 * sd(270) + 18, "sin 270° = −1."),
  num(S`$h(t)=15\sin(9t)+18$. Entre la période en secondes.`, 40, "360/9."),
  mc("On remplace une roue par une autre de plus grand rayon, mais avec le même moyeu. Qu'est-ce qui change?", "le max. monte et le min. descend", ["seulement la période", "seulement le max.", "l'axe"], "L'amplitude augmente."),
  ms("Choisis tous les changements qui raccourcissent la période du graphique de la hauteur d'une roue.", ["tourner plus vite", "un plus grand rayon", "moins de secondes par tour", "un moyeu plus haut"], [0, 2], "Période = durée d'un tour."),
  tf(S`Pour $d(t)=a\sin(kt)+c$, la période est $\frac{360}{k}$.`, true, "Un cycle quand kt augmente de 360."),
  mc("Le graphique montre une marée. Lequel est correct?", "max. 7 m, min. 1 m, période 12 h", ["max. 7 m, min. 1 m, période 6 h", "max. 8 m, min. 0 m, période 12 h", "max. 4 m, min. 1 m, période 24 h"], "Lis les sommets et les creux.", tgraph((t) => 3 * sd(30 * t) + 4, { xmin: 0, xmax: 24, ymin: 0, ymax: 8 }, { x: 2, y: 1 }, { xlabel: "t (h)", ylabel: "d (m)" })),
  num("À l'aide du graphique de la marée, entre la profondeur à t = 20 h (deux décimales).", Math.round((3 * sd(600) + 4) * 100) / 100, "3 sin 600° + 4 = 3 sin 240° + 4.", tgraph((t) => 3 * sd(30 * t) + 4, { xmin: 0, xmax: 24, ymin: 0, ymax: 8 }, { x: 2, y: 1 }, { xlabel: "t (h)", ylabel: "d (m)" }), 0.011),
  n2(S`Une pédale : $h(t)=17\sin(300t)+30$ cm. Entre la période en secondes.`, 1.2, "360/300."),
  num(S`Une roue fait $5$ tours en $4$ minutes. Entre la période en secondes.`, 48, "240/5."),
  fill("Une personne qui monte à bord en bas commence le graphique à son ____ (un mot).", ["minimum", "min", "point le plus bas", "lowest"], "Point le plus bas."),
  num(S`$T(m)=10\sin(30(m-4))+5$ °C. Entre le numéro du mois le plus chaud.`, 7, "30(m − 4) = 90."),
  num(S`$T(m)=10\sin(30(m-4))+5$ °C. Entre la température la plus froide.`, -5, "5 − 10."),
  n2(S`Roue : rayon $6$ m, moyeu à $7.5$ m, $36$ s par tour. Entre la hauteur à $t=6$ s.`, wheel(6, 7.5, 36)(6), "60°: 7.5 − 6 cos 60°."),
  num(S`La marée est haute toutes les $12.4$ h. Combien de marées hautes y a-t-il en $62$ h, à partir de celle de $t=0$?`, 6, "0, 12.4, …, 62 → 6."),
];
