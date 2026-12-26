// MCV4U-FR Fiche d'exercices 8.4 — Intersections de droites dans l'espace à deux et à trois dimensions (version de l'enseignant)
import { svgT } from "./figT.mjs";
import { vdoc, p3, axes3, merge, line3 } from "../../mcv4u-ch8/vecfig.mjs";
import { TITLE } from "../l8_4.mjs";

const S = String.raw;
const VF = (o, w = 6) => svgT(vdoc(o), w);
const V3 = { view: { xmin: -3.8, xmax: 6, ymin: -2.8, ymax: 5.8 }, grid: false, axes: false };
const L2 = (p, m, t0, t1, color = "violet") => ({ pts: [[p[0] + t0 * m[0], p[1] + t0 * m[1]], [p[0] + t1 * m[0], p[1] + t1 * m[1]]], color, w: 2.4 });
const EXAMPLES = [
  { title: "Deux droites en deux dimensions", q: S`Trouve le point d'intersection de $\vec r=[2,-1]+s[1,2]$ et de $\vec r=[0,4]+t[1,-1]$.`,
    fig: VF({ view: { xmin: -1, xmax: 5, ymin: -2, ymax: 5 }, step: 1, segs: [L2([2, -1], [1, 2], -0.4, 2.6), L2([0, 4], [1, -1], -0.4, 4.6, "blue")], points: [{ x: 3, y: 1, label: "(3, 1)", dx: 8, dy: 4 }] }, 4.2),
    steps: [S`\textbf{Pose l'égalité :} $2+s=t$ et $-1+2s=4-t$.`,
      S`\textbf{Substitue $t=2+s$ :} $-1+2s=2-s\Rightarrow3s=3$, $s=1$, $t=3$.`,
      S`\textbf{Point :} $(2+1,\ -1+2)=(3,1)$.`,
      S`\textbf{Vérification :} deuxième droite à $t=3$ : $(0+3,\ 4-3)=(3,1)$ \checkmark`], ans: "(3, 1)" },
  { title: "Parallèles, mais distinctes?", q: S`Compare $\vec r=[1,0]+s[2,3]$ et $\vec r=[0,1]+t[-4,-6]$.`,
    fig: VF({ view: { xmin: -2, xmax: 4, ymin: -3, ymax: 5 }, grid: true, segs: [L2([1, 0], [2, 3], -1, 1.5), L2([0, 1], [-4, -6], -0.6, 0.4, "blue")], texts: [{ x: 3.2, y: 3.4, t: "3x − 2y = 3", color: "violet" }, { x: -0.8, y: 3.6, t: "3x − 2y = −2", color: "blue" }] }, 4),
    steps: [S`\textbf{Directions :} $[-4,-6]=-2[2,3]$ : parallèles.`,
      S`\textbf{Teste un point :} $(0,1)$ est-il sur la première droite? $1+2s=0\Rightarrow s=-0.5$, puis $y=3(-0.5)=-1.5\ne1$.`,
      S`\textbf{Conclusion :} parallèles et distinctes : aucune intersection.`,
      S`\textbf{Vérification cartésienne :} les droites sont $3x-2y=3$ et $3x-2y=-2$ \checkmark`], ans: "parallèles et distinctes" },
  { title: "Droites sécantes dans l'espace", q: S`Trouve le point d'intersection de $\vec r=[1,1,0]+s[2,0,1]$ et de $\vec r=[3,-2,4]+t[0,1,-1]$.`,
    fig: VF(merge(V3, axes3(4.8), { segs: [line3([1, 1, 0], [2, 0, 1], -0.4, 1.6), line3([3, -2, 4], [0, 1, -1], 0, 4, "blue")], points: [{ x: p3(3, 1, 1)[0], y: p3(3, 1, 1)[1], label: "(3, 1, 1)" }] }), 4.5),
    steps: [S`\textbf{Équations :} $1+2s=3$, $1=-2+t$, $s=4-t$.`,
      S`\textbf{Résous-en deux :} $s=1$ et $t=3$.`,
      S`\textbf{Teste la troisième :} $s=1$ et $4-3=1$ \checkmark : elles se coupent.`,
      S`\textbf{Point :} $(3,1,1)$, d'après l'une ou l'autre droite \checkmark`], ans: "(3, 1, 1)" },
  { title: "Droites gauches et distance entre elles", q: S`Montre que $\vec r=[0,1,0]+s[1,0,1]$ et $\vec r=[1,0,2]+t[0,1,1]$ sont gauches, et trouve la distance entre elles.`,
    fig: VF(merge(V3, axes3(4.6), { segs: [line3([0, 1, 0], [1, 0, 1], -1, 3, "violet", 2.6), line3([1, 0, 2], [0, 1, 1], -1.5, 2.6, "blue", 2.6)] }, { view: { xmin: -3.8, xmax: 6, ymin: -2.8, ymax: 6.4 } }), 4.2),
    steps: [S`\textbf{Cherche un point commun :} $x$ : $s=1$; $y$ : $1=t$; $z$ : $s=1$ mais $2+t=3$ : contradiction.`,
      S`\textbf{Non parallèles :} $[1,0,1]$ et $[0,1,1]$ ne sont pas des multiples. Les droites sont donc gauches.`,
      S`\textbf{Normale commune :} $[1,0,1]\times[0,1,1]=[-1,-1,1]$.`,
      S`\textbf{Distance :} projette $[1,-1,2]$ : $\frac{|-1+1+2|}{\sqrt3}=\frac{2}{\sqrt3}\approx1.15$ \checkmark`], ans: "gauches; distantes d'environ 1.15" },
  { title: "Droites confondues dans l'espace", q: S`Compare $\vec r=[1,2,3]+s[1,1,1]$ et $\vec r=[3,4,5]+t[-2,-2,-2]$.`,
    fig: VF(merge(V3, axes3(4.8), { segs: [line3([0.5, 1, 1.5], [0.5, 0.5, 0.5], -1.5, 2.5, "violet", 5), line3([1.5, 2, 2.5], [-1, -1, -1], -1, 3, "blue", 2)] }), 4.5),
    steps: [S`\textbf{Directions :} $[-2,-2,-2]=-2[1,1,1]$ : parallèles.`,
      S`\textbf{Teste un point :} $(3,4,5)=(1,2,3)+2[1,1,1]$, sur la première droite à $s=2$.`,
      S`\textbf{Conclusion :} parallèles avec un point commun : confondues.`,
      S`\textbf{Remarque :} deux équations différentes peuvent décrire une même droite \checkmark`], ans: "confondues" },
  { title: "Directions perpendiculaires", q: S`Trouve l'angle entre des droites de directions $[2,1,-2]$ et $[1,2,2]$.`,
    steps: [S`\textbf{Produit scalaire :} $2(1)+1(2)+(-2)(2)=0$.`,
      S`\textbf{Angle :} $90^\circ$.`,
      S`\textbf{Attention :} en 3D, des directions perpendiculaires ne veulent pas dire que les droites se coupent; elles peuvent être gauches.`,
      S`\textbf{Normes :} 3 toutes les deux, une paire commode \checkmark`], ans: "90° (les droites peuvent quand même être gauches)" },
  { title: "Distance entre deux droites parallèles", q: S`Trouve la distance entre $\vec r=t[1,0,0]$ et $\vec r=[0,3,4]+s[2,0,0]$.`,
    fig: VF(merge(V3, axes3(4.8), { segs: [line3([0, 0, 0], [1, 0, 0], -1, 4, "violet", 3), line3([0, 1.5, 2], [1, 0, 0], -1, 4, "blue", 3), { pts: [p3(0, 0, 0), p3(0, 1.5, 2)], color: "red", dash: true }] }), 4.5),
    steps: [S`\textbf{Directions :} $[1,0,0]$ et $[2,0,0]$ : toutes les deux parallèles à l'axe des x.`,
      S`\textbf{Première droite :} l'axe des x lui-même.`,
      S`\textbf{Distance :} de n'importe quel point de la deuxième droite, p. ex. $(0,3,4)$, à l'axe des x : $\sqrt{3^2+4^2}=5$.`,
      S`\textbf{Vérification :} chaque point $(2s,3,4)$ est à la même distance, 5 unités, de l'axe \checkmark`], ans: "5" },
  { title: "À l'aide d'équations cartésiennes", q: S`Résous $2x+y=7$ et $x-3y=0$.`,
    fig: VF({ view: { xmin: -1, xmax: 5, ymin: -1, ymax: 4 }, grid: true, segs: [{ pts: [[1.5, 4], [4, -1]], color: "violet", w: 2.4 }, { pts: [[-1, -1 / 3], [5, 5 / 3]], color: "blue", w: 2.4 }], points: [{ x: 3, y: 1, label: "(3, 1)" }], texts: [{ x: 1.4, y: 3.5, t: "2x + y = 7", color: "violet" }, { x: 4.2, y: 2, t: "x − 3y = 0", color: "blue" }] }, 4),
    steps: [S`\textbf{D'après la deuxième :} $x=3y$.`,
      S`\textbf{Substitue :} $2(3y)+y=7\Rightarrow7y=7$, $y=1$, $x=3$.`,
      S`\textbf{Point :} $(3,1)$.`,
      S`\textbf{Vérification :} $6+1=7$ et $3-3=0$ \checkmark`], ans: "(3, 1)" },
  { title: "Choisir k", q: S`Trouve $k$ pour que $\vec r=s[1,1,1]$ et $\vec r=[2,0,k]+t[0,1,0]$ se coupent.`,
    steps: [S`\textbf{Équations :} $s=2$ (x), $s=t$ (y), $s=k$ (z).`,
      S`\textbf{Résous :} $s=2$, $t=2$.`,
      S`\textbf{Exige que les z concordent :} $k=2$.`,
      S`\textbf{Point :} $(2,2,2)$ \checkmark`], ans: "k = 2, point d'intersection (2, 2, 2)" },
];

