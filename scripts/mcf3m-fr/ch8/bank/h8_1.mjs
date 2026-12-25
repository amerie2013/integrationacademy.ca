// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/h8_1.mjs — modifier i18n/, pas ce fichier.
// 8.1 Simple and Compound Interest — 20 hard questions
import { S, mc, ms, num, tf, n2, A, fDoc, P, firstN } from "./fk.mjs";
const g = (fns, view, step, points = []) => fDoc(fns, { view, step, points });

export const TOPIC = "8.1 Intérêt simple et intérêt composé";
export const Q = [
  num(S`L'offre A paie $6\%$ d'intérêt simple; l'offre B paie $5\%$ composé annuellement. Quelle est la première année entière où le montant de B est plus grand?`, firstN((n) => n > 0 && A(1, 0.05, n) > 1 + 0.06 * n), "Compare année par année.", g([{ f: (t) => 1 + 0.06 * t, color: "green" }, { f: (t) => 1.05 ** t, color: "violet" }], { xmin: 0, xmax: 14, ymin: 0.9, ymax: 2.1 }, { x: 1, y: 0.1 })),
  n2(S`2000 dollars à $4\%$ composé annuellement pendant $3$ ans, puis le total à $6\%$ d'intérêt simple pendant $2$ ans. Trouve le montant final.`, A(2000, 0.04, 3) * 1.12, "Composé, puis simple."),
  num(S`Combien d'années entières faut-il pour tripler à $10\%$ composé annuellement?`, firstN((n) => 1.1 ** n >= 3), "1.1ⁿ ≥ 3."),
  num(S`Combien d'années faut-il pour tripler à $10\%$ d'intérêt simple?`, 20, "1 + 0.1t = 3."),
  n2(S`Un solde passe de 5000 dollars à 5832 dollars en $2$ ans, composé annuellement. Trouve le taux (en pourcentage).`, (Math.sqrt(5832 / 5000) - 1) * 100, "√1.1664 − 1."),
  n2(S`L'intérêt de l'année $1$ d'un placement composé est de 120 dollars, et celui de l'année $2$ est de 126 dollars. Trouve le taux (en pourcentage).`, 5, "126/120 = 1.05."),
  num(S`Pour ce placement, trouve le capital.`, 2400, "120/0.05.", g([], { xmin: 0, xmax: 3, ymin: 0, ymax: 150 }, { x: 1, y: 20 }, [P(1, 120, "année 1 : 120"), P(2, 126, "année 2 : 126")])),
  mc("Le graphique montre deux placements de 1000 dollars. Lequel décrit la courbe violette?", "intérêt composé à 7%", ["intérêt simple à 7%", "intérêt simple à 10%", "aucun intérêt"], "Se redresse vers le haut en passant par (10, 1967).", g([{ f: (t) => 1000 * 1.07 ** t, color: "violet" }, { f: (t) => 1000 + 70 * t, color: "green" }], { xmin: 0, xmax: 12, ymin: 900, ymax: 2400 }, { x: 1, y: 100 }, [P(10, 1967.15, "(10, 1967.15)")])),
  n2(S`Quel taux simple (en pourcentage) équivaut à $8\%$ composé annuellement sur $5$ ans?`, (1.08 ** 5 - 1) / 5 * 100, "(1.08⁵ − 1)/5."),
  ms("Choisis tous les énoncés VRAIS au sujet de 1000 dollars à 5%.", ["simple : 1500 après 10 ans", "composé annuellement : environ 1628.89 après 10 ans", "les deux donnent 1050 après 1 an", "le simple rapporte plus après 20 ans"], [0, 1, 2], "Composé ≈ 2653.30 à 20 ans."),
  tf(S`Doubler le temps double l'intérêt simple, mais fait plus que doubler l'intérêt composé.`, true, "Linéaire contre exponentiel."),
  n2(S`Trouve l'intérêt gagné de l'année $6$ à l'année $10$ (incluses) sur 4000 dollars à $5\%$ composé annuellement.`, A(4000, 0.05, 10) - A(4000, 0.05, 5), "A(10) − A(5)."),
  num(S`Un ami prête 1000 dollars et veut qu'on lui rende 1150 dollars dans $3$ ans. À quel taux simple (en pourcentage) cela correspond-il?`, 5, "150/3000."),
  n2(S`Pour le même prêt, quel taux composé annuellement donne 1150 en $3$ ans (en pourcentage)?`, (1.15 ** (1 / 3) - 1) * 100, "1.15^(1/3) − 1."),
  n2(S`Un dépôt à $3\%$ composé annuellement vaut 5000 dollars après $4$ ans. Combien a-t-on déposé?`, 5000 / 1.03 ** 4, "5000 ÷ 1.03⁴."),
  num(S`Une croissance composée annuelle transforme 800 dollars en 968 dollars en $2$ ans. Combien y aura-t-il à l'année $4$?`, 1171.28, "Rapport de 1.21 par 2 ans.", g([{ f: (t) => 800 * 1.1 ** t, color: "violet" }], { xmin: 0, xmax: 5, ymin: 700, ymax: 1300 }, { x: 1, y: 100 }, [P(0, 800, "(0, 800)"), P(2, 968, "(2, 968)")]), 0.011),
  n2(S`Trouve le montant après $25$ ans pour 1000 dollars à $6\%$ composé annuellement.`, A(1000, 0.06, 25), "Calculatrice."),
  num(S`À $4\%$ d'intérêt simple, combien d'années faut-il pour que l'intérêt soit égal au capital?`, 25, "0.04t = 1."),
  n2(S`L'intérêt composé sur 10000 dollars à $3\%$ composé annuellement pendant $4$ ans, moins l'intérêt simple pour la même durée.`, A(10000, 0.03, 4) - 10000 - 1200, "Différence."),
  num(S`Quel est le plus petit taux entier (en pourcentage, composé annuellement) qui fait au moins doubler l'argent en $6$ ans?`, firstN((r) => r > 0 && (1 + r / 100) ** 6 >= 2), "Essaie des taux."),
];
