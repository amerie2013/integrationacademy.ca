// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/ws/w4_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 4.2 — Completing the Square (teacher edition)
import { F, pt, svgT } from "../../ws/figT.mjs";
import { areaBox } from "../../figs.mjs";
const S = String.raw;
const G = (f, view, pts, step) => F({ view, curves: [{ f, color: "violet" }], points: pts, step });

const EXAMPLES = [
  { title: "Le coin manquant", q: S`Que faut-il additionner à $x^2+10x$ pour former un carré parfait? Montre-le à l'aide d'un modèle d'aire.`,
    fig: svgT(areaBox(["x", "+5"], ["x", "+5"], [["x²", "5x"], ["5x", "25"]], "x² + 10x + 25 = (x + 5)²"), 5.2),
    steps: [S`Sépare $10x$ en deux bandes de $5x$ sur deux côtés du carré $x^2$.`, S`Le coin manquant est $5\times5=25=\left(\frac{10}2\right)^2$.`, S`$x^2+10x+25=(x+5)^2$.`],
    ans: S`$25$` },
  { title: "a = 1", q: S`Écris $y=x^2-8x+11$ sous forme canonique.`,
    fig: G((x) => x * x - 8 * x + 11, { xmin: 0, xmax: 8, ymin: -6, ymax: 12 }, [pt(4, -5, null, "amber"), pt(0, 11)], { x: 1, y: 2 }),
    steps: [S`$\left(\frac{-8}2\right)^2=16$: $y=x^2-8x+16-16+11$.`, S`$y=(x-4)^2-5$.`, S`\textbf{Vérification :} $x^2-8x+16-5$ \checkmark; sommet $(4,-5)$.`],
    ans: S`$y=(x-4)^2-5$` },
  { title: "b impair", q: S`Écris $y=x^2+3x-1$ sous forme canonique.`,
    fig: G((x) => x * x + 3 * x - 1, { xmin: -5, xmax: 2, ymin: -4, ymax: 6 }, [pt(-1.5, -3.25, null, "amber")], { x: 1, y: 1 }),
    steps: [S`$\left(\frac32\right)^2=\frac94$.`, S`$y=\left(x+\frac32\right)^2-\frac94-1=\left(x+\frac32\right)^2-\frac{13}4$.`, S`Sommet $(-1.5,-3.25)$ \checkmark`],
    ans: S`$y=(x+1.5)^2-3.25$` },
  { title: "a = 2", q: S`Écris $y=2x^2+12x+10$ sous forme canonique.`,
    fig: G((x) => 2 * x * x + 12 * x + 10, { xmin: -7, xmax: 1, ymin: -10, ymax: 12 }, [pt(-3, -8, null, "amber"), pt(0, 10)], { x: 1, y: 2 }),
    steps: [S`Mets $2$ en évidence dans les termes en $x$ : $2(x^2+6x)+10$.`, S`$2(x^2+6x+9-9)+10=2(x+3)^2-18+10$.`, S`$y=2(x+3)^2-8$. \textbf{Vérification :} $2(9)-8=10$ \checkmark`],
    ans: S`$y=2(x+3)^2-8$` },
  { title: "a négatif", q: S`Écris $y=-x^2+10x-16$ sous forme canonique et donne le maximum.`,
    fig: G((x) => -x * x + 10 * x - 16, { xmin: 0, xmax: 10, ymin: -17, ymax: 11 }, [pt(5, 9, null, "amber"), pt(2, 0), pt(8, 0)], { x: 1, y: 2 }),
    steps: [S`$-(x^2-10x)-16=-(x^2-10x+25-25)-16$.`, S`$=-(x-5)^2+25-16=-(x-5)^2+9$.`, S`Maximum $9$ en $x=5$.`],
    ans: S`$y=-(x-5)^2+9$; maximum $9$` },
  { title: "a = ½", q: S`Écris $y=\tfrac12x^2-x+3$ sous forme canonique.`,
    fig: G((x) => 0.5 * x * x - x + 3, { xmin: -3, xmax: 5, ymin: -1, ymax: 8 }, [pt(1, 2.5, null, "amber"), pt(0, 3)], { x: 1, y: 1 }),
    steps: [S`$\tfrac12(x^2-2x)+3$ puisque $-1\div\tfrac12=-2$.`, S`$\tfrac12(x^2-2x+1-1)+3=\tfrac12(x-1)^2-\tfrac12+3$.`, S`$y=\tfrac12(x-1)^2+2.5$.`],
    ans: S`$y=\frac12(x-1)^2+2.5$` },
  { title: "a = 0.75", q: S`Écris $y=0.75x^2+6x+10$ sous forme canonique.`,
    fig: G((x) => 0.75 * x * x + 6 * x + 10, { xmin: -9, xmax: 1, ymin: -3, ymax: 12 }, [pt(-4, -2, null, "amber"), pt(0, 10)], { x: 1, y: 2 }),
    steps: [S`$6\div0.75=8$: $0.75(x^2+8x)+10$.`, S`$0.75(x^2+8x+16-16)+10=0.75(x+4)^2-12+10$.`, S`$y=0.75(x+4)^2-2$.`],
    ans: S`$y=0.75(x+4)^2-2$` },
  { title: "Esquisser à partir de la forme générale", q: S`Esquisse $y=x^2+2x-8$ : sommet, points d'intersection avec les axes, là où $y>0$.`,
    fig: G((x) => x * x + 2 * x - 8, { xmin: -6, xmax: 4, ymin: -10, ymax: 8 }, [pt(-1, -9, null, "amber"), pt(-4, 0), pt(2, 0), pt(0, -8)], { x: 1, y: 2 }),
    steps: [S`$y=(x+1)^2-9$ : sommet $(-1,-9)$.`, S`Zéros : $(x+1)^2=9\Rightarrow x=2,-4$; intersection avec l'axe des $y$ : $-8$.`, S`$y>0$ pour $x<-4$ ou $x>2$.`],
    ans: S`sommet $(-1,-9)$; zéros $-4$, $2$` },
  { title: "Aire optimale", q: S`L'aire d'un enclos contre un mur est $A=-2x^2+36x$. Trouve l'aire maximale.`,
    fig: G((x) => -2 * x * x + 36 * x, { xmin: -1, xmax: 19, ymin: -10, ymax: 180 }, [pt(9, 162, null, "amber")], { x: 2, y: 20 }),
    steps: [S`$-2(x^2-18x+81-81)=-2(x-9)^2+162$.`, S`Maximum $162$ m$^2$ à $x=9$ m.`, S`\textbf{Vérification :} $-162+324=162$ \checkmark`],
    ans: S`$162$ m$^2$ à $x=9$` },
];

