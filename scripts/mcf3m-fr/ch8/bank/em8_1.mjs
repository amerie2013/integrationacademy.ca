// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/bank/em8_1.mjs — modifier i18n/, pas ce fichier.
// 8.1 Simple and Compound Interest — 20 easy + 20 medium
import { S, mc, ms, num, tf, fill, n2, r2, A, fDoc, P } from "./fk.mjs";
const lin = fDoc([{ f: (t) => 1200 + 60 * t, color: "green" }], { view: { xmin: 0, xmax: 8, ymin: 1000, ymax: 1800 }, step: { x: 1, y: 100 }, points: [P(0, 1200, "(0, 1200)"), P(5, 1500, "(5, 1500)")] });
const two = fDoc([{ f: (t) => 1000 + 80 * t, color: "green" }, { f: (t) => 1000 * 1.08 ** t, color: "violet" }], { view: { xmin: 0, xmax: 15, ymin: 800, ymax: 3500 }, step: { x: 1, y: 250 } });

const si = [[600, 0.05, 2], [1800, 0.03, 5], [4500, 0.02, 3], [2200, 0.045, 4], [950, 0.06, 7], [3000, 0.035, 2]];
const ca = [[1500, 0.04, 2], [2000, 0.03, 3], [800, 0.1, 2], [5000, 0.05, 2]];

export const E = [
  ...si.map(([p, r, t]) => num(S`Trouve l'intérêt simple sur ${p} dollars à $${+(r * 100).toFixed(2)}\%$ par an pendant ${t} ans.`, r2(p * r * t), "I = Prt.", null, 0.011)),
  ...ca.map(([p, r, t]) => n2(S`Trouve le montant : ${p} dollars à $${+(r * 100).toFixed(2)}\%$ composé annuellement pendant ${t} ans.`, A(p, r, t), "P(1 + i)ⁿ.")),
  num(S`Écris $3.75\%$ sous forme décimale.`, 0.0375, "Divise par 100.", null, 0.00001),
  num(S`Écris $9$ mois sous forme de fraction d'année (forme décimale).`, 0.75, "9/12.", null, 0.001),
  mc("L'intérêt simple se calcule sur …", "le capital seulement", ["le solde, intérêt compris", "l'intérêt seulement", "le montant final"], "Le capital seulement."),
  mc("L'intérêt composé croît de façon …", "exponentielle", ["linéaire", "nulle : il ne croît pas", "quadratique"], "Multiplie par 1 + i."),
  tf("Avec l'intérêt simple, le montant augmente du même nombre de dollars chaque année.", true, "Pr chaque année."),
  tf("L'intérêt composé à 5% rapporte 5% du capital de départ chaque année.", false, "5% du solde actuel."),
  fill("L'argent placé ou emprunté au départ s'appelle le ____.", ["capital", "principal"], "Capital."),
  mc("Le graphique montre un placement à intérêt simple. Quel est l'intérêt annuel?", "60 dollars", ["300 dollars", "1200 dollars", "5 dollars"], "Pente 60.", lin),
  num("Pour le graphique montré, entre le taux annuel en pourcentage.", 5, "60/1200.", lin),
  num(S`Trouve le montant : 1200 dollars à $4\%$ d'intérêt simple pendant $3$ ans.`, 1344, "1200(1.12)."),
];

export const M = [
  num(S`Un prêt de 2500 dollars coûte 300 dollars d'intérêt simple sur $4$ ans. Entre le taux en pourcentage.`, 3, "300/(2500·4)."),
  num(S`Combien d'années faut-il pour que 4000 dollars rapportent 600 dollars à $2.5\%$ d'intérêt simple?`, 6, "600/100."),
  num(S`Quel capital rapporte 180 dollars d'intérêt simple à $3\%$ en $2$ ans?`, 3000, "180/0.06."),
  n2(S`Trouve l'intérêt simple sur 2600 dollars à $5\%$ pendant $18$ mois.`, 2600 * 0.05 * 1.5, "t = 1.5."),
  n2(S`Trouve l'intérêt composé sur 3500 dollars à $6\%$ composé annuellement pendant $5$ ans.`, A(3500, 0.06, 5) - 3500, "A − P."),
  n2(S`Trouve le montant : 12000 dollars à $2.75\%$ composé annuellement pendant $8$ ans.`, A(12000, 0.0275, 8), "Calculatrice."),
  n2(S`Combien 6000 dollars rapportent-ils de plus à $5\%$ composé annuellement qu'à $5\%$ d'intérêt simple sur $10$ ans?`, A(6000, 0.05, 10) - 9000, "Composé − simple."),
  n2(S`Pour 1000 dollars à $9\%$ composé annuellement, trouve l'intérêt gagné pendant l'année $5$ seulement.`, A(1000, 0.09, 5) - A(1000, 0.09, 4), "A(5) − A(4)."),
  num(S`Année par année : 2000 dollars à $10\%$ composé annuellement. Entre le solde après l'année $3$.`, 2662, "2000 × 1.331."),
  mc("Le graphique montre l'intérêt simple (vert) et l'intérêt composé (violet) à 8% sur 1000 dollars. Lequel est vrai?", "la courbe de l'intérêt composé prend de plus en plus d'avance", ["la droite est toujours plus haute", "elles ne diffèrent jamais", "les deux sont des droites"], "Exponentielle contre linéaire.", two),
  n2("À l'aide des modèles du graphique, entre le montant composé moins le montant simple à t = 10.", A(1000, 0.08, 10) - 1800, "1000(1.08)¹⁰ − 1800.", two),
  ms("Choisis tous les énoncés VRAIS.", ["I = Prt donne l'intérêt simple", "A = P(1 + i)ⁿ donne des montants composés", "les graphiques de l'intérêt simple sont courbes", "l'intérêt composé rapporte de l'intérêt sur l'intérêt"], [0, 1, 3], "Le simple est une droite."),
  tf(S`Au même taux, l'intérêt composé l'emporte toujours sur l'intérêt simple après une année complète.`, false, "Après exactement une année de capitalisation annuelle, ils sont égaux."),
  fill(S`Dans $I=Prt$, $t$ doit être mesuré en ____ quand $r$ est un taux annuel.`, ["années", "years"], "Années."),
  num(S`Combien d'années entières faut-il pour que 1000 dollars aient au moins doublé à $12\%$ composé annuellement?`, 7, "1.12⁶ ≈ 1.97; 1.12⁷ ≈ 2.21."),
  num(S`Combien d'années faut-il pour que l'argent double à $12\%$ d'intérêt simple? (forme décimale)`, 8.33, "1/0.12.", null, 0.011),
  n2(S`Quel taux simple (en pourcentage) donne le même montant que $6\%$ composé annuellement après $2$ ans?`, (1.06 ** 2 - 1) / 2 * 100, "(1.1236 − 1)/2."),
  num(S`Lequel rapporte le plus en $1$ an sur 1000 dollars : $5\%$ d'intérêt simple ou $5\%$ composé annuellement? Entre la différence.`, 0, "Égaux après un an."),
  n2(S`Trouve le montant : 750 dollars à $4.5\%$ composé annuellement pendant $6$ ans.`, A(750, 0.045, 6), "Calculatrice."),
  n2(S`Un prêt de 3000 dollars est à $7\%$ composé annuellement. Combien doit-on après $3$ ans?`, A(3000, 0.07, 3), "3000(1.07)³."),
];
