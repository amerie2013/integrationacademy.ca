// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/h8_5.mjs — modifier i18n/, pas ce fichier.
// 8.5 Annuities: Future Value — 20 hard questions
import { S, mc, ms, num, tf, n2, FVa, SINK, A, firstN, timelineSvg, fDoc, P, pays } from "./fk.mjs";

export const TOPIC = "8.5 Annuités : valeur future";
export const Q = [
  n2(S`Lina dépose 200 dollars par mois pendant $5$ ans à $4.8\%$ composé mensuellement, puis laisse l'argent $5$ ans de plus. Trouve la valeur finale.`, FVa(200, 0.004, 60) * 1.004 ** 60, "FV, puis croissance.", timelineSvg({ n: 10, unit: "années", flows: [{ at: 5, label: "FV₁", up: false }, { at: 10, label: "?" }] })),
  n2(S`Jon dépose 200 dollars par mois seulement pendant les années $6$–$10$, au même taux. Trouve la valeur de son compte à l'année $10$.`, FVa(200, 0.004, 60), "Une seule FV."),
  n2(S`Combien Lina a-t-elle de plus que Jon à l'année $10$?`, FVa(200, 0.004, 60) * (1.004 ** 60 - 1), "Différence."),
  n2(S`Ravi a 5000 dollars et en veut 30000 dans $8$ ans à $5.4\%$ composé mensuellement. Quel dépôt mensuel lui faut-il?`, SINK(30000 - A(5000, 0.0045, 96), 0.0045, 96), "Fais d'abord croître la somme forfaitaire.", fDoc([{ f: (t) => A(5000, 0.0045, 12 * t), color: "green" }], { view: { xmin: 0, xmax: 8.5, ymin: 0, ymax: 32000 }, step: { x: 1, y: 4000 }, lines: [{ m: 0, b: 30000, color: "red", dash: true }] })),
  num(S`Combien de dépôts mensuels de 250 dollars à $6\%$ composé mensuellement faut-il pour atteindre 20000 dollars pour la première fois?`, firstN((n) => n > 0 && FVa(250, 0.005, n) >= 20000), "Essais."),
  n2(S`Trouve la FV de 1200 dollars par an pendant $40$ ans à $7\%$ composé annuellement.`, FVa(1200, 0.07, 40), "Calculatrice."),
  n2(S`Pour cette annuité, quelle fraction (en pourcentage) de la FV est de l'intérêt?`, (1 - 48000 / FVa(1200, 0.07, 40)) * 100, "1 − dépôts/FV."),
  mc("Le graphique montre 100 dollars par mois à 4% (vert) et à 8% (violet) composé mensuellement. Après 30 ans, le solde à 8% est environ …", "environ 2.1 fois le solde à 4%", ["environ 3 fois", "le même", "moitié"], "Calcule les deux.", fDoc([{ f: (t) => FVa(100, 0.04 / 12, 12 * t), color: "green" }, { f: (t) => FVa(100, 0.08 / 12, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 30, ymin: 0, ymax: 160000 }, step: { x: 5, y: 20000 } })),
  n2("Entre le rapport du solde à 8% au solde à 4% après 30 ans (deux décimales).", FVa(100, 0.08 / 12, 360) / FVa(100, 0.04 / 12, 360), "Divise."),
  ms("Choisis tous les énoncés VRAIS.", ["la FV d'une annuité croît plus vite que de façon linéaire avec le temps", "le premier dépôt rapporte de l'intérêt pendant n − 1 périodes", "doubler le taux double la FV", "le versement nécessaire pour un objectif diminue si la durée augmente"], [0, 1, 3], "L'effet du taux n'est pas proportionnel."),
  tf(S`On trouve le versement d'un fonds d'amortissement en transformant la formule de la FV d'une annuité.`, true, "R = FV·i/[(1 + i)ⁿ − 1]."),
  n2(S`Deux plans sur 15 ans à $5\%$ composé annuellement : 1000 dollars par an, ou 15000 dollars une seule fois au départ. Entre (valeur de la somme forfaitaire) − (valeur de l'annuité).`, A(15000, 0.05, 15) - FVa(1000, 0.05, 15), "Compare les FV."),
  n2(S`Quel dépôt trimestriel à $4.4\%$ composé trimestriellement atteint 60000 dollars en $12$ ans?`, SINK(60000, 0.011, 48), "Fonds d'amortissement."),
  n2(S`Mei épargne 80 dollars par semaine pendant $3$ ans à $2.6\%$ composé chaque semaine (52 par an). Trouve la FV.`, FVa(80, 0.0005, 156), "i = 0.0005."),
  num("La droite du temps montre 5 dépôts de 1000 à 10%. Entre la FV.", 6105.1, "1000(1.1⁵ − 1)/0.1.", timelineSvg({ n: 5, unit: "années", flows: [...pays(5, "1000"), { at: 5, label: "FV" }] }), 0.011),
  n2(S`Dépôts de 300 dollars par mois à $6\%$ composé mensuellement. Combien d'intérêt gagne-t-on pendant la $10$e année seulement?`, (FVa(300, 0.005, 120) - FVa(300, 0.005, 108)) - 3600, "Croissance de l'année 10 moins les dépôts de cette année."),
  n2(S`Quel dépôt annuel pendant $25$ ans à $6\%$ composé annuellement atteint un million de dollars?`, SINK(1e6, 0.06, 25), "Fonds d'amortissement."),
  num(S`Quel est le plus petit nombre entier d'années de dépôts annuels de 5000 dollars à $5\%$ pour atteindre 100000 dollars?`, firstN((n) => n > 0 && FVa(5000, 0.05, n) >= 100000), "Essais."),
  n2(S`Trouve la FV de 500 dollars par trimestre pendant $6$ ans à $7.2\%$ composé trimestriellement.`, FVa(500, 0.018, 24), "i = 0.018, n = 24."),
  n2(S`Un plan : 2000 dollars maintenant plus 100 dollars par mois pendant $10$ ans à $3.6\%$ composé mensuellement. Trouve la FV.`, A(2000, 0.003, 120) + FVa(100, 0.003, 120), "Somme forfaitaire + annuité."),
];
