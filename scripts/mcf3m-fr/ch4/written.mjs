// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/written.mjs — modifier i18n/, pas ce fichier.
// MCF3M chapter 4 written-response questions (Part C of printed tests), each with a figure and a marking guide.
import { planeDoc } from "../figs.mjs";
import { lesson } from "../plan.mjs";
const S = String.raw;
const W = (code, difficulty, points, prompt, feedback, fig) => ({ topic: lesson(code).full, difficulty, points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });

export const WRITTEN = [
  W("4.1", "medium", 4, S`(a) Écris $y=-2(x+3)^2+11$ sous forme générale. (b) Trouve le sommet de $y=x^2-8x+10$ par factorisation partielle. (c) Vérifie (b) sur le graphique.`,
    S`(a) $-2x^2-12x-7$. (b) $x(x-8)+10$ : axe $4$, sommet $(4,-6)$. (c) le point le plus bas du graphique est $(4,-6)$. [2, 1, 1.]`,
    planeDoc({ view: { xmin: -1, xmax: 9, ymin: -7, ymax: 12 }, curves: [{ f: (x) => x * x - 8 * x + 10, color: "violet" }], step: { x: 1, y: 2 } })),
  W("4.1", "hard", 5, S`Une parabole a pour sommet $(-1,\,6)$ et passe par $(1,\,-2)$. (a) Écris-la sous forme canonique et sous forme générale. (b) Trouve ses zéros (deux décimales). (c) Donne son image.`,
    S`(a) $-2(x+1)^2+6=-2x^2-4x+4$. (b) $(x+1)^2=3$: $x\approx0.73,-2.73$. (c) $y\le6$. [2, 2, 1.]`,
    planeDoc({ view: { xmin: -4, xmax: 2, ymin: -4, ymax: 8 }, curves: [{ f: (x) => -2 * (x + 1) ** 2 + 6, color: "violet" }], step: { x: 1, y: 1 } })),
  W("4.2", "medium", 4, S`Complète le carré : (a) $y=x^2-6x+2$; (b) $y=3x^2+12x+5$. (c) Esquisse (b) dans le plan; indique le sommet et l'intersection avec l'axe des $y$.`,
    S`(a) $(x-3)^2-7$. (b) $3(x+2)^2-7$. (c) sommet $(-2,-7)$, coupe l'axe des $y$ en $5$. [1, 2, 1.]`,
    planeDoc({ view: { xmin: -5, xmax: 1, ymin: -8, ymax: 8 } })),
  W("4.2", "hard", 5, S`(a) Écris $y=0.5x^2-3x+1$ sous forme canonique. (b) La hauteur d'une balle est $h=-5t^2+16t+2$; complète le carré pour trouver sa hauteur maximale et le moment où elle l'atteint. (c) Interprète.`,
    S`(a) $0.5(x-3)^2-3.5$. (b) $-5(t-1.6)^2+14.8$ : $14.8$ m à $1.6$ s. (c) le point le plus haut du vol. [2, 2, 1.]`,
    planeDoc({ view: { xmin: -0.3, xmax: 3.6, ymin: -1, ymax: 17 }, curves: [{ f: (t) => -5 * t * t + 16 * t + 2, a: 0, b: 3.32, color: "violet" }], step: { x: 0.5, y: 2 } })),
  W("4.3", "medium", 4, S`Résous avec la formule; donne les racines exactes et décimales : (a) $x^2-2x-7=0$; (b) $3x^2=5x+1$. Vérifie une racine sur le graphique de (a).`,
    S`(a) $1\pm2\sqrt2\approx3.83,-1.83$. (b) $\frac{5\pm\sqrt{37}}6\approx1.85,-0.18$. [2, 2.]`,
    planeDoc({ view: { xmin: -3, xmax: 5, ymin: -9, ymax: 6 }, curves: [{ f: (x) => x * x - 2 * x - 7, color: "violet" }], step: { x: 1, y: 1 } })),
  W("4.3", "hard", 5, S`La hauteur d'une fusée est $h(t)=-4.9t^2+40t+3$. (a) Quand retombe-t-elle au sol? (b) Quand est-elle à $60$ m de hauteur? (c) Compare la formule et la factorisation pour ce problème.`,
    S`(a) $t\approx8.24$ s. (b) $4.9t^2-40t+57=0$ : $t\approx1.84$, $6.32$. (c) l'expression ne se factorise pas; il faut la formule. [2, 2, 1.]`,
    planeDoc({ view: { xmin: -0.5, xmax: 9, ymin: -5, ymax: 90 }, curves: [{ f: (t) => -4.9 * t * t + 40 * t + 3, a: 0, b: 8.24, color: "violet" }], lines: [{ m: 0, b: 60, color: "green", dash: true }], step: { x: 1, y: 10 } })),
  W("4.4", "medium", 4, S`(a) Trouve $D$ et le nombre de racines pour $2x^2-5x+4=0$ et $9x^2-12x+4=0$. (b) Trouve $k$ pour que $x^2+kx+16=0$ ait une seule racine.`,
    S`(a) $-7$ : aucune; $0$ : une. (b) $k=\pm8$. [2, 2.]`,
    planeDoc({ view: { xmin: -1, xmax: 3, ymin: -1, ymax: 6 }, curves: [{ f: (x) => 2 * x * x - 5 * x + 4, color: "red" }, { f: (x) => 9 * x * x - 12 * x + 4, color: "blue" }], step: { x: 0.5, y: 1 } })),
  W("4.4", "hard", 5, S`(a) Pour quels $k$ l'équation $kx^2+4x-1=0$ a-t-elle deux racines réelles? (b) Trouve $m$ pour que $y=mx$ soit tangente à $y=x^2+1$. (c) $h(t)=-5t^2+20t+1$ peut-elle atteindre $22$ m? Utilise $D$.`,
    S`(a) $16+4k>0$ : $k>-4$, $k\ne0$. (b) $m^2-4=0$ : $m=\pm2$. (c) $D=400-420<0$ : non (maximum $21$). [2, 2, 1.]`,
    planeDoc({ view: { xmin: -3, xmax: 3, ymin: -6, ymax: 10 }, curves: [{ f: (x) => x * x + 1, color: "violet" }], lines: [{ m: 2, b: 0, color: "blue" }, { m: -2, b: 0, color: "green" }], step: { x: 1, y: 2 } })),
  W("4.5", "medium", 4, S`Un enclos contre une grange utilise $70$ m de clôture. (a) Écris l'aire $A(x)$. (b) Trouve l'aire maximale et les dimensions. (c) Esquisse $A(x)$.`,
    S`(a) $A=x(70-2x)$. (b) $x=17.5$ : $612.5$ m$^2$, $17.5\times35$. (c) parabole ouverte vers le bas, zéros $0$, $35$. [1, 2, 1.]`,
    planeDoc({ view: { xmin: -1, xmax: 36, ymin: -20, ymax: 700 }, curves: [{ f: (x) => x * (70 - 2 * x), a: 0, b: 35, color: "violet" }], step: { x: 5, y: 100 } })),
  W("4.5", "hard", 6, S`Un magasin vend $480$ articles à $15$ dollars. Chaque hausse de $1$ dollar fait perdre $24$ ventes. (a) Écris le modèle de revenu. (b) Trouve le meilleur prix et le revenu maximal. (c) Quels prix donnent un revenu d'au moins $7200$ dollars?`,
    S`(a) $R=(15+x)(480-24x)$. (b) zéros $-15$, $20$ : $x=2.5$ : $17.50$, $R=7350$. (c) $R=7200\Rightarrow x^2-5x+0=0$ : $0\le x\le5$ : prix de $15$ à $20$. [2, 2, 2.]`,
    planeDoc({ view: { xmin: -16, xmax: 21, ymin: -300, ymax: 8000 }, curves: [{ f: (x) => (15 + x) * (480 - 24 * x), a: -15, b: 20, color: "violet" }], lines: [{ m: 0, b: 7200, color: "green", dash: true }], step: { x: 5, y: 1000 } })),
];
