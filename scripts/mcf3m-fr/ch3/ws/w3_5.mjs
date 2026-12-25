// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/ws/w3_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 3.5 — Quadratic Models from Data (teacher edition)
import { F, pt } from "../../ws/figT.mjs";
const S = String.raw;
const D = (arr) => arr.map(([x, y]) => ({ x, y, label: "", color: "blue" }));
const M = (f, view, data, a, b, step, extra = []) => F({ view, curves: [{ f, a, b, color: "violet" }], points: [...D(data), ...extra], step });

const EXAMPLES = [
  { title: "Modèle à partir des zéros", q: S`Les hauteurs d'une balle : $(0,0)$, $(1,15)$, $(2,24)$, $(3,27)$, $(4,24)$, $(5,15)$, $(6,0)$. Écris un modèle.`,
    fig: M((t) => -3 * t * (t - 6), { xmin: -0.5, xmax: 7, ymin: -2, ymax: 30 }, [[0, 0], [1, 15], [2, 24], [3, 27], [4, 24], [5, 15], [6, 0]], 0, 6, { x: 1, y: 5 }),
    steps: [S`\textbf{Zéros} $0$ et $6$ : $h=at(t-6)$.`, S`\textbf{Utiliser $(3,27)$ :} $27=a(3)(-3)\Rightarrow a=-3$.`, S`$h=-3t(t-6)$. \textbf{Tester $(1,15)$ :} $-3(1)(-5)=15$ \checkmark`],
    ans: S`$h=-3t(t-6)$` },
  { title: "Modèle à partir d'un sommet", q: S`Des données ont leur maximum près de $(4,\,10)$ et passent par $(0,\,2)$. Écris un modèle sous forme canonique.`,
    fig: M((x) => -0.5 * (x - 4) ** 2 + 10, { xmin: -1, xmax: 9, ymin: -1, ymax: 12 }, [[0, 2], [2, 8.1], [4, 9.9], [6, 8], [8, 2.2]], -0.5, 8.5),
    steps: [S`$y=a(x-4)^2+10$.`, S`$2=16a+10\Rightarrow a=-0.5$.`, S`$y=-0.5(x-4)^2+10$. \textbf{Tester $(6,8)$ :} $-2+10=8$ \checkmark`],
    ans: S`$y=-0.5(x-4)^2+10$` },
  { title: "Résidus", q: S`Pour le modèle $y=-0.5(x-4)^2+10$, trouve les résidus en $(2,\,8.1)$ et $(8,\,2.2)$.`,
    fig: M((x) => -0.5 * (x - 4) ** 2 + 10, { xmin: -1, xmax: 9, ymin: -1, ymax: 12 }, [[2, 8.1], [8, 2.2]], -0.5, 8.5),
    steps: [S`\textbf{Prédictions :} $y(2)=-2+10=8$; $y(8)=-8+10=2$.`, S`\textbf{Résidus} (réel $-$ prédit) : $8.1-8=0.1$; $2.2-2=0.2$.`, S`Petits et tous deux positifs : le modèle sous-estime légèrement à ces endroits.`],
    ans: S`$0.1$ et $0.2$` },
  { title: "Choisir le point pour trouver $a$", q: S`Pourquoi ne peut-on pas utiliser le sommet $(4,10)$ lui-même pour trouver $a$ dans $y=a(x-4)^2+10$?`,
    fig: M((x) => -0.5 * (x - 4) ** 2 + 10, { xmin: -1, xmax: 9, ymin: -1, ymax: 12 }, [[4, 10]], -0.5, 8.5),
    steps: [S`En substituant $(4,10)$ : $10=a(0)^2+10$, c'est-à-dire $10=10$ pour chaque $a$.`, S`Il faut donc un autre point pour fixer la largeur.`],
    ans: S`il donne $10=10$ (aucun renseignement sur $a$)` },
  { title: "Une parabole est-elle sensée?", q: S`La population (en milliers) d'une ville à $t=0,5,10,15$ ans : $10,\,13,\,17,\,22$. Un élève ajuste une parabole ouverte vers le haut. Commente la prédiction de $t=-20$.`,
    fig: M((t) => 0.02 * t * t + 0.5 * t + 10, { xmin: -30, xmax: 20, ymin: 0, ymax: 30 }, [[0, 10], [5, 13], [10, 17], [15, 22]], -30, 20, { x: 5, y: 5 }),
    steps: [S`Une parabole ouverte vers le haut a un minimum; en remontant dans le temps, elle remonterait donc.`, S`En $t=-20$ : $0.02(400)-10+10=8$, et plus tôt encore le modèle prédirait une croissance vers le passé.`, S`L'extrapolation loin à l'extérieur de $0\le t\le15$ n'est pas fiable.`],
    ans: S`extrapolation non fiable` },
  { title: "Interpoler ou extrapoler", q: S`On a construit un modèle $d=0.5v^2+v$ pour $2\le v\le10$. Prédis $d$ en $v=6$ et $v=30$ et juge chaque prédiction.`,
    fig: M((v) => 0.5 * v * v + v, { xmin: 0, xmax: 32, ymin: 0, ymax: 500 }, [[6, 24]], 2, 10, { x: 5, y: 50 }, [pt(30, 480, null, "red")]),
    steps: [S`$d(6)=18+6=24$ : interpolation, fiable.`, S`$d(30)=450+30=480$ : extrapolation, non fiable.`],
    ans: S`$24$ (fiable), $480$ (non fiable)` },
  { title: "Comparer deux modèles", q: S`Point des données $(5,\,37)$. Que donne le modèle A : $y=-2(x-1)(x-9)+5$? Que donne le modèle B : $y=-1.9x^2+19x-8$? Lequel est le plus proche?`,
    fig: M((x) => -2 * (x - 1) * (x - 9) + 5, { xmin: 0, xmax: 10, ymin: -5, ymax: 45 }, [[5, 37]], 0, 10, { x: 1, y: 5 }),
    steps: [S`A : $-2(4)(-4)+5=37$ : résidu $0$.`, S`B : $-47.5+95-8=39.5$ : résidu $-2.5$.`, S`Le modèle A s'ajuste mieux à ce point.`],
    ans: S`A ($37$) est plus proche que B ($39.5$)` },
  { title: "Un pont", q: S`Une arche parabolique a une portée de $60$ m et une hauteur de $18$ m. Modélise-la avec le pied gauche à l'origine et trouve la hauteur à $15$ m d'un pied.`,
    fig: M((x) => -0.02 * x * (x - 60), { xmin: -2, xmax: 62, ymin: -1, ymax: 20 }, [], 0, 60, { x: 10, y: 2 }, [pt(30, 18, null, "amber"), pt(15, 13.5)]),
    steps: [S`$h=ax(x-60)$; en $x=30$ : $18=a(30)(-30)\Rightarrow a=-0.02$.`, S`$h(15)=-0.02(15)(-45)=13.5$ m.`],
    ans: S`$h=-0.02x(x-60)$; $13.5$ m` },
  { title: "Recueillir ses propres données", q: S`Décris comment recueillir des données pour un modèle du second degré avec une balle qui monte une rampe et une vidéo prise au téléphone.`,
    fig: M((t) => -0.4 * (t - 2.5) ** 2 + 2.5, { xmin: -0.2, xmax: 5.2, ymin: -0.2, ymax: 3 }, [[0, 0], [1, 1.6], [2, 2.4], [3, 2.4], [4, 1.6], [5, 0]], 0, 5, { x: 1, y: 0.5 }),
    steps: [S`Note la distance de la balle sur la rampe à chaque seconde à partir des images de la vidéo.`, S`Trace la distance en fonction du temps; attends-toi à une parabole (elle ralentit, s'arrête, revient).`, S`Trouve le sommet (point le plus haut) et utilise un point du début pour trouver $a$.`],
    ans: S`placer les points, trouver le sommet, ajuster $y=a(t-h)^2+k$` },
];

