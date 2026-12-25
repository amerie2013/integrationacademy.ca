// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/ws/w6_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 6.4 — Horizontal Translations of the Sine Function (teacher edition).
import { svgT } from "../../ws/figT.mjs";
import { sDoc, sd, sinF, P } from "../sfig.mjs";
const S = String.raw;
const f = (v) => v.toFixed(2);
const G = (a, d, c, o = {}) => svgT(sDoc([{ f: sinF(a, d, c), color: "violet" }], { view: { xmin: o.xmin ?? 0, xmax: o.xmax ?? 450, ymin: o.ymin ?? Math.min(-1.5, c - Math.abs(a) - 1), ymax: o.ymax ?? Math.max(1.5, c + Math.abs(a) + 1) }, step: { x: o.sx ?? 90, y: o.sy ?? 1 }, lines: o.lines ?? [], points: o.points ?? [], base: o.base, xlabel: o.xlabel ?? "x", ylabel: o.ylabel ?? "y" }), 5.4);

const EXAMPLES = [
  { title: "Translation de 90° vers la droite", q: S`Esquisse $y=\sin(x-90^\circ)$ pour $0^\circ\le x\le450^\circ$ à l'aide des points clés.`, fig: G(1, 90, 0, { sy: 0.5, points: [P(180, 1), P(360, -1, null, "red")] }),
    steps: [S`$(x,y)\to(x+90,\,y)$.`, S`$(90,0),(180,1),(270,0),(360,-1),(450,0)$.`, S`Valeur à $x=0$ : $\sin(-90^\circ)=-1$, donc le graphique commence à un minimum.`], ans: S`max. $(180,1)$, min. $(0,-1)$ et $(360,-1)$` },
  { title: "Translation de 30° vers la gauche", q: S`Esquisse $y=\sin(x+30^\circ)$ et donne les zéros dans $0^\circ\le x\le360^\circ$.`, fig: G(1, -30, 0, { xmin: -45, xmax: 360, sy: 0.5, points: [P(150, 0, "150°"), P(330, 0, "330°"), P(60, 1)] }),
    steps: [S`$d=-30$: $(-30,0),(60,1),(150,0),(240,-1),(330,0)$.`, S`Zéros dans l'intervalle : $150^\circ$, $330^\circ$.`], ans: S`zéros $150^\circ$, $330^\circ$` },
  { title: "Étirement et translation", q: S`Esquisse $y=3\sin(x-45^\circ)$; donne les points max. et min.`, fig: G(3, 45, 0, { points: [P(135, 3), P(315, -3, null, "red")] }),
    steps: [S`$(x,y)\to(x+45,\,3y)$.`, S`Max. $(135,3)$, min. $(315,-3)$; zéros $45^\circ,225^\circ,405^\circ$.`], ans: S`max. $(135,3)$, min. $(315,-3)$` },
  { title: "Translation vers la gauche et vers le bas", q: S`Esquisse $y=\sin(x+60^\circ)-2$; donne l'image.`, fig: G(1, -60, -2, { xmin: -90, xmax: 360, points: [P(30, -1), P(210, -3, null, "red")] }),
    steps: [S`$(x,y)\to(x-60,\,y-2)$: $(-60,-2),(30,-1),(120,-2),(210,-3),(300,-2)$.`, S`Image $-3\le y\le-1$.`], ans: S`image $-3\le y\le-1$` },
  { title: "Réflexion et translation", q: S`Esquisse $y=-2\sin(x-30^\circ)+1$; donne les points max. et min.`, fig: G(-2, 30, 1, { points: [P(120, -1, null, "red"), P(300, 3)] }),
    steps: [S`$(x,y)\to(x+30,\,-2y+1)$: $(30,1),(120,-1),(210,1),(300,3),(390,1)$.`, S`Max. $(300,3)$, min. $(120,-1)$.`], ans: S`max. $(300,3)$, min. $(120,-1)$` },
  { title: "Équation à partir du max. et du min.", q: S`Une onde a un max. $(100,\,4)$ et le min. suivant $(280,\,-2)$. Écris $y=a\sin(x-d)+c$, $a>0$.`, fig: G(3, 10, 1, { points: [P(100, 4), P(280, -2, null, "red")] }),
    steps: [S`$c=\frac{4-2}2=1$, $a=\frac{4+2}2=3$.`, S`$d=100-90=10$.`, S`$y=3\sin(x-10^\circ)+1$. Vérifier le min. : $3\sin270^\circ+1=-2$ \checkmark`], ans: S`$y=3\sin(x-10^\circ)+1$` },
  { title: "Une translation vers la gauche à partir d'un graphique", q: S`Une onde a un max. $(20,\,6)$ et un min. $-2$. Écris $y=a\sin(x-d)+c$, $a>0$.`, fig: G(4, -70, 2, { xmin: -90, xmax: 360, points: [P(20, 6), P(200, -2, null, "red")] }),
    steps: [S`$c=2$, $a=4$.`, S`$d=20-90=-70$.`, S`$y=4\sin(x+70^\circ)+2$.`], ans: S`$y=4\sin(x+70^\circ)+2$` },
  { title: "Évaluer", q: S`Trouve $y$ à $x=55^\circ$ et à $x=0^\circ$ pour $y=5\sin(x-25^\circ)+3$.`, fig: G(5, 25, 3, { points: [P(55, 5.5, "(55, 5.5)"), P(0, +f(5 * sd(-25) + 3), `(0, ${f(5 * sd(-25) + 3)})`, "red")] }),
    steps: [S`$x=55$: $5\sin30^\circ+3=5.5$.`, S`$x=0$: $5\sin(-25^\circ)+3\approx${f(5 * sd(-25) + 3)}$.`], ans: S`$5.5$; $\approx${f(5 * sd(-25) + 3)}$` },
  { title: "Départ en haut", q: S`Un siège d'une roue (rayon $6$ m, moyeu à $8$ m) part du haut. Montre que $h=6\sin(x+90^\circ)+8$ convient, et trouve $h$ après $120^\circ$.`, fig: G(6, -90, 8, { ymin: 0, ymax: 16, sy: 2, base: false, points: [P(0, 14), P(120, 5, "(120, 5)", "red")], xlabel: "x (°)", ylabel: "h (m)" }),
    steps: [S`$x=0$ : $6\sin90^\circ+8=14$, en haut \checkmark`, S`$x=180$ : $6\sin270^\circ+8=2$, en bas \checkmark`, S`$x=120$: $6\sin210^\circ+8=6(-0.5)+8=5$ m.`], ans: S`$5$ m` },
];

