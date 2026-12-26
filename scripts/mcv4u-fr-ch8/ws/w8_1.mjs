// MCV4U-FR Fiche d'exercices 8.1 — Équations de droites dans l'espace à deux et à trois dimensions (version de l'enseignant)
import { svgT, gridT } from "./figT.mjs";
import { vdoc, p3, axes3, merge, line3 } from "../../mcv4u-ch8/vecfig.mjs";
import { TITLE } from "../l8_1.mjs";

const S = String.raw;
const VF = (o, w = 6) => svgT(vdoc(o), w);
const V3 = { view: { xmin: -3.8, xmax: 6, ymin: -2.8, ymax: 5.8 }, grid: false, axes: false };
const L2 = (p, m, t0, t1, color = "violet") => ({ pts: [[p[0] + t0 * m[0], p[1] + t0 * m[1]], [p[0] + t1 * m[0], p[1] + t1 * m[1]]], color, w: 2.4 });
const EXAMPLES = [
  { title: "Les trois formes", q: S`Écris les équations vectorielle, paramétriques et cartésienne de la droite passant par $(-1,4)$ de direction $[2,5]$.`,
    fig: VF({ view: { xmin: -4, xmax: 3, ymin: -3, ymax: 11 }, grid: true, segs: [L2([-1, 4], [2, 5], -1.2, 1.3)], points: [{ x: -1, y: 4, label: "(−1, 4)" }, { x: 1, y: 9, label: "t = 1" }], texts: [{ x: -1.2, y: 9.6, t: "5x − 2y + 13 = 0", color: "violet" }] }, 4),
    steps: [S`\textbf{Vectorielle :} $\vec r=[-1,4]+t[2,5]$ (un point plus des multiples de la direction).`,
      S`\textbf{Paramétrique :} $x=-1+2t$, $y=4+5t$.`,
      S`\textbf{Cartésienne :} une normale à $[2,5]$ est $[5,-2]$, donc $5x-2y+C=0$; avec $(-1,4)$ : $-5-8+C=0$, $C=13$.`,
      S`\textbf{Vérification :} $t=1$ donne $(1,9)$ : $5-18+13=0$ \checkmark`], ans: S`$\vec r=[-1,4]+t[2,5]$; $5x-2y+13=0$` },
  { title: "Par deux points", q: S`Trouve une équation vectorielle de la droite passant par $(0,-3)$ et $(4,3)$, ainsi que sa pente.`,
    fig: VF({ view: { xmin: -2, xmax: 6, ymin: -5, ymax: 5 }, grid: true, segs: [L2([0, -3], [2, 3], -0.6, 2.6)], points: [{ x: 0, y: -3, label: "(0, −3)" }, { x: 4, y: 3, label: "(4, 3)" }], texts: [{ x: 4.4, y: 0, t: "y = 1.5x − 3", color: "violet" }] }, 4),
    steps: [S`\textbf{Direction :} $[4-0,\ 3-(-3)]=[4,6]$, simplifiée en $[2,3]$.`,
      S`\textbf{Équation :} $\vec r=[0,-3]+t[2,3]$.`,
      S`\textbf{Pente :} montée sur course de la direction : $\frac32=1.5$.`,
      S`\textbf{Vérification :} $t=2$ donne $(4,3)$ \checkmark`], ans: S`$\vec r=[0,-3]+t[2,3]$, pente 1.5` },
  { title: "De la forme cartésienne à la forme vectorielle", q: S`Écris une équation vectorielle de $3x-4y+12=0$.`,
    fig: VF({ view: { xmin: -5, xmax: 3, ymin: -1, ymax: 5 }, step: 1, segs: [L2([0, 3], [4, 3], -1.2, 0.6)], arrows: [{ from: [0, 3], to: [1.2, 1.4], vl: "n", color: "green", off: 16 }, { from: [0, 3], to: [2, 4.5], vl: "m", color: "red", off: -16 }], points: [{ x: 0, y: 3, label: "(0, 3)", dx: -42, dy: -6 }] }, 4.6),
    steps: [S`\textbf{Normale :} $[3,-4]$, d'après les coefficients.`,
      S`\textbf{Direction :} échange les composantes et change un signe : $[4,3]$ (vérification : $12-12=0$).`,
      S`\textbf{Point :} $x=0\Rightarrow-4y=-12$, $y=3$ : $(0,3)$.`,
      S`\textbf{Équation :} $\vec r=[0,3]+t[4,3]$. Vérifie $t=1$ : $(4,6)$, $12-24+12=0$ \checkmark`], ans: S`$\vec r=[0,3]+t[4,3]$` },
  { title: "Sur la droite?", q: S`Le point $(7,2)$ appartient-il à $\vec r=[1,-1]+t[2,1]$?`,
    fig: VF({ view: { xmin: -1, xmax: 9, ymin: -2, ymax: 4 }, grid: true, segs: [L2([1, -1], [2, 1], -0.8, 3.8)], points: [{ x: 1, y: -1, label: "t = 0" }, { x: 7, y: 2, label: "(7, 2), t = 3" }] }, 4.5),
    steps: [S`\textbf{Résous avec $x$ :} $1+2t=7\Rightarrow t=3$.`,
      S`\textbf{Teste $y$ :} $-1+3=2$ \checkmark`,
      S`\textbf{Conclusion :} le même $t$ convient aux deux, donc $(7,2)$ est sur la droite.`,
      S`\textbf{Sinon :} un $t$ différent pour chaque coordonnée voudrait dire que le point n'est pas sur la droite.`], ans: "oui, pour t = 3" },
  { title: "Une droite dans l'espace à trois dimensions", q: S`Écris les équations paramétriques de la droite passant par $(2,0,-3)$ de direction $[1,-2,4]$, et trouve le point obtenu avec $t=2$.`,
    fig: VF(merge(V3, axes3(4.8), { segs: [line3([1, 0, -1.5], [0.5, -1, 2], -0.5, 1.6)] }), 4.5),
    steps: [S`\textbf{Paramétrique :} $x=2+t$, $y=0-2t$, $z=-3+4t$.`,
      S`\textbf{$t=2$:} $x=4$, $y=-4$, $z=5$.`,
      S`\textbf{Point :} $(4,-4,5)$.`,
      S`\textbf{Vérifie :} $(4,-4,5)-(2,0,-3)=[2,-4,8]=2[1,-2,4]$ \checkmark`], ans: "(4, −4, 5)" },
  { title: "Deux points de l'espace", q: S`Trouve une équation vectorielle de la droite passant par $(1,1,1)$ et $(4,-1,3)$. Le point $(7,-3,5)$ appartient-il à cette droite?`,
    steps: [S`\textbf{Direction :} $[4-1,\ -1-1,\ 3-1]=[3,-2,2]$.`,
      S`\textbf{Équation :} $\vec r=[1,1,1]+t[3,-2,2]$.`,
      S`\textbf{Teste $(7,-3,5)$ :} $x$ : $1+3t=7\Rightarrow t=2$; $y$ : $1-4=-3$ \checkmark; $z$ : $1+4=5$ \checkmark.`,
      S`\textbf{Conclusion :} sur la droite, à $t=2$ \checkmark`], ans: "oui, pour t = 2" },
  { title: "Une droite parallèle", q: S`Trouve une équation vectorielle de la droite passant par $(3,-2,1)$ et parallèle à $\vec r=[0,1,0]+t[2,2,-1]$.`,
    fig: VF(merge(V3, axes3(4.8), { segs: [line3([0, 0.5, 0], [1, 1, -0.5], -1, 2), line3([1.5, -1, 0.5], [1, 1, -0.5], -1, 2, "blue")] }), 4.5),
    steps: [S`\textbf{Des droites parallèles ont la même direction :} $[2,2,-1]$.`,
      S`\textbf{Point :} $(3,-2,1)$.`,
      S`\textbf{Équation :} $\vec r=[3,-2,1]+t[2,2,-1]$.`,
      S`\textbf{Distinctes?} $(3,-2,1)$ n'est pas sur la première droite ($x$ : $t=1.5$, puis $y=4\ne-2$) \checkmark`], ans: S`$\vec r=[3,-2,1]+t[2,2,-1]$` },
  { title: "Traverser les plans de coordonnées", q: S`Où la droite $x=1+2t$, $y=-2+t$, $z=3-t$ traverse-t-elle le plan xy et le plan yz?`,
    fig: VF(merge(V3, axes3(4.8), { segs: [line3([1, -2, 3], [2, 1, -1], -0.8, 3.4, "violet", 2.8)] }, { points: [{ x: p3(7, 1, 0)[0], y: p3(7, 1, 0)[1], label: "(7, 1, 0)", dx: -60, dy: 14 }] }, { view: { xmin: -5, xmax: 6, ymin: -3.4, ymax: 6 } }), 4.6),
    steps: [S`\textbf{Plan xy ($z=0$) :} $3-t=0\Rightarrow t=3$ : $(7,1,0)$.`,
      S`\textbf{Plan yz ($x=0$) :} $1+2t=0\Rightarrow t=-0.5$ : $(0,-2.5,3.5)$.`,
      S`\textbf{Méthode :} pose égale à 0 la coordonnée qui est nulle dans ce plan, résous pour trouver $t$, puis substitue.`,
      S`\textbf{Vérification :} les deux points diffèrent de $[7,3.5,-3.5]=3.5[2,1,-1]$ \checkmark`], ans: "(7, 1, 0) et (0, −2.5, 3.5)" },
  { title: "L'angle entre deux droites", q: S`Trouve l'angle entre des droites de directions $[1,3]$ et $[3,1]$.`,
    fig: VF({ view: { xmin: -0.5, xmax: 4, ymin: -0.5, ymax: 4 }, grid: true, segs: [L2([0, 0], [1, 3], 0, 1.3), L2([0, 0], [3, 1], 0, 1.3, "blue")], texts: [{ x: 0.8, y: 3.6, t: "[1, 3]", color: "violet" }, { x: 3.6, y: 0.8, t: "[3, 1]", color: "blue" }] }, 3.5),
    steps: [S`\textbf{Règle :} l'angle entre les vecteurs directeurs.`,
      S`\textbf{Produit scalaire :} $1(3)+3(1)=6$; normes $\sqrt{10}$ toutes les deux.`,
      S`\textbf{Cosinus :} $\frac{6}{10}=0.6\Rightarrow\theta\approx53.13^\circ$.`,
      S`\textbf{Vérification :} les droites font des angles de $71.57^\circ$ et de $18.43^\circ$ avec l'axe des x; différence $53.13^\circ$ \checkmark`], ans: "environ 53.13°" },
];

