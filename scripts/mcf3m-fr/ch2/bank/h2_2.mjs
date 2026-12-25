// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/bank/h2_2.mjs — modifier i18n/, pas ce fichier.
// 2.2 Common Factoring — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { areaBox, planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "2.2 Mise en évidence d'un facteur commun";
export const Q = [
  mc(S`Factorise complètement $30x^3-45x^2+15x$.`, S`$15x(2x^2-3x+1)$`, [S`$15(2x^3-3x^2+x)$`, S`$5x(6x^2-9x+3)$`, S`$15x(2x^2-3x)$`], "PGFC 15x; le dernier terme laisse 1."),
  mc(S`Factorise $4x(x+3)-(x+3)$.`, S`$(x+3)(4x-1)$`, [S`$(x+3)(4x)$`, S`$4x(x+3)$`, S`$(x+3)(4x+1)$`], "−1 caché."),
  mc(S`Factorise par groupement $6x^2+4x-15x-10$.`, S`$(3x+2)(2x-5)$`, [S`$(3x-2)(2x+5)$`, S`$(3x+2)(2x+5)$`, S`$2x(3x+2)-15x$`], "2x(3x + 2) − 5(3x + 2)."),
  mc(S`Factorise par groupement $10x^2-4x-15x+6$.`, S`$(5x-2)(2x-3)$`, [S`$(5x+2)(2x-3)$`, S`$(5x-2)(2x+3)$`, S`$(5x-2)(2x-6)$`], "2x(5x − 2) − 3(5x − 2)."),
  num(S`$x^2-23x$ en $x=123$ : factorise d'abord et entre la valeur.`, 12300, "123 · 100."),
  num(S`$5x^2+35x$ en $x=-7$ : entre la valeur.`, 0, "5x(x + 7) a un zéro en −7."),
  num(S`La hauteur d'une balle est $h(t)=-4.9t^2+19.6t$. Entre le temps (s) auquel elle touche le sol.`, 4, "−4.9t(t − 4).", planeDoc({ view: { xmin: -0.3, xmax: 4.5, ymin: -2, ymax: 22 }, curves: [{ f: (t) => -4.9 * t * t + 19.6 * t, a: 0, b: 4, color: "violet" }], step: { x: 0.5, y: 2 }, xlabel: "t (s)", ylabel: "h (m)" })),
  num(S`Pour la balle $h(t)=-4.9t^2+19.6t$, entre la hauteur maximale (m) en utilisant la symétrie des zéros.`, 19.6, "Sommet en t = 2 : −19.6 + 39.2.", null, 0.01),
  mx(S`Un rectangle a une aire de $14x^2-21x$ et une largeur de $7x$. Écris sa longueur.`, "2*x-3", "14x² − 21x = 7x(2x − 3).", areaBox(["?", "?"], ["7x"], [["14x²", "−21x"]])),
  mx(S`Factorise complètement $-8x^3+12x^2$.`, "-4*x^2*(2*x-3)", "PGFC −4x²."),
  ms(S`Quelles expressions ont $(x-5)$ comme facteur?`, [S`$x(x-5)+3(x-5)$`, S`$x^2-5x$`, S`$2x^2-10x+3x-15$`, S`$x^2+5x$`], [0, 1, 2], "Factorise chacune; x² + 5x = x(x + 5)."),
  tf(S`$x(x-4)+(4-x)=(x-4)(x-1)$.`, true, "4 − x = −(x − 4)."),
  num(S`L'aire d'un rectangle est $3x^2+12x$; sa longueur est $x+4$. Entre sa largeur lorsque $x=2$.`, 6, "Largeur 3x."),
  mc("Le modèle d'aire montre une expression à quatre termes. Quel groupement donne ses facteurs?", S`$x(x+6)-2(x+6)=(x+6)(x-2)$`, [S`$x(x-6)+2(x-6)$`, S`$(x+6)(x+2)$`, S`$x(x+4)-12$`], "Cases x², 6x, −2x, −12.", areaBox(["x", "+6"], ["x", "−2"], [["x²", "6x"], ["−2x", "−12"]])),
  mc("Le graphique montre y = 3x² + 12x. Quelle forme factorisée et quels zéros sont corrects?", S`$3x(x+4)$; zéros $0$, $-4$`, [S`$3x(x-4)$; zéros $0$, $4$`, S`$3(x+4)$; zéro $-4$`, S`$x(3x+4)$; zéros $0$, $-\frac43$`], "PGFC 3x.", planeDoc({ view: { xmin: -6, xmax: 2, ymin: -14, ymax: 10 }, curves: [{ f: (x) => 3 * x * x + 12 * x, color: "violet" }], points: [{ x: 0, y: 0, label: "(0, 0)", color: "amber" }, { x: -4, y: 0, label: "(−4, 0)", color: "amber" }], step: { x: 1, y: 2 } })),
  num(S`Pour quelle valeur de $k$ a-t-on $kx^2+18x=6x(x+3)$?`, 6, "6x · x = 6x²."),
  num(S`Factorise $x^2+x$ et évalue-la en $x=999$.`, 999000, "999 · 1000."),
  mc(S`Factorise complètement $2x(x+1)^2-6(x+1)$.`, S`$2(x+1)(x^2+x-3)$`, [S`$2(x+1)(x-3)$`, S`$(x+1)(2x-6)$`, S`$2(x+1)^2(x-3)$`], "Mets 2(x + 1) en évidence : x(x + 1) − 3."),
  mx(S`Factorise $-x^2+9x$ avec un PGFC négatif.`, "-x*(x-9)", "PGFC −x."),
  num(S`Un jardin d'aire $x^2+12x$ m² mesure $x$ m de largeur. S'il mesure $20$ m de longueur, entre $x$.`, 8, "Longueur x + 12 = 20.", areaBox(["x", "+12"], ["x"], [["x²", "12x"]])),
];
