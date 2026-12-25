// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/ws/w4_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 4.1 — Vertex Form and Standard Form (teacher edition)
import { F, pt } from "../../ws/figT.mjs";
const S = String.raw;
const G = (f, view, pts, step, lines = []) => F({ view, curves: [{ f, color: "violet" }], points: pts, step, lines });

const EXAMPLES = [
  { title: "Développer la forme canonique", q: S`Écris $y=(x-6)^2-11$ sous forme générale.`,
    fig: G((x) => (x - 6) ** 2 - 11, { xmin: 0, xmax: 12, ymin: -12, ymax: 28 }, [pt(6, -11, null, "amber"), pt(0, 25)], { x: 1, y: 4 }),
    steps: [S`\textbf{Développer :} $(x-6)^2=x^2-12x+36$.`, S`\textbf{Additionner $k$ :} $x^2-12x+36-11=x^2-12x+25$.`, S`\textbf{Vérification avec $x=0$ :} $36-11=25$ \checkmark`],
    ans: S`$y=x^2-12x+25$` },
  { title: "Avec un étirement", q: S`Écris $y=4(x+2)^2-9$ sous forme générale.`,
    fig: G((x) => 4 * (x + 2) ** 2 - 9, { xmin: -5, xmax: 1, ymin: -10, ymax: 12 }, [pt(-2, -9, null, "amber"), pt(0, 7)], { x: 1, y: 2 }),
    steps: [S`$(x+2)^2=x^2+4x+4$; fois $4$ : $4x^2+16x+16$.`, S`$-9$: $y=4x^2+16x+7$.`, S`\textbf{Vérification avec $x=-1$ :} $4(1)-9=-5$; $4-16+7=-5$ \checkmark`],
    ans: S`$y=4x^2+16x+7$` },
  { title: "Un a négatif et fractionnaire", q: S`Écris $y=-\tfrac12(x-4)^2+6$ sous forme générale.`,
    fig: G((x) => -0.5 * (x - 4) ** 2 + 6, { xmin: -1, xmax: 9, ymin: -6, ymax: 8 }, [pt(4, 6, null, "amber"), pt(0, -2)], { x: 1, y: 2 }),
    steps: [S`$(x-4)^2=x^2-8x+16$; fois $-\tfrac12$ : $-\tfrac12x^2+4x-8$.`, S`$+6$: $y=-\tfrac12x^2+4x-2$.`, S`\textbf{Vérification :} $y(0)=-8+6=-2$ \checkmark`],
    ans: S`$y=-\frac12x^2+4x-2$` },
  { title: "Factorisation partielle", q: S`Trouve le sommet de $y=x^2+10x+18$ par factorisation partielle.`,
    fig: G((x) => x * x + 10 * x + 18, { xmin: -12, xmax: 2, ymin: -9, ymax: 22 }, [pt(0, 18), pt(-10, 18), pt(-5, -7, null, "amber")], { x: 1, y: 4 }, [{ m: 0, b: 18, color: "green", dash: true }]),
    steps: [S`$y=x(x+10)+18$ : $y=18$ en $x=0$ et $x=-10$.`, S`Axe $x=-5$; $y=25-50+18=-7$.`, S`Sommet $(-5,-7)$; forme canonique $y=(x+5)^2-7$.`],
    ans: S`$(-5,-7)$` },
  { title: "Factorisation partielle avec a ≠ 1", q: S`Trouve le sommet de $y=-3x^2+12x-5$.`,
    fig: G((x) => -3 * x * x + 12 * x - 5, { xmin: -1, xmax: 5, ymin: -8, ymax: 9 }, [pt(0, -5), pt(4, -5), pt(2, 7, null, "amber")], { x: 1, y: 2 }, [{ m: 0, b: -5, color: "green", dash: true }]),
    steps: [S`$y=-3x(x-4)-5$ : hauteurs égales $-5$ en $x=0$ et $4$.`, S`Axe $x=2$ : $y=-12+24-5=7$.`, S`Sommet $(2,7)$; $y=-3(x-2)^2+7$.`],
    ans: S`$(2,7)$` },
  { title: "Formule de l'axe", q: S`Utilise $x=-\frac b{2a}$ pour trouver le sommet de $y=2x^2-6x+1$.`,
    fig: G((x) => 2 * x * x - 6 * x + 1, { xmin: -1, xmax: 4, ymin: -4, ymax: 6 }, [pt(1.5, -3.5, null, "amber")], { x: 1, y: 1 }),
    steps: [S`$x=\frac{6}{4}=1.5$.`, S`$y=2(2.25)-9+1=-3.5$.`, S`Sommet $(1.5,-3.5)$ \checkmark (correspond au graphique)`],
    ans: S`$(1.5,-3.5)$` },
  { title: "Vérifier l'équivalence", q: S`Montre que $y=3(x-1)^2+2$ et $y=3x^2-6x+5$ sont équivalentes.`,
    fig: G((x) => 3 * x * x - 6 * x + 5, { xmin: -2, xmax: 4, ymin: -1, ymax: 14 }, [pt(1, 2, null, "amber"), pt(0, 5), pt(2, 5)], { x: 1, y: 2 }),
    steps: [S`Développe : $3(x^2-2x+1)+2=3x^2-6x+5$ \checkmark`, S`Substitue $x=3$ : $3(4)+2=14$; $27-18+5=14$ \checkmark`],
    ans: S`expressions identiques` },
  { title: "Aucune abscisse à l'origine", q: S`Trouve le sommet de $y=x^2-2x+6$ et explique pourquoi la factorisation n'aide pas.`,
    fig: G((x) => x * x - 2 * x + 6, { xmin: -2, xmax: 4, ymin: -1, ymax: 10 }, [pt(1, 5, null, "amber")], { x: 1, y: 1 }),
    steps: [S`Aucune paire d'entiers n'a pour produit $6$ et pour somme $-2$; le graphique n'a aucun zéro.`, S`Factorisation partielle : $x(x-2)+6$, axe $x=1$, $y=5$.`, S`Sommet $(1,5)$ : minimum au-dessus de l'axe.`],
    ans: S`$(1,5)$` },
  { title: "Contexte", q: S`$h(t)=-5t^2+20t+3$. Trouve la hauteur maximale de deux façons.`,
    fig: G((t) => -5 * t * t + 20 * t + 3, { xmin: -0.3, xmax: 4.3, ymin: -1, ymax: 26 }, [pt(2, 23, null, "amber"), pt(0, 3)], { x: 0.5, y: 4 }),
    steps: [S`\textbf{Factorisation partielle :} $-5t(t-4)+3$ : axe $t=2$; $h=23$.`, S`\textbf{Forme canonique :} $-5(t-2)^2+23$; en développant, on retrouve $-5t^2+20t+3$ \checkmark`],
    ans: S`$23$ m à $t=2$ s` },
];

