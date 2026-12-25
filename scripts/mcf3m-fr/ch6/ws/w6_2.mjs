// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/ws/w6_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 6.2 — The Sine Function (teacher edition). Numbers computed in code.
import { svgT } from "../../ws/figT.mjs";
import { sDoc, sd, cd, P } from "../sfig.mjs";
const S = String.raw;
const f = (v) => v.toFixed(2);
const asd = (v) => (Math.asin(v) * 180) / Math.PI;
const G = (curves, o, w = 5.4) => svgT(sDoc(curves, { base: false, ...o }), w);
const W = (o = {}) => G([{ f: sd, color: "violet" }], { view: { xmin: o.xmin ?? 0, xmax: o.xmax ?? 360, ymin: -1.5, ymax: 1.5 }, step: { x: o.sx ?? 45, y: 0.5 }, ...o });
const circle = (R, ang) => G([], {
  view: { xmin: -R * 1.3, xmax: R * 1.3, ymin: -R * 1.3, ymax: R * 1.3 }, step: { x: R / 2, y: R / 2 },
  segs: [{ pts: Array.from({ length: 73 }, (_, i) => [R * cd(i * 5), R * sd(i * 5)]), color: "gray" }, { pts: [[0, 0], [R * cd(ang), R * sd(ang)]], color: "violet" }, { pts: [[R * cd(ang), 0], [R * cd(ang), R * sd(ang)]], color: "red" }],
  points: [P(+f(R * cd(ang)), +f(R * sd(ang)), `(${f(R * cd(ang))}, ${f(R * sd(ang))})`)],
}, 4.6);

