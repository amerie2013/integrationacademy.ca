// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/bank/em2_4.mjs — modifier i18n/, pas ce fichier.
// 2.4 Factoring Complex Trinomials — 20 easy + 20 medium (trinomials built from the factors)
import { mc, ms, num, tf, fill, mx } from "../../bank/kit.mjs";
import { areaBox, planeDoc } from "../../figs.mjs";
import { tex, mul, bin } from "./alg.mjs";
const S = String.raw;
const F2 = (p, q, r, s) => `(${bin(p, q)})(${bin(r, s)})`;
/** factor (px+q)(rx+s); distractors swap/flip signs */
const fq = (p, q, r, s) => { const [a, b, c] = mul(p, q, r, s); return mc(S`Factorise $${tex(a, b, c)}$.`, `$${F2(p, q, r, s)}$`, [`$${F2(p, -q, r, -s)}$`, `$${F2(p, s, r, q)}$`, `$${F2(p, -s, r, -q)}$`], `Produit ac = ${a * c}, somme ${b}; vérifie en développant.`); };

export const E = [
  num(S`Pour $2x^2+7x+3$, entre le produit $ac$.`, 6, "2 · 3."),
  num(S`Pour $3x^2-5x-2$, entre le produit $ac$.`, -6, "3 · (−2)."),
  num(S`Pour $2x^2+9x+10$, deux nombres ont pour produit $20$ et pour somme $9$. Entre le plus grand.`, 5, "4 et 5."),
  num(S`Pour $5x^2-7x+2$, deux nombres ont pour produit $10$ et pour somme $-7$. Entre le plus petit.`, -5, "−2 et −5."),
  fq(2, 1, 1, 3), fq(3, 1, 1, 2), fq(2, -1, 1, 4), fq(3, -2, 1, -1), fq(5, 1, 1, -2), fq(2, 3, 1, -1),
  tf(S`$(2x+1)(x+5)=2x^2+11x+5$.`, true, "10x + x."),
  tf(S`$(3x-1)(x+2)=3x^2+6x-1$.`, false, "3x² + 5x − 2."),
  fill(S`$2x^2+5x+3=(2x+3)(x+\square)$. Le nombre manquant est ____.`, ["1"], "3 · 1 = 3."),
  fill(S`$3x^2+10x+3=(3x+1)(x+\square)$. Le nombre manquant est ____.`, ["3"], "1 · 3 = 3."),
  mc(S`Pour factoriser $2x^2+11x+12$, comment sépare-t-on le terme du milieu?`, S`$3x+8x$`, [S`$4x+7x$`, S`$2x+9x$`, S`$6x+5x$`], "Produit 24, somme 11 : 3 et 8."),
  mc("Le modèle d'aire montre un trinôme complexe. Quels sont ses facteurs?", S`$(2x+3)(x+4)$`, [S`$(2x+4)(x+3)$`, S`$(2x+12)(x+1)$`, S`$(x+3)(x+4)$`], "Côtés 2x + 3 et x + 4.", areaBox(["x", "+4"], ["2x", "+3"], [["2x²", "8x"], ["3x", "12"]])),
  mc("La figure montre le graphique de y = 2x² − x − 3. Quelle factorisation correspond à ses zéros −1 et 1.5?", S`$(2x-3)(x+1)$`, [S`$(2x+3)(x-1)$`, S`$(2x-1)(x+3)$`, S`$(x-3)(2x+1)$`], "2x − 3 = 0 en 1.5; x + 1 = 0 en −1.", planeDoc({ view: { xmin: -2, xmax: 3, ymin: -4, ymax: 6 }, curves: [{ f: (x) => 2 * x * x - x - 3, color: "violet" }], points: [{ x: -1, y: 0, label: "(−1, 0)", color: "amber" }, { x: 1.5, y: 0, label: "(1.5, 0)", color: "amber" }] })),
  num(S`$(3x+2)(x-4)=3x^2+bx-8$. Entre $b$.`, -10, "−12x + 2x."),
  mc(S`Quelle est la première étape pour factoriser $4x^2+10x+6$?`, "mettre le facteur commun 2 en évidence", ["trouver le produit 24", "utiliser une différence de carrés", "compléter le carré"], "2(2x² + 5x + 3) = 2(2x + 3)(x + 1)."),
  num(S`Pour $7x^2+15x+2$, deux nombres ont pour produit $14$ et pour somme $15$. Entre le plus petit.`, 1, "1 et 14 : (7x + 1)(x + 2)."),
];