const PROBLEMS = [
  { level: 1, q: S`Des données ont pour zéros $0$ et $8$ et passent par $(4,\,32)$. Trouve $a$ dans $y=ax(x-8)$.`, ans: S`$a=-2$` },
  { level: 1, q: S`Des données ont leur maximum en $(2,\,9)$ et passent par $(0,\,1)$. Trouve $a$ dans $y=a(x-2)^2+9$.`, ans: S`$a=-2$` },
  { level: 1, q: S`Un modèle prédit $14.6$ là où la valeur réelle est $15.0$. Trouve le résidu.`, ans: S`$0.4$` },
  { level: 2, q: S`Données : $(0,1)$, $(1,4)$, $(2,5)$, $(3,4)$, $(4,1)$. Écris un modèle sous forme canonique et vérifie un point.`, ans: S`$y=-(x-2)^2+5$` },
  { level: 2, q: S`Des données ont pour zéros $-1$ et $5$ et passent par $(2,\,18)$. Écris le modèle.`, ans: S`$y=-2(x+1)(x-5)$` },
  { level: 2, q: S`Place les données $(0,10)$, $(1,6)$, $(2,4)$, $(3,4)$, $(4,6)$, $(5,10)$ et écris un modèle.`, fig: F({ view: { xmin: -1, xmax: 6, ymin: 0, ymax: 12 } }), ans: S`$y=(x-2.5)^2+3.75$` },
  { level: 2, q: S`Explique pourquoi il n'est pas raisonnable d'extrapoler le modèle de hauteur d'une balle jusqu'à $t=20$ s.`, ans: S`la balle a touché le sol; hauteurs négatives` },
  { level: 2, q: S`Une arche de $40$ m de largeur mesure $10$ m de hauteur. Trouve un modèle dont les pieds sont en $0$ et $40$.`, ans: S`$h=-\tfrac1{40}x(x-40)$` },
  { level: 3, space: 5, q: S`Données : $(1,12)$, $(2,20)$, $(3,24)$, $(4,24)$, $(5,20)$, $(6,12)$. Trouve un modèle sous forme factorisée et sers-t'en pour prédire où les données coupent zéro.`, ans: S`$y=-2(x)(x-7)$; zéros $0$ et $7$` },
  { level: 3, space: 5, q: S`Deux modèles des mêmes données prédisent $50$ et $46$ en $x=3$; la valeur réelle est $47$. Quel modèle s'ajuste mieux à cet endroit, et pourquoi pourrait-il quand même ne pas être le meilleur modèle dans l'ensemble?`, ans: S`le second (résidu $1$ contre $-3$); un seul point ne suffit pas` },
  { level: 3, space: 5, q: S`Un câble suspendu entre deux tours distantes de $100$ m est à $4$ m au-dessus de la route au milieu et à $54$ m aux tours. Modélise-le et trouve la hauteur à $20$ m d'une tour.`, ans: S`$y=0.02(x-50)^2+4$; $22$ m` },
  { level: 3, space: 5, q: S`Explique comment les deuxièmes différences d'une table de données peuvent indiquer si un modèle du second degré est raisonnable.`, ans: S`des deuxièmes différences à peu près constantes suggèrent le second degré` },
  { level: 3, space: 5, q: S`Les températures d'une tasse qui refroidit sont $80,\,64,\,52,\,44,\,40$ en $t=0,5,10,15,20$. Explique pourquoi un modèle du second degré échouera pour de grandes valeurs de $t$.`, ans: S`une parabole remonterait; les températures réelles se stabilisent` },
];

