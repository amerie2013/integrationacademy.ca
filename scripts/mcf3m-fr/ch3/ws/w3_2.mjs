// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/ws/w3_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 3.2 — Solving Quadratic Equations by Graphing (teacher edition)
import { F, pt } from "../../ws/figT.mjs";
const S = String.raw;
const G = (curves, view, pts, step, lines = []) => F({ view, curves: curves.map((f, i) => ({ f, color: ["violet", "blue", "red"][i] })), points: pts, step, lines });

const EXAMPLES = [
  { title: "Deux racines", q: S`Résous $x^2-x-6=0$ à partir du graphique de $y=x^2-x-6$.`,
    fig: G([(x) => x * x - x - 6], { xmin: -4, xmax: 5, ymin: -8, ymax: 8 }, [pt(-2, 0, null, "amber"), pt(3, 0, null, "amber")]),
    steps: [S`\textbf{Règle :} les racines de $ax^2+bx+c=0$ sont les points d'intersection de $y=ax^2+bx+c$ avec l'axe des $x$.`, S`\textbf{Lire :} le graphique coupe l'axe en $x=-2$ et $x=3$.`, S`\textbf{Vérifier :} $4+2-6=0$ \checkmark; $9-3-6=0$ \checkmark`],
    ans: S`$x=-2$ ou $x=3$` },
  { title: "Racine double", q: S`Résous graphiquement $x^2+4x+4=0$.`,
    fig: G([(x) => (x + 2) ** 2], { xmin: -5, xmax: 1, ymin: -1, ymax: 8 }, [pt(-2, 0, null, "amber")]),
    steps: [S`\textbf{Graphique :} $y=(x+2)^2$ touche l'axe à son sommet $(-2,0)$.`, S`Une racine (double) $x=-2$.`, S`\textbf{Vérifier :} $4-8+4=0$ \checkmark`],
    ans: S`$x=-2$` },
  { title: "Aucune racine réelle", q: S`Montre graphiquement que $x^2-2x+5=0$ n'a aucune racine réelle.`,
    fig: G([(x) => x * x - 2 * x + 5], { xmin: -2, xmax: 4, ymin: -1, ymax: 10 }, [pt(1, 4, null, "amber")]),
    steps: [S`$y=(x-1)^2+4$ a pour sommet $(1,4)$ et est ouverte vers le haut.`, S`La plus petite valeur est $4>0$ : le graphique n'atteint jamais l'axe.`, S`Donc aucune racine réelle.`],
    ans: S`aucune racine réelle` },
  { title: "Réécrire d'abord", q: S`Résous $x^2=2x+8$ graphiquement.`,
    fig: G([(x) => x * x], { xmin: -4, xmax: 6, ymin: -2, ymax: 20 }, [pt(-2, 4, null, "amber"), pt(4, 16, null, "amber")], { x: 1, y: 2 }, [{ m: 2, b: 8, color: "blue" }]),
    steps: [S`\textbf{Méthode 1 :} $x^2-2x-8=0$; $y=x^2-2x-8$ coupe l'axe en $-2$ et $4$.`, S`\textbf{Méthode 2 :} $y=x^2$ et $y=2x+8$ se coupent en $(-2,4)$ et $(4,16)$.`, S`\textbf{Vérifier :} $16=8+8$ \checkmark`],
    ans: S`$x=-2$ ou $x=4$` },
  { title: "Estimer", q: S`Estime les racines de $x^2-6x+4=0$ à une décimale près.`,
    fig: G([(x) => x * x - 6 * x + 4], { xmin: -1, xmax: 7, ymin: -6, ymax: 6 }, [pt(3 - Math.sqrt(5), 0, null, "amber"), pt(3 + Math.sqrt(5), 0, null, "amber"), pt(3, -5)]),
    steps: [S`Sommet $(3,-5)$; coupe l'axe entre $0$ et $1$, ainsi qu'entre $5$ et $6$.`, S`\textbf{Table :} $y(0.7)=0.49-4.2+4=0.29$, $y(0.8)=0.64-4.8+4=-0.16$ : racine $\approx0.8$.`, S`\textbf{Symétrie :} autre racine $\approx6-0.76\approx5.2$.`],
    ans: S`$x\approx0.8$ et $x\approx5.2$` },
  { title: "Résoudre f(x) = k", q: S`Pour $f(x)=-x^2+4x+1$, résous graphiquement $f(x)=4$.`,
    fig: G([(x) => -x * x + 4 * x + 1], { xmin: -1, xmax: 5, ymin: -2, ymax: 6 }, [pt(1, 4, null, "amber"), pt(3, 4, null, "amber")], { x: 1, y: 1 }, [{ m: 0, b: 4, color: "green", dash: true }]),
    steps: [S`Trace $y=f(x)$ et $y=4$; elles se coupent en $x=1$ et $x=3$.`, S`\textbf{Algèbre :} $-x^2+4x-3=0\Rightarrow(x-1)(x-3)=0$ \checkmark`],
    ans: S`$x=1$ ou $x=3$` },
  { title: "Nombre de racines d'après le sommet", q: S`Sans résoudre, donne le nombre de racines de (a) $-(x-3)^2+2=0$; (b) $2(x+1)^2+3=0$.`,
    fig: G([(x) => -((x - 3) ** 2) + 2, (x) => 2 * (x + 1) ** 2 + 3], { xmin: -4, xmax: 6, ymin: -4, ymax: 10 }, [pt(3, 2), pt(-1, 3)]),
    steps: [S`(a) ouverte vers le bas à partir de $(3,2)$, au-dessus de l'axe : deux racines.`, S`(b) ouverte vers le haut à partir de $(-1,3)$, au-dessus de l'axe : aucune.`],
    ans: S`(a) deux; (b) aucune` },
  { title: "Projectile", q: S`Une balle : $h(t)=-5t^2+10t+15$. Utilise le graphique pour trouver quand elle touche le sol.`,
    fig: G([(t) => -5 * t * t + 10 * t + 15], { xmin: -0.5, xmax: 4, ymin: -2, ymax: 22 }, [pt(3, 0, null, "amber"), pt(1, 20)], { x: 0.5, y: 2 }),
    steps: [S`Le graphique coupe l'axe des $t$ en $t=3$ (et en $t=-1$, avant le lancer : à rejeter).`, S`\textbf{Vérification :} $-45+30+15=0$ \checkmark`],
    ans: S`$t=3$ s` },
  { title: "Un intervalle à partir d'un graphique", q: S`Pour $h(t)=-5t^2+30t$, quand l'objet est-il à plus de $40$ m?`,
    fig: G([(t) => -5 * t * t + 30 * t], { xmin: -0.5, xmax: 7, ymin: -2, ymax: 50 }, [pt(2, 40, null, "amber"), pt(4, 40, null, "amber")], { x: 1, y: 5 }, [{ m: 0, b: 40, color: "green", dash: true }]),
    steps: [S`$-5t^2+30t=40\Rightarrow t^2-6t+8=0\Rightarrow t=2,\ 4$.`, S`Entre les points d'intersection, la courbe est au-dessus de la droite : $2<t<4$.`],
    ans: S`$2<t<4$` },
];

