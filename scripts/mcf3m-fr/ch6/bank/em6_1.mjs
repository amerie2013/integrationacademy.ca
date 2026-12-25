// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/bank/em6_1.mjs — modifier i18n/, pas ce fichier.
// 6.1 Periodic Functions — 20 easy + 20 medium
import { mc, ms, num, tf, fill, sDoc, sd, cd, repeat, P, n2, tgraph } from "./sk.mjs";
const S = String.raw;
const sq = sDoc([], { base: false, segs: [repeat([[0, 1], [2, 1], [2, 5], [3, 5], [3, 1]], 3, 5)], view: { xmin: 0, xmax: 15, ymin: 0, ymax: 6 }, step: { x: 1, y: 1 }, xlabel: "t" });
const tri = sDoc([], { base: false, segs: [repeat([[0, -2], [4, 6], [8, -2]], 8, 3)], view: { xmin: 0, xmax: 24, ymin: -3, ymax: 7 }, step: { x: 2, y: 1 }, xlabel: "x" });

export const E = [
  num(S`Un graphique périodique a un max. de $20$ et un min. de $8$. Entre l'amplitude.`, 6, "(20 − 8)/2."),
  num(S`Un graphique périodique a un max. de $20$ et un min. de $8$. L'axe est $y=k$. Entre $k$.`, 14, "(20 + 8)/2."),
  num(S`Deux sommets consécutifs sont à $x=5$ et $x=17$. Entre la période.`, 12, "17 − 5."),
  num(S`$f$ a une période de $4$ et $f(1)=9$. Entre $f(13)$.`, 9, "13 = 1 + 3(4)."),
  num(S`$f$ a une période de $5$ et $f(2)=-3$. Entre $f(22)$.`, -3, "22 = 2 + 4(5)."),
  mc("Laquelle de ces situations est périodique?", "la position de l'aiguille des secondes d'une horloge", ["la hauteur d'un arbre qui pousse", "la distance parcourue par une voiture", "le prix d'une action en bourse"], "Elle se répète chaque minute."),
  mc("La période d'une fonction périodique est …", "la longueur horizontale d'un cycle", ["la plus grande valeur", "la moitié de max − min", "l'ordonnée à l'origine"], "Elle se mesure le long de l'axe des x."),
  tf("L'amplitude est la moitié de la distance entre le maximum et le minimum.", true, "(max − min)/2."),
  tf("On peut mesurer la période d'un sommet au creux suivant.", false, "Cela donne une demi-période."),
  fill("Une répétition complète d'un motif périodique s'appelle un ____.", ["cycle"], "Cycle."),
  mc("Pour le graphique montré, quelle est la période?", "3", ["2", "4", "5"], "Le motif se répète toutes les 3 unités.", sq),
  num("Pour le graphique montré, entre l'amplitude.", 2, "(5 − 1)/2.", sq),
  num(S`Une marée varie de $1.5$ m à $6.5$ m. Entre l'amplitude.`, 2.5, "(6.5 − 1.5)/2.", null),
  num(S`Une grande roue prend $50$ s par tour. Combien de tours fait-elle en $10$ min?`, 12, "600 ÷ 50."),
  num(S`Un cœur bat $72$ fois par minute. Entre la période en secondes (deux décimales).`, 0.83, "60/72.", null, 0.011),
  mc("Quelle caractéristique du graphique indique le niveau moyen?", "l'axe", ["la période", "l'amplitude", "le domaine"], "Axe = (max + min)/2."),
  num(S`L'axe est $y=3$ et l'amplitude est $4$. Entre le maximum.`, 7, "3 + 4."),
  num(S`L'axe est $y=3$ et l'amplitude est $4$. Entre le minimum.`, -1, "3 − 4."),
  tf("La hauteur d'une balle qui perd de la hauteur à chaque rebond est périodique.", false, "Les cycles diminuent."),
  num(S`$f$ a une période de $360$ et $f(30)=0.5$. Entre $f(750)$.`, 0.5, "750 − 720 = 30."),
];

