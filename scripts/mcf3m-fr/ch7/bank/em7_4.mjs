// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/bank/em7_4.mjs — modifier i18n/, pas ce fichier.
// 7.4 Exponential Functions and Their Graphs — 20 easy + 20 medium
import { mc, ms, num, tf, fill, eDoc, P, n4, eg } from "./ek.mjs";
const S = String.raw;
const g5 = eg((x) => 5 ** x, { xmin: -2, xmax: 2, ymin: -2, ymax: 26 }, { x: 0.5, y: 2 }, { points: [P(0, 1, "(0, 1)"), P(2, 25, "(2, 25)")] });
const g = eg((x) => 2 * 0.5 ** x, { xmin: -3, xmax: 4, ymin: -1, ymax: 17 }, { x: 1, y: 2 }, { points: [P(0, 2, "(0, 2)"), P(-3, 16, "(−3, 16)")] });

export const E = [
  num(S`Entre la coordonnée $y$ du point où $y=6^x$ coupe cet axe.`, 1, "6⁰."),
  num(S`Entre la coordonnée $y$ du point où $y=4(3)^x$ coupe cet axe.`, 4, "a."),
  num(S`Évalue $y=2^x$ en $x=5$.`, 32, "2⁵."),
  n4(S`Évalue $y=2^x$ à $x=-1$ (forme décimale).`, 0.5, "1/2."),
  num(S`Évalue $y=10(2)^x$ en $x=3$.`, 80, "10 × 8."),
  num(S`Évalue $y=\left(\frac12\right)^x$ en $x=-4$.`, 16, "2⁴."),
  mc(S`L'asymptote de $y=7^x$ est …`, S`$y=0$`, [S`$x=0$`, S`$y=1$`, S`$y=7$`], "S'approche de 0."),
  mc(S`L'image de $y=3^x$ est …`, S`$y>0$`, [S`$y\ge0$`, "tous les nombres réels", S`$y>1$`], "Toujours positive."),
  mc("Laquelle est croissante?", S`$y=1.3^x$`, [S`$y=0.3^x$`, S`$y=\left(\frac23\right)^x$`, S`$y=0.99^x$`], "b > 1."),
  tf(S`$y=0.4^x$ est une fonction de décroissance.`, true, "0 < b < 1."),
  tf(S`Le graphique de $y=2^x$ coupe l'axe des $x$.`, false, "y > 0."),
  fill(S`Pour une relation exponentielle avec des pas égaux en $x$, les valeurs de $y$ ont un ____ constant.`, ["rapport", "ratio"], "Rapport constant."),
  mc("Le graphique montré est y = 5ˣ. Quelle est sa valeur à x = 2?", "25", ["10", "7", "32"], "5².", g5),
  num("Pour le graphique montré (y = 5ˣ), entre l'ordonnée à l'origine.", 1, "(0, 1).", g5),
  mc(S`La table $3,\ 6,\ 12,\ 24$ (pas égaux en $x$) est …`, "exponentielle", ["affine", "second degré", "aucun"], "Rapport 2."),
  mc(S`La table $3,\ 6,\ 9,\ 12$ (pas égaux en $x$) est …`, "affine", ["exponentielle", "second degré", "aucun"], "Différence 3."),
  num(S`Entre le rapport commun de $80,\ 40,\ 20,\ 10$.`, 0.5, "40/80."),
  num(S`$y=a\cdot2^x$ passe par $(0,\,7)$. Entre $a$.`, 7, "Ordonnée à l'origine."),
  num(S`Résous $3^x=81$.`, 4, "3⁴."),
  num(S`Le domaine de $y=4^x$ est l'ensemble des nombres réels. Combien de points d'intersection avec l'axe des $x$ a-t-elle?`, 0, "Jamais 0."),
];

export const M = [
  num(S`$y=a\cdot b^x$ passe par $(0,\,4)$ et $(1,\,10)$. Entre $b$.`, 2.5, "10/4."),
  num(S`$y=a\cdot b^x$ passe par $(0,\,6)$ et $(2,\,54)$. Entre $b$.`, 3, "b² = 9."),
  num(S`$y=a\cdot b^x$ passe par $(0,\,200)$ et $(2,\,50)$. Entre $b$.`, 0.5, "b² = 1/4."),
  mc(S`La table $1,\ 4,\ 9,\ 16,\ 25$ est …`, "second degré", ["exponentielle", "affine", "périodique"], "Deuxièmes différences 2."),
  mc(S`La table $2,\ 3,\ 4.5,\ 6.75$ est …`, "exponentielle de rapport 1.5", ["affine", "second degré", "exponentielle de rapport 2"], "3/2 = 1.5."),
  num(S`Pour la table $2,\ 3,\ 4.5,\ 6.75$ ($x=0..3$), prédis $y$ à $x=4$.`, 10.125, "6.75 × 1.5.", null),
  ms(S`Choisis toutes les propriétés de $y=0.7^x$.`, ["décroissante", "ordonnée à l'origine 1", "image y > 0", "abscisse à l'origine 1", "asymptote y = 0"], [0, 1, 2, 4], "Aucune abscisse à l'origine."),
  tf(S`$y=\left(\frac14\right)^x$ est la réflexion de $y=4^x$ par rapport à l'axe des $y$.`, true, "(1/4)ˣ = 4^(−x)."),
  tf(S`Pour $y=2^x$, augmenter $x$ de $3$ multiplie $y$ par $6$.`, false, "Par 2³ = 8."),
  mc("Le graphique montré est y = a·bˣ. Quelle est l'équation?", S`$y=2\left(\frac12\right)^x$`, [S`$y=\left(\frac12\right)^x$`, S`$y=2(2)^x$`, S`$y=16\left(\frac12\right)^x$`], "Ordonnée à l'origine 2, réduite de moitié à chaque pas.", g),
  num("Pour le graphique montré, entre y à x = 1.", 1, "2 × ½.", g),
  num(S`Résous $2^x=\frac1{16}$.`, -4, "2⁻⁴."),
  num(S`Résous $5^{x}=125$.`, 3, "5³."),
  num(S`Pour quel $x$ entier positif a-t-on $2^x=x^2$, à part $x=2$?`, 4, "16 = 16."),
  num(S`Combien de fois $y=3^x$ est-elle plus grande à $x=6$ qu'à $x=4$?`, 9, "3²."),
  mc("Laquelle croît le plus vite pour un grand x?", S`$y=1.1^x$`, [S`$y=100x$`, S`$y=x^2$`, S`$y=50x+1000$`], "L'exponentielle finit par l'emporter."),
  fill(S`Dans $y=a\cdot b^x$, $a$ est la ____ (deux mots).`, ["valeur initiale", "initial value", "ordonnée à l'origine", "y-intercept", "ordonnée à l'origine", "y intercept"], "Valeur à x = 0."),
  n4(S`Évalue $y=8(0.25)^x$ à $x=2$ (forme décimale).`, 0.5, "8/16."),
  num(S`Évalue $y=0.5(4)^x$ en $x=3$.`, 32, "0.5 × 64."),
  num(S`Les premières différences d'une table exponentielle de rapport $3$ sont $2,\ 6,\ 18$. Entre la première différence suivante.`, 54, "Les différences augmentent aussi d'un facteur 3."),
];