const PROBLEMS = [
  { level: 1, q: S`Écris $y=(x+3)^2-1$ sous forme générale.`, ans: S`$x^2+6x+8$` },
  { level: 1, q: S`Écris $y=2(x-1)^2+5$ sous forme générale.`, ans: S`$2x^2-4x+7$` },
  { level: 1, q: S`Trouve l'axe de symétrie de $y=x^2-14x+3$.`, ans: S`$x=7$` },
  { level: 2, q: S`Trouve le sommet de $y=x^2+6x-2$ par factorisation partielle.`, ans: S`$(-3,-11)$` },
  { level: 2, q: S`Trouve le sommet de $y=-2x^2+8x+1$.`, ans: S`$(2,9)$` },
  { level: 2, q: S`Écris $y=-(x+4)^2+3$ sous forme générale et donne l'intersection avec l'axe des $y$.`, ans: S`$-x^2-8x-13$; $-13$` },
  { level: 2, q: S`Vérifie que $y=\frac12(x-2)^2-1$ et $y=\frac12x^2-2x+1$ sont équivalentes.`, ans: S`développe : $\frac12x^2-2x+2-1$ \checkmark` },
  { level: 2, q: S`Esquisse $y=x^2-4x+7$ à l'aide de son sommet et de son intersection avec l'axe des $y$.`, fig: F({ view: { xmin: -1, xmax: 5, ymin: -1, ymax: 9 } }), ans: S`sommet $(2,3)$, coupe l'axe des $y$ en $7$` },
  { level: 3, space: 5, q: S`$y=ax^2+8x+3$ a pour axe $x=-2$. Trouve $a$ et le sommet.`, ans: S`$a=2$; $(-2,-5)$` },
  { level: 3, space: 5, q: S`Trouve $b$ et $c$ si $y=x^2+bx+c$ a pour sommet $(3,-4)$.`, ans: S`$b=-6$, $c=5$` },
  { level: 3, space: 5, q: S`La hauteur d'une balle est $h=-4.9t^2+19.6t+1.5$. Trouve sa hauteur maximale par factorisation partielle.`, ans: S`$t=2$: $21.1$ m` },
  { level: 3, space: 5, q: S`Explique pourquoi les points $(0,c)$ et $\left(-\frac ba,c\right)$ sont tous deux sur $y=ax^2+bx+c$, et sers-t'en pour établir $x=-\frac b{2a}$.`, ans: S`$x(ax+b)=0$ à ces points; axe à mi-chemin` },
  { level: 3, space: 5, q: S`Écris $y=-3(x+1)^2+12$ sous forme générale et sous forme factorisée.`, ans: S`$-3x^2-6x+9=-3(x+3)(x-1)$` },
];

