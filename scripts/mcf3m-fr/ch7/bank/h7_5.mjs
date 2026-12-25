// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/bank/h7_5.mjs — modifier i18n/, pas ce fichier.
// 7.5 Exponential Growth — 20 hard questions
import { mc, ms, num, tf, P, n2, eg } from "./ek.mjs";
const S = String.raw;
const first = (fn, lim) => { let t = 0; while (fn(t) <= lim) t++; return t; };

export const TOPIC = "7.5 La croissance exponentielle";
export const Q = [
  num(S`Une quantité passe de $1250$ à $1458$ en $2$ ans à un taux constant. Entre le taux en pourcentage (deux décimales).`, Math.round((Math.sqrt(1458 / 1250) - 1) * 10000) / 100, "(1 + r)² = 1.1664 → 1.08.", null, 0.011),
  num(S`Une population triple tous les $12$ ans. Par quel facteur augmente-t-elle en $4$ ans? (deux décimales)`, Math.round(3 ** (1 / 3) * 100) / 100, "3^(1/3).", null, 0.011),
  num(S`Ville A : $40\,000$, $+1500$ par an. Ville B : $30\,000$, $+4\%$ par an. Entre la première année entière où B est plus grande.`, first((t) => 30000 * 1.04 ** t - (40000 + 1500 * t), 0), "Compare année par année.", eg((t) => 30000 * 1.04 ** t, { xmin: 0, xmax: 40, ymin: 25000, ymax: 120000 }, { x: 5, y: 10000 }, { more: [{ f: (t) => 40000 + 1500 * t, color: "green" }], xlabel: "t", ylabel: "P" })),
  num(S`$800$ bactéries doublent toutes les $25$ min. Combien de minutes faut-il pour en avoir $51\,200$?`, 150, "64 = 2⁶ : 6 doublements."),
  n2(S`$2400(1.035)^t$ : entre la quantité à $t=15$.`, 2400 * 1.035 ** 15, "Calculatrice."),
  num(S`Pour quel $t$ entier $2400(1.035)^t$ dépasse-t-elle $4800$ pour la première fois?`, first((t) => 2400 * 1.035 ** t, 4800), "Doublement à 3.5%."),
  mc("Le graphique montre A = A₀·2^(t/d). D'après les points marqués, quelle est la valeur de d?", "6", ["3", "12", "2"], "A double de 500 à 1000 en 6.", eg((t) => 500 * 2 ** (t / 6), { xmin: 0, xmax: 20, ymin: 0, ymax: 5000 }, { x: 2, y: 500 }, { points: [P(0, 500, "(0, 500)"), P(6, 1000, "(6, 1000)"), P(12, 2000, "(12, 2000)")], xlabel: "t", ylabel: "A" })),
  n2("Pour ce graphique, entre A à t = 15.", 500 * 2 ** 2.5, "500·2^2.5.", eg((t) => 500 * 2 ** (t / 6), { xmin: 0, xmax: 20, ymin: 0, ymax: 5000 }, { x: 2, y: 500 }, { points: [P(15, 2828.43, "(15, ?)")], xlabel: "t", ylabel: "A" })),
  ms(S`Choisis tous les énoncés VRAIS au sujet de $A=A_0(1.06)^t$.`, ["elle augmente de 6% par période", "après 2 périodes, elle a augmenté de 12.36%", "elle double en moins de 12 périodes", "elle augmente de 6 à chaque période"], [0, 1, 2], "1.06¹² ≈ 2.01."),
  tf(S`Si une quantité augmente de $50\%$ chaque année, elle fait plus que doubler en $2$ ans.`, true, "1.5² = 2.25."),
  num(S`Le nombre de vues d'une vidéo augmente de $30\%$ par jour à partir de $2000$. Quel jour entier dépasse-t-il $20\,000$ pour la première fois?`, first((t) => 2000 * 1.3 ** t, 20000), "1.3ᵗ > 10."),
  n2(S`Trouve le taux annuel (en pourcentage, deux décimales) auquel une quantité double en exactement $10$ ans.`, (2 ** 0.1 - 1) * 100, "(1 + r)¹⁰ = 2."),
  mc("La table montre t = 0, 1, 2, 3 et A = 50, 65, 84.5, 109.85. Quel est le modèle?", S`$A=50(1.3)^t$`, [S`$A=50+15t$`, S`$A=50(1.15)^t$`, S`$A=65(1.3)^t$`], "Rapport 1.3.", eg((t) => 50 * 1.3 ** t, { xmin: 0, xmax: 4, ymin: 0, ymax: 150 }, { x: 1, y: 25 }, { points: [P(0, 50, "(0, 50)"), P(1, 65, "(1, 65)"), P(2, 84.5, "(2, 84.5)"), P(3, 109.85, "(3, 109.85)")], xlabel: "t", ylabel: "A" })),
  num(S`À l'aide de $A=50(1.3)^t$, entre $A$ à $t=5$ (deux décimales).`, Math.round(50 * 1.3 ** 5 * 100) / 100, "50 × 3.71293.", null, 0.011),
  num(S`Une colonie passe de $2000$ à $16\,000$ en $9$ h par doublements. Entre le temps de doublement (h).`, 3, "8 = 2³."),
  num(S`Une croissance de $r\%$ par an transforme $5000$ en $6050$ en $2$ ans. Entre $r$.`, 10, "1.21."),
  num(S`La hauteur d'un arbre augmente de $12\%$ par an à partir de $1.5$ m. En quelle année entière dépasse-t-elle $4$ m pour la première fois?`, first((t) => 1.5 * 1.12 ** t, 4), "1.12ᵗ > 2.667."),
  n2(S`$10\,000$ augmente de $2\%$ par trimestre. Entre la quantité après $3$ ans.`, 10000 * 1.02 ** 12, "12 trimestres."),
  num(S`Quelle croissance annuelle en pourcentage donne une croissance de $44\%$ sur $2$ ans?`, 20, "1.2² = 1.44."),
  num(S`Une population est de $5000$ maintenant et croît de $4\%$ par an. Quelle était-elle (à l'unité près) il y a $3$ ans?`, Math.round(5000 / 1.04 ** 3), "5000 ÷ 1.04³."),
];
