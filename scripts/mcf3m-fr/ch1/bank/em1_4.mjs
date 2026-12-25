// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/em1_4.mjs — modifier i18n/, pas ce fichier.
// 1.4 Comparing Linear and Quadratic Relations — 20 easy + 20 medium (differences computed in code)
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const ys = (f, xs = [0, 1, 2, 3, 4]) => xs.map(f);
const show = (f, xs = [0, 1, 2, 3, 4]) => `$x=${xs.join(",\\,")}$: $y=${ys(f, xs).join(",\\,")}$`;
const d1 = (f, xs = [0, 1, 2, 3, 4]) => { const y = ys(f, xs); return y.slice(1).map((v, i) => v - y[i]); };
const d2 = (f, xs) => { const d = d1(f, xs); return d.slice(1).map((v, i) => v - d[i]); };

const L1 = (x) => 4 * x - 3, Q1 = (x) => x * x + 3 * x, Q2 = (x) => -2 * x * x + x + 5, L2 = (x) => -5 * x + 10, Q3 = (x) => 3 * x * x - 1;
export const E = [
  mc(S`Classe la relation : ${show(L1)}.`, "affine", ["second degré", "ni l'une ni l'autre", "on ne peut pas le savoir"], `Les premières différences sont toutes ${d1(L1)[0]}.`),
  mc(S`Classe la relation : ${show(Q1)}.`, "second degré", ["affine", "ni l'une ni l'autre", "on ne peut pas le savoir"], `Les deuxièmes différences sont toutes ${d2(Q1)[0]}.`),
  mc(S`Classe la relation : $x=0,1,2,3$ : $y=1,\,3,\,9,\,27$.`, "ni l'une ni l'autre", ["affine", "second degré", "on ne peut pas le savoir"], "Aucune rangée de différences n'est constante (rapport 3)."),
  num(S`Entre la première différence de ${show(L2)}.`, d1(L2)[0], "Soustrais les valeurs de y consécutives."),
  num(S`Entre la deuxième différence de ${show(Q3)}.`, d2(Q3)[0], "2a = 6."),
  num(S`Entre la deuxième différence de ${show(Q2)}.`, d2(Q2)[0], "2a = −4."),
  tf("Des premières différences constantes signifient que la relation est affine.", true, "Le taux de variation est constant."),
  tf("Des deuxièmes différences constantes (non nulles) signifient que la relation est du second degré.", true, "Deuxième différence = 2a."),
  tf("Une relation dont les premières différences sont 2, 4, 6, 8 est affine.", false, "Les premières différences changent; les deuxièmes différences sont constantes (2) : second degré."),
  num(S`Une table du second degré (pas de 1) a une deuxième différence de $8$. Entre $a$.`, 4, "2a = 8."),
  num(S`Une table du second degré (pas de 1) a une deuxième différence de $-2$. Entre $a$.`, -1, "2a = −2."),
  mc(S`Quelle équation est du second degré?`, S`$y=5-x^2$`, [S`$y=5-x$`, S`$y=\frac{x}{2}+1$`, S`$y=3$`], "Plus grande puissance 2."),
  mc(S`Quelle équation est affine?`, S`$y=7x-2$`, [S`$y=x^2-2$`, S`$y=2x^2$`, S`$y=(x+1)^2$`], "Plus grande puissance 1."),
  fill("La variation de y entre deux lignes consécutives d'une table s'appelle la première ____.", ["différence", "difference", "différences", "differences"], "Premières différences."),
  num(S`Table d'une relation affine : $x=0,1,2$; $y=6,\,10,\,14$. Entre $y$ en $x=3$.`, 18, "Ajoute la première différence 4."),
  num(S`Table d'une relation du second degré : $x=0,1,2,3$; $y=0,\,1,\,4,\,9$. Entre $y$ en $x=4$.`, 16, "Premières différences 1, 3, 5, puis 7."),
  mc("Le graphique montre un ensemble de points. Quelle relation convient?", "second degré", ["affine", "ni l'une ni l'autre", "constante"], "Les points se courbent comme une parabole.", planeDoc({ view: { xmin: -1, xmax: 5, ymin: -1, ymax: 18 }, points: [0, 1, 2, 3, 4].map((x) => ({ x, y: x * x + 1, label: `(${x}, ${x * x + 1})`, color: "blue" })), step: { x: 1, y: 2 } })),
  mc("Ces cinq points ont été mesurés lors d'une expérience. Quel type de relation leur convient?", "affine", ["second degré", "ni l'une ni l'autre", "exponentielle"], "Les points sont sur une droite.", planeDoc({ view: { xmin: -1, xmax: 5, ymin: -1, ymax: 12 }, points: [0, 1, 2, 3, 4].map((x) => ({ x, y: 2 * x + 2, label: `(${x}, ${2 * x + 2})`, color: "blue" })), step: { x: 1, y: 1 } })),
  tf(S`$y=x(x+1)-x^2$ est du second degré.`, false, "Elle se simplifie en y = x."),
  num(S`Pour $y=5x+1$, de combien $y$ varie-t-il lorsque $x$ augmente de $1$?`, 5, "La pente."),
];