export const WS = {
  code: "4.1",
  title: "Forme canonique et forme générale",
  bigideas: S`La forme canonique $a(x-h)^2+k$ et la forme générale $ax^2+bx+c$ décrivent la même parabole. En développant, on passe de la forme canonique à la forme générale. Pour revenir, trouve le sommet : la factorisation partielle $y=x(ax+b)+c$ montre deux points de hauteur $c$, donc l'axe $x=-\frac b{2a}$ est à mi-chemin entre eux.`,
  goals: ["Développer la forme canonique.", "Trouver le sommet à partir de la forme générale.", "Vérifier l'équivalence.", "Choisir une forme pour répondre à une question."],
  curriculum: "A2.7, A2.10",
  vocab: [["Forme canonique", "$a(x-h)^2+k$"], ["Forme générale", "$ax^2+bx+c$"], ["Factorisation partielle", "$x(ax+b)+c$"], ["Axe", "$x=-\\frac b{2a}$"]],
  hook: S`Deux élèves décrivent la même parabole : l'un écrit $y=2(x-3)^2-5$, l'autre $y=2x^2-12x+13$. Ont-ils tous les deux raison? Comment peux-tu le savoir?`,
  concepts: [
    ["1. Développer", S`Élève la parenthèse au carré, multiplie par $a$, additionne $k$ : $2(x-3)^2-5=2x^2-12x+13$.`],
    ["2. Factorisation partielle", S`$y=ax^2+bx+c=x(ax+b)+c$. En $x=0$ et $x=-\frac ba$, le produit vaut $0$, donc $y=c$. L'axe est à mi-chemin : $x=-\frac b{2a}$.
${G((x) => 2 * x * x - 12 * x + 13, { xmin: -1, xmax: 7, ymin: -6, ymax: 16 }, [pt(0, 13), pt(6, 13), pt(3, -5, null, "amber")], { x: 1, y: 2 }, [{ m: 0, b: 13, color: "green", dash: true }])}`],
    ["3. Quelle forme?", S`Forme canonique : maximum ou minimum et sommet. Forme générale : intersection avec l'axe des $y$. Forme factorisée : zéros.`],
  ],
  tips: ["Insistez : élever au carré avant de multiplier par $a$.", "Utilisez la substitution d'une valeur non nulle de $x$ pour vérifier l'équivalence.", "La factorisation partielle fonctionne même lorsque la fonction n'a aucun zéro."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
