// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/bank/em7_6.mjs — modifier i18n/, pas ce fichier.
// 7.6 Exponential Decay — 20 easy + 20 medium
import { mc, ms, num, tf, fill, P, n2, eg } from "./ek.mjs";
const S = String.raw;
const gd = eg((t) => 400 * 0.5 ** (t / 3), { xmin: 0, xmax: 15, ymin: 0, ymax: 420 }, { x: 3, y: 50 }, { points: [P(0, 400, "(0, 400)"), P(3, 200, "(3, 200)"), P(6, 100, "(6, 100)")], xlabel: "t (h)", ylabel: "A" });

export const E = [
  num(S`Quelle décroissance en pourcentage $y=900(0.85)^t$ montre-t-elle?`, 15, "1 − 0.85."),
  num(S`Entre la valeur initiale de $y=900(0.85)^t$.`, 900, "t = 0."),
  num(S`Entre le facteur de décroissance pour une perte de $12\%$ par an.`, 0.88, "1 − 0.12.", null, 0.0001),
  num(S`$100$ diminue de $20\%$ par an. Entre la quantité après $1$ an.`, 80, "100 × 0.8."),
  num(S`$100$ diminue de $20\%$ par an. Entre la quantité après $2$ ans.`, 64, "100 × 0.64."),
  num(S`$80$ g avec une demi-vie de $1$ jour : entre la masse après $3$ jours.`, 10, "80/8."),
  num(S`Un médicament a une demi-vie de $4$ h. Combien de demi-vies y a-t-il en $12$ h?`, 3, "12/4."),
  num(S`$y=1000\left(\frac12\right)^{t/5}$. Entre $y$ à $t=10$.`, 250, "Deux réductions de moitié."),
  mc(S`Laquelle modélise une perte de $9\%$ par an à partir de $700$?`, S`$y=700(0.91)^t$`, [S`$y=700(0.09)^t$`, S`$y=700(1.09)^t$`, S`$y=700-9t$`], "On garde 91%."),
  mc("Une demi-vie est …", "le temps après lequel il reste la moitié de la quantité", ["la moitié du temps total", "le temps pour atteindre zéro", "le taux de décroissance"], "Définition."),
  tf(S`Un modèle de décroissance exponentielle finit par atteindre exactement $0$.`, false, "Il s'approche de 0."),
  tf(S`$y=50(0.6)^t$ est décroissante.`, true, "0 < 0.6 < 1."),
  fill(S`La perte de valeur d'un article au fil du temps s'appelle la ____.`, ["dépréciation", "depreciation"], "Dépréciation."),
  mc("Le graphique montre un modèle de demi-vie. Quelle est la demi-vie?", "3 h", ["6 h", "200 h", "1.5 h"], "400 → 200 en 3 h.", gd),
  num("D'après le même graphique, entre A à t = 9.", 50, "400/8.", gd),
  num(S`Une voiture qui vaut $20\,000$ dollars perd $10\%$ par an. Entre sa valeur après $2$ ans.`, 16200, "20 000 × 0.81."),
  n2(S`Évalue $5000(0.92)^4$.`, 5000 * 0.92 ** 4, "Calculatrice."),
  num(S`Quelle perte en pourcentage par période donne un facteur de $0.7$?`, 30, "1 − 0.7."),
  mc(S`Un thé refroidit vers une température ambiante de $20$ °C. Son graphique s'aplatit à …`, S`$T=20$`, [S`$T=0$`, S`$T=100$`, "il ne s'aplatit jamais"], "Asymptote à la température ambiante."),
  num(S`$y=64\left(\frac12\right)^{t}$. Entre $y$ à $t=6$.`, 1, "64/64."),
];

