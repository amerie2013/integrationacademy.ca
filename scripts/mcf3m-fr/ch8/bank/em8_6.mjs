// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/em8_6.mjs — modifier i18n/, pas ce fichier.
// 8.6 Annuities: Present Value — 20 easy + 20 medium
import { S, mc, ms, num, tf, fill, n2, PVa, FREQ, timelineSvg, fDoc, P, pays } from "./fk.mjs";
const per = { 1: "année", 2: "semestre", 4: "trimestre", 12: "mois" };
const tl = timelineSvg({ n: 3, unit: "années", flows: [{ at: 0, label: "PV = ?", up: false }, ...pays(3, "800", true)] });
const easy = [[1000, 0.05, 1, 2], [400, 0.06, 1, 3], [150, 0.06, 12, 1], [500, 0.04, 4, 2], [700, 0.08, 2, 2], [250, 0.036, 12, 2]];
const med = [[325, 0.054, 12, 5], [1800, 0.048, 4, 7], [5000, 0.055, 1, 12], [95, 0.084, 12, 3], [2200, 0.062, 2, 10]];

export const E = [
  ...easy.map(([R, r, m, t]) => n2(S`Trouve la valeur actuelle de ${R} dollars à la fin de chaque ${per[m]} pendant ${t} ans à $${+(r * 100).toFixed(2)}\%$ composé ${FREQ[m]}.`, PVa(R, r / m, m * t), "R[1 − (1 + i)⁻ⁿ]/i.")),
  num(S`Un prêt est remboursé en $48$ paiements de 300 dollars. Quel est le total payé?`, 14400, "48 × 300."),
  num(S`Un prêt de 10000 dollars est remboursé en $36$ paiements de 310 dollars. Quel est l'intérêt total?`, 1160, "11 160 − 10 000."),
  mc("La valeur actuelle d'une annuité est …", "le montant unique aujourd'hui qui équivaut à tous les versements", ["le total des versements", "le dernier versement", "l'intérêt seulement"], "Définition."),
  mc("Le montant que tu peux emprunter est la … de tes paiements.", "valeur actuelle", ["valeur future", "total", "moyenne"], "Prêt = PV."),
  tf("La PV d'une annuité est inférieure à la somme de ses versements (taux positif).", true, "Actualisation."),
  tf("Une durée de prêt plus longue avec le même paiement permet d'emprunter moins.", false, "Plus."),
  fill("L'argent qu'on retire régulièrement d'un fonds est un ____.", ["retrait", "withdrawal"], "Retrait."),
  mc("La droite du temps montre 3 versements de 800 à 5% composé annuellement. Quelle somme est la PV?", "800(1.05)⁻¹ + 800(1.05)⁻² + 800(1.05)⁻³", ["2400(1.05)⁻³", "800(1.05)³", "2400"], "Actualise chacun.", tl),
  n2("Évalue la PV pour la droite du temps.", PVa(800, 0.05, 3), "Calculatrice.", tl),
  n2(S`Évalue $\frac{1-1.05^{-2}}{0.05}$.`, (1 - 1.05 ** -2) / 0.05, "≈ 1.8594."),
  num(S`Nombre de versements : mensuels pendant $6$ ans.`, 72, "12 × 6."),
  n2(S`Trouve la PV de 1200 dollars à la fin de chaque année pendant $2$ ans à $10\%$ composé annuellement.`, PVa(1200, 0.1, 2), "1090.91 + 991.74."),
  num(S`Intérêt payé sur un prêt de 5000 dollars remboursé en $12$ paiements de 440 dollars.`, 280, "5280 − 5000."),
  n2(S`Trouve la PV de 2000 dollars à la fin de chaque année pendant $3$ ans à $3\%$ composé annuellement.`, PVa(2000, 0.03, 3), "PV."),
];