export const M = [
  fq(3, 4, 2, -1), fq(4, -3, 1, 2), fq(2, -5, 3, 1), fq(5, 2, 2, -3), fq(4, 1, 3, -2), fq(6, -1, 1, -3),
  mc(S`Factorise complètement $6x^2+15x+9$.`, S`$3(2x+3)(x+1)$`, [S`$(6x+9)(x+1)$`, S`$3(2x+1)(x+3)$`, S`$3(2x+3)(x+3)$`], "3(2x² + 5x + 3)."),
  mc(S`Factorise complètement $-3x^2+7x-2$.`, S`$-(3x-1)(x-2)$`, [S`$-(3x+1)(x+2)$`, S`$(3x-1)(x-2)$`, S`$-(3x-2)(x-1)$`], "−(3x² − 7x + 2)."),
  mc(S`Factorise complètement $8x^2-2x-6$.`, S`$2(4x+3)(x-1)$`, [S`$2(4x-3)(x+1)$`, S`$(8x+6)(x-1)$`, S`$2(4x+1)(x-3)$`], "2(4x² − x − 3)."),
  num(S`Entre le zéro positif de $3x^2+x-10$.`, 5 / 3, "(3x − 5)(x + 2).", null, 0.001),
  num(S`Entre le zéro négatif de $4x^2+4x-3$.`, -1.5, "(2x + 3)(2x − 1).", null, 1e-9),
  num(S`Combien d'entiers positifs $b$ rendent $2x^2+bx+3$ factorisable?`, 2, "ac = 6 : sommes 7 et 5."),
  tf(S`On peut factoriser $4x^2+12x+9$ par décomposition.`, true, "6 et 6 : (2x + 3)²."),
  ms(S`Choisis toutes les factorisations correctes.`, [S`$6x^2+x-1=(3x-1)(2x+1)$`, S`$2x^2-7x+3=(2x-1)(x-3)$`, S`$3x^2+8x+4=(3x+4)(x+2)$`, S`$5x^2-3x-2=(5x+2)(x-1)$`], [0, 1, 3], "(3x + 4)(x + 2) = 3x² + 10x + 8."),
  mx(S`Factorise $2x^2+x-6$ et écris le résultat.`, "(2*x-3)*(x+2)", "ac = −12, somme 1 : 4 et −3."),
  mc("Le modèle d'aire a deux cases vides. Quelle séparation du terme du milieu montre-t-il pour 3x² + 11x + 6?", S`$9x+2x$`, [S`$6x+5x$`, S`$3x+8x$`, S`$11x+0x$`], "(3x + 2)(x + 3) : cases 9x et 2x.", areaBox(["x", "+3"], ["3x", "+2"], [["3x²", "9x"], ["2x", "6"]])),
  mc("La figure montre la parabole y = −2x² + 5x + 3. Quelle forme factorisée donne ses zéros?", S`$-(2x+1)(x-3)$`, [S`$-(2x-1)(x+3)$`, S`$(2x+1)(x-3)$`, S`$-(x+1)(2x-3)$`], "Zéros −0.5 et 3.", planeDoc({ view: { xmin: -2, xmax: 4, ymin: -6, ymax: 8 }, curves: [{ f: (x) => -2 * x * x + 5 * x + 3, color: "violet" }], points: [{ x: -0.5, y: 0, label: "(−0.5, 0)", color: "amber" }, { x: 3, y: 0, label: "(3, 0)", color: "amber" }] })),
  num(S`La hauteur d'une balle est $h(t)=-5t^2+9t+2$. Entre le temps (s) auquel elle touche le sol.`, 2, "−(5t + 1)(t − 2)."),
  fill(S`$10x^2-x-3=(5x-3)(2x+\square)$. Le nombre manquant est ____.`, ["1"], "−3 · 1 = −3."),
  num(S`Un rectangle a une aire de $3x^2+14x+8$ et une largeur de $3x+2$. Entre sa longueur lorsque $x=5$.`, 9, "(3x + 2)(x + 4): x + 4 = 9."),
];
