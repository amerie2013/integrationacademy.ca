// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/h1_4.mjs — modifier i18n/, pas ce fichier.
// 1.4 Comparing Linear and Quadratic Relations — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const pts = (f, xs) => xs.map((x) => ({ x, y: f(x), label: `(${x}, ${f(x)})`, color: "blue" }));

export const TOPIC = "1.4 Comparer les relations affines et du second degré";
export const Q = [
  num(S`En $x=0,3,6,9$, une fonction du second degré prend les valeurs $y=4,\,31,\,112,\,247$. Entre $a$.`, 3, "Deuxième différence 54 = 2a(3)² = 18a."),
  num(S`Une fonction du second degré vérifie $y(0)=3$, sa première différence est $-5$ de $x=0$ à $1$, et sa deuxième différence est $4$. Entre $y(4)$.`, 7, "Premières différences −5, −1, 3, 7 : 3, −2, −3, 0, 7."),
  mx(S`Trouve la fonction du second degré $y=ax^2+bx+c$ qui passe par $x=0,1,2$ : $y=5,\,4,\,7$.`, "2*x^2-3*x+5", "Deuxième différence 4 ⇒ a = 2; c = 5; 2 + b + 5 = 4 ⇒ b = −3."),
  mx(S`Trouve la fonction du second degré qui passe par $x=0,1,2$ : $y=-1,\,-4,\,-9$.`, "-x^2-2*x-1", "Deuxième différence −2 ⇒ a = −1; c = −1; −1 + b − 1 = −4 ⇒ b = −2."),
  num(S`Pour $y=ax^2+bx+c$ (pas de 1), la première différence de $x$ à $x+1$ est $2ax+a+b$. Si les différences à partir de $x=0$ sont $7,\,11,\,15$, entre $b$.`, 5, "2a = 4 ⇒ a = 2; la première différence en x = 0 est a + b = 7."),
  num(S`Les hauteurs d'une balle à $t=0,1,2,3$ s sont $3,\,23,\,33,\,33$ m. Entre la hauteur maximale (m).`, 34.25, "a = −5, h = −5t² + 25t + 3; sommet t = 2.5 : −31.25 + 62.5 + 3.", null, 0.01),
  num(S`Pour la même balle ($h=-5t^2+25t+3$), entre le temps auquel la hauteur est maximale (s).`, 2.5, "Symétrie : h(2) = h(3), donc le sommet est en t = 2.5.", null, 1e-9),
  mc("La table montre le nombre de poignées de main H lorsque n personnes se serrent toutes la main une fois : n = 2, 3, 4, 5 donnent H = 1, 3, 6, 10. De quel type de relation s'agit-il?", "second degré", ["affine", "ni l'une ni l'autre", "exponentielle"], "Premières 2, 3, 4; deuxièmes 1, 1 : second degré avec a = ½."),
  num(S`Poignées de main : $H(n)=\frac{n(n-1)}{2}$. Entre le nombre de poignées de main entre $20$ personnes.`, 190, "20 · 19 / 2."),
  ms("Choisis tous les énoncés VRAIS.", ["une relation affine a des deuxièmes différences de 0", "une relation du second degré peut avoir une première différence constante", "si les deuxièmes différences sont −6 (pas de 1), la parabole est ouverte vers le bas", "la deuxième différence ne dépend ni de b ni de c"], [0, 2, 3], "Les fonctions du second degré ont des premières différences variables."),
  mc("Quel graphique correspond à une relation dont les premières différences sont 9, 7, 5, 3 (pas de 1)?", "une parabole ouverte vers le bas", ["une droite descendante", "une parabole ouverte vers le haut", "une droite ascendante"], "Deuxièmes différences −2 : a = −1.", planeDoc({ view: { xmin: -1, xmax: 6, ymin: -1, ymax: 28 }, curves: [{ f: (x) => -x * x + 10 * x, color: "violet" }], step: { x: 1, y: 4 } })),
  num(S`Un motif de carrelage vérifie $T(1)=3$, $T(2)=8$, $T(3)=15$, $T(4)=24$. Entre $T(10)$.`, 120, "T(n) = n² + 2n = n(n + 2)."),
  num(S`Pour $T(n)=n^2+2n$, quel numéro de figure a $143$ tuiles?`, 11, "n(n + 2) = 143 = 11 · 13."),
  mc("Pour les données de la figure, un modèle du second degré est-il exact ou approximatif?", "approximatif : les deuxièmes différences sont proches, mais pas égales", ["exact : les deuxièmes différences sont égales", "affine : les premières différences sont égales", "ni l'un ni l'autre : aucune régularité"], "Les valeurs 2, 6.1, 14, 25.9, 42 donnent les deuxièmes différences 3.8, 4.0, 4.2.", planeDoc({ view: { xmin: -1, xmax: 5, ymin: -1, ymax: 45 }, points: [[0, 2], [1, 6.1], [2, 14], [3, 25.9], [4, 42]].map(([x, y]) => ({ x, y, label: `(${x}, ${y})`, color: "blue" })), step: { x: 1, y: 5 } })),
  num(S`En $x=0,2,4,6$, une relation vaut $y=-3,\,1,\,5,\,9$. Entre sa pente.`, 2, "Première différence 4 par pas de 2."),
  tf(S`Si une table de pas $0.5$ a une deuxième différence de $1$, alors $a=2$.`, true, "2a(0.5)² = a/2 = 1."),
  num(S`La table de $y=ax^2$ avec un pas de $h=2$ a une deuxième différence de $12$. Entre $a$.`, 1.5, "2a · 4 = 12.", null, 1e-9),
  mc("Cubes peints : on trempe un cube n × n × n dans la peinture. Quelle quantité est du second degré en n?", "les cubes ayant exactement une face peinte", ["les cubes ayant trois faces peintes", "les cubes sans peinture", "le nombre total de cubes"], "Une face : 6(n − 2)²; trois faces : toujours 8; aucune : (n − 2)³.", planeDoc({ view: { xmin: 1, xmax: 7, ymin: -5, ymax: 160 }, points: pts((n) => 6 * (n - 2) ** 2, [2, 3, 4, 5, 6]), step: { x: 1, y: 20 } })),
  num(S`Données de profit : $x=1,2,3,4$ (milliers d'unités) donnent $P=5,\,12,\,15,\,14$ (milliers de dollars). Entre $a$.`, -2, "Premières 7, 3, −1; deuxièmes −4 : a = −2."),
  mc("Pour les données de profit P = 5, 12, 15, 14 en x = 1, 2, 3, 4, où le profit est-il le plus grand, par symétrie?", "x = 3.25", ["x = 3", "x = 4", "x = 2.5"], "P = −2x² + 13x − 6; sommet x = 13/4.", planeDoc({ view: { xmin: 0, xmax: 6, ymin: -2, ymax: 18 }, curves: [{ f: (x) => -2 * x * x + 13 * x - 6, a: 0.5, b: 6, color: "violet" }], points: pts((x) => -2 * x * x + 13 * x - 6, [1, 2, 3, 4]), step: { x: 1, y: 2 } })),
];
