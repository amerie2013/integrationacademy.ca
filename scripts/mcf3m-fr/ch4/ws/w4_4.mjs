// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/ws/w4_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 4.4 — The Discriminant and the Number of Roots (teacher edition)
import { F, pt } from "../../ws/figT.mjs";
const S = String.raw;
const C = (fs, view, pts = [], step, lines = []) => F({ view, curves: fs.map((f, i) => ({ f, color: ["violet", "blue", "red"][i] })), points: pts, step, lines });

const EXAMPLES = [
  { title: "Deux racines", q: S`Trouve $D$ et le nombre de racines de $x^2-3x-10=0$.`,
    fig: C([(x) => x * x - 3 * x - 10], { xmin: -4, xmax: 7, ymin: -13, ymax: 8 }, [pt(5, 0, null, "amber"), pt(-2, 0, null, "amber")], { x: 1, y: 2 }),
    steps: [S`$D=9+40=49>0$ : deux racines.`, S`$D$ est un carré parfait, donc elles sont rationnelles : $(x-5)(x+2)$.`, S`Le graphique coupe l'axe deux fois \checkmark`],
    ans: S`$D=49$; deux` },
  { title: "Une racine", q: S`Trouve $D$ pour $9x^2+6x+1=0$.`,
    fig: C([(x) => (3 * x + 1) ** 2], { xmin: -1.5, xmax: 1, ymin: -0.5, ymax: 5 }, [pt(-1 / 3, 0, null, "amber")], { x: 0.5, y: 1 }),
    steps: [S`$D=36-36=0$ : une racine.`, S`$x=-\frac b{2a}=-\frac13$.`, S`Le sommet est sur l'axe \checkmark`],
    ans: S`$D=0$; une` },
  { title: "Aucune racine", q: S`Trouve $D$ pour $-x^2+2x-4=0$.`,
    fig: C([(x) => -x * x + 2 * x - 4], { xmin: -2, xmax: 4, ymin: -10, ymax: 2 }, [pt(1, -3, null, "amber")], { x: 1, y: 1 }),
    steps: [S`$a=-1$, $b=2$, $c=-4$: $D=4-16=-12<0$.`, S`Aucune racine réelle.`, S`Le maximum $-3$ est sous l'axe \checkmark`],
    ans: S`$D=-12$; aucune` },
  { title: "Factorisable?", q: S`Est-ce que $3x^2+11x+6$ se factorise sur les entiers?`,
    fig: C([(x) => 3 * x * x + 11 * x + 6], { xmin: -4.5, xmax: 1, ymin: -5, ymax: 10 }, [pt(-3, 0, null, "amber"), pt(-2 / 3, 0, null, "amber")], { x: 1, y: 1 }),
    steps: [S`$D=121-72=49=7^2$ : oui.`, S`Racines $\frac{-11\pm7}6=-\frac23,\,-3$.`, S`$(3x+2)(x+3)$ \checkmark`],
    ans: S`oui : $(3x+2)(x+3)$` },
  { title: "k pour une seule racine", q: S`Trouve $k$ pour que $x^2-kx+36=0$ ait une seule racine.`,
    fig: C([(x) => (x - 6) ** 2, (x) => (x + 6) ** 2], { xmin: -10, xmax: 10, ymin: -1, ymax: 20 }, [pt(6, 0, null, "violet"), pt(-6, 0, null, "blue")], { x: 2, y: 2 }),
    steps: [S`$D=k^2-144=0$.`, S`$k=\pm12$.`, S`$k=12$: $(x-6)^2$; $k=-12$: $(x+6)^2$ \checkmark`],
    ans: S`$k=\pm12$` },
  { title: "k pour deux racines", q: S`Trouve $k$ pour que $3x^2+6x+k=0$ ait deux racines.`,
    fig: C([(x) => 3 * x * x + 6 * x, (x) => 3 * x * x + 6 * x + 3, (x) => 3 * x * x + 6 * x + 5], { xmin: -3, xmax: 1, ymin: -4, ymax: 8 }, [], { x: 1, y: 1 }),
    steps: [S`$D=36-12k>0$.`, S`$k<3$.`, S`La violette ($k=0$) coupe l'axe, la bleue ($k=3$) le touche, la rouge ($k=5$) le manque \checkmark`],
    ans: S`$k<3$` },
  { title: "k pour aucune racine", q: S`Pour quel $k$ l'équation $kx^2-4x+2=0$ n'a-t-elle aucune racine réelle?`,
    fig: C([(x) => 3 * x * x - 4 * x + 2], { xmin: -1, xmax: 2, ymin: -1, ymax: 6 }, [], { x: 0.5, y: 1 }),
    steps: [S`$D=16-8k<0$.`, S`$k>2$.`, S`\textbf{Vérifier $k=3$ :} $16-24<0$ \checkmark (graphique illustré)`],
    ans: S`$k>2$` },
  { title: "Droite et parabole", q: S`Combien de fois $y=3x+1$ coupe-t-elle $y=x^2+x+2$?`,
    fig: F({ view: { xmin: -2, xmax: 4, ymin: -2, ymax: 12 }, curves: [{ f: (x) => x * x + x + 2, color: "violet" }], lines: [{ m: 3, b: 1, color: "blue" }], points: [pt(1, 4, null, "amber")], step: { x: 1, y: 2 } }),
    steps: [S`$x^2+x+2=3x+1\Rightarrow x^2-2x+1=0$.`, S`$D=4-4=0$ : un point.`, S`La droite est tangente en $(1,4)$ \checkmark`],
    ans: S`une fois, en $(1,4)$` },
  { title: "Atteindre une hauteur?", q: S`$h(t)=-5t^2+16t+1$. L'objet peut-il atteindre une hauteur de $14$ m?`,
    fig: F({ view: { xmin: -0.3, xmax: 3.5, ymin: -1, ymax: 16 }, curves: [{ f: (t) => -5 * t * t + 16 * t + 1, a: 0, b: 3.26, color: "violet" }], lines: [{ m: 0, b: 14, color: "red", dash: true }], points: [pt(1.6, 13.8, null, "amber")], step: { x: 0.5, y: 2 } }),
    steps: [S`$-5t^2+16t-13=0$: $D=256-260=-4<0$.`, S`Non : le maximum est $h(1.6)=13.8$ m.`],
    ans: S`non (maximum $13.8$ m)` },
];

