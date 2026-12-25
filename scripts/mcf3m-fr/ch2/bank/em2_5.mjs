// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/bank/em2_5.mjs — modifier i18n/, pas ce fichier.
// 2.5 Factoring Special Quadratics — 20 easy + 20 medium
import { mc, ms, num, tf, fill, mx } from "../../bank/kit.mjs";
import { areaBox, planeDoc } from "../../figs.mjs";
const S = String.raw;

export const E = [
  mc(S`Factorise $x^2-36$.`, S`$(x-6)(x+6)$`, [S`$(x-6)^2$`, S`$(x-18)(x+2)$`, S`$(x+6)^2$`], "Différence de carrés."),
  mc(S`Factorise $x^2-1$.`, S`$(x-1)(x+1)$`, [S`$(x-1)^2$`, S`$x(x-1)$`, "ne se factorise pas"], "1 = 1²."),
  mc(S`Factorise $4x^2-9$.`, S`$(2x-3)(2x+3)$`, [S`$(4x-3)(x+3)$`, S`$(2x-9)(2x+1)$`, S`$(2x-3)^2$`], "(2x)² − 3²."),
  mc(S`Factorise $x^2+10x+25$.`, S`$(x+5)^2$`, [S`$(x-5)^2$`, S`$(x+5)(x-5)$`, S`$(x+25)(x+1)$`], "2(5) = 10."),
  mc(S`Factorise $x^2-8x+16$.`, S`$(x-4)^2$`, [S`$(x+4)^2$`, S`$(x-4)(x+4)$`, S`$(x-8)(x-2)$`], "−2(4) = −8."),
  mc(S`Laquelle est une somme de carrés?`, S`$x^2+49$`, [S`$x^2-49$`, S`$x^2+14x+49$`, S`$49-x^2$`], "Un + entre deux carrés."),
  tf(S`$x^2+16=(x+4)^2$.`, false, "(x + 4)² = x² + 8x + 16."),
  tf(S`$x^2-100=(x-10)(x+10)$.`, true, "Différence de carrés."),
  tf(S`$x^2+81$ ne se factorise pas sur les nombres réels.`, true, "Elle n'est jamais nulle."),
  tf(S`$9x^2+6x+1=(3x+1)^2$.`, true, "2(3x)(1) = 6x."),
  fill(S`$x^2-121=(x-11)(x+\square)$. Le nombre manquant est ____.`, ["11"], "11² = 121."),
  fill(S`$x^2+12x+36=(x+\square)^2$. Le nombre manquant est ____.`, ["6"], "6² = 36."),
  num(S`Entre le zéro positif de $x^2-49$.`, 7, "(x − 7)(x + 7)."),
  num(S`En combien de points l'axe des $x$ est-il coupé par $y=(x-3)^2$?`, 1, "Une racine double."),
  num(S`Utilise une différence de carrés pour calculer $51\times49$.`, 2499, "50² − 1."),
  mc(S`Est-ce que $x^2+6x+8$ est un trinôme carré parfait?`, "Non : 8 n'est pas un carré parfait", ["Oui : (x + 3)²", "Oui : (x + 4)²", "Non : il ne se factorise pas"], "Il se factorise en (x + 2)(x + 4)."),
  mc("Le modèle d'aire montre un produit remarquable. De quel modèle s'agit-il?", "différence de carrés", ["carré parfait", "somme de carrés", "facteur commun"], "Les cases du milieu s'annulent.", areaBox(["x", "+7"], ["x", "−7"], [["x²", "7x"], ["−7x", "−49"]])),
  mc("La figure montre le graphique de y = x² − 4. Quelle forme factorisée explique ses zéros?", S`$(x-2)(x+2)$`, [S`$(x-2)^2$`, S`$(x-4)(x+4)$`, S`$x(x-4)$`], "Zéros ±2.", planeDoc({ view: { xmin: -4, xmax: 4, ymin: -5, ymax: 6 }, curves: [{ f: (x) => x * x - 4, color: "violet" }], points: [{ x: 2, y: 0, label: "(2, 0)", color: "amber" }, { x: -2, y: 0, label: "(−2, 0)", color: "amber" }] })),
  mx(S`Factorise $x^2-144$ et écris-la.`, "(x-12)*(x+12)", "12² = 144."),
  mc(S`Factorise $25-x^2$.`, S`$(5-x)(5+x)$`, [S`$(x-5)(x+5)$`, S`$(5-x)^2$`, "ne se factorise pas"], "5² − x²."),
];