export const M = [
  n2(S`Un téléphone perd $22\%$ par an à partir de $950$ dollars. Entre sa valeur après $3$ ans.`, 950 * 0.78 ** 3, "950(0.78)³."),
  n2(S`$150$ mg avec une demi-vie de $8$ h : entre la quantité après $20$ h.`, 150 * 0.5 ** 2.5, "2.5 demi-vies."),
  num(S`Table : $t=0,1,2$ : $500,\ 450,\ 405$. Entre le taux de décroissance en pourcentage.`, 10, "450/500 = 0.9."),
  num(S`Table : $t=0,1,2$ : $1600,\ 1200,\ 900$. Entre le taux de décroissance en pourcentage.`, 25, "0.75."),
  num(S`Pour quel $t$ entier $1000(0.8)^t$ est-elle au-dessous de $200$ pour la première fois?`, 8, "t = 7: 209.72; t = 8: 167.77."),
  num(S`Pour quel $t$ entier $250(0.9)^t$ est-elle au-dessous de $100$ pour la première fois?`, 9, "t = 8: 107.6; t = 9: 96.8."),
  num(S`$T=20+60\left(\frac12\right)^{t/5}$. Entre $T$ à $t=10$.`, 35, "20 + 15."),
  num(S`$T=20+60\left(\frac12\right)^{t/5}$. Entre $T$ à $t=0$.`, 80, "20 + 60."),
  ms(S`Choisis tous les modèles de décroissance.`, [S`$y=40(0.98)^t$`, S`$y=12\left(\frac12\right)^{t/3}$`, S`$y=5(1.02)^t$`, S`$y=300(0.5)^t$`, S`$y=8(2)^{-t}$`], [0, 1, 3, 4], "2⁻ᵗ = (½)ᵗ."),
  tf(S`Perdre $10\%$ deux années de suite revient à perdre $20\%$ une seule fois.`, false, "0.81 : une perte de 19%."),
  tf(S`Après $3$ demi-vies, il reste $12.5\%$ d'une substance.`, true, "(½)³."),
  fill(S`Pour une demi-vie $h$, $A=A_0\left(\tfrac12\right)^{t/\square}$. La lettre manquante est ____.`, ["h"], "t/h."),
  mc("Le graphique montre une quantité qui décroît. Quel est le taux de décroissance par an?", "20%", ["80%", "0.8%", "25%"], "500 → 400.", eg((t) => 500 * 0.8 ** t, { xmin: 0, xmax: 8, ymin: 0, ymax: 550 }, { x: 1, y: 50 }, { points: [P(0, 500, "(0, 500)"), P(1, 400, "(1, 400)")], xlabel: "t", ylabel: "A" })),
  num("À l'aide de ce graphique (A = 500(0.8)ᵗ), entre A à t = 3.", 256, "500 × 0.512.", eg((t) => 500 * 0.8 ** t, { xmin: 0, xmax: 8, ymin: 0, ymax: 550 }, { x: 1, y: 50 }, { points: [P(3, 256, "(3, ?)")], xlabel: "t", ylabel: "A" })),
  num(S`Un échantillon passe de $200$ g à $25$ g en $15$ jours. Entre la demi-vie (jours).`, 5, "1/8 : trois réductions de moitié."),
  num(S`Une valeur passe de $10\,000$ à $8100$ en $2$ ans. Entre le taux en pourcentage.`, 10, "(1 − r)² = 0.81."),
  n2(S`Pression $p=210(0.95)^t$ kPa. Entre $p$ après $5$ h.`, 210 * 0.95 ** 5, "Calculatrice."),
  num(S`Quel pourcentage d'un médicament reste-t-il après $10$ h si sa demi-vie est de $5$ h?`, 25, "(½)²."),
  n2(S`Café : $T=22+70\left(\frac12\right)^{t/10}$. Entre $T$ à $t=15$.`, 22 + 70 * 0.5 ** 1.5, "22 + 70·0.5^1.5."),
  num(S`Une machine qui vaut $40\,000$ dollars perd $25\%$ par an. Entre sa valeur après $2$ ans.`, 22500, "40 000 × 0.5625."),
];
