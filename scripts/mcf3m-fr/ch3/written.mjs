// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/written.mjs — modifier i18n/, pas ce fichier.
// MCF3M chapter 3 written-response questions (Part C of printed tests), each with a figure and a marking guide.
import { planeDoc, areaBox } from "../figs.mjs";
import { lesson } from "../plan.mjs";
const S = String.raw;
const W = (code, difficulty, points, prompt, feedback, fig) => ({ topic: lesson(code).full, difficulty, points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });

export const WRITTEN = [
  W("3.1", "medium", 4, S`Pour $y=-2(x-1)(x-7)$ : (a) zéros; (b) axe et sommet; (c) intersection avec l'axe des $y$; (d) esquisse dans le plan.`,
    S`(a) $1$, $7$. (b) $x=4$; $(4,18)$. (c) $-14$. (d) parabole ouverte vers le bas qui passe par ces points. [1, 1, 1, 1.]`,
    planeDoc({ view: { xmin: -1, xmax: 9, ymin: -16, ymax: 20 }, step: { x: 1, y: 4 } })),
  W("3.1", "hard", 5, S`La parabole illustrée a pour zéros $-3$ et $5$ et passe par $(1,\,8)$. (a) Trouve son équation sous forme factorisée et sous forme générale. (b) Trouve son sommet. (c) Trouve une deuxième parabole qui a les mêmes zéros et pour sommet $(1,\,-24)$.`,
    S`(a) $8=a(4)(-4)$, $a=-\tfrac12$: $y=-\tfrac12(x+3)(x-5)=-\tfrac12x^2+x+7.5$. (b) $(1,8)$. (c) $a=\tfrac32$: $y=\tfrac32(x+3)(x-5)$. [2, 1, 2.]`,
    planeDoc({ view: { xmin: -5, xmax: 7, ymin: -4, ymax: 10 }, curves: [{ f: (x) => -0.5 * (x + 3) * (x - 5), color: "violet" }], points: [{ x: 1, y: 8, label: "(1, 8)", color: "amber" }] })),
  W("3.2", "medium", 4, S`Utilise le graphique de $y=x^2-x-6$ pour résoudre $x^2-x-6=0$ et $x^2-x-6=6$. Vérifie une racine de chacune.`,
    S`$-2$, $3$; la droite $y=6$ coupe la courbe en $-3$, $4$. Vérifications : $9-3-6=0$, $16-4-6=6$. [2, 2.]`,
    planeDoc({ view: { xmin: -5, xmax: 6, ymin: -8, ymax: 10 }, curves: [{ f: (x) => x * x - x - 6, color: "violet" }], lines: [{ m: 0, b: 6, color: "green", dash: true }], step: { x: 1, y: 2 } })),
  W("3.2", "hard", 5, S`(a) Pour quelles valeurs de $k$ l'équation $x^2-4x+k=0$ a-t-elle deux racines, une seule ou aucune? (b) Estime les racines de $x^2-4x+2=0$ à une décimale près. (c) Explique les deux réponses à l'aide du graphique de $y=x^2-4x$.`,
    S`(a) deux si $k<4$, une si $k=4$, aucune si $k>4$. (b) $\approx0.6$, $3.4$. (c) la droite $y=-k$ coupe $y=x^2-4x$ (minimum $-4$) deux fois, une fois ou jamais. [2, 2, 1.]`,
    planeDoc({ view: { xmin: -1, xmax: 5, ymin: -5, ymax: 5 }, curves: [{ f: (x) => x * x - 4 * x, color: "violet" }] })),
  W("3.3", "medium", 4, S`Résous en factorisant et vérifie : (a) $x^2+5x=24$; (b) $3x^2-11x-4=0$. (c) Marque les racines de (b) sur son graphique.`,
    S`(a) $(x+8)(x-3)$ : $-8$, $3$. (b) $(3x+1)(x-4)$ : $-\tfrac13$, $4$. (c) points d'intersection à ces valeurs. [2, 1, 1.]`,
    planeDoc({ view: { xmin: -2, xmax: 6, ymin: -16, ymax: 10 }, curves: [{ f: (x) => 3 * x * x - 11 * x - 4, color: "violet" }], step: { x: 1, y: 2 } })),
  W("3.3", "hard", 5, S`(a) Résous $100x^2=115x+35$. (b) Résous $(x-2)(x+5)=8$. (c) Explique pourquoi diviser $5x^2=30x$ par $x$ est une erreur, et résous-la correctement.`,
    S`(a) $5(5x-7)(4x+1)=0$ : $1.4$, $-0.25$. (b) $x^2+3x-18=0$ : $3$, $-6$. (c) on perd $x=0$; $5x(x-6)=0$ : $0$, $6$. [2, 2, 1.]`,
    planeDoc({ view: { xmin: -1, xmax: 2, ymin: -70, ymax: 40 }, curves: [{ f: (x) => 100 * x * x - 115 * x - 35, color: "violet" }], step: { x: 0.5, y: 10 } })),
  W("3.4", "medium", 4, S`Un jardin de $16$ m sur $10$ m est entouré d'un sentier de largeur uniforme; l'aire totale est de $280$ m². (a) Écris une équation. (b) Trouve la largeur du sentier, en rejetant toute racine impossible.`,
    S`(a) $(16+2x)(10+2x)=280$. (b) $x^2+13x-30=0$: $(x+15)(x-2)$: $2$ m. [2, 2.]`,
    areaBox(["16", "+2x"], ["10", "+2x"], [["160", "20x"], ["32x", "4x²"]])),
  W("3.4", "hard", 6, S`La hauteur d'une balle est $h(t)=-5t^2+40t+5$ (graphique illustré). (a) Quand est-elle à plus de $65$ m? (b) Quelle est sa hauteur maximale? (c) Quand touche-t-elle le sol (une décimale)? (d) Explique pourquoi on rejette une racine.`,
    S`(a) $t^2-8t+12=0$ : $2<t<6$. (b) $t=4$ : $85$ m. (c) $t\approx8.1$ s. (d) la racine négative est avant le lancer. [2, 1, 2, 1.]`,
    planeDoc({ view: { xmin: -0.5, xmax: 9, ymin: -5, ymax: 95 }, curves: [{ f: (t) => -5 * t * t + 40 * t + 5, a: 0, b: 8.12, color: "violet" }], lines: [{ m: 0, b: 65, color: "green", dash: true }], step: { x: 1, y: 10 } })),
  W("3.5", "medium", 4, S`On modélise les données illustrées à l'aide de leurs zéros. (a) Estime les zéros et écris $y=a(x-r)(x-s)$ à l'aide du point $(2,\,12)$. (b) Trouve le résidu en $(4,\,15.8)$.`,
    S`(a) zéros $0$, $8$ : $12=a(2)(-6)$, $a=-1$ : $y=-x(x-8)$. (b) valeur prédite $16$; résidu $-0.2$. [3, 1.]`,
    planeDoc({ view: { xmin: -0.5, xmax: 8.5, ymin: -1, ymax: 18 }, points: [[0, 0.2], [1, 7.1], [2, 12], [3, 14.8], [4, 15.8], [5, 15.1], [6, 12.2], [7, 6.8], [8, -0.1]].map(([x, y]) => ({ x, y, label: "", color: "blue" })), step: { x: 1, y: 2 } })),
  W("3.5", "hard", 5, S`Un câble est suspendu entre deux tours distantes de $100$ m, à $4$ m au-dessus de la route au milieu et à $54$ m aux tours. (a) Modélise-le. (b) Trouve sa hauteur à $20$ m d'une tour. (c) Explique pourquoi il ne faut pas utiliser le modèle au-delà des tours.`,
    S`(a) $y=0.02(x-50)^2+4$. (b) $0.02(900)+4=22$ m. (c) le câble se termine aux tours : extrapolation. [2, 2, 1.]`,
    planeDoc({ view: { xmin: -5, xmax: 105, ymin: 0, ymax: 60 }, curves: [{ f: (x) => 0.02 * (x - 50) ** 2 + 4, a: 0, b: 100, color: "violet" }], step: { x: 10, y: 10 } })),
];