const PROBLEMS = [
  { level: 1, q: S`Le graphique de $y=x^2+2x-15$ coupe l'axe des $x$ en $-5$ et $3$. Donne les racines de $x^2+2x-15=0$ et vérifies-en une.`, ans: S`$-5$, $3$` },
  { level: 1, q: S`Combien de racines réelles $x^2+9=0$ a-t-elle? Explique à l'aide d'un graphique.`, ans: S`aucune : minimum 9` },
  { level: 1, q: S`Combien de racines réelles $(x-6)^2=0$ a-t-elle?`, ans: S`une : $x=6$` },
  { level: 2, q: S`Résous $x^2-4=3x$ en traçant $y=x^2-3x-4$.`, fig: F({ view: { xmin: -3, xmax: 6, ymin: -8, ymax: 8 } }), ans: S`$-1$, $4$` },
  { level: 2, q: S`Estime les racines de $x^2-3=0$ à une décimale près.`, ans: S`$\pm1.7$` },
  { level: 2, q: S`Utilise $y=x^2$ et $y=x+2$ pour résoudre $x^2=x+2$.`, ans: S`$-1$, $2$` },
  { level: 2, q: S`$h(t)=-5t^2+20t+25$. Quand l'objet touche-t-il le sol?`, ans: S`$t=5$ s` },
  { level: 2, q: S`Pour quelles valeurs de $k$ l'équation $x^2+k=0$ a-t-elle deux racines réelles?`, ans: S`$k<0$` },
  { level: 3, space: 5, q: S`$h(t)=-5t^2+40t$. Trouve l'intervalle de temps pendant lequel l'objet est à plus de $60$ m.`, ans: S`$2<t<6$` },
  { level: 3, space: 5, q: S`Trouve $k$ pour que $x^2-8x+k=0$ ait exactement une racine, et donne-la.`, ans: S`$k=16$, $x=4$` },
  { level: 3, space: 5, q: S`Trace $y=x^2-2x-2$ dans le plan et estime les deux racines à une décimale près.`, fig: F({ view: { xmin: -3, xmax: 5, ymin: -4, ymax: 6 } }), ans: S`$\approx-0.7$, $2.7$` },
  { level: 3, space: 5, q: S`Explique, sans graphique, pourquoi l'équation $-2(x-1)^2-5=0$ n'a aucune racine réelle.`, ans: S`$-2(x-1)^2\le0$, donc le membre de gauche vaut au plus $-5$` },
  { level: 3, space: 5, q: S`Les graphiques de $y=x^2-1$ et $y=-x^2+7$ se coupent en deux points. Trouve-les.`, ans: S`$2x^2=8$: $(\pm2,\,3)$` },
];