export const M = [
  ...med.map(([R, r, m, t]) => n2(S`Trouve la valeur actuelle de ${R} dollars à la fin de chaque ${per[m]} pendant ${t} ans à $${+(r * 100).toFixed(2)}\%$ composé ${FREQ[m]}.`, PVa(R, r / m, m * t), "Formule de PV.")),
  n2(S`Quel prêt peut-on rembourser avec 325 dollars par mois pendant $5$ ans à $5.4\%$ composé mensuellement? Entre l'intérêt payé.`, 325 * 60 - PVa(325, 0.0045, 60), "nR − PV."),
  n2(S`Un fonds doit verser 600 dollars à la fin de chaque mois pendant $2$ ans à $4.2\%$ composé mensuellement. Quel est le fonds nécessaire?`, PVa(600, 0.0035, 24), "PV."),
  n2(S`Option A : 30000 dollars maintenant. Option B : 4000 dollars par an pendant $9$ ans à $6\%$ composé annuellement. Entre la PV de B.`, PVa(4000, 0.06, 9), "PV."),
  mc("Si on compare 30 000 dollars maintenant à 4000 dollars par an pendant 9 ans à 6%, qu'est-ce qui vaut le plus?", PVa(4000, 0.06, 9) > 30000 ? "B" : "A", [PVa(4000, 0.06, 9) > 30000 ? "A" : "B", "égales", "on ne peut pas le savoir"], "Compare à 30 000."),
  mc("Le graphique montre le prêt que permettent 500 dollars par mois à 6% pour différentes durées. Que se passe-t-il pour les longues durées?", "le montant du prêt s'aplatit", ["il augmente sans limite", "elle diminue", "c'est une droite"], "S'approche de R/i.", fDoc([{ f: (t) => PVa(500, 0.005, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 40, ymin: 0, ymax: 100000 }, step: { x: 5, y: 10000 }, lines: [{ m: 0, b: 100000, color: "red", dash: true }], xlabel: "durée (années)", ylabel: "prêt" })),
  n2("Pour ce graphique, entre le prêt pour une durée de 20 ans.", PVa(500, 0.005, 240), "PV avec n = 240.", fDoc([{ f: (t) => PVa(500, 0.005, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 40, ymin: 0, ymax: 100000 }, step: { x: 5, y: 10000 }, points: [P(20, Math.round(PVa(500, 0.005, 240)), "t = 20")], xlabel: "durée (années)", ylabel: "prêt" })),
  ms("Choisis tous les énoncés VRAIS.", ["intérêt d'un prêt = nR − PV", "un taux plus élevé donne un prêt plus petit pour le même paiement", "PV d'une annuité = FV de l'annuité", "PV utilise l'exposant −n"], [0, 1, 3], "PV ≠ FV."),
  tf(S`Doubler le paiement double le prêt que tu peux te permettre.`, true, "PV est proportionnelle à R."),
  fill(S`$PV=R\cdot\frac{1-(1+i)^{\square}}{i}$. Entre l'exposant.`, ["-n", "−n"], "−n."),
  n2(S`Un téléviseur coûte 24 paiements mensuels de 60 dollars à $12\%$ composé mensuellement. Trouve l'équivalent comptant.`, PVa(60, 0.01, 24), "PV."),
  n2(S`Une bourse verse 1000 dollars à la fin de chaque semestre pendant $3$ ans à $3\%$ composé semestriellement. Quel est le fonds nécessaire?`, PVa(1000, 0.015, 6), "PV."),
  n2(S`Combien peut-on emprunter avec 450 dollars par trimestre pendant $4$ ans à $8\%$ composé trimestriellement?`, PVa(450, 0.02, 16), "PV."),
  n2(S`Trouve la PV de 50 dollars par semaine pendant $1$ an à $5.2\%$ composé chaque semaine (52 par an).`, PVa(50, 0.001, 52), "i = 0.001."),
  n2(S`Quel prêt peut-on rembourser avec 210 dollars par mois pendant $3$ ans à $7.2\%$ composé mensuellement?`, PVa(210, 0.006, 36), "PV."),
  n2(S`Un fonds verse 3000 dollars à la fin de chaque trimestre pendant $2$ ans à $4\%$ composé trimestriellement. Quel est le fonds nécessaire?`, PVa(3000, 0.01, 8), "PV."),
];