const PROBLEMS = [
  { level: 1, q: S`Écris une équation vectorielle de la droite passant par $(4,-1)$ de direction $[-2,5]$.`, recap: S`$\vec r=\vec r_0+t\vec m$.`, ans: S`$\vec r=[4,-1]+t[-2,5]$` },
  { level: 1, q: S`Écris les équations paramétriques de $\vec r=[0,2,-1]+t[3,1,4]$.`, recap: "Une équation par coordonnée.", ans: S`$x=3t$, $y=2+t$, $z=-1+4t$` },
  { level: 1, q: S`Trouve le point obtenu avec $t=-2$ sur $\vec r=[1,0,5]+t[2,3,-1]$.`, recap: "Substitue t.", ans: "(−3, −6, 7)" },
  { level: 2, q: S`Trouve l'équation cartésienne de la droite passant par $(2,3)$ de direction $[1,4]$.`, recap: "Normale [4, −1].", ans: S`$4x-y-5=0$` },
  { level: 2, q: S`Écris une équation vectorielle de $2x+y-6=0$.`, recap: "Direction à partir de la normale; un point.", ans: S`$\vec r=[3,0]+t[1,-2]$` },
  { level: 2, q: S`Trouve une équation vectorielle de la droite passant par $(1,2,3)$ et $(3,-2,4)$. Le point $(5,-6,5)$ appartient-il à cette droite?`, recap: "Trouve t à partir de x; vérifie y et z.", ans: S`$\vec r=[1,2,3]+t[2,-4,1]$; oui ($t=2$)` },
  { level: 2, q: S`Où la droite $x=2+t$, $y=4-2t$, $z=-1+3t$ traverse-t-elle le plan xz?`, recap: "y = 0.", ans: "(4, 0, 5)" },
  { level: 2, q: S`Trace la droite $\vec r=[-2,1]+t[3,1]$ sur la grille, en marquant les points obtenus avec $t=0,1,2$.`, recap: "Commence en (−2, 1).", ans: "(−2, 1), (1, 2), (4, 3)", fig: gridT({ xmin: -4, xmax: 6, ymin: -2, ymax: 5 }, { x: 1, y: 1 }) },
  { level: 3, space: 5, q: S`Trouve l'angle aigu entre $2x+3y=6$ et $x-5y=1$.`, recap: "Angle entre les normales, puis l'angle aigu.", ans: "45°" },
  { level: 3, space: 5, q: S`Trouve une équation vectorielle de la droite passant par $(1,-1,2)$ et perpendiculaire à la fois à $[1,0,1]$ et à $[0,1,1]$.`, recap: "Produit vectoriel.", ans: S`$\vec r=[1,-1,2]+t[-1,-1,1]$` },
  { level: 3, space: 5, q: S`Trouve la distance de $(5,2)$ à la droite $3x-4y+1=0$.`, recap: S`$\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.`, ans: "1.6" },
  { level: 3, space: 5, q: S`Montre que $\vec r=[1,2]+t[3,-1]$ et $\vec r=[7,0]+s[-6,2]$ représentent la même droite.`, recap: "Directions parallèles et un point commun.", ans: S`$[-6,2]=-2[3,-1]$, et $(7,0)$ est le point de la première droite obtenu avec $t=2$` },
  { level: 3, space: 5, q: S`Décris la droite passant par $(2,3,-1)$ et $(2,1,3)$ comme l'intersection de deux plans.`, recap: "x est constant; élimine t entre y et z.", ans: S`$x=2$ et $2y+z=5$` },
];

