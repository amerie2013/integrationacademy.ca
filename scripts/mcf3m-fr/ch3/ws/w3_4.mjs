// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/ws/w3_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 3.4 — Solving Problems with Quadratic Equations (teacher edition)
import { F, pt, svgT } from "../../ws/figT.mjs";
import { areaBox } from "../../figs.mjs";
const S = String.raw;
const B = (cols, rows, cells, t) => svgT(areaBox(cols, rows, cells, t), 5.2);

const EXAMPLES = [
  { title: "Dimensions d'un rectangle", q: S`La longueur d'un rectangle dépasse sa largeur de $5$ cm; son aire est de $84$ cm$^2$. Trouve les dimensions.`,
    fig: B(["w", "+5"], ["w"], [["w²", "5w"]], "w(w + 5) = 84"),
    steps: [S`\textbf{Soit} $w$ la largeur (cm); longueur $w+5$.`, S`$w(w+5)=84\Rightarrow w^2+5w-84=0\Rightarrow(w+12)(w-7)=0$.`, S`On rejette $-12$ : $w=7$, longueur $12$. \textbf{Vérification :} $7\times12=84$ \checkmark`],
    ans: S`$7$ cm sur $12$ cm` },
  { title: "Bordure", q: S`Un terrain de $20$ m sur $14$ m est entouré d'une piste de course de largeur uniforme; ensemble, ils couvrent $520$ m$^2$. Trouve la largeur de la piste.`,
    fig: B(["20", "+2x"], ["14", "+2x"], [["280", "28x"], ["40x", "4x²"]], "(20 + 2x)(14 + 2x) = 520"),
    steps: [S`$(20+2x)(14+2x)=520\Rightarrow4x^2+68x+280=520$.`, S`$4x^2+68x-240=0\Rightarrow x^2+17x-60=0\Rightarrow(x+20)(x-3)=0$.`, S`$x=3$ m. \textbf{Vérification :} $26\times20=520$ \checkmark`],
    ans: S`$3$ m` },
  { title: "Entiers consécutifs", q: S`Le produit de deux entiers pairs consécutifs est $224$. Trouve-les.`,
    fig: F({ view: { xmin: -18, xmax: 16, ymin: -240, ymax: 60 }, curves: [{ f: (n) => n * n + 2 * n - 224, color: "violet" }], points: [pt(14, 0, null, "amber"), pt(-16, 0, null, "amber")], step: { x: 2, y: 40 } }),
    steps: [S`$n(n+2)=224\Rightarrow n^2+2n-224=0$.`, S`$(n+16)(n-14)=0$.`, S`$14,16$ ou $-16,-14$. \textbf{Vérification :} $14\times16=224$ \checkmark`],
    ans: S`$14$ et $16$, ou $-16$ et $-14$` },
  { title: "Temps d'arrivée au sol", q: S`On lance une pierre du haut d'une falaise de $30$ m : $h(t)=-5t^2+5t+30$. Quand touche-t-elle le sol?`,
    fig: F({ view: { xmin: -0.5, xmax: 3.5, ymin: -2, ymax: 34 }, curves: [{ f: (t) => -5 * t * t + 5 * t + 30, a: 0, b: 3, color: "violet" }], points: [pt(3, 0, null, "amber"), pt(0, 30)], step: { x: 0.5, y: 5 } }),
    steps: [S`$-5t^2+5t+30=0\Rightarrow t^2-t-6=0\Rightarrow(t-3)(t+2)=0$.`, S`On rejette $t=-2$ : elle touche le sol à $t=3$ s.`, S`\textbf{Vérification :} $-45+15+30=0$ \checkmark`],
    ans: S`$3$ s` },
  { title: "Intervalle de temps", q: S`$h(t)=-5t^2+35t$. Quand l'objet est-il à plus de $50$ m?`,
    fig: F({ view: { xmin: -0.5, xmax: 8, ymin: -2, ymax: 65 }, curves: [{ f: (t) => -5 * t * t + 35 * t, a: 0, b: 7, color: "violet" }], lines: [{ m: 0, b: 50, color: "green", dash: true }], points: [pt(2, 50, null, "amber"), pt(5, 50, null, "amber")], step: { x: 1, y: 10 } }),
    steps: [S`$-5t^2+35t=50\Rightarrow t^2-7t+10=0\Rightarrow(t-2)(t-5)=0$.`, S`À plus de $50$ m pour $2<t<5$ : $3$ secondes.`, S`\textbf{Vérification :} $h(3)=-45+105=60>50$ \checkmark`],
    ans: S`$2<t<5$` },
  { title: "Revenu visé", q: S`Un café vend $200-10x$ dîners à $(8+x)$ dollars après $x$ augmentations d'un dollar. Trouve $x$ pour un revenu de $1920$ dollars.`,
    fig: F({ view: { xmin: -1, xmax: 21, ymin: -100, ymax: 2400 }, curves: [{ f: (x) => (8 + x) * (200 - 10 * x), a: 0, b: 20, color: "violet" }], lines: [{ m: 0, b: 1920, color: "green", dash: true }], points: [pt(4, 1920, null, "amber"), pt(8, 1920, null, "amber")], step: { x: 2, y: 400 } }),
    steps: [S`$(8+x)(200-10x)=1920\Rightarrow1600+120x-10x^2=1920$.`, S`$-10x^2+120x-320=0\Rightarrow x^2-12x+32=0\Rightarrow(x-4)(x-8)=0$.`, S`$x=4$ (prix de $12$ dollars) ou $x=8$ (prix de $16$ dollars). Les deux conviennent.`],
    ans: S`$x=4$ ou $x=8$` },
  { title: "Triangle rectangle", q: S`Un triangle rectangle a pour cathètes $x$ et $x+2$ et pour hypoténuse $10$. Trouve les cathètes.`,
    fig: F({ view: { xmin: -1, xmax: 9, ymin: -1, ymax: 9 }, segs: [{ pts: [[0, 0], [6, 0], [0, 8], [0, 0]], color: "violet" }], bare: true }),
    steps: [S`$x^2+(x+2)^2=100\Rightarrow2x^2+4x-96=0\Rightarrow x^2+2x-48=0$.`, S`$(x+8)(x-6)=0\Rightarrow x=6$.`, S`Cathètes $6$ et $8$. \textbf{Vérification :} $36+64=100$ \checkmark`],
    ans: S`$6$ et $8$` },
  { title: "Enclos contre un mur", q: S`Un enclos utilise $40$ m de clôture sur trois côtés contre un mur et a une aire de $150$ m$^2$. Trouve ses dimensions.`,
    fig: F({ view: { xmin: 0, xmax: 21, ymin: -10, ymax: 220 }, curves: [{ f: (x) => x * (40 - 2 * x), a: 0, b: 20, color: "violet" }], lines: [{ m: 0, b: 150, color: "green", dash: true }], points: [pt(5, 150, null, "amber"), pt(15, 150, null, "amber")], step: { x: 2, y: 25 } }),
    steps: [S`$x(40-2x)=150\Rightarrow x^2-20x+75=0\Rightarrow(x-5)(x-15)=0$.`, S`$x=5$: $5\times30$; $x=15$: $15\times10$.`, S`Les deux donnent $150$ m$^2$ \checkmark`],
    ans: S`$5\times30$ m ou $15\times10$ m` },
  { title: "Cible impossible", q: S`Un rectangle de périmètre $20$ m peut-il avoir une aire de $30$ m$^2$?`,
    fig: F({ view: { xmin: -1, xmax: 11, ymin: -2, ymax: 32 }, curves: [{ f: (x) => x * (10 - x), a: 0, b: 10, color: "violet" }], lines: [{ m: 0, b: 30, color: "red", dash: true }], points: [pt(5, 25, null, "amber")], step: { x: 1, y: 5 } }),
    steps: [S`$x(10-x)=30\Rightarrow x^2-10x+30=0$.`, S`Aucune paire d'entiers ne convient; le maximum du graphique est $25$ en $x=5$.`, S`Donc l'aire $30$ est impossible.`],
    ans: S`non : l'aire maximale est de $25$ m$^2$` },
];