const PROBLEMS = [
  { level: 1, q: S`Trouve le point d'intersection de $y=x+1$ et $y=-x+5$.`, recap: "Égale les deux expressions.", ans: "(2, 3)" },
  { level: 1, q: S`Classe $\vec r=[1,2]+s[3,6]$ et $\vec r=t[1,2]$.`, recap: "Parallèles? Point commun?", ans: "confondues" },
  { level: 1, q: S`Combien de points communs ont deux droites gauches?`, recap: "Définition.", ans: "0" },
  { level: 2, q: S`Trouve le point d'intersection de $\vec r=[1,1]+s[2,1]$ et de $\vec r=[0,5]+t[1,-1]$.`, recap: "Deux équations en s et t.", ans: "(3, 2)" },
  { level: 2, q: S`Trouve le point d'intersection de $\vec r=[2,0,1]+s[1,1,0]$ et de $\vec r=[0,-1,2]+t[2,1,-1]$.`, recap: "Résous en x et en y; vérifie z.", ans: "(2, 0, 1)" },
  { level: 2, q: S`Détermine si $\vec r=s[1,1,0]$ et $\vec r=[0,1,1]+t[1,0,0]$ se coupent.`, recap: "Vérifie l'équation en z.", ans: "non — elles sont gauches" },
  { level: 2, q: S`Trouve l'angle entre des droites de directions $[1,1,0]$ et $[1,0,1]$.`, recap: S`$\cos\theta=\frac12$.`, ans: "60°" },
  { level: 2, q: S`Trouve le point d'intersection de $x+2y=4$ et $3x-y=5$.`, recap: "Élimine une variable.", ans: "(2, 1)" },
  { level: 3, space: 5, q: S`Trouve la distance entre $\vec r=s[1,1,0]$ et $\vec r=[0,1,1]+t[1,0,0]$.`, recap: S`$\frac{|\overrightarrow{P_1P_2}\cdot(\vec m_1\times\vec m_2)|}{|\vec m_1\times\vec m_2|}$.`, ans: "1" },
  { level: 3, space: 5, q: S`Trouve $k$ pour que $\vec r=[1,0,k]+s[1,1,1]$ et $\vec r=t[1,2,3]$ se coupent.`, recap: "Utilise x et y pour trouver s et t.", ans: "k = −1" },
  { level: 3, space: 5, q: S`Trouve la distance entre $\vec r=[1,0,0]+t[0,1,0]$ et $\vec r=[3,0,4]+s[0,2,0]$.`, recap: "Droites parallèles : distance entre elles dans le plan xz.", ans: S`$\sqrt{20}\approx4.47$` },
  { level: 3, space: 5, q: S`Montre que $\vec r=s[1,2]$ et $4x-2y=3$ sont parallèles.`, recap: "Compare la direction et la normale.", ans: "la normale [4, −2] est perpendiculaire à [1, 2], et (0, 0) n'appartient pas à 4x − 2y = 3" },
  { level: 3, space: 5, q: S`Des droites passant par l'origine ont pour directions $[1,1,1]$ et $[1,-1,0]$. Trouve l'angle entre elles et explique pourquoi elles se coupent.`, recap: "Produit scalaire; point commun.", ans: "90°; les deux passent par l'origine" },
];

