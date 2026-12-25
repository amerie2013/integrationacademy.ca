// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/bank/h6_1.mjs — modifier i18n/, pas ce fichier.
// 6.1 Periodic Functions — 20 hard questions
import { mc, ms, num, tf, sDoc, sd, cd, repeat, P, n2, tgraph } from "./sk.mjs";
const S = String.raw;
const pump = sDoc([], { base: false, segs: [repeat([[0, 40], [2, 100], [3, 100], [6, 40]], 6, 4)], view: { xmin: 0, xmax: 24, ymin: 0, ymax: 110 }, step: { x: 2, y: 10 }, xlabel: "t (s)", ylabel: "p" });
const wheel = (r, hub, T) => (t) => hub - r * cd((360 * t) / T);

export const TOPIC = "6.1 Les fonctions périodiques";
export const Q = [
  n2("La pression de la pompe montrée monte de 40 à 100 en 2 s, reste constante pendant 1 s, puis redescend en 3 s. Trouve la pression à t = 47 s.", 100 - 20 * 2, "47 = 7·6 + 5; elle baisse de 20 par seconde à partir de t = 3 : 100 − 20(2) = 60.", pump),
  num("Pour le graphique de la pompe montré, entre le nombre de cycles complets en 1 minute.", 10, "60/6.", pump),
  n2(S`Marée haute de $6.3$ m à 5:20 du matin; marée basse suivante de $0.9$ m à 11:35 du matin. Entre l'heure de la prochaine marée haute en heures après minuit.`, 5 + 20 / 60 + 12.5, "Période de 12.5 h : 17.83 h (5:50 de l'après-midi)."),
  num(S`Pour cette marée, entre la valeur de l'axe.`, 3.6, "(6.3 + 0.9)/2.", null, 0.001),
  n2(S`Une roue : rayon $13$ m, moyeu à $15$ m, $52$ s par tour, départ en bas. Trouve la hauteur à $t=13$ s.`, 15, "Quart de tour : à la hauteur du moyeu.", tgraph(wheel(13, 15, 52), { xmin: 0, xmax: 104, ymin: 0, ymax: 30 }, { x: 13, y: 5 }, { xlabel: "t (s)", ylabel: "h (m)" })),
  n2(S`Même roue : hauteur à $t=130$ s.`, wheel(13, 15, 52)(130), "130 = 2(52) + 26 : en haut, 28 m."),
  n2(S`Même roue : hauteur à $t=19.5$ s (deux décimales).`, wheel(13, 15, 52)(19.5), "135° après le bas : 15 + 13 cos 45°."),
  num(S`$f$ a une période de $7$; $f(2)=5$ et $f(6)=-1$. Entre $f(-12)+f(41)$.`, 4, "f(−12) = f(2) = 5, f(41) = f(6) = −1."),
  mc("Le graphique montré est …", "périodique, de période 4 et d'amplitude 3", ["périodique, de période 2 et d'amplitude 6", "non périodique", "périodique, de période 8 et d'amplitude 3"], "Sommets toutes les 4 unités, de −1 à 5.", tgraph((x) => 2 + 3 * sd(90 * x), { xmin: 0, xmax: 12, ymin: -2, ymax: 6 }, { x: 1, y: 1 })),
  num(S`Une fonction a une amplitude de $5$ et un minimum de $-3$. Entre son maximum.`, 7, "−3 + 2(5)."),
  num(S`Une fonction a pour axe $y=-4$ et pour maximum $1.5$. Entre son minimum.`, -9.5, "Amplitude de 5.5.", null, 0.001),
  ms(S`Choisis tous les énoncés VRAIS.`, ["l'amplitude est toujours positive", "l'axe est à mi-chemin entre le max. et le min.", "un graphique périodique doit être lisse", "f(x + 2p) = f(x) si p est une période"], [0, 1, 3], "Les ondes carrées sont périodiques, mais pas lisses."),
  tf(S`Si une fonction a une période de $6$, alors elle se répète aussi toutes les $18$ unités.`, true, "N'importe quel multiple entier."),
  num(S`Deux engrenages : l'un fait un cycle toutes les $8$ s, l'autre toutes les $12$ s. Ils partent ensemble. Après combien de secondes se retrouvent-ils ensemble pour la première fois?`, 24, "PPCM de 8 et 12."),
  n2(S`Un pendule s'écarte de $14$ cm puis revient avec une période de $2.4$ s, en partant de l'extrême droite. À quelle distance à droite du centre est-il à $t=6$ s?`, -14, "6 = 2.5 périodes : extrême gauche, −14 cm."),
  num(S`Le point le plus haut d'une grande roue est à $65$ m et son diamètre est de $61$ m. Entre la hauteur du moyeu (deux décimales).`, 34.5, "65 − 30.5.", null, 0.011),
  mc("Un moniteur cardiaque montre un pic toutes les 0.75 s. Quelle est la fréquence cardiaque en battements par minute?", "80", ["75", "45", "133"], "60/0.75."),
  n2(S`La profondeur d'une rivière soumise aux marées a une période de $12.4$ h. Elle est de $3.2$ m à midi. Trouve le prochain moment (en heures après midi) où elle sera nécessairement encore de $3.2$ m en montant de la même façon.`, 12.4, "Une période plus tard."),
  num("Pour l'onde carrée montrée, entre f(99.5).", 5, "Période 3; 99.5 − 33(3) = 0.5, qui est dans la partie haute du cycle : 5.", sDoc([], { base: false, segs: [repeat([[0, 5], [1, 5], [1, 1], [3, 1]], 3, 5)], view: { xmin: 0, xmax: 15, ymin: 0, ymax: 6 }, step: { x: 1, y: 1 } })),
  num(S`Une roue fait un tour toutes les $40$ s. De combien de degrés tourne-t-elle en $1$ s?`, 9, "360/40."),
];