const PROBLEMS = [
  { level: 1, q: S`La longueur d'un rectangle dépasse sa largeur de $3$ m; son aire est de $40$ m$^2$. Trouve la largeur.`, ans: S`$5$ m` },
  { level: 1, q: S`Le produit de deux entiers consécutifs est $90$. Trouve les deux paires.`, ans: S`$9,10$ ou $-10,-9$` },
  { level: 1, q: S`$h(t)=-5t^2+20t$. Quand l'objet arrive-t-il au sol?`, ans: S`$4$ s` },
  { level: 2, q: S`Une carte de $9$ cm sur $5$ cm a une bordure de largeur $x$; aire totale de $77$ cm$^2$. Trouve $x$.`, ans: S`$1$ cm` },
  { level: 2, q: S`$h(t)=-5t^2+25t+30$. Quand arrive-t-il au sol?`, ans: S`$6$ s` },
  { level: 2, q: S`$h(t)=-5t^2+30t$. Quand est-il à plus de $25$ m?`, ans: S`$1<t<5$` },
  { level: 2, q: S`Un triangle rectangle a pour cathètes $x$ et $x+7$ et pour hypoténuse $17$. Trouve les cathètes.`, ans: S`$8$, $15$` },
  { level: 2, q: S`Le carré d'un nombre dépasse de $24$ le double de ce nombre. Trouve le ou les nombres.`, ans: S`$6$ ou $-4$` },
  { level: 3, space: 5, q: S`Une pelouse de $30$ m sur $20$ m a un sentier de largeur uniforme à l'intérieur de sa bordure; la pelouse restante mesure $336$ m$^2$. Trouve la largeur du sentier.`, ans: S`$(30-2x)(20-2x)=336$: $x=3$ m` },
  { level: 3, space: 5, q: S`Un théâtre vend $500-25x$ billets à $(10+x)$ dollars. Trouve $x$ pour un revenu de $5600$ dollars.`, ans: S`$x=4$ ou $x=6$` },
  { level: 3, space: 5, q: S`Un enclos utilise $60$ m de clôture sur trois côtés contre un mur; aire de $400$ m$^2$. Trouve toutes les dimensions possibles.`, fig: F({ view: { xmin: 0, xmax: 31, ymin: -20, ymax: 480 }, step: { x: 5, y: 50 } }), ans: S`$10\times40$ ou $20\times20$` },
  { level: 3, space: 5, q: S`Un rectangle a un périmètre de $46$ cm et une diagonale de $17$ cm. Trouve ses côtés.`, ans: S`$8$ et $15$` },
  { level: 3, space: 5, q: S`$h(t)=-5t^2+20t+3$. Montre que l'objet n'atteint jamais $25$ m.`, ans: S`$t^2-4t+4.4=0$ n'a aucune racine réelle; maximum $23$ m` },
];

