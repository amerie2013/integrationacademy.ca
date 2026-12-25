// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/ws/w6_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 6.1 — Periodic Functions (teacher edition).
import { svgT } from "../../ws/figT.mjs";
import { sDoc, sd, cd, repeat, P } from "../sfig.mjs";
const S = String.raw;
const G = (curves, o, w = 5.4) => svgT(sDoc(curves, { base: false, ...o }), w);
const beat = repeat([[0, 2], [1, 2], [1.5, 6], [2, 2], [4, 2]], 4, 4);
const beatV = { view: { xmin: 0, xmax: 16, ymin: 0, ymax: 7 }, step: { x: 1, y: 1 }, xlabel: "t (s)" };
const pend = (t) => 15 * sd(180 * t);
const wheel = (t) => 6 - 5 * cd(12 * t);
const damp = (t) => 6 * Math.exp(-0.2 * t) * cd(90 * t);

const EXAMPLES = [
  { title: "Est-ce périodique?", q: S`Le graphique montre un signal qui est constant à $2$, monte en pic à $6$, redescend, puis reste constant. Est-il périodique? Si oui, quel est un cycle?`, fig: G([], { segs: [beat], ...beatV }),
    steps: [S`La forme de $t=0$ à $t=4$ (constant, pic, constant) réapparaît de $4$ à $8$, de $8$ à $12$, \dots`, S`Si on déplace le graphique de $4$ s vers la droite, il se superpose exactement à lui-même.`], ans: S`périodique; un cycle est $0\le t\le4$` },
  { title: "Propriétés", q: S`Pour le même signal, trouve la période, le max., le min., l'axe et l'amplitude.`, fig: G([], { segs: [beat], ...beatV, lines: [{ m: 0, b: 4, color: "green", dash: true, label: "y = 4" }] }),
    steps: [S`Période : pics à $t=1.5,\ 5.5,\ 9.5$ : $4$ s.`, S`Max. $6$, min. $2$.`, S`Axe $y=\frac{6+2}2=4$; amplitude $\frac{6-2}2=2$.`], ans: S`période $4$ s, max. $6$, min. $2$, axe $y=4$, amplitude $2$` },
  { title: "Prédire", q: S`Pour le même signal, trouve $f(37)$ et $f(41.5)$.`, fig: G([], { segs: [beat], ...beatV, points: [P(1, 2, "(1, 2)"), P(1.5, 6, "(1.5, 6)")] }),
    steps: [S`$37=9\times4+1\Rightarrow f(37)=f(1)=2$.`, S`$41.5=10\times4+1.5\Rightarrow f(41.5)=f(1.5)=6$ (un pic).`], ans: S`$f(37)=2$, $f(41.5)=6$` },
  { title: "Un pendule", q: S`On représente la position horizontale d'un pendule (en cm à partir du point de repos) pendant $4$ s. Lis la période, l'amplitude et l'axe.`, fig: G([{ f: pend, color: "violet" }], { view: { xmin: 0, xmax: 4, ymin: -20, ymax: 20 }, step: { x: 0.5, y: 5 }, points: [P(0.5, 15), P(1.5, -15, null, "red")], xlabel: "t (s)", ylabel: "x (cm)" }),
    steps: [S`Sommets à $t=0.5$ et $2.5$ : période de $2$ s.`, S`Max. $15$, min. $-15$ : amplitude de $15$ cm.`, S`Axe $y=0$ (la position de repos).`], ans: S`période $2$ s, amplitude $15$ cm, axe $y=0$` },
  { title: "La période à partir de deux sommets", q: S`Un graphique a des maximums consécutifs à $t=1.5$ s et $t=7.5$ s. Combien y a-t-il de cycles complets en $1$ minute?`, fig: G([{ f: (t) => 3 * sd(60 * t), color: "violet" }], { view: { xmin: 0, xmax: 12, ymin: -4, ymax: 4 }, step: { x: 1.5, y: 1 }, points: [P(1.5, 3), P(7.5, 3)], xlabel: "t (s)" }),
    steps: [S`Période de $7.5-1.5=6$ s.`, S`$60\div6=10$ cycles.`], ans: S`$10$ cycles` },
  { title: "Esquisser une roue", q: S`Une roue de rayon $5$ m a son moyeu à $6$ m de hauteur et fait un tour toutes les $30$ s; une personne monte à bord en bas. Esquisse deux tours et donne les points des quarts de tour.`, fig: G([{ f: wheel, color: "violet" }], { view: { xmin: 0, xmax: 60, ymin: 0, ymax: 12 }, step: { x: 7.5, y: 1 }, lines: [{ m: 0, b: 6, color: "green", dash: true, label: "moyeu" }], xlabel: "t (s)", ylabel: "h (m)" }),
    steps: [S`Min. $6-5=1$ m, max. $11$ m, période $30$ s.`, S`Quart de tour $7.5$ s : $(0,1)$, $(7.5,6)$, $(15,11)$, $(22.5,6)$, $(30,1)$, puis on répète.`], ans: S`$(0,1),(7.5,6),(15,11),(22.5,6),(30,1)$` },
  { title: "Heures des marées", q: S`Marée haute de $5.6$ m à 3:00 du matin; marée basse suivante de $1.0$ m à 9:10 du matin. Trouve l'amplitude, l'axe, la période et la prochaine marée haute.`, fig: G([{ f: (t) => 3.3 + 2.3 * cd((360 / 12.333) * (t - 3)), color: "violet" }], { view: { xmin: 0, xmax: 24, ymin: 0, ymax: 7 }, step: { x: 2, y: 1 }, lines: [{ m: 0, b: 3.3, color: "green", dash: true, label: "3.3" }], xlabel: "t (h)", ylabel: "d (m)" }),
    steps: [S`Amplitude $\frac{5.6-1.0}2=2.3$ m; axe $y=3.3$.`, S`De la marée haute à la marée basse, il y a une demi-période : $6$ h $10$ min, donc la période est $12$ h $20$ min.`, S`Prochaine marée haute : 3:00 du matin $+12$ h $20$ min $=$ 3:20 de l'après-midi.`], ans: S`$2.3$ m, $y=3.3$, $12$ h $20$ min, 3:20 de l'après-midi` },
  { title: "Non périodique", q: S`On montre le mouvement d'un ressort. Explique pourquoi il n'est pas périodique même s'il monte et descend.`, fig: G([{ f: damp, color: "violet" }], { view: { xmin: 0, xmax: 16, ymin: -7, ymax: 7 }, step: { x: 2, y: 2 }, xlabel: "t (s)" }),
    steps: [S`Chaque sommet est plus bas : environ $6$, puis $2.7$, puis $1.2$, \dots`, S`Aucun morceau du graphique ne se répète exactement, donc $f(t+p)\ne f(t)$ pour tout $p$.`], ans: S`non périodique (les oscillations diminuent)` },
  { title: "Travailler à rebours", q: S`$f$ a une période de $6$ et $f(2)=5$. Trouve $f(-10)$ et $f(32)$.`, fig: G([], { segs: [repeat([[-12, 1], [-10, 5], [-6, 1]], 6, 9)], view: { xmin: -12, xmax: 36, ymin: 0, ymax: 6 }, step: { x: 6, y: 1 }, points: [P(-10, 5, "(−10, 5)"), P(2, 5, "(2, 5)"), P(32, 5, "(32, 5)")] }),
    steps: [S`$-10+2\times6=2\Rightarrow f(-10)=5$.`, S`$32-5\times6=2\Rightarrow f(32)=5$.`], ans: S`$f(-10)=f(32)=5$` },
];

