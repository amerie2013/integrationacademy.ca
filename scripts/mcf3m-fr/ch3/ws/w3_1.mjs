// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/ws/w3_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 3.1 — Standard and Factored Forms (teacher edition)
import { F, pt } from "../../ws/figT.mjs";
const S = String.raw;
const G = (f, view, pts, step) => F({ view, curves: [{ f, color: "violet" }], points: pts, step });

const EXAMPLES = [
  { title: "Lire les zéros", q: S`Donne les zéros, l'axe et le sommet de $y=(x-3)(x+5)$.`,
    fig: G((x) => (x - 3) * (x + 5), { xmin: -7, xmax: 5, ymin: -18, ymax: 10 }, [pt(3, 0, null, "amber"), pt(-5, 0, null, "amber"), pt(-1, -16)], { x: 1, y: 2 }),
    steps: [S`\textbf{Zéros :} $x-3=0\Rightarrow x=3$; $x+5=0\Rightarrow x=-5$.`, S`\textbf{Axe :} $x=\frac{3+(-5)}2=-1$.`, S`\textbf{Sommet :} $y=(-4)(4)=-16$ : $(-1,-16)$.`, S`\textbf{Vérification :} intersection avec l'axe des $y$ : $(−3)(5)=-15$, et le graphique passe par $(0,-15)$ \checkmark`],
    ans: S`zéros $3,-5$; axe $x=-1$; sommet $(-1,-16)$` },
  { title: "Avec un coefficient dominant", q: S`Trouve le sommet de $y=-3(x-2)(x-6)$ et son intersection avec l'axe des $y$.`,
    fig: G((x) => -3 * (x - 2) * (x - 6), { xmin: 0, xmax: 8, ymin: -38, ymax: 15 }, [pt(4, 12, null, "blue"), pt(2, 0, null, "amber"), pt(6, 0, null, "amber")], { x: 1, y: 5 }),
    steps: [S`\textbf{Zéros} $2$ et $6$; \textbf{axe} $x=4$.`, S`\textbf{Sommet :} $y=-3(2)(-2)=12$ : $(4,12)$, un maximum puisque $a<0$.`, S`\textbf{Intersection avec l'axe des $y$ :} $-3(-2)(-6)=-36$.`, S`\textbf{Vérification :} point symétrique $(8,-36)$ : $-3(6)(2)=-36$ \checkmark`],
    ans: S`sommet $(4,12)$; coupe l'axe des $y$ en $-36$` },
  { title: "Un zéro fractionnaire", q: S`Trouve les zéros et le sommet de $y=(2x-1)(x+3)$.`,
    fig: G((x) => (2 * x - 1) * (x + 3), { xmin: -4, xmax: 2, ymin: -7, ymax: 6 }, [pt(0.5, 0, null, "amber"), pt(-3, 0, null, "amber"), pt(-1.25, -6.125)], { x: 1, y: 1 }),
    steps: [S`\textbf{Zéros :} $2x-1=0\Rightarrow x=\tfrac12$; $x=-3$.`, S`\textbf{Axe :} $x=\frac{0.5-3}2=-1.25$.`, S`\textbf{Sommet :} $y=(2(-1.25)-1)(-1.25+3)=(-3.5)(1.75)=-6.125$.`, S`\textbf{Vérification :} forme générale $2x^2+5x-3$ en $-1.25$ : $3.125-6.25-3=-6.125$ \checkmark`],
    ans: S`zéros $\tfrac12,-3$; sommet $(-1.25,-6.125)$` },
  { title: "De la forme générale à la forme factorisée", q: S`Écris $y=x^2-10x+16$ sous forme factorisée et trouve le sommet.`,
    fig: G((x) => x * x - 10 * x + 16, { xmin: 0, xmax: 10, ymin: -10, ymax: 8 }, [pt(2, 0, null, "amber"), pt(8, 0, null, "amber"), pt(5, -9)], { x: 1, y: 2 }),
    steps: [S`\textbf{Factoriser :} produit $16$, somme $-10$ : $(x-2)(x-8)$.`, S`\textbf{Axe :} $x=5$.`, S`\textbf{Sommet :} $(3)(-3)=-9$ : $(5,-9)$.`, S`\textbf{Vérification :} $25-50+16=-9$ \checkmark`],
    ans: S`$y=(x-2)(x-8)$; sommet $(5,-9)$` },
  { title: "Facteur commun d'abord", q: S`Écris $y=-2x^2-4x+16$ sous forme factorisée; trouve les zéros et le sommet.`,
    fig: G((x) => -2 * x * x - 4 * x + 16, { xmin: -6, xmax: 4, ymin: -10, ymax: 20 }, [pt(2, 0, null, "amber"), pt(-4, 0, null, "amber"), pt(-1, 18)], { x: 1, y: 2 }),
    steps: [S`\textbf{PGFC :} $-2(x^2+2x-8)=-2(x+4)(x-2)$.`, S`\textbf{Zéros :} $-4$, $2$; \textbf{axe} $x=-1$.`, S`\textbf{Sommet :} $-2(3)(-3)=18$ : $(-1,18)$.`, S`\textbf{Vérification :} $-2+4+16=18$ \checkmark`],
    ans: S`$-2(x+4)(x-2)$; sommet $(-1,18)$` },
  { title: "De la forme factorisée à la forme générale", q: S`Développe $y=4(x-1)(x+2)$ et donne l'intersection avec l'axe des $y$ de deux façons.`,
    fig: G((x) => 4 * (x - 1) * (x + 2), { xmin: -3, xmax: 2, ymin: -10, ymax: 6 }, [pt(0, -8, null, "amber")], { x: 1, y: 2 }),
    steps: [S`$(x-1)(x+2)=x^2+x-2$; fois $4$ : $4x^2+4x-8$.`, S`\textbf{Intersection avec l'axe des $y$ :} $c=-8$; à partir de la forme factorisée $4(-1)(2)=-8$ \checkmark`],
    ans: S`$y=4x^2+4x-8$; coupe l'axe des $y$ en $-8$` },
  { title: "Équation à partir des zéros et d'un point", q: S`Une parabole a pour zéros $-2$ et $4$ et passe par $(3,\,-10)$. Trouve son équation.`,
    fig: G((x) => 2 * (x + 2) * (x - 4), { xmin: -4, xmax: 6, ymin: -20, ymax: 12 }, [pt(-2, 0, null, "amber"), pt(4, 0, null, "amber"), pt(3, -10)], { x: 1, y: 4 }),
    steps: [S`$y=a(x+2)(x-4)$.`, S`$-10=a(5)(-1)\Rightarrow a=2$.`, S`$y=2(x+2)(x-4)=2x^2-4x-16$.`, S`\textbf{Vérification :} le sommet $(1,-18)$ est sur le graphique \checkmark`],
    ans: S`$y=2(x+2)(x-4)$` },
  { title: "Un zéro et le sommet", q: S`Une parabole a pour sommet $(1,\,-9)$ et l'un de ses zéros est $x=-2$. Trouve l'autre zéro et l'équation.`,
    fig: G((x) => (x + 2) * (x - 4), { xmin: -4, xmax: 6, ymin: -10, ymax: 8 }, [pt(-2, 0, null, "amber"), pt(4, 0, null, "amber"), pt(1, -9)], { x: 1, y: 2 }),
    steps: [S`\textbf{Symétrie :} $-2$ est à $3$ unités à gauche de $x=1$, donc l'autre zéro est $4$.`, S`$y=a(x+2)(x-4)$; en $x=1$ : $-9=a(3)(-3)\Rightarrow a=1$.`, S`$y=(x+2)(x-4)$.`],
    ans: S`zéro $4$; $y=(x+2)(x-4)$` },
  { title: "Une arche sous forme factorisée", q: S`Les pieds d'une arche sont en $x=0$ et $x=20$ m et elle mesure $15$ m de hauteur. Trouve son équation et la hauteur en $x=4$.`,
    fig: G((x) => -0.15 * x * (x - 20), { xmin: -1, xmax: 21, ymin: -1, ymax: 17 }, [pt(10, 15, null, "amber"), pt(4, 9.6)], { x: 2, y: 2 }),
    steps: [S`$h=ax(x-20)$; en $x=10$ : $15=a(10)(-10)\Rightarrow a=-0.15$.`, S`$h(4)=-0.15(4)(-16)=9.6$ m.`, S`\textbf{Vérification :} $h(16)=9.6$ par symétrie \checkmark`],
    ans: S`$h=-0.15x(x-20)$; $9.6$ m` },
];

