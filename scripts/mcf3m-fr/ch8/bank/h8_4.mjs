// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/h8_4.mjs — modifier i18n/, pas ce fichier.
// 8.4 Finding the Interest Rate and the Time — 20 hard questions
import { S, mc, ms, num, tf, n2, firstN, timelineSvg, fDoc, P } from "./fk.mjs";
const rate = (ratio, n, m) => (ratio ** (1 / n) - 1) * m * 100;

export const TOPIC = "8.4 Trouver le taux d'intérêt et le temps";
export const Q = [
  n2(S`8000 dollars sont devenus 11500 dollars en $6$ ans, composé semestriellement. Trouve le taux annuel (en pourcentage).`, rate(11500 / 8000, 12, 2), "n = 12.", timelineSvg({ n: 12, unit: "semestres", flows: [{ at: 0, label: "8000", up: false }, { at: 12, label: "11 500" }] })),
  n2(S`Pour ce placement, trouve le taux effectif annuel (en pourcentage).`, ((11500 / 8000) ** (1 / 6) - 1) * 100, "(A/P)^(1/6) − 1."),
  num(S`Combien de mois entiers faut-il pour que 4500 dollars atteignent 6000 dollars à $5.4\%$ composé mensuellement?`, firstN((n) => 4500 * 1.0045 ** n >= 6000), "Essais."),
  num(S`Combien d'années entières faut-il pour quadrupler l'argent à $6\%$ composé annuellement?`, firstN((n) => 1.06 ** n >= 4), "1.06ⁿ ≥ 4."),
  n2(S`Quel taux annuel composé mensuellement transforme 2500 dollars en 4000 dollars en $8$ ans (en pourcentage)?`, rate(1.6, 96, 12), "n = 96."),
  mc("Quel taux double l'argent le plus vite?", "7.9% composé semestriellement", ["7.5% composé mensuellement", "7.8% composé trimestriellement", "8% composé annuellement"], "Taux effectifs : 7.76%, 8.03%, 8.06%, 8.00%.", fDoc([], { view: { xmin: 0, xmax: 5, ymin: 7.7, ymax: 8.1 }, step: { x: 1, y: 0.05 }, xlabel: "offre", ylabel: "% effectif", points: [P(1, 8, "8% annuel"), P(2, +(((1 + 0.075 / 12) ** 12 - 1) * 100).toFixed(2), "7.5% mensuel"), P(3, +(((1 + 0.078 / 4) ** 4 - 1) * 100).toFixed(2), "7.8% trimestriel"), P(4, +(((1 + 0.079 / 2) ** 2 - 1) * 100).toFixed(2), "7.9% sem.")] })),
  n2(S`Trouve le taux effectif annuel (en pourcentage) de $7.8\%$ composé trimestriellement.`, ((1 + 0.078 / 4) ** 4 - 1) * 100, "(1.0195)⁴ − 1."),
  num(S`Règle de 72 : combien de doublements y a-t-il en $36$ ans à $6\%$, et donc quel est le facteur de croissance? Entre le facteur.`, 8, "72/6 = 12 ans par doublement : 3 doublements."),
  num(S`Pour 1000 dollars à $6\%$ composé annuellement, entre la valeur exacte après $36$ ans, au dollar près.`, Math.round(1000 * 1.06 ** 36), "Compare avec 8000."),
  ms("Choisis tous les énoncés VRAIS.", ["un taux plus élevé raccourcit le temps de doublement", "la règle de 72 est exacte pour n'importe quel taux", "n doit être un nombre entier de périodes", "r = m·i"], [0, 2, 3], "Seulement une estimation."),
  tf(S`Si l'argent double en $T$ ans, il quadruple en $2T$ ans au même taux composé.`, true, "2 × 2."),
  num("Le graphique montre 3000 dollars à 4.8% composé mensuellement et la cible de 4500 dollars. Entre le premier mois entier où la cible est atteinte.", firstN((n) => 3000 * 1.004 ** n >= 4500), "Essais.", fDoc([{ f: (t) => 3000 * 1.004 ** t, color: "violet" }], { view: { xmin: 0, xmax: 120, ymin: 2800, ymax: 5000 }, step: { x: 12, y: 200 }, lines: [{ m: 0, b: 4500, color: "green", dash: true }], xlabel: "mois" })),
  n2(S`Convertis ce nombre de mois en années (deux décimales).`, firstN((n) => 3000 * 1.004 ** n >= 4500) / 12, "÷ 12."),
  n2(S`Une dette est passée de 1200 dollars à 1500 dollars en $18$ mois avec une capitalisation mensuelle. Trouve le taux annuel (en pourcentage).`, rate(1.25, 18, 12), "n = 18."),
  num(S`À quel taux entier en pourcentage, composé annuellement, l'argent double-t-il pour la première fois en $5$ ans ou moins?`, firstN((r) => r > 0 && (1 + r / 100) ** 5 >= 2), "Essaie des taux."),
  n2(S`Deux dépôts : 2000 dollars à $4\%$ composé annuellement et 1800 dollars à $6\%$ composé annuellement. Entre la première année entière où le deuxième est plus grand.`, firstN((n) => 1800 * 1.06 ** n > 2000 * 1.04 ** n), "Compare.", fDoc([{ f: (t) => 2000 * 1.04 ** t, color: "green" }, { f: (t) => 1800 * 1.06 ** t, color: "violet" }], { view: { xmin: 0, xmax: 10, ymin: 1700, ymax: 3300 }, step: { x: 1, y: 200 } })),
  n2(S`Quel taux par trimestre (en pourcentage) fait croître l'argent de $10\%$ en un an?`, (1.1 ** 0.25 - 1) * 100, "1.1^(1/4) − 1."),
  num(S`Combien d'années entières faut-il pour que 500 dollars à $3\%$ composé annuellement rapportent au moins 200 dollars d'intérêt?`, firstN((n) => 500 * 1.03 ** n - 500 >= 200), "1.03ⁿ ≥ 1.4."),
  n2(S`Un compte rapporte $2.4\%$ composé mensuellement. Quel est le rapport de croissance après $5$ ans?`, 1.002 ** 60, "1.002⁶⁰."),
  num(S`Combien de semestres entiers faut-il pour que 10000 dollars atteignent 12000 dollars à $3.2\%$ composé semestriellement?`, firstN((n) => 1.016 ** n >= 1.2), "1.016ⁿ ≥ 1.2."),
];