const PROBLEMS = [
  { level: 1, q: S`Décris la translation dans $y=\sin(x-120^\circ)$.`, ans: S`$120^\circ$ vers la droite` },
  { level: 1, q: S`Décris la translation dans $y=\sin(x+15^\circ)$.`, ans: S`$15^\circ$ vers la gauche` },
  { level: 1, q: S`Où est le max. de $y=\sin(x-70^\circ)$ dans $0^\circ\le x\le360^\circ$?`, ans: S`$(160,\,1)$` },
  { level: 2, q: S`Donne les points clés de $y=2\sin(x+45^\circ)-1$.`, ans: S`$(-45,-1),(45,1),(135,-1),(225,-3),(315,-1)$` },
  { level: 2, q: S`Écris $y=a\sin(x-d)+c$ ($a>0$) : max. $(140,\,9)$, min. $1$.`, ans: S`$y=4\sin(x-50^\circ)+5$` },
  { level: 2, q: S`Trouve $y$ à $x=100^\circ$ pour $y=-3\sin(x-10^\circ)+4$.`, ans: S`$-3(1)+4=1$` },
  { level: 2, q: S`Où est le minimum de $y=-\sin(x-40^\circ)$ dans $0^\circ\le x\le360^\circ$?`, ans: S`$(130,\,-1)$` },
  { level: 2, q: S`Quelle valeur de $d$ entre $0^\circ$ et $360^\circ$ rend $y=\sin(x-d)$ identique à $y=\sin(x+90^\circ)$?`, ans: S`$270^\circ$` },
  { level: 3, space: 5, q: S`Résous $\sin(x-40^\circ)=0.5$ pour $0^\circ\le x\le360^\circ$.`, ans: S`$x-40=30$ ou $150$ : $70^\circ$, $190^\circ$` },
  { level: 3, space: 5, q: S`Une roue a un rayon de $10$ m, son moyeu est à $12$ m et la personne monte à bord en bas. Écris $h$ en fonction de l'angle de rotation $x$, et trouve $h$ à $x=300^\circ$.`, ans: S`$h=10\sin(x-90^\circ)+12$; $10\sin210^\circ+12=7$ m` },
  { level: 3, space: 5, q: S`Écris deux équations différentes $y=a\sin(x-d)+c$ pour une onde de max. $(60,\,5)$ et de min. $(240,\,1)$.`, ans: S`$2\sin(x+30^\circ)+3$ et $-2\sin(x-150^\circ)+3$` },
  { level: 3, space: 5, q: S`Pour $y=4\sin(x-20^\circ)+1$, trouve tous les $x$ dans $0^\circ\le x\le360^\circ$ tels que $y=3$.`, ans: S`$\sin(x-20)=0.5$: $50^\circ$, $170^\circ$` },
  { level: 3, space: 5, q: S`Explique pourquoi $y=\sin(x-360^\circ)$ et $y=\sin x$ ont le même graphique.`, ans: S`une translation d'une période complète donne la même onde` },
];