const PROBLEMS = [
  { level: 1, q: S`Donne les zéros et l'axe de $y=(x+4)(x-10)$.`, ans: S`$-4$, $10$; $x=3$` },
  { level: 1, q: S`Trouve le sommet de $y=(x-1)(x-7)$.`, ans: S`$(4,-9)$` },
  { level: 1, q: S`Trouve le point d'intersection de $y=-2(x+3)(x-5)$ avec l'axe des $y$.`, ans: S`$30$` },
  { level: 2, q: S`Écris $y=x^2+2x-24$ sous forme factorisée et trouve son sommet.`, ans: S`$(x+6)(x-4)$; $(-1,-25)$` },
  { level: 2, q: S`Écris $y=3x^2-12x-15$ sous forme factorisée.`, ans: S`$3(x-5)(x+1)$` },
  { level: 2, q: S`Trouve les zéros et le sommet de $y=(3x+2)(x-2)$.`, ans: S`$-\tfrac23$, $2$; $(\tfrac23,-\tfrac{16}3)$` },
  { level: 2, q: S`Esquisse $y=-(x+1)(x-3)$ dans le plan et indique les points clés.`, fig: F({ view: { xmin: -3, xmax: 5, ymin: -6, ymax: 6 } }), ans: S`zéros $-1,3$; sommet $(1,4)$; coupe l'axe des $y$ en $3$` },
  { level: 2, q: S`Une parabole a pour zéros $1$ et $5$ et passe par $(2,\,6)$. Trouve $a$.`, ans: S`$6=a(1)(-3)$: $a=-2$` },
  { level: 3, space: 5, q: S`Trouve l'équation de la parabole de zéros $-6$ et $2$ et de valeur maximale $8$.`, ans: S`$y=-\tfrac12(x+6)(x-2)$` },
  { level: 3, space: 5, q: S`Une parabole a pour sommet $(3,\,-12)$ et coupe l'axe des $y$ en $6$. Trouve ses zéros.`, ans: S`$a=2$: $2(x-3)^2-12=0$, $x=3\pm\sqrt6$` },
  { level: 3, space: 5, q: S`Une arche mesure $8$ m de largeur à la base et $6$ m de hauteur. Une boîte de $4$ m de largeur et de $4.4$ m de hauteur peut-elle passer au centre?`, fig: F({ view: { xmin: -1, xmax: 9, ymin: -1, ymax: 7 } }), ans: S`$h=-\tfrac38x(x-8)$; en $x=2$ : $4.5>4.4$ : oui, tout juste` },
  { level: 3, space: 5, q: S`Explique pourquoi toute parabole de zéros $r$ et $s$ a son sommet sur $x=\frac{r+s}2$.`, ans: S`symétrie : les zéros sont symétriques par rapport à l'axe` },
  { level: 3, space: 5, q: S`Pour $y=a(x-1)(x-9)$, trouve $a$ pour que le sommet soit $(5,\,8)$, puis écris la forme générale.`, ans: S`$a=-\tfrac12$; $y=-\tfrac12x^2+5x-\tfrac92$` },
];

