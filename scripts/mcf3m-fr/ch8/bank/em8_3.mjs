// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/em8_3.mjs — modifier i18n/, pas ce fichier.
// 8.3 Present Value — 20 easy + 20 medium
import { S, mc, ms, num, tf, fill, n2, PVl, FREQ, timelineSvg, fDoc, P } from "./fk.mjs";
const pv = (a, r, m, t) => PVl(a, r / m, m * t);
const tl = timelineSvg({ n: 5, unit: "années", flows: [{ at: 0, label: "PV = ?", up: false }, { at: 5, label: "4000" }] });

const easy = [[1100, 0.1, 1, 1], [5000, 0.05, 1, 2], [3000, 0.04, 2, 2], [2000, 0.06, 4, 1], [8000, 0.03, 1, 5], [1200, 0.12, 12, 1], [6000, 0.05, 2, 3]];
const med = [[25000, 0.045, 12, 6], [9500, 0.034, 4, 8], [40000, 0.052, 2, 10], [3800, 0.072, 12, 3], [15000, 0.028, 1, 12]];

export const E = [
  ...easy.map(([a, r, m, t]) => n2(S`Trouve la valeur actuelle de ${a} dollars payables dans ${t} an${t > 1 ? "s" : ""} à $${+(r * 100).toFixed(2)}\%$ composé ${FREQ[m]}.`, pv(a, r, m, t), "A(1 + i)⁻ⁿ.")),
  mc("La formule de la valeur actuelle est …", "PV = A(1 + i)⁻ⁿ", ["PV = A(1 + i)ⁿ", "PV = A − Prt", "PV = A/i"], "Exposant négatif."),
  mc("Pour un taux positif, la valeur actuelle est …", "inférieure au montant futur", ["supérieure à celui-ci", "égale au montant futur", "zéro"], "Actualisation."),
  tf("Une plus longue attente avant le paiement donne une valeur actuelle plus petite.", true, "Plus d'actualisation."),
  tf("Un taux d'intérêt plus élevé donne une valeur actuelle plus grande.", false, "Plus petite."),
  fill("Ramener de l'argent en arrière dans le temps en divisant par (1 + i)ⁿ s'appelle l'____.", ["actualisation", "discounting"], "Actualisation."),
  mc("La droite du temps montre un objectif de 4000 dollars dans 5 ans à 4% composé annuellement. Quelle expression donne PV?", "4000(1.04)⁻⁵", ["4000(1.04)⁵", "4000(0.04)⁵", "4000 − 5(0.04)"], "Actualise sur 5 ans.", tl),
  n2("Évalue la PV pour la droite du temps montrée.", PVl(4000, 0.04, 5), "Calculatrice.", tl),
  num(S`Trouve $n$ pour une valeur actuelle d'un montant payable dans $3$ ans avec capitalisation mensuelle.`, 36, "12 × 3."),
  n2(S`Qu'est-ce qui vaut le plus aujourd'hui à $10\%$ composé annuellement : 900 dollars maintenant ou 1000 dollars dans $1$ an? Entre la PV des 1000.`, PVl(1000, 0.1, 1), "909.09 > 900."),
  num(S`Si $PV=A(1.05)^{-2}$ et $A=11025$, trouve $PV$.`, 10000, "11025/1.1025."),
  num(S`Trouve l'intérêt gagné si 4500 dollars deviennent 5000 dollars.`, 500, "A − PV."),
  num(S`Combien de semestres y a-t-il en $7$ ans?`, 14, "2 × 7."),
  num(S`Évalue $1000(1.1)^{-2}$ au cent près.`, 826.45, "1000/1.21.", null, 0.011),
];