const EXAMPLES = [
  { title: "Angle dans le quadrant 2", q: S`On fait tourner un rayon de $8$ de $135^\circ$. Trouve l'extrémité et $\sin135^\circ$.`, fig: circle(8, 135),
    steps: [S`Angle associé $180-135=45^\circ$.`, S`Hauteur $8\sin45^\circ\approx${f(8 * sd(45))}$, distance horizontale $-8\cos45^\circ\approx${f(-8 * cd(45))}$.`, S`$\sin135^\circ=\frac{y}{r}\approx\frac{${f(8 * sd(45))}}{8}\approx0.71$.`], ans: S`$(${f(8 * cd(135))},\ ${f(8 * sd(135))})$, $\sin135^\circ\approx0.71$` },
  { title: "Angle dans le quadrant 4", q: S`On fait tourner un rayon de $6$ de $300^\circ$. Trouve l'extrémité et $\sin300^\circ$.`, fig: circle(6, 300),
    steps: [S`Angle associé $360-300=60^\circ$, sous l'axe des $x$.`, S`Point $(6\cos60^\circ,\,-6\sin60^\circ)=(3,\ ${f(6 * sd(300))})$.`, S`$\sin300^\circ=\frac{${f(6 * sd(300))}}{6}\approx${f(sd(300))}$.`], ans: S`$(3,\ ${f(6 * sd(300))})$, $\sin300^\circ\approx${f(sd(300))}$` },
  { title: "Table tous les 60°", q: S`Fais une table de valeurs de $y=\sin x$ pour $x=0^\circ,60^\circ,\dots,360^\circ$ et esquisse le graphique.`, fig: W({ sx: 60, points: [0, 60, 120, 180, 240, 300, 360].map((x) => P(x, +f(sd(x)), false)) }),
    steps: [S`$0,\ 0.87,\ 0.87,\ 0,\ -0.87,\ -0.87,\ 0$.`, S`Ajoute les points clés $(90,1)$ et $(270,-1)$ et relie-les par une courbe lisse.`], ans: S`$0,\ 0.87,\ 0.87,\ 0,\ -0.87,\ -0.87,\ 0$` },
  { title: "Angles négatifs", q: S`Esquisse $y=\sin x$ pour $-360^\circ\le x\le360^\circ$. Énumère les points max. et min. et les zéros.`, fig: W({ xmin: -360, xmax: 360, sx: 90, points: [P(-270, 1), P(90, 1), P(-90, -1, null, "red"), P(270, -1, null, "red")] }),
    steps: [S`Une période vers la gauche, l'onde se répète.`, S`Max. $(-270,1)$, $(90,1)$; min. $(-90,-1)$, $(270,-1)$.`, S`Zéros : $-360,-180,0,180,360$.`], ans: S`max. à $-270^\circ, 90^\circ$; min. à $-90^\circ, 270^\circ$; zéros tous les $180^\circ$` },
  { title: "Symétrie", q: S`Sachant que $\sin20^\circ\approx0.34$, trouve $\sin160^\circ$, $\sin200^\circ$, $\sin340^\circ$.`, fig: W({ sx: 45, points: [P(20, 0.34, "20°"), P(160, 0.34, "160°"), P(200, -0.34, "200°", "red"), P(340, -0.34, "340°", "red")] }),
    steps: [S`$160=180-20$ : même hauteur, $0.34$.`, S`$200=180+20$: $-0.34$.`, S`$340=360-20$: $-0.34$.`], ans: S`$0.34,\ -0.34,\ -0.34$` },
  { title: "Résoudre sin x = 0.25", q: S`Résous $\sin x=0.25$, $0^\circ\le x\le360^\circ$.`, fig: W({ lines: [{ m: 0, b: 0.25, color: "green", dash: true }], points: [P(+f(asd(0.25)), 0.25, `${f(asd(0.25))}°`), P(+f(180 - asd(0.25)), 0.25, `${f(180 - asd(0.25))}°`)] }),
    steps: [S`$x_1=\sin^{-1}0.25\approx${f(asd(0.25))}^\circ$.`, S`$x_2=180-${f(asd(0.25))}=${f(180 - asd(0.25))}^\circ$.`], ans: S`$${f(asd(0.25))}^\circ$, $${f(180 - asd(0.25))}^\circ$` },
  { title: "Résoudre sin x = −0.75", q: S`Résous $\sin x=-0.75$, $0^\circ\le x\le360^\circ$.`, fig: W({ lines: [{ m: 0, b: -0.75, color: "green", dash: true }], points: [P(+f(180 + asd(0.75)), -0.75, `${f(180 + asd(0.75))}°`), P(+f(360 - asd(0.75)), -0.75, `${f(360 - asd(0.75))}°`)] }),
    steps: [S`Angle associé $\sin^{-1}0.75\approx${f(asd(0.75))}^\circ$.`, S`Négatif sous l'axe : $180+${f(asd(0.75))}=${f(180 + asd(0.75))}^\circ$, $360-${f(asd(0.75))}=${f(360 - asd(0.75))}^\circ$.`], ans: S`$${f(180 + asd(0.75))}^\circ$, $${f(360 - asd(0.75))}^\circ$` },
  { title: "Grands angles", q: S`Trouve $\sin765^\circ$ et $\sin(-150^\circ)$.`, fig: W({ xmin: -180, xmax: 810, sx: 90, points: [P(765, 0.71, "765°"), P(-150, -0.5, "−150°", "red")] }),
    steps: [S`$765-2(360)=45\Rightarrow\sin765^\circ\approx0.71$.`, S`$-150+360=210\Rightarrow\sin(-150^\circ)=-0.5$.`], ans: S`$\approx0.71$; $-0.5$` },
  { title: "Un point sur une roue", q: S`Une roue de rayon $15$ m tourne dans le sens antihoraire à partir de la hauteur du moyeu. À quelle distance au-dessus ou au-dessous du moyeu un repère est-il après $320^\circ$?`, fig: circle(15, 320),
    steps: [S`$y=15\sin320^\circ$.`, S`$=-15\sin40^\circ\approx${f(15 * sd(320))}$.`], ans: S`$${f(-15 * sd(320))}$ m au-dessous du moyeu` },
];

