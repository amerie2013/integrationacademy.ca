// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/em8_5.mjs — modifier i18n/, pas ce fichier.
// 8.5 Annuities: Future Value — 20 easy + 20 medium
import { S, mc, ms, num, tf, fill, n2, FVa, SINK, FREQ, timelineSvg, fDoc, P, pays } from "./fk.mjs";
const tl = timelineSvg({ n: 3, unit: "années", flows: [...pays(3, "500"), { at: 3, label: "FV = ?" }] });
const easy = [[600, 0.05, 1, 3], [1000, 0.04, 1, 4], [200, 0.06, 12, 1], [300, 0.04, 4, 2], [250, 0.08, 2, 3], [100, 0.024, 12, 2]];
const med = [[175, 0.045, 12, 6], [900, 0.052, 4, 8], [2500, 0.06, 1, 15], [60, 0.036, 12, 10], [1400, 0.07, 2, 9]];

export const E = [
  ...easy.map(([R, r, m, t]) => n2(S`Trouve la valeur future de ${R} dollars déposés à la fin de chaque ${{ 1: "année", 2: "semestre", 4: "trimestre", 12: "mois" }[m]} pendant ${t} ans à $${+(r * 100).toFixed(2)}\%$ composé ${FREQ[m]}.`, FVa(R, r / m, m * t), "R[(1 + i)ⁿ − 1]/i.")),
  num(S`Total déposé : 50 dollars par mois pendant $3$ ans.`, 1800, "36 × 50."),
  num(S`Nombre de versements : trimestriels pendant $11$ ans.`, 44, "4 × 11."),
  mc("Dans une annuité de fin de période, les versements sont faits …", "à la fin de chaque période", ["au début", "une seule fois", "une période sur deux"], "Définition."),
  mc("Quel versement d'une annuité de fin de période rapporte le plus d'intérêt?", "le premier", ["le dernier", "celui du milieu", "tous également"], "La plus longue durée."),
  tf("Dans une annuité de fin de période, le dernier versement ne rapporte pas d'intérêt.", true, "Il est fait à la fin."),
  tf("La valeur future d'une annuité est égale au nombre de versements multiplié par le versement.", false, "Plus l'intérêt."),
  fill("Une série de versements égaux à intervalles égaux est une ____.", ["annuité", "annuity"], "Annuité."),
  mc("La droite du temps montre 500 dollars à la fin de chaque année pendant 3 ans à 4%. Quelle somme est la FV?", "500(1.04)² + 500(1.04) + 500", ["500(1.04)³ × 3", "1500(1.04)³", "500 + 500 + 500"], "Chacun croît pendant sa propre durée.", tl),
  n2("Évalue la FV pour la droite du temps.", FVa(500, 0.04, 3), "1560.80.", tl),
  num(S`Intérêt gagné quand les dépôts totalisent 6000 et que la FV est de 6750 dollars.`, 750, "FV − nR."),
  num(S`Trouve $i$ et entre-le : versements mensuels à $5.4\%$ composé mensuellement.`, 0.0045, "0.054/12.", null, 0.00001),
  n2(S`Évalue $\frac{1.05^{2}-1}{0.05}$.`, 2.05, "(1.1025 − 1)/0.05."),
  n2(S`Trouve la valeur future de 75 dollars à la fin de chaque mois pendant $1$ an à $6\%$ composé mensuellement.`, FVa(75, 0.005, 12), "n = 12."),
  num(S`Nombre de versements : dépôts semestriels pendant $8$ ans.`, 16, "2 × 8."),
];

export const M = [
  ...med.map(([R, r, m, t]) => n2(S`Trouve la valeur future de ${R} dollars à la fin de chaque ${{ 1: "année", 2: "semestre", 4: "trimestre", 12: "mois" }[m]} pendant ${t} ans à $${+(r * 100).toFixed(2)}\%$ composé ${FREQ[m]}.`, FVa(R, r / m, m * t), "Formule de FV.")),
  n2(S`Trouve l'intérêt gagné avec 175 dollars par mois pendant $6$ ans à $4.5\%$ composé mensuellement.`, FVa(175, 0.00375, 72) - 175 * 72, "FV − nR."),
  n2(S`Quel dépôt mensuel à $3\%$ composé mensuellement donne 12000 dollars en $4$ ans?`, SINK(12000, 0.0025, 48), "R = FV·i/[(1 + i)ⁿ − 1]."),
  n2(S`Quel dépôt trimestriel à $6\%$ composé trimestriellement donne 30000 dollars en $7$ ans?`, SINK(30000, 0.015, 28), "Fonds d'amortissement."),
  n2(S`Quel dépôt annuel à $5\%$ composé annuellement donne 50000 dollars en $10$ ans?`, SINK(50000, 0.05, 10), "Fonds d'amortissement."),
  mc("Le graphique montre le solde de 100 dollars par mois à 6% (violet) et les dépôts seuls (vert). Que représente l'écart?", "l'intérêt gagné", ["les dépôts", "le taux", "le capital"], "FV − nR.", fDoc([{ f: (t) => FVa(100, 0.005, 12 * t), color: "violet" }, { f: (t) => 1200 * t, color: "green" }], { view: { xmin: 0, xmax: 20, ymin: 0, ymax: 48000 }, step: { x: 2, y: 4000 } })),
  n2("Pour ce graphique, entre l'intérêt gagné après 20 ans.", FVa(100, 0.005, 240) - 24000, "FV − 24 000.", fDoc([{ f: (t) => FVa(100, 0.005, 12 * t) - 1200 * t, color: "violet" }], { view: { xmin: 0, xmax: 20, ymin: 0, ymax: 24000 }, step: { x: 2, y: 2000 }, xlabel: "t", ylabel: "intérêt" })),
  ms("Choisis toutes les façons d'augmenter la valeur future d'une annuité.", ["faire de plus gros versements", "épargner pendant plus d'années", "obtenir un taux plus élevé", "faire le dernier versement plus tôt"], [0, 1, 2], "Le moment du dernier versement est fixe dans une annuité de fin de période."),
  tf(S`Doubler le versement double la valeur future d'une annuité.`, true, "FV est proportionnelle à R."),
  tf(S`Doubler la durée double la valeur future d'une annuité.`, false, "Elle fait plus que doubler."),
  fill(S`Le versement pour un objectif d'épargne est $R=\frac{FV\cdot i}{(1+i)^n-\square}$. Le nombre manquant est ____.`, ["1"], "(1 + i)ⁿ − 1."),
  num(S`Combien de dépôts de fin d'année de 1000 dollars à $8\%$ composé annuellement faut-il pour atteindre 10000 dollars pour la première fois?`, (() => { let n = 0; while (FVa(1000, 0.08, n || 1e-9) < 10000 || n === 0) n++; return n; })(), "Essais."),
  n2(S`Trouve la FV de 40 dollars par semaine pendant $2$ ans à $5.2\%$ composé chaque semaine (52 semaines par an).`, FVa(40, 0.001, 104), "i = 0.001, n = 104."),
  n2(S`Épargner 400 dollars par mois pendant $3$ ans à $3.6\%$ composé mensuellement : trouve la FV.`, FVa(400, 0.003, 36), "n = 36."),
  n2(S`Une étudiante dépose 150 dollars à la fin de chaque mois pendant $4$ ans à $4.2\%$ composé mensuellement. Trouve la FV.`, FVa(150, 0.0035, 48), "n = 48."),
  n2(S`Quel dépôt mensuel à $4.8\%$ composé mensuellement donne 5000 dollars en $2$ ans?`, SINK(5000, 0.004, 24), "Fonds d'amortissement."),
];