export const M = [
  num("Pour l'onde triangulaire montrée, entre la période.", 8, "Sommets à 4 et 12.", tri),
  num("Pour l'onde triangulaire montrée, entre la valeur à x = 22.", 2, "22 − 16 = 6; en descendant de 6 à x = 4 jusqu'à −2 à x = 8 : 6 − 2(2) = 2.", tri),
  num(S`Marée haute à 4:00 du matin et marée basse suivante à 10:15 du matin. Entre la période en heures.`, 12.5, "Demi-période de 6.25 h."),
  num(S`Une roue : rayon $16$ m, moyeu à $18$ m. Entre la hauteur maximale.`, 34, "18 + 16."),
  num(S`Une roue : rayon $16$ m, moyeu à $18$ m. Entre la hauteur minimale.`, 2, "18 − 16."),
  num(S`$f$ a une période de $9$ et $f(4)=11$. Entre $f(-14)$.`, 11, "−14 + 18 = 4."),
  num(S`Un motif a une période de $0.4$ s. Combien de cycles y a-t-il en $1$ min?`, 150, "60/0.4."),
  num(S`Une fonction a un max. de $-2$ et un min. de $-10$. Entre la valeur de l'axe $k$ ($y=k$).`, -6, "(−2 − 10)/2."),
  num(S`Une fonction a un max. de $-2$ et un min. de $-10$. Entre l'amplitude.`, 4, "(−2 + 10)/2."),
  mc("Une roue accélère. Qu'arrive-t-il à la période du graphique de la hauteur?", "elle diminue", ["elle augmente", "elle reste la même", "elle devient nulle"], "Moins de temps par tour."),
  ms("Choisis toutes les situations périodiques.", ["les marées dans un port", "la taille d'une personne au cours de sa vie", "les phases de la Lune", "la température d'une tarte qui refroidit", "le clignotement du clignotant d'une voiture"], [0, 2, 4], "Des cycles qui se répètent."),
  tf(S`Si $f(x+6)=f(x)$ pour tout $x$, alors $6$ est une période de $f$.`, true, "Définition."),
  n2(S`Un pendule oscille de $9$ cm de chaque côté du repos. Son amplitude est …`, 9, "Distance de l'axe à un sommet."),
  num(S`La lumière d'un phare clignote toutes les $6$ s à partir de $t=0$. Combien d'éclairs y a-t-il pendant les $2$ premières minutes, en comptant $t=0$ et $t=120$?`, 21, "120/6 = 20 intervalles, 21 éclairs."),
  mc("L'onde montrée a un max. de 5 et un min. de −1. Son axe est …", "y = 2", ["y = 3", "y = 5", "y = 0"], "(5 − 1)/2 = 2.", tgraph((x) => 2 + 3 * sd(x), { xmin: 0, xmax: 720, ymin: -2, ymax: 6 }, { x: 90, y: 1 })),
  num("Pour l'onde montrée (max. 5, min. −1), entre la période en degrés.", 360, "Un cycle par 360°.", tgraph((x) => 2 + 3 * sd(x), { xmin: 0, xmax: 720, ymin: -2, ymax: 6 }, { x: 90, y: 1 })),
  fill(S`L'axe d'une fonction périodique est $y=\frac{\max+\square}{2}$. Le mot manquant est ____.`, ["min", "minimum"], "Moyenne du max. et du min."),
  num(S`La marée haute est de $5.8$ m et l'amplitude est de $2.1$ m. Entre la profondeur à marée basse.`, 1.6, "5.8 − 2(2.1).", null, 0.001),
  num(S`Une roue tourne à $4$ tr/min. Entre sa période en secondes.`, 15, "60/4."),
  num(S`$f$ a une période de $12$. Si $f(5)=0$, pour combien de valeurs de $x$ dans $0\le x\le60$ a-t-on assurément $f(x)=0$?`, 5, "5, 17, 29, 41, 53."),
];