const PROBLEMS = [
  { level: 1, q: S`Un graphique a un max. de $18$ et un min. de $4$. Trouve l'axe et l'amplitude.`, ans: S`$y=11$; $7$` },
  { level: 1, q: S`Deux minimums consécutifs sont à $x=25$ et $x=85$. Trouve la période.`, ans: S`$60$` },
  { level: 1, q: S`$f$ a une période de $10$ et $f(3)=-4$. Trouve $f(53)$.`, ans: S`$-4$` },
  { level: 2, q: S`Un graphique de la pression artérielle atteint un sommet de $125$ et descend à $78$ toutes les $0.8$ s. Trouve l'amplitude, l'axe et le nombre de battements par minute.`, ans: S`$23.5$, $y=101.5$, $75$ battements` },
  { level: 2, q: S`Une roue de rayon $9$ m, avec le moyeu à $11$ m, fait un tour toutes les $36$ s à partir du bas. Donne les points des quarts de tour pour un tour.`, ans: S`$(0,2),(9,11),(18,20),(27,11),(36,2)$` },
  { level: 2, q: S`Une écluse se remplit de $3$ m à $11$ m en $5$ min, reste pleine $1$ min, se vide en $4$ min, puis recommence. Trouve la période et la profondeur à $t=47$ min.`, ans: S`$10$ min; $d(47)=d(7)=11-\frac{8}{4}(1)=9$ m` },
  { level: 2, q: S`La hauteur du Soleil au-dessus de l'horizon à midi chaque jour, sur plusieurs années, est-elle périodique? Explique.`, ans: S`oui, période d'environ $365$ jours` },
  { level: 2, q: S`Un pendule oscille de $12$ cm de chaque côté du repos avec une période de $1.6$ s. Trouve sa position à $t=4$ s s'il part de la position de repos en allant vers la droite.`, ans: S`$4=2.5\times1.6$ : de retour au repos, $0$ cm` },
  { level: 3, space: 5, q: S`La marée haute de $7.1$ m est à 1:40 du matin; la marée basse suivante de $1.5$ m est à 7:55 du matin. Trouve l'amplitude, l'axe, la période et les heures des deux prochaines marées hautes.`, ans: S`$2.8$ m, $y=4.3$, $12.5$ h; 2:10 de l'après-midi et 2:40 du matin` },
  { level: 3, space: 5, q: S`Une roue tourne à $2.5$ tr/min, a un rayon de $11$ m et son moyeu est à $13$ m. Trouve la période, les hauteurs maximale et minimale, et la hauteur après $54$ s si la personne monte à bord en bas.`, ans: S`$24$ s; $24$ m, $2$ m; $54=2(24)+6$ : quart de tour, $13$ m` },
  { level: 3, space: 5, q: S`$f$ a une période de $7$, $f(1)=2$, $f(4)=-3$. Trouve $f(-27)$, $f(32)$ et $f(70)+f(71)$, sachant que $f(0)=0$.`, ans: S`$f(-27)=f(1)=2$; $f(32)=f(4)=-3$; $f(70)+f(71)=f(0)+f(1)=2$` },
  { level: 3, space: 5, q: S`Esquisse un graphique périodique de période $8$, de max. $5$ et de min. $-1$ qui N'EST PAS sinusoïdal, et donne son axe et son amplitude.`, ans: S`p. ex. une onde carrée; axe $y=2$, amplitude $3$` },
  { level: 3, space: 5, q: S`Le point le plus haut d'une grande roue est à $42$ m et le plus bas, à $3$ m; elle fait $4$ tours en $10$ min. Trouve son rayon, la hauteur du moyeu et la période.`, ans: S`$19.5$ m, $22.5$ m, $150$ s` },
];