export const WS = {
  code: "8.4",
  title: TITLE.slice(4),
  bigideas: S`Égale les équations paramétriques, avec des paramètres différents, et résous. En deux dimensions, des droites se rencontrent une fois, jamais (parallèles) ou partout (confondues). L'espace à trois dimensions ajoute les droites gauches : non parallèles et sans point commun. Résous deux équations de coordonnées et vérifie la troisième. La distance entre deux droites gauches est $\frac{|\overrightarrow{P_1P_2}\cdot(\vec m_1\times\vec m_2)|}{|\vec m_1\times\vec m_2|}$.`,
  goals: ["Trouver les intersections de droites.", "Reconnaître des droites parallèles et des droites confondues.", "Reconnaître des droites gauches.", "Trouver des angles et des distances entre des droites."],
  curriculum: "C3.1, C3.3, C4.7",
  vocab: [["Sécantes", "un point"], ["Confondues", "même droite"], ["Gauches", "non parallèles, sans point commun"], ["Distance", "projection sur $\\vec m_1\\times\\vec m_2$"]],
  hook: S`Deux avions suivent des trajectoires rectilignes à des altitudes différentes. Leurs trajectoires se croisent sur une carte. Risquent-ils d'entrer en collision?`,
  concepts: [
    ["1. Deux dimensions", S`Un point, aucun ou tous :
${VF({ view: { xmin: -1, xmax: 5, ymin: -2, ymax: 5 }, step: 1, segs: [L2([2, -1], [1, 2], -0.4, 2.6), L2([0, 4], [1, -1], -0.4, 4.6, "blue")] }, 3.6)}`],
    ["2. Trois dimensions", S`Vérifie la troisième coordonnée — un échec avec des directions non parallèles signifie que les droites sont gauches.`],
    ["3. Distance", S`Projette $\overrightarrow{P_1P_2}$ sur $\vec m_1\times\vec m_2$.`],
  ],
  tips: ["Paramètres différents.", "Vérifie chaque coordonnée.", "Parallèles : vérifie un point.", "Droites gauches seulement en 3D.", "Angle aigu."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