export const WS = {
  code: "8.1",
  title: TITLE.slice(4),
  bigideas: S`Une droite est déterminée par un point et une direction : $\vec r=\vec r_0+t\vec m$. Ses composantes donnent les équations paramétriques. En deux dimensions, elle a aussi une équation cartésienne $Ax+By+C=0$ dont la normale $[A,B]$ est perpendiculaire à $\vec m$. En trois dimensions, une droite n'a que des équations vectorielle et paramétriques — une seule équation cartésienne décrit un plan —; une droite de l'espace peut donc être décrite comme l'intersection de deux plans.`,
  goals: ["Écrire des équations vectorielles et paramétriques.", "Passer de la forme cartésienne aux autres formes, et inversement, en deux dimensions.", "Vérifier si des points appartiennent à des droites.", "Travailler avec des droites dans l'espace à trois dimensions."],
  curriculum: "C4.1, C4.2",
  vocab: [["Vecteur directeur", "$\\vec m$"], ["Paramètre", "t"], ["Normale (2D)", "$[A,B]$"], ["Équation vectorielle", "$\\vec r=\\vec r_0+t\\vec m$"]],
  hook: S`Un navire quitte le port au point $(2,1)$ et se déplace de $[3,4]$ km chaque heure. Où est-il après $t$ heures? Se trouve-t-il un jour au point $(14,17)$?`,
  concepts: [
    ["1. Un point et une direction", S`Chaque point s'écrit $\vec r_0+t\vec m$ :
${VF({ view: { xmin: -1, xmax: 8, ymin: -2, ymax: 5 }, step: 1, segs: [L2([2, -1], [3, 2], -1, 1.8)], arrows: [{ from: [2, -1], to: [5, 1], vl: "m", color: "green", off: 16 }], points: [{ x: 2, y: -1, label: "r₀", dx: -18, dy: 0, color: "blue" }] }, 4.2)}`],
    ["2. Forme cartésienne en deux dimensions", S`$Ax+By+C=0$ avec la normale $[A,B]\perp\vec m$.`],
    ["3. Trois dimensions", S`Aucune équation cartésienne; utilise $\vec r=[x_0,y_0,z_0]+t[m_1,m_2,m_3]$.`],
  ],
  tips: ["Normale ⟂ direction.", "Vérifie chaque coordonnée.", "Plusieurs équations, une seule droite.", "Droites en 3D : deux plans.", "Angle aigu entre les droites."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