const PROBLEMS = [
  { level: 1, q: S`Trouve le discriminant de $2x^2+5x-3=0$.`, ans: S`$49$` },
  { level: 1, q: S`Combien de racines $x^2+4x+4=0$ a-t-elle?`, ans: S`une` },
  { level: 1, q: S`Combien de racines $3x^2-2x+5=0$ a-t-elle?`, ans: S`aucune ($D=-56$)` },
  { level: 2, q: S`Est-ce que $4x^2-x-5$ se factorise? Utilise $D$.`, ans: S`$D=81$ : oui, $(4x-5)(x+1)$` },
  { level: 2, q: S`Trouve $k$ pour que $x^2+kx+49=0$ ait une seule racine.`, ans: S`$k=\pm14$` },
  { level: 2, q: S`Trouve $k$ pour que $x^2-8x+k=0$ ait deux racines.`, ans: S`$k<16$` },
  { level: 2, q: S`Trouve $k$ pour que $kx^2+2x-1=0$ n'ait aucune racine.`, ans: S`$k<-1$` },
  { level: 2, q: S`Combien de fois $y=x^2-3$ coupe-t-elle $y=2x-4$?`, ans: S`$x^2-2x+1=0$ : une fois` },
  { level: 3, space: 5, q: S`$h(t)=-5t^2+24t$. Trouve la plus grande hauteur $k$ (à une décimale près) pour laquelle $h(t)=k$ a une solution.`, ans: S`$28.8$ m` },
  { level: 3, space: 5, q: S`Trouve les valeurs de $m$ pour lesquelles $y=mx-1$ est tangente à $y=x^2+3$.`, ans: S`$x^2-mx+4=0$, $m=\pm4$` },
  { level: 3, space: 5, q: S`Explique, à l'aide de la formule, pourquoi $D<0$ signifie aucune racine réelle. Illustre avec un graphique.`, fig: F({ view: { xmin: -3, xmax: 3, ymin: -1, ymax: 8 } }), ans: S`$\sqrt{D}$ n'est pas réel` },
  { level: 3, space: 5, q: S`Pour quels $c$ l'équation $x^2+6x+c=0$ a-t-elle des racines entières? Donne trois valeurs.`, ans: S`$D=36-4c$ carré parfait : p. ex. $c=5,8,9$` },
  { level: 3, space: 5, q: S`Montre que $x^2+bx-1=0$ a deux racines réelles pour chaque $b$.`, ans: S`$D=b^2+4>0$` },
];

export const WS = {
  code: "4.4",
  title: "Le discriminant et le nombre de racines",
  bigideas: S`Le discriminant $D=b^2-4ac$ détermine le nombre de racines réelles : deux si $D>0$, une si $D=0$, aucune si $D<0$. Ce sont les points d'intersection de $y=ax^2+bx+c$ avec l'axe des $x$. Avec des coefficients entiers, un $D$ carré parfait signifie que l'expression se factorise. En posant des conditions sur $D$, on trouve des paramètres et on sait si une valeur peut être atteinte.`,
  goals: ["Calculer $D$.", "Compter les racines et les points d'intersection avec l'axe.", "Décider si l'expression se factorise.", "Trouver des paramètres à partir de conditions."],
  curriculum: "A1.7",
  vocab: [["Discriminant", "$b^2-4ac$"], ["Racine double", "$D=0$"], ["Tangente", "touche en un seul point"], ["Carré parfait", "$n^2$"]],
  hook: S`Sans résoudre, lesquelles des expressions $x^2-4x+3$, $x^2-4x+4$ et $x^2-4x+5$ sont égales à zéro pour un certain $x$? Esquisse pour vérifier.`,
  concepts: [
    ["1. Le test", S`\begin{center}\begin{tabular}{@{}lll@{}}$D>0$ & deux racines & coupe deux fois\\ $D=0$ & une racine & touche\\ $D<0$ & aucune & manque\end{tabular}\end{center}
${C([(x) => x * x - 4 * x + 3, (x) => x * x - 4 * x + 4, (x) => x * x - 4 * x + 5], { xmin: -1, xmax: 5, ymin: -2, ymax: 6 }, [], { x: 1, y: 1 })}`],
    ["2. Paramètres", S`Remplace la condition par une équation ou une inéquation en $D$ et isole le paramètre.`],
  ],
  tips: ["Mettez des parenthèses pour les coefficients négatifs.", "$D=0$ correspond à une seule racine réelle.", "Reliez chaque réponse au graphique."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