const PROBLEMS = [
  { level: 1, q: S`Trouve $\sin90^\circ$, $\sin180^\circ$, $\sin270^\circ$.`, ans: S`$1,\ 0,\ -1$` },
  { level: 1, q: S`Donne la période, l'amplitude et l'image de $y=\sin x$.`, ans: S`$360^\circ$, $1$, $-1\le y\le1$` },
  { level: 1, q: S`Trouve $\sin225^\circ$ à deux décimales près.`, ans: S`$${f(sd(225))}$` },
  { level: 2, q: S`On fait tourner un rayon de $12$ de $210^\circ$. Trouve l'extrémité.`, ans: S`$(${f(12 * cd(210))},\ ${f(12 * sd(210))})$` },
  { level: 2, q: S`Résous $\sin x=0.9$, $0^\circ\le x\le360^\circ$.`, ans: S`$${f(asd(0.9))}^\circ$, $${f(180 - asd(0.9))}^\circ$` },
  { level: 2, q: S`Résous $\sin x=-0.2$, $0^\circ\le x\le360^\circ$.`, ans: S`$${f(180 + asd(0.2))}^\circ$, $${f(360 - asd(0.2))}^\circ$` },
  { level: 2, q: S`Énumère tous les zéros de $y=\sin x$ pour $-180^\circ\le x\le540^\circ$.`, ans: S`$-180,0,180,360,540$` },
  { level: 2, q: S`Sans calculatrice, sachant que $\sin50^\circ\approx0.77$, trouve $\sin130^\circ$ et $\sin310^\circ$.`, ans: S`$0.77$; $-0.77$` },
  { level: 3, space: 5, q: S`Combien de solutions $\sin x=-1$ a-t-elle pour $0^\circ\le x\le1080^\circ$? Énumère-les.`, ans: S`$3$: $270^\circ, 630^\circ, 990^\circ$` },
  { level: 3, space: 5, q: S`Une roue de rayon $20$ m tourne à partir de la hauteur du moyeu. Pour quels angles $0^\circ\le x\le360^\circ$ le repère est-il à au moins $10$ m au-dessus du moyeu?`, ans: S`$30^\circ\le x\le150^\circ$` },
  { level: 3, space: 5, q: S`Trouve $\sin1000^\circ$ et $\sin(-500^\circ)$ à deux décimales près.`, ans: S`$${f(sd(1000))}$; $${f(sd(-500))}$` },
  { level: 3, space: 5, q: S`Explique pourquoi $\sin x=1.3$ n'a aucune solution, à l'aide de la définition sur le cercle.`, ans: S`$y\le r$, donc $\frac yr\le1$` },
  { level: 3, space: 5, q: S`Résous $\sin x=\sin40^\circ$ pour $0^\circ\le x\le720^\circ$.`, ans: S`$40^\circ, 140^\circ, 400^\circ, 500^\circ$` },
];

export const WS = {
  code: "6.2",
  title: "La fonction sinus",
  bigideas: S`Fais tourner un rayon $r$ d'un angle $x$; si l'extrémité est $(x_P,\,y_P)$, alors $\sin x=\frac{y_P}{r}$. Le graphique de $y=\sin x$ est une onde de période $360^\circ$, d'amplitude $1$, d'axe $y=0$ et d'image $-1\le y\le1$. Points clés : $(0,0)$, $(90,1)$, $(180,0)$, $(270,-1)$, $(360,0)$. Par symétrie, $\sin(180^\circ-x)=\sin x$, donc $\sin x=k$ a habituellement deux solutions par cycle.`,
  goals: ["Définir le sinus pour un angle quelconque.", "Tracer $y=\\sin x$.", "Donner ses propriétés.", "Utiliser la symétrie; résoudre $\\sin x=k$."],
  curriculum: "C2.3, C2.4",
  vocab: [["Angle de rotation", "dans le sens antihoraire à partir de l'axe des $x$ positif"], ["$\\sin x$", "$\\frac{y}{r}$"], ["Angle associé", "angle aigu avec l'axe des $x$"], ["Zéros", "$0^\\circ, 180^\\circ, 360^\\circ,\\dots$"]],
  hook: S`Un siège d'une roue part à la hauteur du moyeu. Sa hauteur au-dessus du moyeu après une rotation de $x^\circ$ est $r\sin x$. À quoi ressemble le graphique sur deux tours?`,
  concepts: [
    ["1. Sinus d'un angle quelconque", S`$\sin x=\frac{y}{r}$. Positif au-dessus de l'axe des $x$ ($0^\circ<x<180^\circ$), négatif au-dessous.
${circle(10, 210)}`],
    ["2. Le graphique", S`Période $360^\circ$; max. $1$ à $90^\circ$; min. $-1$ à $270^\circ$; zéros tous les $180^\circ$.
${W({ sx: 90 })}`],
  ],
  tips: ["Mode degrés.", "Deuxième solution : $180^\\circ-x_1$ (ou place l'angle associé là où le sinus a le bon signe).", "Soustrais $360^\\circ$ pour les grands angles."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
