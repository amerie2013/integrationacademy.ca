// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/bank/em7_5.mjs — modifier i18n/, pas ce fichier.
// 7.5 Exponential Growth — 20 easy + 20 medium
import { mc, ms, num, tf, fill, P, n2, eg } from "./ek.mjs";
const S = String.raw;
const gg = eg((t) => 600 * 1.2 ** t, { xmin: 0, xmax: 8, ymin: 0, ymax: 2800 }, { x: 1, y: 400 }, { points: [P(0, 600, "(0, 600)"), P(2, 864, "(2, 864)")], xlabel: "t", ylabel: "A" });

export const E = [
  num(S`Quelle croissance en pourcentage $y=250(1.08)^t$ montre-t-elle?`, 8, "1.08 − 1."),
  num(S`Entre la valeur initiale de $y=250(1.08)^t$.`, 250, "t = 0."),
  num(S`Entre le facteur de croissance pour une croissance de $15\%$.`, 1.15, "1 + 0.15.", null, 0.0001),
  num(S`$100$ augmente de $10\%$ par an. Entre la quantité après $1$ an.`, 110, "100 × 1.1."),
  num(S`$100$ augmente de $10\%$ par an. Entre la quantité après $2$ ans.`, 121, "100 × 1.21."),
  num(S`$20$ bactéries doublent toutes les heures. Entre leur nombre après $4$ heures.`, 320, "20 × 16."),
  num(S`$5$ cellules triplent chaque jour. Entre leur nombre après $3$ jours.`, 135, "5 × 27."),
  num(S`Une population double tous les $10$ ans. Combien de doublements y a-t-il en $30$ ans?`, 3, "30/10."),
  mc(S`Laquelle modélise une croissance de $7\%$ à partir de $500$?`, S`$y=500(1.07)^t$`, [S`$y=500(0.07)^t$`, S`$y=500(1.7)^t$`, S`$y=500+7t$`], "Facteur 1.07."),
  mc("Dans A = A₀(1 + r)ᵗ, que compte t?", "le nombre de périodes de croissance", ["le taux", "la quantité de départ", "le pourcentage"], "Exposant."),
  tf(S`Augmenter de $5\%$ par an pendant $2$ ans revient à augmenter de $10\%$ une seule fois.`, false, "1.05² = 1.1025."),
  tf(S`La croissance exponentielle ajoute la même quantité à chaque période.`, false, "Elle multiplie par le même facteur."),
  fill(S`Le temps qu'il faut à une quantité pour doubler s'appelle le ____ de doublement.`, ["temps", "time"], "Temps de doublement."),
  mc("Le graphique montre A = 600(1.2)ᵗ. Quel est le taux de croissance?", "20%", ["1.2%", "120%", "60%"], "1.2 − 1.", gg),
  num("D'après le graphique de A = 600(1.2)ᵗ, entre A à t = 2.", 864, "600 × 1.44.", gg),
  num(S`Entre la valeur du modèle de doublement $50\cdot2^{t/5}$ à $t=10$.`, 200, "Deux doublements."),
  n2(S`Évalue $1000(1.05)^3$.`, 1000 * 1.05 ** 3, "1157.63."),
  mc(S`Une ville de $10\,000$ habitants croît de $2\%$ par an. Quelle expression donne la population après $6$ ans?`, S`$10\,000(1.02)^6$`, [S`$10\,000(1.2)^6$`, S`$10\,000+0.02(6)$`, S`$10\,000(0.02)^6$`], "Facteur 1.02."),
  num(S`$y=40(1.25)^t$. Entre $y(2)$.`, 62.5, "40 × 1.5625.", null, 0.001),
  num(S`Quel taux de croissance en pourcentage donne un facteur de $1.3$?`, 30, "1.3 − 1."),
];

