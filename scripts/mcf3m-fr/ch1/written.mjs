// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/written.mjs — modifier i18n/, pas ce fichier.
// MCF3M chapter 1 written-response questions (Part C of printed tests). Each has a figure and a marking guide.
import { planeDoc, mapDoc, P } from "../figs.mjs";
import { lesson } from "../plan.mjs";
const S = String.raw;
const W = (code, difficulty, points, prompt, feedback, fig) => ({ topic: lesson(code).full, difficulty, points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });
const side = (h, k, c = "violet") => [{ f: (x) => k + Math.sqrt(x - h), a: h, color: c }, { f: (x) => k - Math.sqrt(x - h), a: h, color: c }];

export const WRITTEN = [
  W("1.1", "medium", 4, S`(a) Décide si le diagramme sagittal représente une fonction, et explique. (b) Donne son domaine et son image. (c) Change une flèche pour qu'il devienne une fonction.`,
    S`(a) Pas une fonction : l'entrée $1$ a deux sorties. (b) $D=\{-2,1,3\}$, $I=\{0,4,5\}$. (c) p. ex. enlever $1\to5$. [2, 1, 1.]`,
    mapDoc([[-2, 0], [1, 4], [1, 5], [3, 0]])),
  W("1.1", "hard", 5, S`Pour $x=(y-2)^2-1$ : (a) isole $y$; (b) explique, à l'aide du test de la droite verticale, pourquoi ce n'est pas une fonction, en nommant deux points qui ont la même entrée; (c) donne la seule entrée qui a une seule sortie.`,
    S`(a) $y=2\pm\sqrt{x+1}$. (b) $x=3$ donne $(3,4)$ et $(3,0)$. (c) $x=-1$. [2, 2, 1.]`,
    planeDoc({ view: { xmin: -2, xmax: 6, ymin: -2, ymax: 6 }, curves: side(-1, 2) })),
  W("1.2", "medium", 4, S`$f(x)=-x^2+6x-5$ (graphique illustré). (a) Trouve $f(1)$ et $f(4)$. (b) Résous $f(x)=3$. (c) Explique comment la partie (b) se voit sur le graphique.`,
    S`(a) $0$, $3$. (b) $x^2-6x+8=0$ : $x=2$ ou $4$. (c) la droite $y=3$ coupe la courbe en $x=2$ et $x=4$. [1, 2, 1.]`,
    planeDoc({ view: { xmin: -1, xmax: 7, ymin: -6, ymax: 5 }, curves: [{ f: (x) => -x * x + 6 * x - 5, color: "violet" }] })),
  W("1.2", "hard", 5, S`La hauteur d'une fusée est $h(t)=-5t^2+50t$ m. (a) Trouve et interprète $h(3)$. (b) Trouve quand la fusée est à $80$ m de hauteur. (c) Trouve $h(12)$ et explique pourquoi cette valeur montre une limite du modèle.`,
    S`(a) $105$ : $105$ m après $3$ s. (b) $t^2-10t+16=0$ : $t=2$, $t=8$. (c) $-120$ : hauteur négative, la fusée a touché le sol à $t=10$. [1, 2, 2.]`,
    planeDoc({ view: { xmin: 0, xmax: 11, ymin: -5, ymax: 135 }, curves: [{ f: (t) => -5 * t * t + 50 * t, a: 0, b: 10, color: "violet" }], step: { x: 1, y: 10 }, xlabel: "t (s)", ylabel: "h (m)" })),
  W("1.3", "medium", 4, S`Donne le domaine et l'image de chacune : (a) $y=2(x+1)^2-6$; (b) le graphique illustré (point plein en $(-4,\,1)$, point vide en $(2,\,-5)$); (c) $y=-x+3$.`,
    S`(a) $\mathbb{R}$; $y\ge-6$. (b) $-4\le x<2$; $-5<y\le1$. (c) $\mathbb{R}$; $\mathbb{R}$. [1, 2, 1.]`,
    planeDoc({ view: { xmin: -5, xmax: 3, ymin: -6, ymax: 3 }, segs: [{ pts: [[-4, 1], [2, -5]], color: "violet" }], points: [{ x: -4, y: 1, label: "plein", color: "violet" }, { x: 2, y: -5, label: "vide", color: "red" }] })),
  W("1.3", "hard", 5, S`On botte un ballon à partir du sol : $h(t)=-4.9t^2+14.7t$. (a) Quand touche-t-il le sol? (b) Trouve sa hauteur maximale. (c) Donne le domaine et l'image dans ce contexte et explique chaque restriction.`,
    S`(a) $t=3$ s. (b) en $t=1.5$ : $11.025$ m. (c) $0\le t\le3$ (du botté à l'atterrissage); $0\le h\le11.025$ (du sol au sommet). [1, 2, 2.]`,
    planeDoc({ view: { xmin: -0.3, xmax: 3.5, ymin: -1, ymax: 13 }, curves: [{ f: (t) => -4.9 * t * t + 14.7 * t, a: 0, b: 3, color: "violet" }], step: { x: 0.5, y: 1 }, xlabel: "t (s)", ylabel: "h (m)" })),
  W("1.4", "medium", 4, S`Pour $x=0,1,2,3,4$, les valeurs sont $y=-2,\,1,\,6,\,13,\,22$. (a) Montre à l'aide d'une table de différences que la relation est du second degré. (b) Trouve $a$, $b$, $c$. (c) Prédis $y$ en $x=5$.`,
    S`(a) Premières $3,5,7,9$; deuxièmes $2$. (b) $a=1$, $c=-2$, $b=2$ : $y=x^2+2x-2$. (c) $33$. [2, 1, 1.]`,
    planeDoc({ view: { xmin: -1, xmax: 6, ymin: -3, ymax: 35 }, points: [[0, -2], [1, 1], [2, 6], [3, 13], [4, 22]].map(([x, y]) => P(x, y)), step: { x: 1, y: 5 } })),
  W("1.4", "hard", 5, S`Une suite de figures formées de points vérifie $D(1)=4$, $D(2)=10$, $D(3)=18$, $D(4)=28$. (a) Montre que la régularité est du second degré. (b) Trouve une formule. (c) Quelle figure a $108$ points?`,
    S`(a) Premières $6,8,10$; deuxièmes $2$. (b) $D(n)=n^2+3n$. (c) $n^2+3n-108=0$ : $n=9$. [1, 2, 2.]`,
    planeDoc({ view: { xmin: 0, xmax: 6, ymin: 0, ymax: 40 }, points: [[1, 4], [2, 10], [3, 18], [4, 28]].map(([x, y]) => P(x, y)), step: { x: 1, y: 5 } })),
  W("1.5", "medium", 4, S`Les paraboles rouge et bleue sont chacune obtenues par une seule transformation de $y=x^2$ (gris). (a) Écris les deux équations. (b) Décris chaque transformation. (c) Donne l'image de $(2,\,4)$ dans chaque cas.`,
    S`(a) rouge $y=(x-3)^2$; bleue $y=\tfrac12x^2$. (b) 3 vers la droite; compression de facteur $\tfrac12$. (c) $(5,4)$; $(2,2)$. [2, 1, 1.]`,
    planeDoc({ view: { xmin: -4, xmax: 7, ymin: -1, ymax: 9 }, curves: [{ f: (x) => x * x, color: "gray" }, { f: (x) => (x - 3) ** 2, color: "red" }, { f: (x) => 0.5 * x * x, color: "blue" }] })),
  W("1.5", "hard", 5, S`(a) $y=(x-h)^2$ passe par $(1,\,16)$ et $(9,\,16)$; trouve $h$. (b) $y=ax^2$ passe par $(-4,\,-8)$; trouve $a$ et décris la transformation. (c) $y=x^2+k$ touche la droite $y=4x$; trouve $k$.`,
    S`(a) $h=5$. (b) $a=-\tfrac12$ : compression de facteur $\tfrac12$, réflexion. (c) $x^2-4x+k=0$ a une seule racine : $k=4$. [1, 2, 2.]`,
    planeDoc({ view: { xmin: -1, xmax: 10, ymin: -1, ymax: 18 }, curves: [{ f: (x) => (x - 5) ** 2, color: "violet" }], points: [P(1, 16), P(9, 16)], step: { x: 1, y: 2 } })),
  W("1.6", "medium", 4, S`Trace $y=-2(x-1)^2+8$ dans le plan à l'aide de la régularité des pas. Donne le sommet, l'axe, les points d'intersection avec les axes, le domaine et l'image.`,
    S`Sommet $(1,8)$; axe $x=1$; coupe l'axe des $x$ en $-1$, $3$; coupe l'axe des $y$ en $6$; $D=\mathbb{R}$; $y\le8$. [2, 2.]`,
    planeDoc({ view: { xmin: -3, xmax: 5, ymin: -2, ymax: 10 } })),
  W("1.6", "hard", 6, S`L'arche parabolique d'un pont a une portée de $24$ m et une hauteur de $9$ m. (a) Choisis des axes et écris son équation sous forme canonique. (b) Trouve la hauteur à $4$ m d'un pied. (c) Un bateau de $8$ m de largeur et de $7.5$ m de hauteur passe au centre, sous l'arche. Peut-il passer?`,
    S`(a) pieds $(0,0),(24,0)$, sommet $(12,9)$ : $h=-\tfrac1{16}(x-12)^2+9$. (b) $h(4)=-4+9=5$ m. (c) en $x=8$ : $-1+9=8>7.5$ : il passe. [2, 2, 2.]`,
    planeDoc({ view: { xmin: -2, xmax: 26, ymin: -1, ymax: 11 }, curves: [{ f: (x) => -((x - 12) ** 2) / 16 + 9, a: 0, b: 24, color: "violet" }], step: { x: 2, y: 1 } })),
];