export const WS = {
  code: "3.4",
  title: "Résoudre des problèmes à l'aide d'équations du second degré",
  bigideas: S`Les problèmes d'aire, de nombres, de projectiles, de revenu et de Pythagore mènent à des équations du second degré. Définis une variable, écris l'équation, réécris-la sous la forme $0$, factorise, résous, puis interprète : rejette les racines qui ne conviennent pas à la situation et réponds à la question en mots avec les unités. Les deux racines d'une équation de hauteur donnent le début et la fin d'un intervalle de temps.`,
  goals: ["Modéliser des situations par des équations du second degré.", "Résoudre en factorisant.", "Rejeter les racines inadmissibles.", "Trouver des intervalles de temps et interpréter les réponses."],
  curriculum: "A3.3, A1.4, A2.4",
  vocab: [["Énoncé « Soit… »", "définit la variable"], ["Admissible", "qui a du sens dans le contexte"], ["Intervalle", "ensemble de temps"], ["Interpréter", "expliquer le sens"]],
  hook: S`La longueur d'un jardin dépasse sa largeur de $3$ m et son aire est de $70$ m$^2$. Devine et vérifie les dimensions, puis trouve-les à l'aide d'une équation.`,
  concepts: [
    ["1. Une démarche", S`Définir $\to$ modéliser $\to$ réécrire $\to$ factoriser $\to$ résoudre $\to$ interpréter $\to$ vérifier dans le contexte.`],
    ["2. Intervalles", S`Pour une hauteur $h(t)$ ouverte vers le bas, $h(t)>k$ entre les deux racines de $h(t)=k$.
${F({ view: { xmin: -0.5, xmax: 5, ymin: -2, ymax: 24 }, curves: [{ f: (t) => -5 * t * t + 20 * t, a: 0, b: 4, color: "violet" }], lines: [{ m: 0, b: 15, color: "green", dash: true }], points: [pt(1, 15, null, "amber"), pt(3, 15, null, "amber")], step: { x: 1, y: 5 } }, 6, "Au-dessus de 15 m entre t = 1 et t = 3.")}`],
    ["3. Aucune racine réelle", S`Si l'équation n'a aucune racine réelle, la situation est impossible (la cible dépasse le maximum).`],
  ],
  tips: ["Exigez un énoncé « Soit… » et une phrase de conclusion.", "Demandez aux élèves d'expliquer chaque racine rejetée.", "Faites un schéma pour chaque problème d'aire."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