const Q4 = (x) => x * x - 4 * x + 6, Q5 = (x) => -x * x + 2 * x + 3, Q6 = (x) => 0.5 * x * x;
export const M = [
  num(S`Entre $a$ pour la fonction du second degré ${show(Q4)} ($y=ax^2+bx+c$).`, 1, `Deuxième différence ${d2(Q4)[0]} = 2a.`),
  num(S`Entre $c$ pour la fonction du second degré ${show(Q4)}.`, 6, "c = y(0)."),
  num(S`Entre $b$ pour la fonction du second degré ${show(Q4)}.`, -4, "y(1) = a + b + c: 3 = 1 + b + 6."),
  num(S`Entre $a$ pour ${show(Q5)}.`, -1, "Deuxième différence −2."),
  num(S`Entre $a$ pour ${show(Q6)}.`, 0.5, "Deuxième différence 1 = 2a.", null, 1e-9),
  num(S`Une fonction du second degré vaut $y=2,\,7,\,14,\,23$ en $x=0,1,2,3$. Entre $y$ en $x=4$.`, 34, "Premières différences 5, 7, 9, puis 11."),
  num(S`En $x=0,2,4,6$, une fonction du second degré prend les valeurs $y=1,\,9,\,33,\,73$. Entre $a$.`, 2, "Deuxième différence 16 = 2a(2)² = 8a."),
  mc(S`Trie et classe : $(2,\,9)$, $(0,\,1)$, $(3,\,13)$, $(1,\,5)$.`, "affine", ["second degré", "ni l'une ni l'autre", "on ne peut pas le savoir"], "En ordre : 1, 5, 9, 13 — première différence 4."),
  mc(S`Trie et classe : $(1,\,3)$, $(3,\,19)$, $(0,\,1)$, $(2,\,9)$.`, "second degré", ["affine", "ni l'une ni l'autre", "on ne peut pas le savoir"], "En ordre : 1, 3, 9, 19 — premières 2, 6, 10; deuxièmes 4, 4."),
  ms(S`Choisis toutes les relations du second degré.`, [S`$y=(x-3)(x+1)$`, S`$y=(x+2)^2-x^2$`, S`$y=4-x^2$`, S`$y=x(2-x)+x^2$`, S`$y=2x^2-x$`], [0, 2, 4], "Développe : (x + 2)² − x² = 4x + 4 et x(2 − x) + x² = 2x sont affines."),
  mc(S`Entre $x=5$ et $x=6$, laquelle croît le plus : $y=10x$ ou $y=x^2$?`, S`$y=x^2$ (de 11)`, [S`$y=10x$ (de 10)`, "elles croissent autant l'une que l'autre", "aucune ne croît"], "36 − 25 = 11 > 10."),
  num(S`La première différence de $y=x^2$ de $x=n$ à $x=n+1$ est $2n+1$. Entre sa valeur pour $n=7$.`, 15, "64 − 49."),
  tf(S`Pour toute fonction du second degré avec un pas de 1, deuxième différence $=2a$.`, true, "(a(x+2)² − 2a(x+1)² + ax²) se simplifie en 2a."),
  num(S`On filme une balle : ses hauteurs à $t=0,1,2,3$ sont $1,\,21,\,31,\,31$ m. Entre la deuxième différence.`, -10, "Premières : 20, 10, 0; deuxièmes : −10."),
  num(S`Pour la balle précédente (hauteurs $1,\,21,\,31,\,31$), entre $a$.`, -5, "2a = −10."),
  mc("Les points de la figure proviennent d'une régularité. Quel énoncé est vrai?", "les deuxièmes différences sont constantes", ["les premières différences sont constantes", "les deux rangées sont constantes", "aucune des deux rangées n'est constante"], "Les points 0, 2, 6, 12, 20 ont pour premières différences 2, 4, 6, 8.", planeDoc({ view: { xmin: -1, xmax: 5, ymin: -1, ymax: 22 }, points: [0, 1, 2, 3, 4].map((x) => ({ x, y: x * x + x, label: `(${x}, ${x * x + x})`, color: "blue" })), step: { x: 1, y: 2 } })),
  mc("Quelle relation le graphique montre-t-il?", "second degré, ouverte vers le bas", ["affine décroissante", "second degré, ouverte vers le haut", "ni l'une ni l'autre"], "Une parabole avec un maximum.", planeDoc({ view: { xmin: -3, xmax: 5, ymin: -4, ymax: 6 }, curves: [{ f: (x) => -((x - 1) ** 2) + 4, color: "violet" }] })),
  fill(S`Si les valeurs de $x$ augmentent de $3$ à chaque pas, la deuxième différence de $y=ax^2+bx+c$ est $2a\times\square$. Le nombre manquant est ____.`, ["9"], "2a(3)² = 18a."),
  num(S`Régularité : la figure $n$ a $n^2+n$ points. Combien de points y a-t-il dans la figure $6$?`, 42, "36 + 6."),
  num(S`Une relation affine passe par $(0,\,-2)$ avec une première différence de $3$ (pas de 1). Entre $y$ en $x=10$.`, 28, "y = 3x − 2."),
];
