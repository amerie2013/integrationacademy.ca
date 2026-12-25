// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/ws/w6_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 6.3 — Vertical Transformations of the Sine Function (teacher edition).
import { svgT } from "../../ws/figT.mjs";
import { sDoc, sd, sinF, P } from "../sfig.mjs";
const S = String.raw;
const f = (v) => v.toFixed(2);
const G = (a, c, o = {}) => svgT(sDoc([{ f: sinF(a, 0, c), color: "violet" }], { view: { xmin: 0, xmax: 360, ymin: o.ymin ?? Math.min(-1.5, c - Math.abs(a) - 1), ymax: o.ymax ?? Math.max(1.5, c + Math.abs(a) + 1) }, step: { x: 90, y: o.sy ?? 1 }, lines: [{ m: 0, b: c, color: "green", dash: true, label: `y = ${c}` }, ...(o.lines ?? [])], points: o.points ?? [], xlabel: o.xlabel ?? "x", ylabel: o.ylabel ?? "y", base: o.base }), 5.4);

const EXAMPLES = [
  { title: "Compression", q: S`Esquisse $y=0.5\sin x$ et donne l'amplitude et l'image.`, fig: G(0.5, 0, { sy: 0.5, points: [P(90, 0.5), P(270, -0.5, null, "red")] }),
    steps: [S`$(x,y)\to(x,\,0.5y)$: $(0,0),(90,0.5),(180,0),(270,-0.5),(360,0)$.`, S`Amplitude $0.5$; image $-0.5\le y\le0.5$.`], ans: S`amplitude $0.5$; $-0.5\le y\le0.5$` },
  { title: "Réflexion", q: S`Esquisse $y=-\sin x$. Où sont le max. et le min.?`, fig: G(-1, 0, { sy: 0.5, points: [P(90, -1, null, "red"), P(270, 1)] }),
    steps: [S`$(x,y)\to(x,-y)$: $(90,1)\to(90,-1)$, $(270,-1)\to(270,1)$.`, S`Max. $(270,1)$, min. $(90,-1)$.`], ans: S`max. $(270,1)$, min. $(90,-1)$` },
  { title: "Translation vers le haut", q: S`Esquisse $y=\sin x+3$. Donne l'axe, le max., le min. et l'image.`, fig: G(1, 3, { ymin: 0, ymax: 5, points: [P(90, 4), P(270, 2, null, "red")] }),
    steps: [S`$(x,y)\to(x,\,y+3)$.`, S`Axe $y=3$; max. $4$; min. $2$; image $2\le y\le4$.`], ans: S`axe $y=3$, image $2\le y\le4$` },
  { title: "Étirement et translation", q: S`Esquisse $y=2\sin x-1$ à l'aide des points clés.`, fig: G(2, -1, { points: [P(90, 1), P(270, -3, null, "red")] }),
    steps: [S`$(x,y)\to(x,\,2y-1)$: $(0,-1),(90,1),(180,-1),(270,-3),(360,-1)$.`, S`Amplitude $2$, axe $y=-1$, image $-3\le y\le1$.`], ans: S`image $-3\le y\le1$` },
  { title: "Les trois à la fois", q: S`Esquisse $y=-3\sin x+2$ et donne les points max. et min.`, fig: G(-3, 2, { points: [P(90, -1, null, "red"), P(270, 5)] }),
    steps: [S`$(x,y)\to(x,\,-3y+2)$: $(0,2),(90,-1),(180,2),(270,5),(360,2)$.`, S`Max. $(270,5)$, min. $(90,-1)$, image $-1\le y\le5$.`], ans: S`max. $(270,5)$, min. $(90,-1)$` },
  { title: "Équation à partir d'un graphique", q: S`Une onde a un max. de $2$ à $x=90^\circ$ et un min. de $-6$ à $x=270^\circ$. Trouve $y=a\sin x+c$.`, fig: G(4, -2, { points: [P(90, 2), P(270, -6, null, "red")] }),
    steps: [S`$c=\frac{2+(-6)}2=-2$; $|a|=\frac{2-(-6)}2=4$.`, S`Max. à $90^\circ$ comme $\sin x$ : $a=4$.`, S`$y=4\sin x-2$. Vérification : $4(1)-2=2$ \checkmark`], ans: S`$y=4\sin x-2$` },
  { title: "Équation avec réflexion", q: S`Une onde a un max. de $5$ à $270^\circ$ et un min. de $1$ à $90^\circ$. Trouve $y=a\sin x+c$.`, fig: G(-2, 3, { ymin: 0, ymax: 6, points: [P(90, 1, null, "red"), P(270, 5)] }),
    steps: [S`$c=3$, $|a|=2$.`, S`Min. à $90^\circ$ : réflexion, $a=-2$.`, S`$y=-2\sin x+3$. Vérification : $-2(1)+3=1$ \checkmark`], ans: S`$y=-2\sin x+3$` },
  { title: "Résoudre une équation", q: S`Résous $4\sin x-1=1$ pour $0^\circ\le x\le360^\circ$.`, fig: G(4, -1, { lines: [{ m: 0, b: 1, color: "red", dash: true }], points: [P(30, 1, "30°"), P(150, 1, "150°")] }),
    steps: [S`$4\sin x=2\Rightarrow\sin x=0.5$.`, S`$x=30^\circ$ ou $150^\circ$.`], ans: S`$30^\circ$, $150^\circ$` },
  { title: "Une roue", q: S`La hauteur d'un siège est $h=7\sin x+9$ (m), où $x$ est l'angle à partir de la hauteur du moyeu. Trouve $h$ à $240^\circ$ et les angles où $h=12.5$.`, fig: G(7, 9, { ymin: 0, ymax: 18, sy: 2, base: false, lines: [{ m: 0, b: 12.5, color: "red", dash: true }], points: [P(240, +f(7 * sd(240) + 9), `(240, ${f(7 * sd(240) + 9)})`), P(30, 12.5, "30°"), P(150, 12.5, "150°")], xlabel: "x (°)", ylabel: "h (m)" }),
    steps: [S`$h(240)=7\sin240^\circ+9\approx${f(7 * sd(240) + 9)}$ m.`, S`$7\sin x+9=12.5\Rightarrow\sin x=0.5\Rightarrow x=30^\circ,150^\circ$.`], ans: S`$${f(7 * sd(240) + 9)}$ m; $30^\circ$, $150^\circ$` },
];

