// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/h8_2.mjs — modifier i18n/, pas ce fichier.
// 8.2 Compound Interest: Future Value — 20 hard questions
import { S, mc, ms, num, tf, n2, A, timelineSvg, fDoc, P } from "./fk.mjs";
const fv = (p, r, m, t) => A(p, r / m, m * t);

export const TOPIC = "8.2 Intérêt composé : valeur future";
export const Q = [
  n2(S`On place 5000 dollars à $4\%$ composé trimestriellement pendant $3$ ans, puis le total à $6\%$ composé mensuellement pendant $2$ ans de plus. Trouve la valeur finale.`, fv(fv(5000, 0.04, 4, 3), 0.06, 12, 2), "Deux étapes.", timelineSvg({ n: 5, unit: "années", flows: [{ at: 0, label: "5000", up: false }, { at: 3, label: "fin du 4% trimestriel" }, { at: 5, label: "A = ?" }] })),
  n2(S`Quel taux effectif est le plus élevé, $6\%$ composé mensuellement ou $6.1\%$ composé annuellement? Entre celui du mensuel (en pourcentage).`, (1.005 ** 12 - 1) * 100, "6.17% > 6.1%."),
  n2(S`On dépose 2000 dollars maintenant et 3000 dollars dans $2$ ans, les deux à $5\%$ composé semestriellement. Trouve la valeur totale à $5$ ans.`, fv(2000, 0.05, 2, 5) + fv(3000, 0.05, 2, 3), "Fais croître chacun séparément."),
  n2(S`Trouve l'intérêt gagné pendant la troisième année seulement sur 10000 dollars à $6\%$ composé mensuellement.`, fv(10000, 0.06, 12, 3) - fv(10000, 0.06, 12, 2), "A(3) − A(2)."),
  n2(S`Quel capital atteint exactement 8000 dollars en $5$ ans à $4.8\%$ composé mensuellement?`, 8000 / 1.004 ** 60, "Travaille à rebours."),
  mc("Quelle offre est la meilleure pour 10 000 dollars sur 10 ans?", "5.9% composé mensuellement", ["6% composé annuellement", "5.95% composé semestriellement", "6.05% d'intérêt simple"], "Compare les montants.", fDoc([], { view: { xmin: 0, xmax: 5, ymin: 17500, ymax: 18300 }, step: { x: 1, y: 100 }, xlabel: "offre", points: [P(1, Math.round(fv(10000, 0.059, 12, 10)), "5.9% mensuel"), P(2, Math.round(fv(10000, 0.06, 1, 10)), "6% annuel"), P(3, Math.round(fv(10000, 0.0595, 2, 10)), "5.95% semestriel"), P(4, 16050, "simple")] })),
  n2(S`Pour 10000 dollars à $5.9\%$ composé mensuellement pendant $10$ ans, trouve la valeur future.`, fv(10000, 0.059, 12, 10), "Calculatrice.", fDoc([{ f: (t) => fv(10000, 0.059, 12, t), color: "violet" }], { view: { xmin: 0, xmax: 11, ymin: 9000, ymax: 19000 }, step: { x: 1, y: 1000 }, points: [P(10, Math.round(fv(10000, 0.059, 12, 10)), "t = 10")] })),
  ms("Choisis tous les énoncés VRAIS.", ["une capitalisation plus fréquente augmente le taux effectif", "le taux effectif de 4% composé annuellement est 4%", "la capitalisation quotidienne double l'intérêt de la capitalisation annuelle", "i = r/m"], [0, 1, 3], "La quotidienne donne seulement un peu plus."),
  tf(S`Si deux comptes ont le même taux effectif annuel, ils croissent également sur des années entières.`, true, "Même facteur annuel."),
  num(S`Combien de trimestres entiers faut-il pour que 3000 dollars dépassent 3600 dollars à $4.8\%$ composé trimestriellement?`, (() => { let n = 0; while (3000 * 1.012 ** n <= 3600) n++; return n; })(), "1.012ⁿ > 1.2."),
  n2(S`Trouve la valeur future de 1500 dollars à $3.65\%$ composé quotidiennement pendant $1$ an (365 jours).`, 1500 * (1 + 0.0365 / 365) ** 365, "i = 0.0001."),
  n2(S`Quel taux annuel composé annuellement équivaut à $8\%$ composé semestriellement (en pourcentage)?`, (1.04 ** 2 - 1) * 100, "1.04² − 1."),
  n2(S`Un compte fait doubler 5000 dollars avec une capitalisation mensuelle à $6\%$. Entre la valeur après $11$ ans et 7 mois ($139$ mois).`, 5000 * 1.005 ** 139, "n = 139."),
  n2(S`Compare 12000 dollars à $4\%$ pendant $15$ ans : montant mensuel moins montant annuel.`, fv(12000, 0.04, 12, 15) - fv(12000, 0.04, 1, 15), "Différence."),
  mc("La droite du temps montre des dépôts de 1000 aux temps 0 et 2 (années), à 6% composé annuellement. Quelle est la valeur à l'année 4?", "1000(1.06)⁴ + 1000(1.06)²", ["2000(1.06)⁴", "2000(1.06)²", "1000(1.06)⁶"], "Chacun croît pendant sa propre durée.", timelineSvg({ n: 4, unit: "années", flows: [{ at: 0, label: "1000", up: false }, { at: 2, label: "1000", up: false }, { at: 4, label: "?" }] })),
  n2("Évalue cette valeur.", 1000 * 1.06 ** 4 + 1000 * 1.06 ** 2, "1262.48 + 1123.60."),
  n2(S`Un prêt de 4000 dollars accumule de l'intérêt à $9\%$ composé mensuellement, sans paiement, pendant $2$ ans. Combien doit-on?`, fv(4000, 0.09, 12, 2), "i = 0.0075, n = 24."),
  num(S`À $12\%$ composé mensuellement, après quel nombre entier de mois le solde atteint-il au moins $1.5$ fois le dépôt pour la première fois?`, (() => { let n = 0; while (1.01 ** n < 1.5) n++; return n; })(), "1.01ⁿ ≥ 1.5."),
  n2(S`Trouve la valeur future de 25000 dollars à $2.4\%$ composé mensuellement pendant $30$ mois.`, fv(25000, 0.024, 12, 2.5), "n = 30."),
  n2(S`Quel dépôt fait maintenant à $5\%$ composé trimestriellement rapporte exactement 1000 dollars d'intérêt en $4$ ans?`, 1000 / (1.0125 ** 16 - 1), "P(1.0125¹⁶ − 1) = 1000."),
];
