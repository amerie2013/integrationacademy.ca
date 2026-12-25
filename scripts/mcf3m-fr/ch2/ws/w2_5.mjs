// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/ws/w2_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 2.5 — Factoring Special Quadratics (teacher edition)
import { F, pt, svgT } from "../../ws/figT.mjs";
import { areaBox } from "../../figs.mjs";
const S = String.raw;
const B = (cols, rows, cells, t) => svgT(areaBox(cols, rows, cells, t), 5.2);
const Z = (f, view, zeros, step) => F({ view, curves: [{ f, color: "violet" }], points: zeros.map((z) => pt(z, 0, null, "amber")), step });

const EXAMPLES = [
  { title: "Différence de carrés", q: S`Factorise $x^2-64$.`,
    fig: Z((x) => x * x - 64, { xmin: -10, xmax: 10, ymin: -70, ymax: 40 }, [-8, 8], { x: 2, y: 10 }),
    steps: [S`\textbf{Reconnaître :} $x^2-8^2$.`, S`$(x-8)(x+8)$.`, S`\textbf{Vérification :} zéros $\pm8$, symétriques par rapport à l'axe des $y$ \checkmark`],
    ans: S`$(x-8)(x+8)$` },
  { title: "Carrés avec coefficient", q: S`Factorise $49x^2-100$.`,
    fig: B(["7x", "+10"], ["7x", "−10"], [["49x²", "70x"], ["−70x", "−100"]], "(7x − 10)(7x + 10)"),
    steps: [S`$49x^2=(7x)^2$, $100=10^2$.`, S`$(7x-10)(7x+10)$.`, S`Les cases du milieu s'annulent \checkmark`],
    ans: S`$(7x-10)(7x+10)$` },
  { title: "Ordre inversé", q: S`Factorise $36-25x^2$.`,
    fig: Z((x) => 36 - 25 * x * x, { xmin: -2, xmax: 2, ymin: -10, ymax: 40 }, [-1.2, 1.2], { x: 0.5, y: 5 }),
    steps: [S`$6^2-(5x)^2$.`, S`$(6-5x)(6+5x)$.`, S`Zéros $\pm1.2$; la parabole est ouverte vers le bas \checkmark`],
    ans: S`$(6-5x)(6+5x)$` },
  { title: "Carré parfait (+)", q: S`Factorise $x^2+20x+100$.`,
    fig: Z((x) => x * x + 20 * x + 100, { xmin: -16, xmax: -4, ymin: -2, ymax: 30 }, [-10], { x: 2, y: 5 }),
    steps: [S`\textbf{Extrémités :} $x^2$, $100=10^2$. \textbf{Milieu :} $2(x)(10)=20x$ \checkmark`, S`$(x+10)^2$.`, S`Le graphique touche l'axe seulement en $x=-10$ \checkmark`],
    ans: S`$(x+10)^2$` },
  { title: "Carré parfait (−)", q: S`Factorise $16x^2-40x+25$.`,
    fig: B(["4x", "−5"], ["4x", "−5"], [["16x²", "−20x"], ["−20x", "25"]], "(4x − 5)²"),
    steps: [S`\textbf{Extrémités :} $(4x)^2$, $5^2$. \textbf{Milieu :} $2(4x)(5)=40x$, signe $-$.`, S`$(4x-5)^2$.`, S`\textbf{Vérification :} $16x^2-20x-20x+25$ \checkmark`],
    ans: S`$(4x-5)^2$` },
  { title: "Pas un carré parfait", q: S`Est-ce que $x^2+12x+20$ est un carré parfait? Factorise-le.`,
    fig: Z((x) => x * x + 12 * x + 20, { xmin: -12, xmax: 1, ymin: -18, ymax: 22 }, [-2, -10], { x: 1, y: 5 }),
    steps: [S`$20$ n'est pas un carré parfait, donc non.`, S`\textbf{Produit–somme :} $2$ et $10$.`, S`$(x+2)(x+10)$; deux zéros \checkmark`],
    ans: S`$(x+2)(x+10)$` },
  { title: "PGFC, puis modèle", q: S`Factorise complètement $7x^2-63$ et $2x^2+24x+72$.`,
    fig: Z((x) => 2 * x * x + 24 * x + 72, { xmin: -10, xmax: -2, ymin: -2, ymax: 20 }, [-6], { x: 1, y: 2 }),
    steps: [S`$7(x^2-9)=7(x-3)(x+3)$.`, S`$2(x^2+12x+36)=2(x+6)^2$.`, S`\textbf{Vérification en $x=0$ :} $-63=7(-3)(3)$ et $72=2(36)$ \checkmark`],
    ans: S`$7(x-3)(x+3)$; $2(x+6)^2$` },
  { title: "Somme de carrés", q: S`Explique pourquoi $4x^2+9$ ne se factorise pas sur les nombres réels.`,
    fig: F({ view: { xmin: -3, xmax: 3, ymin: -2, ymax: 30 }, curves: [{ f: (x) => 4 * x * x + 9, color: "violet" }], points: [pt(0, 9, null, "amber")], step: { x: 1, y: 5 } }),
    steps: [S`$4x^2\ge0$, donc $4x^2+9\ge9>0$ pour chaque $x$ : il n'y a aucun zéro.`, S`Un facteur réel $(px-q)$ donnerait un zéro $x=\frac qp$.`, S`Donc aucun facteur linéaire réel; le graphique n'atteint jamais l'axe \checkmark`],
    ans: S`elle n'est jamais nulle` },
  { title: "Carrés de binômes", q: S`Factorise $(x+5)^2-(x-1)^2$.`,
    fig: F({ view: { xmin: -4, xmax: 2, ymin: -20, ymax: 30 }, lines: [{ m: 12, b: 24, color: "violet" }], points: [pt(-2, 0, null, "amber")], step: { x: 1, y: 5 } }),
    steps: [S`$a=x+5$, $b=x-1$: $(a-b)(a+b)$.`, S`$a-b=6$; $a+b=2x+4$.`, S`$6(2x+4)=12(x+2)$; le résultat est linéaire, nul en $x=-2$ \checkmark`],
    ans: S`$12(x+2)$` },
];

