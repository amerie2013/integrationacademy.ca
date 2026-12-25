// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/bank/h7_6.mjs — modifier i18n/, pas ce fichier.
// 7.6 Exponential Decay — 20 hard questions
import { mc, ms, num, tf, P, n2, eg } from "./ek.mjs";
const S = String.raw;
const below = (fn, lim) => { let t = 0; while (fn(t) >= lim) t++; return t; };

export const TOPIC = "7.6 La décroissance exponentielle";
export const Q = [
  num(S`Une dose de $600$ mg a une demi-vie de $5$ h. Après combien d'heures entières en reste-t-il moins de $40$ mg?`, below((t) => 600 * 0.5 ** (t / 5), 40), "600(½)^(t/5) < 40.", eg((t) => 600 * 0.5 ** (t / 5), { xmin: 0, xmax: 25, ymin: 0, ymax: 650 }, { x: 5, y: 50 }, { lines: [{ m: 0, b: 40, color: "green", dash: true }], xlabel: "t (h)", ylabel: "mg" })),
  n2(S`Une voiture perd $18\%$ par an. Quel pourcentage de sa valeur reste-t-il après $4$ ans?`, 100 * 0.82 ** 4, "0.82⁴ × 100."),
  num(S`Une valeur baisse de $50\,000$ à $32\,000$ en $2$ ans. Entre le taux en pourcentage.`, 20, "(1 − r)² = 0.64."),
  num(S`Un échantillon perd $\frac{15}{16}$ de sa masse en $20$ h. Entre la demi-vie (h).`, 5, "1/16 : 4 réductions de moitié."),
  n2(S`Une soupe à $90$ °C dans une pièce à $20$ °C est à $55$ °C après $8$ min. À l'aide du modèle où la différence diminue de moitié, entre $T$ à $20$ min.`, 20 + 70 * 0.5 ** (20 / 8), "Différence 70 → 35 en 8 min."),
  num(S`Pour la soupe ci-dessus, après combien de minutes entières est-elle au-dessous de $25$ °C pour la première fois?`, below((t) => 20 + 70 * 0.5 ** (t / 8), 25), "70(½)^(t/8) < 5.", eg((t) => 20 + 70 * 0.5 ** (t / 8), { xmin: 0, xmax: 40, ymin: 0, ymax: 95 }, { x: 4, y: 10 }, { lines: [{ m: 0, b: 25, color: "green", dash: true }, { m: 0, b: 20, color: "red", dash: true }], xlabel: "t (min)", ylabel: "T" })),
  mc("Le graphique montre A = A₀(1 − r)ᵗ avec des points marqués. Quel est r?", "25%", ["75%", "33%", "20%"], "800 → 600.", eg((t) => 800 * 0.75 ** t, { xmin: 0, xmax: 8, ymin: 0, ymax: 850 }, { x: 1, y: 100 }, { points: [P(0, 800, "(0, 800)"), P(1, 600, "(1, 600)"), P(2, 450, "(2, 450)")], xlabel: "t", ylabel: "A" })),
  n2("Pour ce graphique, entre A à t = 5.", 800 * 0.75 ** 5, "800 × 0.75⁵.", eg((t) => 800 * 0.75 ** t, { xmin: 0, xmax: 8, ymin: 0, ymax: 850 }, { x: 1, y: 100 }, { points: [P(5, 189.84, "(5, ?)")], xlabel: "t", ylabel: "A" })),
  ms(S`Choisis tous les énoncés VRAIS.`, ["une perte de 30% est un facteur de 0.7", "la demi-vie ne dépend pas de la quantité de départ", "après 2 demi-vies, il reste 25%", "un graphique de décroissance a une abscisse à l'origine"], [0, 1, 2], "Aucune abscisse à l'origine."),
  tf(S`Une perte de $50\%$ suivie d'un gain de $50\%$ ramène à la valeur de départ.`, false, "0.5 × 1.5 = 0.75."),
  num(S`La machine A perd $2500$ par an à partir de $20\,000$; la machine B perd $20\%$ par an à partir de $20\,000$. Entre la première année entière où B vaut PLUS que A.`, (() => { let t = 1; while (20000 * 0.8 ** t <= 20000 - 2500 * t) t++; return t; })(), "Compare année par année."),
  n2(S`Trouve le taux de décroissance annuel (en pourcentage, deux décimales) qui réduit une valeur de moitié en exactement $6$ ans.`, (1 - 0.5 ** (1 / 6)) * 100, "(1 − r)⁶ = 0.5."),
  num(S`$4096$ atomes, demi-vie de $3$ min. Après combien de minutes reste-t-il $64$ atomes?`, 18, "64 = 4096/64 : 6 réductions de moitié."),
  num(S`Un pneu perd $3\%$ par heure à partir de $250$ kPa. Après combien d'heures entières est-il au-dessous de $200$ kPa pour la première fois?`, below((t) => 250 * 0.97 ** t, 200), "0.97ᵗ < 0.8."),
  mc("La quantité d'un médicament diminue de moitié toutes les 6 h, et il faut une nouvelle dose sous 25% de la quantité de départ. Quand?", "après 12 h", ["après 6 h", "après 24 h", "après 3 h"], "(½)² = 25%."),
  n2(S`Eau dans un réservoir qui fuit : $V=1200(0.96)^t$ L après $t$ min. Entre le nombre de litres perdus pendant les $10$ premières minutes.`, 1200 - 1200 * 0.96 ** 10, "1200 − V(10)."),
  num(S`Une valeur est de $6561$ maintenant, après une perte de $10\%$ par an pendant $4$ ans. Quelle était-elle au départ?`, 10000, "6561 ÷ 0.6561."),
  num(S`Un modèle de décroissance a $A(2)=360$ et $A(3)=324$. Entre $A(0)$.`, Math.round(360 / 0.81 * 100) / 100, "Facteur 0.9 : 360 ÷ 0.81.", null, 0.011),
  num(S`La lumière perd $40\%$ de son intensité par mètre d'eau trouble. Quel pourcentage reste-t-il à $3$ m?`, 21.6, "0.6³.", null, 0.01),
  num(S`Une substance a une demi-vie de $12$ ans. Quel pourcentage reste-t-il après $36$ ans?`, 12.5, "(½)³.", null, 0.001),
];