export const M = [
  mc(S`Factorise $16x^2-49$.`, S`$(4x-7)(4x+7)$`, [S`$(4x-7)^2$`, S`$(16x-7)(x+7)$`, S`$(8x-7)(8x+7)$`], "(4x)² − 7²."),
  mc(S`Factorise $25x^2+20x+4$.`, S`$(5x+2)^2$`, [S`$(5x+4)^2$`, S`$(5x+2)(5x-2)$`, S`$(25x+2)(x+2)$`], "2(5x)(2) = 20x."),
  mc(S`Factorise $4x^2-12x+9$.`, S`$(2x-3)^2$`, [S`$(2x+3)^2$`, S`$(4x-3)(x-3)$`, S`$(2x-3)(2x+3)$`], "2(2x)(3) = 12x."),
  mc(S`Factorise complètement $2x^2-50$.`, S`$2(x-5)(x+5)$`, [S`$(2x-5)(x+10)$`, S`$2(x-5)^2$`, S`$(x-5)(2x+10)$`], "2(x² − 25)."),
  mc(S`Factorise complètement $3x^2+30x+75$.`, S`$3(x+5)^2$`, [S`$(3x+15)(x+5)$ seulement`, S`$3(x+25)(x+1)$`, S`$3(x-5)^2$`], "3(x² + 10x + 25)."),
  mc(S`Factorise complètement $x^3-9x$.`, S`$x(x-3)(x+3)$`, [S`$x(x-3)^2$`, S`$(x-3)(x+3)$`, S`$x(x^2+9)$`], "x(x² − 9)."),
  mc(S`Factorise complètement $-x^2+18x-81$.`, S`$-(x-9)^2$`, [S`$(x-9)^2$`, S`$-(x+9)^2$`, S`$-(x-9)(x+9)$`], "−(x² − 18x + 81)."),
  num(S`$9x^2+kx+16$ est un carré parfait avec $k>0$. Entre $k$.`, 24, "2(3x)(4) = 24x."),
  num(S`$x^2-20x+c$ est un carré parfait. Entre $c$.`, 100, "(x − 10)²."),
  num(S`Calcule $87^2-13^2$ en factorisant.`, 7400, "74 × 100."),
  num(S`Calcule $103\times97$ en factorisant.`, 9991, "100² − 9."),
  ms(S`Choisis toutes les expressions qui sont des trinômes carrés parfaits.`, [S`$x^2+2x+1$`, S`$x^2+4x+16$`, S`$4x^2-4x+1$`, S`$9x^2+12x+4$`, S`$x^2-10x+20$`], [0, 2, 3], "Le milieu doit être ±2ab."),
  tf(S`$(x+2)^2-25=(x-3)(x+7)$.`, true, "(x + 2 − 5)(x + 2 + 5)."),
  mx(S`Factorise $(x-1)^2-16$ et écris-la.`, "(x-5)*(x+3)", "(x − 1 − 4)(x − 1 + 4)."),
  mc("Le graphique de y = (x + 3)² touche l'axe des x une seule fois. Quelle forme développée lui correspond?", S`$x^2+6x+9$`, [S`$x^2+9$`, S`$x^2-6x+9$`, S`$x^2+3x+9$`], "Racine double en −3.", planeDoc({ view: { xmin: -7, xmax: 1, ymin: -1, ymax: 9 }, curves: [{ f: (x) => (x + 3) ** 2, color: "violet" }], points: [{ x: -3, y: 0, label: "(−3, 0)", color: "amber" }] })),
  mc("Le modèle d'aire montre un carré parfait. Quel est le trinôme?", S`$9x^2-30x+25$`, [S`$9x^2-15x+25$`, S`$9x^2+30x+25$`, S`$9x^2-25$`], "Deux cases de −15x.", areaBox(["3x", "−5"], ["3x", "−5"], [["9x²", "−15x"], ["−15x", "25"]])),
  num(S`Dans un carreau carré de côté $x$ cm, on découpe un carré de $6$ cm. L'aire restante est $64$ cm² lorsque $x=$ ? Entre $x$.`, 10, "x² − 36 = 64 ⇒ x² = 100."),
  fill(S`$49x^2-1=(7x-1)(7x+\square)$. Le nombre manquant est ____.`, ["1"], "1² = 1."),
  num(S`En combien de points l'axe des $x$ est-il coupé par $y=x^2+9$?`, 0, "Jamais nulle."),
  tf(S`$x^2-7$ se factorise sur les entiers comme une différence de carrés.`, false, "7 n'est pas un carré parfait."),
];