export const M = [
  n2(S`Une ville de $82\,000$ habitants croît de $1.8\%$ par an. Entre sa population après $5$ ans (deux décimales).`, 82000 * 1.018 ** 5, "82 000(1.018)⁵."),
  num(S`$300$ bactéries doublent toutes les $15$ min. Entre leur nombre après $1$ heure.`, 4800, "4 doublements."),
  n2(S`$1200$ augmente de $4.5\%$ par an. Entre la quantité après $10$ ans.`, 1200 * 1.045 ** 10, "1200(1.045)¹⁰."),
  num(S`Table : $t=0,1,2$ : $800,\ 880,\ 968$. Entre le taux de croissance en pourcentage.`, 10, "880/800 = 1.1."),
  num(S`Table : $t=0,1,2$ : $2500,\ 2600,\ 2704$. Entre le taux de croissance en pourcentage.`, 4, "1.04."),
  num(S`Pour quel $t$ entier $500(1.1)^t$ dépasse-t-elle $1000$ pour la première fois?`, 8, "t = 7: 974.36; t = 8: 1071.79."),
  num(S`Pour quel $t$ entier $2000(1.25)^t$ dépasse-t-elle $10\,000$ pour la première fois?`, 8, "t = 7: 9536.74; t = 8: 11 920.93."),
  mc("Le plan A ajoute 100 chaque année à partir de 1000; le plan B croît de 8% à partir de 1000. Après 20 ans …", "B est plus grand", ["A est plus grand", "ils sont à la même distance", "on ne peut pas le savoir"], "B ≈ 4661 vs A = 3000."),
  ms(S`Choisis tous les modèles de croissance.`, [S`$y=3(1.02)^t$`, S`$y=50\cdot2^{t/4}$`, S`$y=80(0.95)^t$`, S`$y=7(3)^t$`, S`$y=5+1.02t$`], [0, 1, 3], "Facteur > 1, exponentiel."),
  tf(S`Un temps de doublement de $5$ ans signifie que la quantité est $8$ fois plus grande après $15$ ans.`, true, "2³."),
  tf(S`$A=A_0(1+r)^t$ avec $r=0.06$ donne une croissance de $6\%$ par période.`, true, "Définition."),
  fill(S`Si une quantité triple toutes les $d$ heures, $A=A_0\cdot\square^{t/d}$. Le nombre manquant est ____.`, ["3"], "Base 3."),
  mc("Le graphique montre une croissance linéaire (vert) et une croissance exponentielle (violet) ayant le même départ. Lequel est vrai?", "l'exponentielle dépasse la linéaire", ["la linéaire reste toujours en avance", "elles ne se rencontrent jamais", "les deux sont linéaires"], "L'exponentielle finit par l'emporter.", eg((t) => 1000 * 1.08 ** t, { xmin: 0, xmax: 25, ymin: 800, ymax: 7000 }, { x: 5, y: 1000 }, { more: [{ f: (t) => 1000 + 100 * t, color: "green" }], xlabel: "t", ylabel: "A" })),
  num("Pour le graphique (violet : 1000(1.08)ᵗ, vert : 1000 + 100t), entre la première année entière où la courbe violette est en avance.", 7, "Année 6 : 1586.87 < 1600; année 7 : 1713.82 > 1700.", eg((t) => 1000 * 1.08 ** t, { xmin: 0, xmax: 25, ymin: 800, ymax: 7000 }, { x: 5, y: 1000 }, { more: [{ f: (t) => 1000 + 100 * t, color: "green" }], xlabel: "t", ylabel: "A" })),
  n2(S`Une population double tous les $7$ ans à partir de $3000$. Entre sa valeur après $10$ ans.`, 3000 * 2 ** (10 / 7), "3000·2^(10/7)."),
  num(S`Une quantité passe de $400$ à $441$ en $2$ ans à un taux constant. Entre le taux en pourcentage.`, 5, "(1 + r)² = 1.1025."),
  num(S`Une rumeur commence avec $3$ personnes et ce nombre triple toutes les heures. Entre le nombre après $5$ heures.`, 729, "3 × 243."),
  n2(S`Évalue $750(1.015)^{12}$.`, 750 * 1.015 ** 12, "Calculatrice."),
  num(S`Une colonie de $64$ double toutes les $2$ h. Après combien d'heures atteint-elle $2048$?`, 10, "32 = 2⁵ : 5 doublements."),
  num(S`Quel facteur de croissance unique équivaut à une croissance de $10\%$ pendant $2$ ans? (forme décimale)`, 1.21, "1.1².", null, 0.0001),
];
