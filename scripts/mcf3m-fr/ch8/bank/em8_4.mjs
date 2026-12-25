// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/em8_4.mjs — modifier i18n/, pas ce fichier.
// 8.4 Finding the Interest Rate and the Time — 20 easy + 20 medium
import { S, mc, ms, num, tf, fill, n2, FREQ, firstN, timelineSvg, fDoc, P } from "./fk.mjs";
const rate = (ratio, n, m) => (ratio ** (1 / n) - 1) * m * 100;
const tl = timelineSvg({ n: 4, unit: "années", flows: [{ at: 0, label: "5000", up: false }, { at: 4, label: "6077.53" }] });

const easyR = [[1000, 1102.5, 2], [2000, 2662, 3], [500, 583.2, 2], [4000, 4840, 2]];
const easyT = [[0.1, 1.6], [0.05, 1.2], [0.08, 1.5], [0.06, 1.4]];
const medR = [[3000, 3900, 12, 5], [7000, 9100, 4, 6], [1500, 2000, 2, 7], [12000, 15000, 12, 4]];
const medT = [[0.004, 1.25, "mois"], [0.0125, 1.5, "trimestres"], [0.03, 1.8, "semestres"], [0.0035, 1.1, "mois"]];

export const E = [
  ...easyR.map(([p, a, n]) => n2(S`${p} dollars sont devenus ${a} dollars en ${n} ans, composé annuellement. Trouve le taux (en pourcentage).`, rate(a / p, n, 1), "(A/P)^(1/n) − 1.")),
  ...easyT.map(([i, k]) => num(S`À $${+(i * 100).toFixed(2)}\%$ composé annuellement, combien d'années entières faut-il pour que l'argent atteigne au moins ${k} fois sa valeur pour la première fois?`, firstN((n) => (1 + i) ** n >= k), "Essaie des années entières.")),
  num(S`Utilise la règle de 72 pour estimer le temps de doublement à $9\%$.`, 8, "72/9."),
  num(S`Utilise la règle de 72 pour estimer le temps de doublement à $4\%$.`, 18, "72/4."),
  num(S`Un taux par mois est de $0.5\%$. Quel est le taux annuel (en pourcentage)?`, 6, "12 × 0.5."),
  num(S`Un taux par trimestre est de $1.2\%$. Quel est le taux annuel (en pourcentage)?`, 4.8, "4 × 1.2.", null, 0.001),
  mc("Pour trouver le taux, après avoir calculé (A/P)^(1/n), il faut …", "soustraire 1", ["ajouter 1", "multiplier par n", "diviser par A"], "1 + i."),
  mc("On trouve le nombre de périodes n en …", "des essais systématiques ou un graphique", ["prenant une racine", "divisant r par m", "soustrayant P"], "n est dans l'exposant."),
  tf("On doit arrondir le temps à la hausse, à la période de capitalisation entière suivante.", true, "L'intérêt arrive à la fin de la période."),
  tf("La règle de 72 donne des temps de doublement exacts.", false, "Une estimation."),
  fill("Pour convertir des trimestres en années, divise par ____.", ["4"], "4 trimestres par an."),
  mc("La droite du temps montre 5000 qui devient 6077.53 en 4 ans, composé annuellement. Quel est le taux?", "5%", ["4%", "6%", "21.6%"], "1.2155^(1/4) − 1.", tl),
  n2("Pour la droite du temps, entre le rapport de croissance A/P.", 6077.53 / 5000, "6077.53/5000.", tl),
  num(S`Utilise la règle de 72 pour estimer le temps de doublement à $12\%$.`, 6, "72/12."),
];

export const M = [
  ...medR.map(([p, a, m, t]) => n2(S`${p} dollars sont devenus ${a} dollars en ${t} ans, composé ${FREQ[m]}. Trouve le taux annuel (en pourcentage).`, rate(a / p, m * t, m), `n = ${m * t}; r = ${m}i.`)),
  ...medT.map(([i, k, u]) => num(S`À un taux de $${+(i * 100).toFixed(3)}\%$ par ${u.slice(0, -1)}, quel nombre entier de périodes (${u}) faut-il pour que l'argent soit multiplié au moins par ${k} pour la première fois?`, firstN((n) => (1 + i) ** n >= k), "Essais.")),
  n2(S`Quel taux annuel composé annuellement double l'argent en exactement $9$ ans (en pourcentage)?`, rate(2, 9, 1), "2^(1/9) − 1."),
  n2(S`Quel taux annuel composé mensuellement double l'argent en exactement $10$ ans (en pourcentage)?`, rate(2, 120, 12), "12(2^(1/120) − 1)."),
  num(S`Combien de trimestres entiers faut-il pour que 2000 dollars atteignent 3000 dollars à $6\%$ composé trimestriellement?`, firstN((n) => 1.015 ** n >= 1.5), "1.015ⁿ ≥ 1.5."),
  num(S`Convertis $${firstN((n) => 1.015 ** n >= 1.5)}$ trimestres en années (forme décimale).`, firstN((n) => 1.015 ** n >= 1.5) / 4, "÷ 4.", null, 0.001),
  mc("Le graphique montre 1000 dollars à 7% composé annuellement et la droite A = 2000. En quelle année la droite est-elle dépassée pour la première fois?", "année 11", ["année 7", "année 10", "année 14"], "1.07¹⁰ ≈ 1.967.", fDoc([{ f: (t) => 1000 * 1.07 ** t, color: "violet" }], { view: { xmin: 0, xmax: 14, ymin: 900, ymax: 2700 }, step: { x: 1, y: 200 }, lines: [{ m: 0, b: 2000, color: "green", dash: true }] })),
  num("Pour ce graphique, entre l'estimation du temps de doublement selon la règle de 72 (deux décimales).", 10.29, "72/7.", fDoc([{ f: (t) => 1000 * 1.07 ** t, color: "violet" }], { view: { xmin: 0, xmax: 14, ymin: 900, ymax: 2700 }, step: { x: 1, y: 200 } }), 0.011),
  ms("Choisis toutes les étapes correctes pour trouver un taux annuel composé mensuellement.", ["diviser A par P", "prendre la racine d'indice n = 12t", "soustraire 1", "multiplier par 12", "diviser par t"], [0, 1, 2, 3], "Pas de division par t."),
  tf(S`Si $(1+i)^{20}=1.5$, alors $i=1.5^{0.05}-1$.`, true, "1/20 = 0.05."),
  fill(S`Si $1+i=1.004$ par mois, le taux annuel est de ____ pour cent.`, ["4.8"], "12 × 0.4."),
  n2(S`Un placement triple en $12$ ans, composé annuellement. Trouve le taux (en pourcentage).`, rate(3, 12, 1), "3^(1/12) − 1."),
  n2(S`900 dollars sont devenus 1000 dollars en $2$ ans, composé trimestriellement. Trouve le taux annuel (en pourcentage).`, rate(1000 / 900, 8, 4), "n = 8."),
  num(S`Combien d'années entières faut-il pour que 2500 dollars atteignent 4000 dollars à $5.5\%$ composé annuellement?`, firstN((n) => 1.055 ** n >= 1.6), "1.055ⁿ ≥ 1.6."),
];
