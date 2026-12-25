// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/bank/h7_4.mjs — modifier i18n/, pas ce fichier.
// 7.4 Exponential Functions and Their Graphs — 20 hard questions
import { mc, ms, num, tf, eDoc, P, n2, n4, eg } from "./ek.mjs";
const S = String.raw;

export const TOPIC = "7.4 Les fonctions exponentielles et leurs graphiques";
export const Q = [
  num(S`$y=a\cdot b^x$ passe par $(1,\,10)$ et $(3,\,250)$. Entre $a$.`, 2, "b² = 25, b = 5, a = 2."),
  n4(S`$y=a\cdot b^x$ passe par $(2,\,36)$ et $(4,\,16)$. Entre $b$ (quatre décimales).`, Math.round((2 / 3) * 10000) / 10000, "b² = 16/36."),
  num(S`Pour la fonction qui passe par $(2,\,36)$ et $(4,\,16)$, entre $a$.`, 81, "36 ÷ (4/9)."),
  mc("Quelle équation correspond au graphique?", S`$y=3(2)^x$`, [S`$y=2(3)^x$`, S`$y=3^x$`, S`$y=6^x$`], "Ordonnée à l'origine 3, double.", eg((x) => 3 * 2 ** x, { xmin: -2, xmax: 3.2, ymin: -2, ymax: 26 }, { x: 1, y: 2 }, { points: [P(0, 3, "(0, 3)"), P(1, 6, "(1, 6)"), P(3, 24, "(3, 24)")] })),
  num("Le graphique montre y = a·bˣ passant par (0, 81) et (2, 9). Entre y à x = 3.", 3, "b = 1/3.", eg((x) => 81 * (1 / 3) ** x, { xmin: -0.5, xmax: 4, ymin: -5, ymax: 90 }, { x: 0.5, y: 10 }, { points: [P(0, 81, "(0, 81)"), P(2, 9, "(2, 9)")] })),
  num(S`Quel est le plus petit entier $x>0$ pour lequel $3^x>x^4$, au-delà de l'intersection près de $x=7$? (Utilise une table.)`, 8, "x = 7: 2187 < 2401; x = 8: 6561 > 4096."),
  ms(S`Choisis toutes les relations exponentielles (pas égaux en $x$).`, ["5, 15, 45, 135", "2, 5, 8, 11", "64, 16, 4, 1", "1, 2, 4, 7", "0.2, 1, 5, 25"], [0, 2, 4], "Rapport constant."),
  tf(S`Si $f(x)=b^x$, alors $f(x+1)=b\cdot f(x)$.`, true, "b^(x+1) = b·bˣ."),
  tf(S`$y=-3^x$ a pour image $y>0$.`, false, "y < 0."),
  n2(S`Évalue $y=1.8^{x}$ à $x=2.5$ (deux décimales).`, 1.8 ** 2.5, "Calculatrice."),
  num(S`Résous $9^{x}=27$ (forme décimale).`, 1.5, "3^(2x) = 3³."),
  num(S`Résous $\left(\frac12\right)^{x}=32$.`, -5, "2^(−x) = 2⁵."),
  mc("Le graphique montre y = 2ˣ et y = x² pour x ≥ 0. Sur quel intervalle x² est-elle plus grande?", "2 < x < 4", ["0 < x < 2", "x > 4", "jamais"], "Entre les intersections.", eDoc([{ f: (x) => 2 ** x, color: "violet" }, { f: (x) => x * x, color: "green" }], { view: { xmin: 0, xmax: 5, ymin: 0, ymax: 30 }, step: { x: 1, y: 5 }, points: [P(2, 4, "(2, 4)"), P(4, 16, "(4, 16)")] })),
  num(S`Une table a $x=0,2,4,6$ et $y=3,\ 12,\ 48,\ 192$. Entre le facteur de croissance par unité de $x$.`, 2, "Le rapport pour 2 pas est 4."),
  num(S`Pour cette table, entre $y$ à $x=5$.`, 96, "3 × 2⁵."),
  mc("Quel énoncé sur y = bˣ (b > 1) et y = (1/b)ˣ est correct?", "ce sont des réflexions par rapport à l'axe des y", ["ce sont des réflexions par rapport à l'axe des x", "elles ne se rencontrent jamais", "les deux sont décroissantes"], "(1/b)ˣ = b^(−x).", eDoc([{ f: (x) => 2.5 ** x, color: "violet" }, { f: (x) => 0.4 ** x, color: "green" }], { view: { xmin: -3, xmax: 3, ymin: -1, ymax: 12 }, step: { x: 1, y: 1 }, points: [P(0, 1, "(0, 1)")] })),
  num(S`Une fonction $y=a\cdot b^x$ a $y(0)=12$ et $y(-1)=48$. Entre $b$.`, 0.25, "12/48."),
  n4(S`Les deuxièmes différences d'une table exponentielle de rapport $2$ commençant à $1,\ 2,\ 4,\ 8,\ 16$ sont $1,\ 2,\ 4$. Entre la suivante.`, 8, "Elles doublent aussi."),
  num(S`Combien de valeurs entières de $x$ vérifient $2^x<100$ et $x\ge0$?`, 7, "x = 0..6."),
  num(S`Pour $y=5^x$, par quel facteur $y$ change-t-il quand $x$ diminue de $2$? Entre la réponse sous forme décimale.`, 0.04, "5⁻² = 1/25.", null),
];
