// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/h8_6.mjs — modifier i18n/, pas ce fichier.
// 8.6 Annuities: Present Value — 20 hard questions
import { S, mc, ms, num, tf, n2, PVa, PVl, firstN, timelineSvg, fDoc, P, pays } from "./fk.mjs";

export const TOPIC = "8.6 Annuités : valeur actuelle";
export const Q = [
  n2(S`Une personne retraitée a besoin de 1800 dollars par mois pendant $20$ ans à $4.2\%$ composé mensuellement. Trouve le fonds nécessaire.`, PVa(1800, 0.0035, 240), "PV.", fDoc([{ f: (t) => (t <= 20 ? PVa(1800, 0.0035, 240 - 12 * t) : 0), color: "violet" }], { view: { xmin: 0, xmax: 21, ymin: 0, ymax: 320000 }, step: { x: 2, y: 40000 }, xlabel: "années", ylabel: "fonds" })),
  n2(S`Combien d'intérêt ce fonds rapporte-t-il pendant les $20$ ans?`, 1800 * 240 - PVa(1800, 0.0035, 240), "nR − PV."),
  n2(S`Un prix offre 400000 dollars maintenant ou 30000 dollars par an pendant $20$ ans à $4\%$ composé annuellement. Entre la PV des versements.`, PVa(30000, 0.04, 20), "PV."),
  mc("Pour le prix de 400 000 dollars, quelle option vaut le plus aujourd'hui?", PVa(30000, 0.04, 20) > 400000 ? "les versements" : "la somme forfaitaire", [PVa(30000, 0.04, 20) > 400000 ? "la somme forfaitaire" : "les versements", "ils sont à la même distance", "on ne peut pas le savoir"], "Compare."),
  n2(S`Des versements de 500 dollars par mois pendant $3$ ans commencent dans $1$ an (premier versement au mois 13). À $6\%$ composé mensuellement, trouve leur valeur aujourd'hui.`, PVa(500, 0.005, 36) * 1.005 ** -12, "PV au mois 12, puis actualise de 12 mois.", timelineSvg({ n: 48, unit: "mois", flows: [{ at: 0, label: "?", up: false }] })),
  n2(S`Une voiture coûte 26000 dollars. Tu verses un acompte de 4000 dollars et tu finances le reste sur $5$ ans à $6.6\%$ composé mensuellement. Entre le paiement mensuel.`, 22000 * 0.0055 / (1 - 1.0055 ** -60), "R pour 22 000."),
  n2(S`Quel paiement par trimestre rembourse 15000 dollars sur $4$ ans à $6\%$ composé trimestriellement?`, 15000 * 0.015 / (1 - 1.015 ** -16), "Formule de PV transformée."),
  num(S`Quelle est la somme maximale qu'une personne pourrait emprunter si elle payait 300 dollars par mois pour toujours à $6\%$ composé mensuellement? (la limite $R/i$)`, 60000, "300/0.005."),
  ms("Choisis tous les énoncés VRAIS au sujet de la valeur actuelle d'une annuité.", ["la PV d'une annuité s'approche de R/i pour de très longues durées", "la PV du premier versement est la plus grande", "un taux de 0% donne PV = nR", "la PV d'une annuité peut dépasser nR à un taux positif"], [0, 1, 2], "Ne dépasse jamais nR."),
  tf(S`Au même taux, la PV de 100 dollars par mois pendant $10$ ans est plus du double de la PV pour $5$ ans.`, false, "Les versements plus éloignés valent moins."),
  n2(S`Compare : PV de 100 dollars par mois pendant $10$ ans moins le double de la PV pour $5$ ans à $6\%$ composé mensuellement.`, PVa(100, 0.005, 120) - 2 * PVa(100, 0.005, 60), "Négatif."),
  mc("La droite du temps montre deux options. A : 5000 maintenant. B : 1100 à la fin de chaque année pendant 5 ans à 4%. Laquelle est la meilleure?", PVa(1100, 0.04, 5) > 5000 ? "B" : "A", [PVa(1100, 0.04, 5) > 5000 ? "A" : "B", "égales", "on ne peut pas le savoir"], "PV de B.", timelineSvg({ n: 5, unit: "années", flows: [{ at: 0, label: "A: 5000", up: false }, ...pays(5, "1100", true)] })),
  n2("Pour le choix entre 5000 maintenant et 1100 par an, entre la PV des versements de 1100.", PVa(1100, 0.04, 5), "PV."),
  num(S`Combien de retraits mensuels de 1000 dollars un fonds de 50000 dollars à $4.8\%$ composé mensuellement permet-il (retraits complets)?`, firstN((n) => PVa(1000, 0.004, n + 1) > 50000), "Le plus grand n tel que PV ≤ 50 000."),
  n2(S`Un prêt de 18000 dollars à $5.4\%$ composé mensuellement sur $4$ ans : trouve le paiement.`, 18000 * 0.0045 / (1 - 1.0045 ** -48), "R."),
  n2(S`Après $2$ ans de paiements sur ce prêt, quel est le solde? (PV des 24 paiements restants)`, PVa(18000 * 0.0045 / (1 - 1.0045 ** -48), 0.0045, 24), "PV des paiements restants.", fDoc([{ f: (t) => PVa(18000 * 0.0045 / (1 - 1.0045 ** -48), 0.0045, 48 - t), color: "violet" }], { view: { xmin: 0, xmax: 48, ymin: 0, ymax: 19000 }, step: { x: 6, y: 2000 }, points: [P(24, Math.round(PVa(18000 * 0.0045 / (1 - 1.0045 ** -48), 0.0045, 24)), "mois 24")], xlabel: "mois", ylabel: "solde" })),
  n2(S`Un fonds de 100000 dollars à $5\%$ composé annuellement verse des montants égaux à la fin de chaque année pendant $15$ ans. Trouve chaque versement.`, 100000 * 0.05 / (1 - 1.05 ** -15), "R = PV·i/[1 − (1 + i)⁻ⁿ]."),
  n2(S`Choix : 200 dollars par mois pendant $5$ ans, ou un seul versement de 13000 dollars dans $5$ ans, à $3.6\%$ composé mensuellement. Entre (PV des versements mensuels) − (PV du versement unique).`, PVa(200, 0.003, 60) - PVl(13000, 0.003, 60), "Compare en dollars d'aujourd'hui."),
  n2(S`Trouve la PV de 2500 dollars par semestre pendant $8$ ans à $7\%$ composé semestriellement.`, PVa(2500, 0.035, 16), "PV."),
  num(S`Quel est le premier taux entier (en pourcentage, composé annuellement) pour lequel la PV de 1000 dollars par an pendant $10$ ans passe sous 7000 dollars?`, firstN((r) => r > 0 && PVa(1000, r / 100, 10) < 7000), "Essaie des taux."),
];