export const WS = {
  code: "6.1",
  title: "Les fonctions périodiques",
  bigideas: S`Une fonction périodique répète un cycle à intervalles réguliers : $f(x+p)=f(x)$, où $p$ est la période. À partir de la plus grande et de la plus petite valeur, on obtient l'axe $y=\frac{\max+\min}2$ et l'amplitude $\frac{\max-\min}2$. Connaître un cycle permet de prédire n'importe quelle valeur : soustrais des périodes entières jusqu'à revenir dans le premier cycle.`,
  goals: ["Reconnaître des graphiques périodiques.", "Trouver la période, le max., le min., l'axe et l'amplitude.", "Prédire des valeurs à l'aide de la période.", "Esquisser un graphique périodique à partir d'une description."],
  curriculum: "C2.1, C2.2",
  vocab: [["Cycle", "une répétition complète"], ["Période", "longueur d'un cycle"], ["Axe", "$y=\\frac{\\max+\\min}2$"], ["Amplitude", "$\\frac{\\max-\\min}2$"]],
  hook: S`Le faisceau d'un phare passe sur ton bateau toutes les $9$ s. S'il est passé à exactement 9:00:00, passera-t-il à 9:03:00?`,
  concepts: [
    ["1. Lire un graphique périodique", S`Trouve deux points correspondants (deux sommets) pour la période. L'axe est à mi-chemin entre le max. et le min.; l'amplitude est la distance de l'axe à un sommet.
${G([{ f: (t) => 4 + 3 * sd(45 * t), color: "violet" }], { view: { xmin: 0, xmax: 16, ymin: 0, ymax: 8 }, step: { x: 2, y: 1 }, lines: [{ m: 0, b: 4, color: "green", dash: true, label: "axe y = 4" }], points: [P(2, 7), P(10, 7)] })}`],
    ["2. Prédire", S`Puisque $f(x+p)=f(x)$, $f(x)=f(x-np)$ pour tout nombre entier $n$. Divise par la période et garde le reste.`],
  ],
  tips: ["La période est horizontale.", "De sommet à sommet, et non de sommet à creux.", "L'amplitude est la moitié de max $-$ min."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