export const WS = {
  code: "3.5",
  title: "Modèles du second degré à partir de données",
  bigideas: S`Bien des ensembles de données suivent approximativement une parabole. Place les points, décide si le second degré convient, puis utilise les caractéristiques visibles : les zéros donnent $y=a(x-r)(x-s)$ et un sommet donne $y=a(x-h)^2+k$; un autre point permet de trouver $a$. Les résidus mesurent l'ajustement, la technologie donne une courbe la mieux ajustée, et les prédictions loin à l'extérieur des données ne sont pas fiables.`,
  goals: ["Décider si un modèle du second degré convient.", "Construire des modèles à partir des zéros ou d'un sommet.", "Utiliser les résidus pour juger l'ajustement.", "Prédire et juger si c'est raisonnable."],
  curriculum: "A3.1, A3.2",
  vocab: [["Nuage de points", "graphique de points de données"], ["Résidu", "réel $-$ prédit"], ["Courbe la mieux ajustée", "modèle obtenu par la technologie"], ["Extrapolation", "prédire à l'extérieur des données"]],
  hook: S`Lance une balle et filme-la. Quelle forme aura le graphique de la hauteur en fonction du temps? Quelles caractéristiques pourrais-tu mesurer?`,
  concepts: [
    ["1. Construire un modèle", S`Zéros $\to$ forme factorisée; sommet $\to$ forme canonique; puis un autre point pour trouver $a$.
${M((t) => -5 * t * (t - 4), { xmin: -0.5, xmax: 4.5, ymin: -2, ymax: 22 }, [[0, 0.3], [1, 15.4], [2, 19.8], [3, 14.7], [4, 0.2]], 0, 4, { x: 1, y: 5 })}`],
    ["2. Juger un modèle", S`Les résidus doivent être petits et des deux côtés. Compare avec la courbe la mieux ajustée. Vérifie que la forme a un sens physique.`],
  ],
  tips: ["Demandez aux élèves de construire deux modèles à partir de points différents et de comparer les résidus.", "Discutez des cas où le second degré est le mauvais modèle (refroidissement, population).", "Encouragez la collecte de données réelles."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