const PROBLEMS = [
  { level: 1, q: S`Quel nombre complète le carré pour $x^2-12x$?`, ans: S`$36$` },
  { level: 1, q: S`Écris $y=x^2+4x+9$ sous forme canonique.`, ans: S`$(x+2)^2+5$` },
  { level: 1, q: S`Écris $y=x^2-6x-2$ sous forme canonique.`, ans: S`$(x-3)^2-11$` },
  { level: 2, q: S`Écris $y=3x^2-6x+8$ sous forme canonique.`, ans: S`$3(x-1)^2+5$` },
  { level: 2, q: S`Écris $y=-2x^2-8x+1$ sous forme canonique et donne le maximum.`, ans: S`$-2(x+2)^2+9$; $9$` },
  { level: 2, q: S`Écris $y=x^2+5x+4$ sous forme canonique.`, ans: S`$(x+2.5)^2-2.25$` },
  { level: 2, q: S`Écris $y=\frac12x^2+2x-1$ sous forme canonique.`, ans: S`$\frac12(x+2)^2-3$` },
  { level: 2, q: S`Esquisse $y=x^2-2x-3$ après avoir complété le carré; indique le sommet et les zéros.`, fig: F({ view: { xmin: -3, xmax: 5, ymin: -5, ymax: 6 } }), ans: S`$(x-1)^2-4$; zéros $-1$, $3$` },
  { level: 3, space: 5, q: S`Écris $y=0.25x^2-2x+7$ sous forme canonique et donne l'image.`, ans: S`$0.25(x-4)^2+3$; $y\ge3$` },
  { level: 3, space: 5, q: S`Écris $y=-\frac13x^2+2x+1$ sous forme canonique.`, ans: S`$-\frac13(x-3)^2+4$` },
  { level: 3, space: 5, q: S`La hauteur d'une balle est $h=-5t^2+15t+2$. Complète le carré pour trouver sa hauteur maximale et le moment où elle l'atteint.`, ans: S`$-5(t-1.5)^2+13.25$ : $13.25$ m à $1.5$ s` },
  { level: 3, space: 5, q: S`Trouve $c$ pour que la valeur minimale de $y=2x^2-8x+c$ soit $3$.`, ans: S`$2(x-2)^2+c-8$: $c=11$` },
  { level: 3, space: 5, q: S`Complète le carré dans $ax^2+bx$, en général, et montre que le sommet est en $x=-\frac b{2a}$.`, ans: S`$a\left(x+\frac b{2a}\right)^2-\frac{b^2}{4a}$` },
];

export const WS = {
  code: "4.2",
  title: "Compléter le carré",
  bigideas: S`Compléter le carré transforme la forme générale en forme canonique en construisant un carré parfait. Pour $x^2+bx$, additionne et soustrais $\left(\frac b2\right)^2$. Si $a\ne1$, mets d'abord $a$ en évidence dans les termes en $x$ et multiplie le nombre soustrait par $a$ lorsqu'il sort de la parenthèse. La forme canonique montre alors le sommet, le maximum ou le minimum et l'image.`,
  goals: ["Expliquer $(b/2)^2$.", "Compléter le carré pour $a=1$ et $a\\ne1$ (y compris avec des fractions).", "Esquisser à partir de la forme générale.", "Trouver des valeurs optimales."],
  curriculum: "A2.8, A2.11",
  vocab: [["Carré parfait", "$(x+p)^2$"], ["Compléter le carré", "additionner et soustraire $(b/2)^2$"], ["Forme canonique", "$a(x-h)^2+k$"], ["Valeur optimale", "max. ou min."]],
  hook: S`Utilise des tuiles algébriques : une tuile $x^2$ et six tuiles $x$. Combien de tuiles unitaires complètent un carré? Quel est son côté?`,
  concepts: [
    ["1. L'idée", S`$x^2+bx+\left(\frac b2\right)^2=\left(x+\frac b2\right)^2$. Additionner et soustraire garde la même valeur.
${svgT(areaBox(["x", "+3"], ["x", "+3"], [["x²", "3x"], ["3x", "9"]], "x² + 6x + 9"), 5)}`],
    ["2. Étapes pour $a\\ne1$", S`(1) $a(x^2+\frac bax)+c$. (2) À l'intérieur, additionne et soustrais $\left(\frac b{2a}\right)^2$. (3) Sors le terme soustrait, multiplié par $a$. (4) Simplifie. (5) Développe pour vérifier.`],
  ],
  tips: ["Prenez la moitié, puis élevez au carré.", "Surveillez le signe dans la parenthèse.", "Vérifie toujours en développant."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
