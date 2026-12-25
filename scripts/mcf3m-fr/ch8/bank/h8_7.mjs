// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/h8_7.mjs — modifier i18n/, pas ce fichier.
// 8.7 Savings Plans and Loans — 20 hard questions
import { S, mc, ms, num, tf, n2, PMT, FVa, PVa, A, SINK, firstN, timelineSvg, fDoc, P } from "./fk.mjs";
const bal = (PV, i, R, k) => PV * (1 + i) ** k - FVa(R, i, k);
const months = (PV, i, R) => { let b = PV, m = 0; while (b > 1e-9) { b = b * (1 + i) - R; m++; } return m; };
const R1 = PMT(320000, 0.0042, 300);

export const TOPIC = "8.7 Plans d'épargne et prêts";
export const Q = [
  n2(S`Une hypothèque de 320000 dollars à $5.04\%$ composé mensuellement sur $25$ ans. Trouve le paiement mensuel.`, R1, "i = 0.0042, n = 300.", fDoc([{ f: (t) => bal(320000, 0.0042, R1, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 26, ymin: 0, ymax: 340000 }, step: { x: 5, y: 40000 }, xlabel: "années", ylabel: "solde" })),
  n2(S`Pour cette hypothèque, trouve l'intérêt total.`, 300 * R1 - 320000, "nR − PV."),
  n2(S`Pour cette hypothèque, trouve le solde après $5$ ans.`, bal(320000, 0.0042, R1, 60), "PV des paiements restants."),
  n2(S`Pour cette hypothèque, combien de capital rembourse-t-on pendant les $5$ premières années?`, 320000 - bal(320000, 0.0042, R1, 60), "320 000 − solde."),
  num(S`Un prêt de 15000 dollars à $6\%$ composé mensuellement est remboursé à raison de 500 dollars par mois. Combien de paiements faut-il (le dernier peut être plus petit)?`, months(15000, 0.005, 500), "Répète solde × 1.005 − 500."),
  n2(S`Même prêt, avec le paiement régulier sur $3$ ans : combien d'intérêt économise-t-on en payant plutôt 500 dollars par mois? (Approximation : compare les valeurs n·R, dernier paiement complet.)`, 36 * PMT(15000, 0.005, 36) - 500 * months(15000, 0.005, 500), "Comparaison approximative."),
  n2(S`Un couple a besoin de 60000 dollars pour une mise de fonds dans $5$ ans. Il a déjà 15000 dollars. À $4.8\%$ composé mensuellement, quel dépôt mensuel faut-il?`, SINK(60000 - A(15000, 0.004, 60), 0.004, 60), "Fais croître la somme forfaitaire, puis fonds d'amortissement.", timelineSvg({ n: 60, unit: "mois", flows: [{ at: 0, label: "15 000", up: false }, { at: 60, label: "60 000" }] })),
  mc("Quel choix économise le plus d'intérêt sur un prêt de 20 000 dollars à 6% composé mensuellement?", "une durée de 3 ans", ["une durée de 5 ans", "une durée de 7 ans", "une durée de 5 ans avec des demi-paiements"], "La durée la plus courte.", fDoc([{ f: (t) => 12 * t * PMT(20000, 0.005, 12 * t) - 20000, color: "violet" }], { view: { xmin: 1, xmax: 8, ymin: 0, ymax: 5500 }, step: { x: 1, y: 500 }, xlabel: "durée (années)", ylabel: "intérêt total" })),
  n2("Pour ce graphique, entre l'intérêt total pour la durée de 5 ans.", 60 * PMT(20000, 0.005, 60) - 20000, "nR − PV."),
  ms("Choisis tous les énoncés VRAIS au sujet de l'amortissement.", ["le paiement reste le même à chaque période", "la part d'intérêt diminue avec le temps", "la part de capital augmente avec le temps", "le solde diminue de montants égaux à chaque période"], [0, 1, 2], "Le solde diminue plus vite vers la fin."),
  tf(S`À la moitié de la durée d'un prêt, on doit encore plus de la moitié du capital.`, true, "La part d'intérêt est la plus grande dans les premiers paiements."),
  n2(S`Un prêt de 12000 dollars à $8.4\%$ composé mensuellement sur $3$ ans : trouve l'intérêt du mois $13$.`, bal(12000, 0.007, PMT(12000, 0.007, 36), 12) * 0.007, "Solde après 12 × i."),
  n2(S`Compare : louer une voiture à 389 dollars par mois pendant $4$ ans, ou emprunter 18000 dollars à $5.4\%$ composé mensuellement sur $4$ ans. Entre (paiement du prêt) − (paiement de location).`, PMT(18000, 0.0045, 48) - 389, "Paiement du prêt − 389."),
  n2(S`En épargnant 350 dollars par mois à $3.6\%$ composé mensuellement, combien a-t-on après $6$ ans?`, FVa(350, 0.003, 72), "FV."),
  num(S`En épargnant 350 dollars par mois à $3.6\%$ composé mensuellement, combien de mois faut-il pour atteindre 25000 dollars?`, firstN((n) => n > 0 && FVa(350, 0.003, n) >= 25000), "Essais."),
  n2(S`Un prêt étudiant de 28000 dollars à $6.6\%$ composé mensuellement est remboursé sur $10$ ans. Trouve le paiement.`, PMT(28000, 0.0055, 120), "n = 120."),
  n2(S`Si l'on paie plutôt 400 dollars par mois sur ce prêt étudiant, entre le nombre de paiements nécessaires.`, months(28000, 0.0055, 400), "Essais.", fDoc([{ f: (t) => Math.max(0, bal(28000, 0.0055, 400, t)), color: "violet" }, { f: (t) => Math.max(0, bal(28000, 0.0055, PMT(28000, 0.0055, 120), t)), color: "green" }], { view: { xmin: 0, xmax: 122, ymin: 0, ymax: 30000 }, step: { x: 12, y: 3000 }, xlabel: "mois" })),
  n2(S`Après un paiement de 525 dollars, le solde d'un prêt est de 17000 dollars à $6\%$ composé mensuellement. Combien a-t-on emprunté?`, (17000 + 525) / 1.005, "(B + R)/(1 + i)."),
  n2(S`Un plan : 3000 dollars maintenant et 250 dollars par mois pendant $8$ ans à $4.2\%$ composé mensuellement. Combien d'intérêt gagne-t-on au total?`, A(3000, 0.0035, 96) + FVa(250, 0.0035, 96) - 3000 - 24000, "FV − dépôts."),
  n2(S`Paiement mensuel d'un prêt de 40000 dollars à $9\%$ composé mensuellement sur $6$ ans.`, PMT(40000, 0.0075, 72), "n = 72."),
];