export const M = [
  ...med.map(([a, r, m, t]) => n2(S`Trouve la valeur actuelle de ${a} dollars payables dans ${t} ans à $${+(r * 100).toFixed(2)}\%$ composé ${FREQ[m]}.`, pv(a, r, m, t), "A(1 + i)⁻ⁿ.")),
  n2(S`Combien d'intérêt gagne-t-on si on place la valeur actuelle de 25000 dollars payables dans $6$ ans à $4.5\%$ composé mensuellement?`, 25000 - pv(25000, 0.045, 12, 6), "A − PV."),
  n2(S`Trouve le montant unique qui, maintenant, couvre 2000 dollars dans $1$ an et 2000 dollars dans $2$ ans à $6\%$ composé annuellement.`, PVl(2000, 0.06, 1) + PVl(2000, 0.06, 2), "Additionne les PV."),
  n2(S`Option A : 5000 dollars maintenant. Option B : 5800 dollars dans $3$ ans. À $4\%$ composé trimestriellement, entre la PV de B.`, pv(5800, 0.04, 4, 3), "5800(1.01)⁻¹²."),
  mc("Pour la question précédente, quelle option est la meilleure?", pv(5800, 0.04, 4, 3) > 5000 ? "B" : "A", [pv(5800, 0.04, 4, 3) > 5000 ? "A" : "B", "ils sont à la même distance", "on ne peut pas le savoir"], "Compare les PV."),
  mc("Le graphique montre la PV de 10 000 dollars en fonction du temps à deux taux. Quelle courbe correspond au taux le plus élevé?", "la courbe du bas (violette)", ["la courbe du haut (verte)", "les deux sont identiques", "ni l'une ni l'autre"], "Taux plus élevé, PV plus petite.", fDoc([{ f: (t) => 10000 * 1.03 ** -t, color: "green" }, { f: (t) => 10000 * 1.07 ** -t, color: "violet" }], { view: { xmin: 0, xmax: 20, ymin: 0, ymax: 10500 }, step: { x: 2, y: 1000 }, ylabel: "PV" })),
  n2("Pour ces courbes (3% et 7% composé annuellement), entre la différence de PV à t = 10.", PVl(10000, 0.03, 10) - PVl(10000, 0.07, 10), "7440.94 − 5083.49.", fDoc([{ f: (t) => 10000 * 1.03 ** -t, color: "green" }, { f: (t) => 10000 * 1.07 ** -t, color: "violet" }], { view: { xmin: 0, xmax: 20, ymin: 0, ymax: 10500 }, step: { x: 2, y: 1000 }, points: [P(10, 7440.94, "3%"), P(10, 5083.49, "7%", "violet")], ylabel: "PV" })),
  ms("Choisis toutes les expressions égales à la PV de 1000 dollars payables dans 2 ans à 5% composé annuellement.", ["1000(1.05)⁻²", "1000 ÷ 1.1025", "1000(0.95)²", "1000/1.05²"], [0, 1, 3], "0.95² n'est pas la même chose."),
  tf(S`La valeur actuelle d'une dette payable plus tard est ce qu'on paierait pour la régler maintenant.`, true, "Valeur équivalente aujourd'hui."),
  fill(S`$PV=\frac{A}{(1+i)^{\square}}$. La lettre manquante est ____.`, ["n"], "Périodes."),
  n2(S`Une dette de 7500 dollars est payable dans $30$ mois à $6\%$ composé mensuellement. Quel montant la règle aujourd'hui?`, pv(7500, 0.06, 12, 2.5), "n = 30."),
  n2(S`Trouve la PV de 100000 dollars payables dans $25$ ans à $5\%$ composé annuellement.`, PVl(100000, 0.05, 25), "Calculatrice."),
  n2(S`Trouve la PV de 3000 dollars payables dans $9$ mois à $8\%$ composé mensuellement.`, pv(3000, 0.08, 12, 0.75), "n = 9."),
  n2(S`Un parent veut 20000 dollars pour son enfant dans $15$ ans à $4\%$ composé semestriellement. Quel est le dépôt à faire maintenant?`, pv(20000, 0.04, 2, 15), "n = 30."),
  num(S`Si la PV d'un montant est de 5000 dollars et l'intérêt gagné, de 1200 dollars, quel est le montant?`, 6200, "PV + I."),
  n2(S`Trouve la valeur actuelle de 4400 dollars payables dans $2$ ans à $5.2\%$ composé trimestriellement.`, pv(4400, 0.052, 4, 2), "n = 8."),
];