export const WS = {
  code: "3.2",
  title: "Résoudre des équations du second degré graphiquement",
  bigideas: S`Les racines d'une équation du second degré $ax^2+bx+c=0$ sont les points d'intersection de $y=ax^2+bx+c$ avec l'axe des $x$ (les zéros). Une parabole peut couper l'axe deux fois, le toucher une fois ou le manquer; une équation du second degré a donc deux racines réelles, une seule ou aucune. On résout les équations comme $f(x)=k$ là où le graphique coupe la droite $y=k$.`,
  goals: ["Relier les racines et les points d'intersection avec l'axe des $x$.", "Résoudre graphiquement, y compris des équations à réécrire.", "Compter les racines réelles.", "Estimer et vérifier des racines."],
  curriculum: "A1.5, A1.7, A1.8",
  vocab: [["Racine", "solution d'une équation"], ["Zéro", "valeur de $x$ telle que $y=0$"], ["Racine double", "le graphique touche l'axe"], ["Intersection", "point commun à deux graphiques"]],
  hook: S`Esquisse trois paraboles : une qui coupe l'axe des $x$, une qui le touche et une qui le manque. Quelles équations chacune pourrait-elle représenter?`,
  concepts: [
    ["1. Racines = points d'intersection avec l'axe des $x$", S`Trace $y=ax^2+bx+c$ et lis où $y=0$.
${G([(x) => x * x - 2 * x - 3, (x) => (x - 1) ** 2, (x) => x * x - 2 * x + 3], { xmin: -2, xmax: 4, ymin: -5, ymax: 7 }, [])}`],
    ["2. Deux graphiques", S`Pour résoudre $f(x)=g(x)$, trace les deux et lis les coordonnées $x$ des points d'intersection.`],
    ["3. Estimations", S`Lorsqu'une racine se trouve entre les lignes du quadrillage, utilise une table de valeurs pour la préciser, et la symétrie par rapport à l'axe pour trouver l'autre racine.`],
  ],
  tips: ["Exigez de réécrire l'équation avant de tracer une seule fonction.", "Les élèves donnent souvent l'intersection avec l'axe des $y$; demandez « où a-t-on $y=0$? »", "Utilisez un outil graphique pour confirmer les esquisses."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