export const WS = {
  code: "6.4",
  title: "Les translations horizontales de la fonction sinus",
  bigideas: S`Dans $y=\sin(x-d)$, l'onde se déplace de $d$ unités vers la droite (vers la gauche si $d<0$); c'est le déphasage. En combinant avec la leçon 6.3 : $y=a\sin(x-d)+c$ a pour amplitude $|a|$, pour déphasage $d$, pour axe $y=c$ et pour période $360^\circ$. Les points clés se transforment selon $(x,y)\to(x+d,\,ay+c)$, et un maximum de $\sin x$ à $90^\circ$ passe à $90^\circ+d$.`,
  goals: ["Décrire l'effet de $d$.", "Transformer les points clés.", "Tracer $y=a\\sin(x-d)+c$.", "Écrire des équations à partir de graphiques."],
  curriculum: "C2.5, C2.6",
  vocab: [["Déphasage", "translation horizontale $d$"], ["$x-d$", "droite $d$"], ["$x+d$", "gauche $d$"], ["Transformation des points", "$(x,y)\\to(x+d,\\,ay+c)$"]],
  hook: S`Deux personnes sont assises à un quart de tour l'une de l'autre sur la même roue. Quel est le lien entre leurs graphiques de la hauteur?`,
  concepts: [
    ["1. L'effet de d", S`Le signe à l'intérieur est l'opposé de la direction : $\sin(x-50^\circ)$ est à $50^\circ$ vers la droite.
${svgT(sDoc([{ f: sinF(1, 50), color: "violet" }], { view: { xmin: 0, xmax: 450, ymin: -1.5, ymax: 1.5 }, step: { x: 90, y: 0.5 }, points: [P(140, 1)] }), 5.4)}`],
    ["2. Toutes les transformations", S`$y=a\sin(x-d)+c$ : étire/réfléchis selon $a$, déplace selon $d$ et $c$.`],
  ],
  tips: ["$x-d$ se déplace vers la droite.", "Max. à $90^\\circ+d$ quand $a>0$.", "Vérifie un point par substitution."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
