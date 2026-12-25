// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/em8_7.mjs — modifier i18n/, pas ce fichier.
// 8.7 Savings Plans and Loans — 20 easy + 20 medium
import { S, mc, ms, num, tf, fill, n2, PMT, FVa, A, SINK, FREQ, timelineSvg, fDoc, P, pays } from "./fk.mjs";
const bal = (PV, i, R, k) => PV * (1 + i) ** k - FVa(R, i, k);
const easyP = [[5000, 0.06, 12, 1], [3000, 0.12, 12, 1], [10000, 0.05, 1, 3], [8000, 0.08, 4, 2], [2400, 0.048, 12, 2]];
const medP = [[16500, 0.057, 12, 5], [42000, 0.039, 12, 6], [9000, 0.06, 4, 3], [275000, 0.051, 12, 25], [12500, 0.084, 12, 4]];
const g = fDoc([{ f: (t) => bal(12000, 0.005, PMT(12000, 0.005, 36), t), color: "violet" }], { view: { xmin: 0, xmax: 37, ymin: 0, ymax: 13000 }, step: { x: 6, y: 1000 }, xlabel: "mois", ylabel: "solde" });

export const E = [
  ...easyP.map(([pv, r, m, t]) => n2(S`Trouve le paiement par ${{ 1: "année", 4: "trimestre", 12: "mois" }[m]} d'un prêt de ${pv} dollars à $${+(r * 100).toFixed(2)}\%$ composé ${FREQ[m]} sur ${t} an${t > 1 ? "s" : ""}.`, PMT(pv, r / m, m * t), "R = PV·i/[1 − (1 + i)⁻ⁿ].")),
  num(S`Intérêt du premier mois sur un prêt de 6000 dollars à $6\%$ composé mensuellement.`, 30, "6000 × 0.005."),
  num(S`Intérêt du premier mois sur un prêt de 15000 dollars à $4.8\%$ composé mensuellement.`, 60, "15 000 × 0.004."),
  num(S`Un paiement de 400 dollars comprend 60 dollars d'intérêt. Combien va au capital?`, 340, "400 − 60."),
  num(S`Intérêt total d'un prêt de 7000 dollars remboursé en $24$ paiements de 315 dollars.`, 560, "7560 − 7000."),
  mc("Dans les premiers paiements d'un prêt, quelle est la plus grande part?", "intérêt", ["capital", "frais", "parts égales"], "Le solde est le plus élevé au début."),
  mc("Une durée de prêt plus longue au même taux signifie …", "des paiements plus petits, plus d'intérêt au total", ["des paiements plus grands, moins d'intérêt", "des paiements plus petits, moins d'intérêt", "aucun changement"], "Compromis."),
  tf("L'intérêt de chaque mois est calculé sur le solde actuel.", true, "Solde × i."),
  tf("Payer davantage chaque mois prolonge le prêt.", false, "Plus courte."),
  fill("Un tableau qui montre l'intérêt, le capital et le solde de chaque paiement est un tableau d'____.", ["amortissement", "amortization", "amortissements", "amortisation"], "Amortissement."),
  mc("Le graphique montre le solde d'un prêt sur 36 mois. Pourquoi est-il courbe?", "on rembourse plus de capital dans les derniers paiements", ["le taux change", "les paiements augmentent", "l'intérêt est fixe"], "L'intérêt diminue.", g),
  num("Pour le prêt du graphique (12 000 dollars à 6% composé mensuellement, 36 mois), entre le solde au mois 36.", 0, "Entièrement remboursé.", g),
  n2(S`Valeur de 1500 dollars maintenant plus 50 dollars par mois pendant $2$ ans à $6\%$ composé mensuellement.`, A(1500, 0.005, 24) + FVa(50, 0.005, 24), "Somme forfaitaire + annuité."),
  num(S`Un prêt de 2000 dollars a un solde de 1500 dollars après quelques paiements. Combien de capital a-t-on remboursé?`, 500, "2000 − 1500."),
  num(S`Combien de paiements mensuels y a-t-il dans une hypothèque de $25$ ans?`, 300, "12 × 25."),
  num(S`Part d'intérêt d'un paiement quand le solde est de 9000 dollars et $i=0.004$.`, 36, "9000 × 0.004."),
];