const PROBLEMS = [
  { level: 1, q: S`Donne l'amplitude et l'axe de $y=6\sin x-4$.`, ans: S`$6$; $y=-4$` },
  { level: 1, q: S`Trouve le max. et le min. de $y=-0.5\sin x+3$.`, ans: S`$3.5$; $2.5$` },
  { level: 1, q: S`Trouve l'image de $(270,-1)$ par $y=3\sin x+2$.`, ans: S`$(270,\,-1)$` },
  { level: 2, q: S`Esquisse $y=1.5\sin x+1$; donne les points clés.`, ans: S`$(0,1),(90,2.5),(180,1),(270,-0.5),(360,1)$` },
  { level: 2, q: S`Esquisse $y=-4\sin x$; donne les points max. et min.`, ans: S`max. $(270,4)$, min. $(90,-4)$` },
  { level: 2, q: S`Écris $y=a\sin x+c$ : max. $8$ à $90^\circ$, min. $0$.`, ans: S`$y=4\sin x+4$` },
  { level: 2, q: S`Écris $y=a\sin x+c$ : max. $-1$ à $270^\circ$, min. $-7$ à $90^\circ$.`, ans: S`$y=-3\sin x-4$` },
  { level: 2, q: S`Résous $2\sin x+3=4$ pour $0^\circ\le x\le360^\circ$.`, ans: S`$30^\circ$, $150^\circ$` },
  { level: 3, space: 5, q: S`Résous $-5\sin x+2=4.5$ pour $0^\circ\le x\le360^\circ$.`, ans: S`$\sin x=-0.5$: $210^\circ$, $330^\circ$` },
  { level: 3, space: 5, q: S`Un flotteur sur une vague est à une hauteur de $h=0.8\sin x+2.4$ m au-dessus du fond marin. Trouve son image et les angles où il est à exactement $2$ m de hauteur.`, ans: S`$1.6\le h\le3.2$; $\sin x=-0.5$: $210^\circ$, $330^\circ$` },
  { level: 3, space: 5, q: S`Trouve $a$ et $c$ si $y=a\sin x+c$ passe par $(90,\,7)$ et $(270,\,-3)$.`, ans: S`$a=5$, $c=2$` },
  { level: 3, space: 5, q: S`Pour quelles valeurs de $c$ le graphique de $y=2\sin x+c$ est-il entièrement au-dessus de l'axe des $x$?`, ans: S`$c>2$` },
  { level: 3, space: 5, q: S`Pour $h=5\sin x+6$, pendant quelle fraction d'un tour complet a-t-on $h>8.5$?`, ans: S`$30^\circ<x<150^\circ$: $\frac13$` },
];

export const WS = {
  code: "6.3",
  title: "Les transformations verticales de la fonction sinus",
  bigideas: S`Dans $y=a\sin x+c$, $a$ étire l'onde verticalement (amplitude $|a|$) et la réfléchit par rapport à son axe si $a<0$; $c$ la déplace vers le haut ou vers le bas (axe $y=c$). Les points clés se transforment selon $(x,y)\to(x,\,ay+c)$. Le maximum est $c+|a|$ et le minimum, $c-|a|$; la période reste $360^\circ$.`,
  goals: ["Décrire l'effet de $a$ et de $c$.", "Transformer les points clés.", "Trouver le max., le min. et l'image.", "Écrire l'équation à partir d'un graphique."],
  curriculum: "C2.5, C2.6",
  vocab: [["Amplitude", "$|a|$"], ["Axe", "$y=c$"], ["Réflexion", "$a<0$"], ["Transformation des points", "$(x,y)\\to(x,\\,ay+c)$"]],
  hook: S`Deux roues tournent à la même vitesse. L'une a un rayon de $3$ m et son moyeu est à $5$ m; l'autre a un rayon de $5$ m et son moyeu est à $8$ m. En quoi leurs graphiques de la hauteur diffèrent-ils?`,
  concepts: [
    ["1. L'effet de a", S`$|a|>1$ étire, $0<|a|<1$ comprime, $a<0$ réfléchit.
${svgT(sDoc([{ f: sinF(2), color: "violet" }, { f: sinF(-0.5), color: "green" }], { view: { xmin: 0, xmax: 360, ymin: -2.5, ymax: 2.5 }, step: { x: 90, y: 0.5 } }), 5.4)}`],
    ["2. L'effet de c", S`$c$ déplace l'axe à $y=c$; la forme ne change pas.
${G(1, 2, { ymin: -1.5, ymax: 3.5 })}`],
  ],
  tips: ["Multiplie d'abord, puis ajoute.", "L'amplitude n'est jamais négative.", "$a<0$ : max. à $270^\\circ$."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