export const WS = {
  code: "3.1",
  title: "Forme générale et forme factorisée",
  bigideas: S`On peut écrire une fonction du second degré sous forme générale $ax^2+bx+c$ ou sous forme factorisée $a(x-r)(x-s)$. La forme générale montre l'intersection avec l'axe des $y$; la forme factorisée montre les zéros $r$ et $s$. L'axe de symétrie est à mi-chemin entre les zéros, $x=\frac{r+s}2$, et en substituant cette valeur on obtient le sommet. On passe d'une forme à l'autre en développant et en factorisant.`,
  goals: ["Lire les zéros, l'axe, le sommet et l'intersection avec l'axe des $y$ à partir de la forme factorisée.", "Esquisser à partir de la forme factorisée.", "Passer d'une forme à l'autre.", "Trouver une équation à partir des zéros et d'un point."],
  curriculum: "A2.9, A2.10",
  vocab: [["Forme factorisée", "$y=a(x-r)(x-s)$"], ["Zéro", "$x$ où $y=0$"], ["Axe", "$x=\\frac{r+s}2$"], ["Sommet", "point situé sur l'axe"]],
  hook: S`Trace $y=(x-1)(x-5)$, $y=2(x-1)(x-5)$ et $y=-(x-1)(x-5)$. Qu'ont-elles en commun? Qu'est-ce qui change?`,
  concepts: [
    ["1. Lire la forme factorisée", S`$y=a(x-r)(x-s)$ : zéros $r,s$; axe $x=\frac{r+s}{2}$; sommet $\left(\frac{r+s}2,\ y\left(\frac{r+s}2\right)\right)$; intersection avec l'axe des $y$ : $a\,rs$.
${G((x) => (x - 1) * (x - 5), { xmin: -1, xmax: 7, ymin: -5, ymax: 7 }, [pt(1, 0, null, "amber"), pt(5, 0, null, "amber"), pt(3, -4), pt(0, 5)])}`],
    ["2. Convertir", S`Factorisée $\to$ générale : développe. Générale $\to$ factorisée : mets un PGFC en évidence, puis factorise le trinôme (produit–somme ou décomposition).`],
    ["3. Trouver une équation", S`À partir des zéros $r,s$ : $y=a(x-r)(x-s)$, puis substitue un autre point pour trouver $a$.`],
  ],
  tips: ["Insistez : $(x+4)$ donne le zéro $-4$.", "Un facteur $(px-q)$ donne le zéro $\\frac qp$.", "Vérifiez le sommet dans les deux formes."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
