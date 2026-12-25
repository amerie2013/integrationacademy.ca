// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/em8_2.mjs — modifier i18n/, pas ce fichier.
// 8.2 Compound Interest: Future Value — 20 easy + 20 medium
import { S, mc, ms, num, tf, fill, n2, A, FREQ, timelineSvg, fDoc, P } from "./fk.mjs";
const fv = (p, r, m, t) => A(p, r / m, m * t);
const tl = timelineSvg({ n: 12, unit: "trimestres", flows: [{ at: 0, label: "2500", up: false }, { at: 12, label: "A = ?" }] });

const easyFV = [[1000, 0.06, 2, 3], [2000, 0.04, 4, 2], [1500, 0.03, 12, 2], [3000, 0.08, 4, 1], [800, 0.05, 2, 4], [4000, 0.024, 12, 3]];
const medFV = [[6500, 0.042, 12, 7], [9000, 0.0375, 4, 6], [1250, 0.055, 2, 11], [20000, 0.031, 12, 4], [7300, 0.068, 4, 9]];

export const E = [
  ...easyFV.map(([p, r, m, t]) => n2(S`Trouve la valeur future de ${p} dollars à $${+(r * 100).toFixed(2)}\%$ composé ${FREQ[m]} pendant ${t} ans.`, fv(p, r, m, t), `i = r/${m}, n = ${m}t.`)),
  num(S`Trouve $i$ pour $8\%$ composé trimestriellement.`, 0.02, "0.08/4.", null, 0.00001),
  num(S`Trouve $i$ pour $6\%$ composé semestriellement.`, 0.03, "0.06/2.", null, 0.00001),
  num(S`Trouve $n$ pour une capitalisation mensuelle sur $4$ ans.`, 48, "12 × 4."),
  num(S`Trouve $n$ pour une capitalisation trimestrielle sur $9$ ans.`, 36, "4 × 9."),
  num(S`Combien de périodes de capitalisation par an « semestriellement » signifie-t-il?`, 2, "Deux fois par an."),
  mc("Au même taux annuel, quelle capitalisation donne le plus d'intérêt?", "mensuellement", ["annuellement", "semestriellement", "trimestriellement"], "La plus fréquente."),
  mc("Le taux par période de capitalisation est …", "r divisé par m", ["r fois m", "r plus m", "r"], "i = r/m."),
  tf("L'intérêt gagné est égal à A − P.", true, "Définition."),
  tf("6% composé mensuellement signifie qu'on ajoute 6% chaque mois.", false, "0.5% chaque mois."),
  fill("Le montant qu'atteint un placement s'appelle sa ____ future.", ["valeur", "value"], "Valeur future."),
  mc("La droite du temps montre 2500 dollars à 4% composé trimestriellement. Que vaut n?", "12", ["3", "4", "16"], "12 trimestres.", tl),
  n2("Pour la droite du temps montrée (2500 dollars, 4% composé trimestriellement, 3 ans), trouve A.", fv(2500, 0.04, 4, 3), "2500(1.01)¹².", tl),
  num(S`Trouve $n$ pour une capitalisation quotidienne sur $2$ ans (365 jours par an).`, 730, "365 × 2."),
  num(S`Trouve $i$ pour $9\%$ composé mensuellement.`, 0.0075, "0.09/12.", null, 0.00001),
];

export const M = [
  ...medFV.map(([p, r, m, t]) => n2(S`Trouve la valeur future de ${p} dollars à $${+(r * 100).toFixed(2)}\%$ composé ${FREQ[m]} pendant ${t} ans.`, fv(p, r, m, t), "A = P(1 + i)ⁿ.")),
  n2(S`Trouve l'intérêt gagné sur 4800 dollars à $3.6\%$ composé mensuellement pendant $5$ ans.`, fv(4800, 0.036, 12, 5) - 4800, "A − P."),
  n2(S`Trouve l'intérêt gagné sur 15000 dollars à $5.5\%$ composé semestriellement pendant $3$ ans.`, fv(15000, 0.055, 2, 3) - 15000, "A − P."),
  n2(S`Trouve le taux effectif annuel (en pourcentage) de $7\%$ composé trimestriellement.`, ((1 + 0.07 / 4) ** 4 - 1) * 100, "(1.0175)⁴ − 1."),
  n2(S`Trouve le taux effectif annuel (en pourcentage) de $5.4\%$ composé mensuellement.`, ((1.0045) ** 12 - 1) * 100, "1.0045¹² − 1."),
  n2(S`Combien 10000 dollars rapportent-ils de plus en $6$ ans à $4\%$ composé mensuellement qu'avec une capitalisation annuelle?`, fv(10000, 0.04, 12, 6) - fv(10000, 0.04, 1, 6), "Différence."),
  n2(S`Trouve la valeur future de 2000 dollars à $4\%$ composé semestriellement pendant $18$ mois.`, fv(2000, 0.04, 2, 1.5), "n = 3."),
  mc("Le graphique compare 5000 dollars à 6% composé annuellement (vert) et mensuellement (violet). Lequel est vrai?", "le mensuel finit un peu plus haut", ["l'annuel finit plus haut", "ils sont identiques", "le mensuel est beaucoup plus bas"], "Capitalisation plus fréquente.", fDoc([{ f: (t) => 5000 * 1.06 ** t, color: "green" }, { f: (t) => 5000 * 1.005 ** (12 * t), color: "violet" }], { view: { xmin: 0, xmax: 20, ymin: 4500, ymax: 17500 }, step: { x: 2, y: 1500 } })),
  n2("À l'aide de ces modèles, entre le montant mensuel moins le montant annuel à t = 20.", 5000 * 1.005 ** 240 - 5000 * 1.06 ** 20, "Différence.", fDoc([{ f: (t) => 5000 * 1.005 ** (12 * t) - 5000 * 1.06 ** t, color: "violet" }], { view: { xmin: 0, xmax: 20, ymin: 0, ymax: 500 }, step: { x: 2, y: 50 }, xlabel: "t", ylabel: "différence" })),
  ms("Choisis toutes les paires (i, n) correctes pour 9 ans.", ["7.2% mensuel : i = 0.006, n = 108", "5% trimestriel : i = 0.0125, n = 36", "4% semestriel : i = 0.04, n = 18", "3% annuel : i = 0.03, n = 9"], [0, 1, 3], "Semestriel : i = 0.02."),
  tf(S`Doubler le nombre de périodes de capitalisation par an double l'intérêt gagné.`, false, "Seulement une petite augmentation."),
  fill(S`Le taux effectif annuel est $(1+i)^{\square}-1$. La lettre manquante est ____.`, ["m"], "Périodes par an."),
  n2(S`Un CPG : 8000 dollars à $2.8\%$ composé semestriellement pendant $4$ ans. Trouve sa valeur.`, fv(8000, 0.028, 2, 4), "i = 0.014, n = 8."),
  n2(S`Trouve la valeur future de 650 dollars à $9\%$ composé mensuellement pendant $10$ ans.`, fv(650, 0.09, 12, 10), "i = 0.0075, n = 120."),
  n2(S`Trouve la valeur future de 3300 dollars à $4.6\%$ composé trimestriellement pendant $5$ ans.`, fv(3300, 0.046, 4, 5), "i = 0.0115, n = 20."),
  n2(S`Trouve l'intérêt gagné sur 900 dollars à $7.8\%$ composé mensuellement pendant $2$ ans.`, fv(900, 0.078, 12, 2) - 900, "A − P."),
];