const PROBLEMS = [
  { level: 1, q: S`Factorise $x^2-144$.`, ans: S`$(x-12)(x+12)$` },
  { level: 1, q: S`Factorise $x^2-6x+9$.`, ans: S`$(x-3)^2$` },
  { level: 1, q: S`Factorise $25x^2-1$.`, ans: S`$(5x-1)(5x+1)$` },
  { level: 2, q: S`Factorise $9x^2+12x+4$.`, ans: S`$(3x+2)^2$` },
  { level: 2, q: S`Factorise complètement $3x^2-75$.`, ans: S`$3(x-5)(x+5)$` },
  { level: 2, q: S`Factorise complètement $-x^2+22x-121$.`, ans: S`$-(x-11)^2$` },
  { level: 2, q: S`Factorise $81-x^2$.`, ans: S`$(9-x)(9+x)$` },
  { level: 2, q: S`Laquelle des expressions $x^2+49$, $x^2-49$, $x^2+14x+49$ ne se factorise pas? Explique.`, ans: S`$x^2+49$ : une somme de carrés` },
  { level: 3, space: 5, q: S`Factorise complètement $x^4-16$.`, ans: S`$(x-2)(x+2)(x^2+4)$` },
  { level: 3, space: 5, q: S`Trouve $k$ pour que $25x^2+kx+4$ soit un carré parfait (les deux valeurs).`, ans: S`$k=\pm20$` },
  { level: 3, space: 5, q: S`Factorise $(2x+1)^2-9$ et donne les zéros. Esquisse le graphique.`, fig: F({ view: { xmin: -4, xmax: 3, ymin: -10, ymax: 10 } }), ans: S`$(2x-2)(2x+4)=4(x-1)(x+2)$; $1$, $-2$` },
  { level: 3, space: 5, q: S`Utilise une différence de carrés pour calculer $98\times102$ sans calculatrice.`, ans: S`$100^2-2^2=9996$` },
  { level: 3, space: 5, q: S`On enlève un carré de côté $3$ dans un coin d'un carré de côté $x$. Montre que l'aire restante est $(x-3)(x+3)$ et explique comment la réarranger en un rectangle.`, ans: S`$x^2-9$; découpe le L et déplace une bande pour former $(x+3)$ sur $(x-3)$` },
];

export const WS = {
  code: "2.5",
  title: "Factoriser des expressions particulières du second degré",
  bigideas: S`Une \textbf{différence de carrés} $a^2-b^2$ se factorise en $(a-b)(a+b)$, et un \textbf{trinôme carré parfait} $a^2\pm2ab+b^2$ se factorise en $(a\pm b)^2$. Une somme de carrés $a^2+b^2$ n'a aucun facteur réel. Sur un graphique, une différence de carrés $x^2-k^2$ a pour zéros $\pm k$, et un carré parfait touche l'axe en un seul point.`,
  goals: ["Reconnaître et factoriser des différences de carrés.", "Reconnaître et factoriser des trinômes carrés parfaits.", "Mettre d'abord un PGFC en évidence.", "Expliquer pourquoi les sommes de carrés ne se factorisent pas."],
  curriculum: "A1.3",
  vocab: [["Différence de carrés", "$a^2-b^2$"], ["Trinôme carré parfait", "$a^2\\pm2ab+b^2$"], ["Somme de carrés", "$a^2+b^2$"], ["Racine double", "zéro répété"]],
  hook: S`Calcule $21\times19$ et $20^2-1$. Puis $31\times29$ et $30^2-1$. Explique la régularité à l'aide de l'algèbre.`,
  concepts: [
    ["1. Différence de carrés", S`$(a-b)(a+b)=a^2-ab+ab-b^2=a^2-b^2$ : les termes du milieu s'annulent.
${B(["x", "+6"], ["x", "−6"], [["x²", "6x"], ["−6x", "−36"]], "(x − 6)(x + 6) = x² − 36")}`],
    ["2. Trinômes carrés parfaits", S`Les racines des termes extrêmes sont $a$ et $b$; le milieu doit être exactement $\pm2ab$. Le trinôme est alors $(a\pm b)^2$.`],
    ["3. Graphiques", S`$y=x^2-k^2$ : zéros $\pm k$. $y=(x-r)^2$ : un seul zéro, le sommet sur l'axe. $y=x^2+k^2$ : aucun zéro.
${F({ view: { xmin: -5, xmax: 5, ymin: -10, ymax: 14 }, curves: [{ f: (x) => x * x - 9, color: "violet" }, { f: (x) => (x - 2) ** 2, color: "blue" }, { f: (x) => x * x + 4, color: "red" }], step: { x: 1, y: 2 } }, 6, "x² − 9 (deux zéros), (x − 2)² (un), x² + 4 (aucun).")}`],
  ],
  tips: ["Demandez aux élèves de nommer $a$ et $b$ avant d'écrire les facteurs.", "Erreur fréquente : $x^2+16=(x+4)^2$; testez avec $x=1$.", "Cherchez un PGFC avant tout modèle."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
