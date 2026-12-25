// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/h8_3.mjs — modifier i18n/, pas ce fichier.
// 8.3 Present Value — 20 hard questions
import { S, mc, ms, num, tf, n2, PVl, timelineSvg, fDoc, P } from "./fk.mjs";
const pv = (a, r, m, t) => PVl(a, r / m, m * t);

export const TOPIC = "8.3 La valeur actuelle";
export const Q = [
  n2(S`Trouve le dépôt unique qui, maintenant, couvre 3000 dollars dans $1$, $2$ et $3$ ans à $5\%$ composé annuellement.`, PVl(3000, 0.05, 1) + PVl(3000, 0.05, 2) + PVl(3000, 0.05, 3), "Additionne trois PV.", timelineSvg({ n: 3, unit: "années", flows: [{ at: 0, label: "PV", up: false }, { at: 1, label: "3000" }, { at: 2, label: "3000" }, { at: 3, label: "3000" }] })),
  n2(S`Option A : 10000 dollars maintenant. Option B : 6000 dollars dans $2$ ans et 6000 dollars dans $4$ ans. À $6\%$ composé trimestriellement, entre la PV de l'option B.`, pv(6000, 0.06, 4, 2) + pv(6000, 0.06, 4, 4), "Additionne les PV."),
  mc("D'après le résultat précédent, quelle option est la meilleure?", pv(6000, 0.06, 4, 2) + pv(6000, 0.06, 4, 4) > 10000 ? "B" : "A", [pv(6000, 0.06, 4, 2) + pv(6000, 0.06, 4, 4) > 10000 ? "A" : "B", "égales", "on ne peut pas le savoir"], "Compare à 10 000."),
  n2(S`On rembourse maintenant une dette de 5000 dollars payable dans $3$ ans, à $7.2\%$ composé mensuellement. Combien économise-t-on?`, 5000 - pv(5000, 0.072, 12, 3), "5000 − PV.", timelineSvg({ n: 36, unit: "mois", flows: [{ at: 0, label: "PV = ?", up: false }, { at: 36, label: "5000 dus" }] })),
  n2(S`Quel dépôt fait maintenant à $3\%$ composé annuellement atteint le même montant que 5000 dollars déposés dans $2$ ans et laissés jusqu'à l'année $6$?`, PVl(5000, 0.03, 2), "Ramène 5000 de l'année 2 à l'année 0."),
  n2(S`On doit remplacer un paiement de 2500 dollars payable dans $5$ ans par un paiement équivalent dans $2$ ans, à $4\%$ composé semestriellement. Trouve-le.`, pv(2500, 0.04, 2, 3), "Recule de 3 ans."),
  n2(S`On remplace un paiement de 2500 dollars payable dans $2$ ans par un autre dans $5$ ans, au même taux ($4\%$ composé semestriellement). Trouve-le.`, 2500 * 1.02 ** 6, "Avance de 3 ans."),
  mc("Le graphique montre la PV de 5000 dollars payables dans t ans à 5% composé annuellement. Vers quel moment PV est-elle la moitié de 5000?", "environ 14 ans", ["environ 5 ans", "environ 28 ans", "jamais"], "1.05ⁿ ≈ 2.", fDoc([{ f: (t) => 5000 * 1.05 ** -t, color: "violet" }], { view: { xmin: 0, xmax: 30, ymin: 0, ymax: 5200 }, step: { x: 2, y: 500 }, lines: [{ m: 0, b: 2500, color: "green", dash: true }], ylabel: "PV" })),
  num(S`Pour ce graphique, la première année entière où PV est inférieure à 2500 dollars.`, (() => { let n = 0; while (5000 * 1.05 ** -n >= 2500) n++; return n; })(), "1.05ⁿ > 2."),
  ms("Choisis tous les énoncés VRAIS.", ["la PV de 1000 payables dans 0 an est 1000", "PV diminue de moitié quand le temps double", "PV est la croissance inverse de FV", "à 0% d'intérêt, PV est égale à A"], [0, 2, 3], "La réduction de moitié n'est pas liée au doublement du temps."),
  tf(S`À $6\%$ composé mensuellement, 1000 dollars dans $1$ an valent plus aujourd'hui que 1000 dollars dans $1$ an à $6\%$ composé annuellement.`, false, "Le mensuel actualise davantage."),
  n2(S`Trouve la PV de 1000 dollars payables dans $1$ an à $6\%$ composé mensuellement.`, pv(1000, 0.06, 12, 1), "1000(1.005)⁻¹²."),
  n2(S`Une loterie paie 50000 dollars maintenant, plus 50000 dollars dans $10$ ans. À $5\%$ composé annuellement, trouve sa valeur actuelle totale.`, 50000 + PVl(50000, 0.05, 10), "50 000 + PV."),
  n2(S`Une obligation paie 10000 dollars dans $8$ ans. Si elle se vend 7500 dollars aujourd'hui, quel taux annuel (composé annuellement, en pourcentage) la personne qui l'achète obtient-elle?`, ((10000 / 7500) ** (1 / 8) - 1) * 100, "(10000/7500)^(1/8) − 1."),
  n2(S`Trouve la PV de 12000 dollars payables dans $4.5$ ans à $5.6\%$ composé trimestriellement.`, pv(12000, 0.056, 4, 4.5), "n = 18."),
  mc("Quel paiement a la plus grande valeur actuelle à 5% composé annuellement?", "1100 dollars dans 1 an", ["1200 dollars dans 3 ans", "1300 dollars dans 5 ans", "1400 dollars dans 7 ans"], "Calcule chaque PV.", fDoc([], { view: { xmin: 0, xmax: 8, ymin: 980, ymax: 1060 }, step: { x: 1, y: 10 }, xlabel: "année", ylabel: "PV", points: [P(1, Math.round(PVl(1100, 0.05, 1)), "1100"), P(3, Math.round(PVl(1200, 0.05, 3)), "1200"), P(5, Math.round(PVl(1300, 0.05, 5)), "1300"), P(7, Math.round(PVl(1400, 0.05, 7)), "1400")] })),
  n2(S`Trouve la PV de 1300 dollars payables dans $5$ ans à $5\%$ composé annuellement.`, PVl(1300, 0.05, 5), "Calculatrice."),
  n2(S`Quel montant payable dans $6$ ans à $4.2\%$ composé mensuellement a une valeur actuelle de 9000 dollars?`, 9000 * 1.0035 ** 72, "Avance dans le temps."),
  num(S`Combien d'années entières faut-il pour que la PV d'un paiement à $8\%$ composé annuellement passe sous $25\%$ du paiement?`, (() => { let n = 0; while (1.08 ** -n >= 0.25) n++; return n; })(), "1.08ⁿ > 4."),
  n2(S`Un magasin offre 0 dollar d'acompte et 2400 dollars payables dans $1$ an, ou un prix comptant de 2200 dollars. À $9\%$ composé mensuellement, entre la PV des 2400.`, pv(2400, 0.09, 12, 1), "2400(1.0075)⁻¹²."),
];