export const M = [
  ...medP.map(([pv, r, m, t]) => n2(S`Trouve le paiement par ${{ 4: "trimestre", 12: "mois" }[m]} d'un prêt de ${pv} dollars à $${+(r * 100).toFixed(2)}\%$ composé ${FREQ[m]} sur ${t} ans.`, PMT(pv, r / m, m * t), "Formule du paiement.")),
  n2(S`Intérêt total du prêt de 16500 dollars à $5.7\%$ composé mensuellement sur $5$ ans.`, 60 * PMT(16500, 0.00475, 60) - 16500, "nR − PV."),
  n2(S`Pour un prêt de 20000 dollars à $6\%$ composé mensuellement sur $4$ ans, trouve le solde après le premier paiement.`, bal(20000, 0.005, PMT(20000, 0.005, 48), 1), "20 000(1.005) − R."),
  n2(S`Pour le même prêt, trouve le capital remboursé par le premier paiement.`, PMT(20000, 0.005, 48) - 100, "R − 100."),
  n2(S`Combien d'intérêt paie-t-on de moins sur un prêt de 25000 dollars à $6\%$ composé mensuellement sur $3$ ans au lieu de $6$ ans?`, (72 * PMT(25000, 0.005, 72) - 25000) - (36 * PMT(25000, 0.005, 36) - 25000), "Différence."),
  n2(S`Tu as 4000 dollars et tu veux 20000 dollars dans $5$ ans à $4.2\%$ composé mensuellement. Quel dépôt mensuel te faut-il?`, SINK(20000 - A(4000, 0.0035, 60), 0.0035, 60), "Fais d'abord croître les 4000."),
  mc("Le graphique compare les soldes d'un même prêt pour des durées de 3 ans (vert) et de 6 ans (violet). Lequel coûte le plus d'intérêt?", "le prêt de 6 ans", ["le prêt de 3 ans", "le même", "on ne peut pas le savoir"], "Le solde reste élevé plus longtemps.", fDoc([{ f: (t) => bal(25000, 0.005, PMT(25000, 0.005, 36), t), color: "green" }, { f: (t) => bal(25000, 0.005, PMT(25000, 0.005, 72), t), color: "violet" }], { view: { xmin: 0, xmax: 73, ymin: 0, ymax: 26000 }, step: { x: 6, y: 2500 }, xlabel: "mois" })),
  num("Pour ces prêts, entre le paiement mensuel sur 6 ans (deux décimales).", Math.round(PMT(25000, 0.005, 72) * 100) / 100, "R.", fDoc([{ f: (t) => bal(25000, 0.005, PMT(25000, 0.005, 72), t), color: "violet" }], { view: { xmin: 0, xmax: 73, ymin: 0, ymax: 26000 }, step: { x: 6, y: 2500 }, xlabel: "mois" }), 0.011),
  ms("Choisis toutes les façons de réduire l'intérêt total d'un prêt.", ["une durée plus courte", "un taux plus bas", "des paiements supplémentaires", "une durée plus longue"], [0, 1, 2], "Une durée plus longue ajoute de l'intérêt."),
  tf(S`Dans un prêt, la part d'intérêt de chaque paiement diminue avec le temps.`, true, "Le solde diminue."),
  fill(S`L'intérêt total d'un prêt est égal à $nR-\square$. Entre les deux lettres.`, ["PV"], "Somme empruntée."),
  n2(S`2500 dollars maintenant plus 200 dollars par trimestre pendant $5$ ans à $5\%$ composé trimestriellement. Quelle est la valeur finale?`, A(2500, 0.0125, 20) + FVa(200, 0.0125, 20), "Somme forfaitaire + annuité."),
  n2(S`Un prêt automobile de 30000 dollars à $3.9\%$ composé mensuellement sur $5$ ans : quel est le total payé?`, 60 * PMT(30000, 0.00325, 60), "60R."),
  n2(S`Le même prêt automobile sur $7$ ans : combien d'intérêt de plus que sur $5$ ans?`, (84 * PMT(30000, 0.00325, 84)) - (60 * PMT(30000, 0.00325, 60)), "Différence."),
  n2(S`Trouve la part d'intérêt du deuxième paiement d'un prêt de 10000 dollars à $6\%$ composé mensuellement sur $2$ ans.`, bal(10000, 0.005, PMT(10000, 0.005, 24), 1) * 0.005, "Solde après 1 × i."),
  n2(S`Trouve le paiement par mois d'un prêt de 6800 dollars à $10.8\%$ composé mensuellement sur $2$ ans.`, PMT(6800, 0.009, 24), "n = 24."),
];
