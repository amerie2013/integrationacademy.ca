// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/bank/em2_2.mjs — modifier i18n/, pas ce fichier.
// 2.2 Common Factoring — 20 easy + 20 medium
import { mc, ms, num, tf, fill, mx } from "../../bank/kit.mjs";
import { areaBox, planeDoc } from "../../figs.mjs";
const S = String.raw;

export const E = [
  num(S`Entre le PGFC de $14$ et de $35$.`, 7, "7 divise les deux."),
  mc(S`Quel est le PGFC de $6x^2$ et de $9x$?`, S`$3x$`, [S`$3$`, S`$3x^2$`, S`$x$`], "Le PGFC de 6 et 9 est 3; plus petite puissance x."),
  mc(S`Factorise $5x+20$.`, S`$5(x+4)$`, [S`$5(x+20)$`, S`$5x(1+4)$`, S`$4(x+5)$`], "20 ÷ 5 = 4."),
  mc(S`Factorise $x^2+8x$.`, S`$x(x+8)$`, [S`$8x(x+1)$`, S`$x(x+8x)$`, S`$x^2(1+8)$`], "PGFC x."),
  mc(S`Factorise $3x^2-12x$.`, S`$3x(x-4)$`, [S`$3(x^2-12x)$`, S`$x(3x-4)$`, S`$3x(x-12)$`], "PGFC 3x."),
  mc(S`Factorise $-4x-8$ avec un PGFC négatif.`, S`$-4(x+2)$`, [S`$-4(x-2)$`, S`$4(x+2)$`, S`$-4(x-8)$`], "−8 ÷ −4 = 2."),
  mc(S`Factorise $10x^2+15x$.`, S`$5x(2x+3)$`, [S`$5(2x^2+3x)$`, S`$10x(x+15)$`, S`$5x(2x+15)$`], "PGFC 5x."),
  tf(S`$6x+6=6(x+1)$.`, true, "Un terme entier divisé par lui-même laisse 1."),
  tf(S`$2x(4x+6)$ est complètement factorisée.`, false, "4x + 6 a encore un facteur 2 : 4x(2x + 3)."),
  tf(S`$x(x-3)+4(x-3)=(x-3)(x+4)$.`, true, "Parenthèse commune."),
  fill(S`$12x^2+18x=6x(2x+\square)$. Le nombre manquant est ____.`, ["3"], "18x ÷ 6x."),
  fill(S`$-9x^2+3x=-3x(3x\ \square\ 1)$. Le signe manquant est ____.`, ["-", "−"], "3x ÷ (−3x) = −1."),
  num(S`$x^2-11x=x(x-11)$. Entre la valeur non nulle de $x$ qui la rend égale à zéro.`, 11, "x − 11 = 0."),
  mx(S`Factorise $7x^2+14x$ et écris le résultat.`, "7*x*(x+2)", "PGFC 7x."),
  mc("Le modèle d'aire montre 8x² + 12x. Quelle est la longueur du côté manquant?", S`$2x+3$`, [S`$4x+3$`, S`$2x+12$`, S`$x+3$`], "8x² ÷ 4x = 2x et 12x ÷ 4x = 3.", areaBox(["?", "?"], ["4x"], [["8x²", "12x"]])),
  mc(S`Factorise $x(x+5)+2(x+5)$.`, S`$(x+5)(x+2)$`, [S`$(x+5)(2x)$`, S`$x(x+7)$`, S`$(x+5)^2$`], "Mets (x + 5) en évidence."),
  num(S`Quel est le PGFC de $16$, $24$ et $40$?`, 8, "8 divise les trois."),
  mc(S`Factorise $20-5x$.`, S`$5(4-x)$`, [S`$5(4+x)$`, S`$5(x-4)$`, S`$20(1-x)$`], "PGFC 5."),
  mc("Le graphique montre y = x² − 6x. Quelle forme factorisée donne ses abscisses à l'origine?", S`$x(x-6)$`, [S`$x(x+6)$`, S`$6x(x-1)$`, S`$(x-6)^2$`], "Zéros 0 et 6.", planeDoc({ view: { xmin: -2, xmax: 8, ymin: -10, ymax: 8 }, curves: [{ f: (x) => x * x - 6 * x, color: "violet" }], points: [{ x: 0, y: 0, label: "(0, 0)", color: "amber" }, { x: 6, y: 0, label: "(6, 0)", color: "amber" }] })),
  mc(S`Factorise $9x+9$.`, S`$9(x+1)$`, [S`$9(x)$`, S`$9x$`, S`$x(9+9)$`], "9 ÷ 9 = 1."),
];

export const M = [
  mc(S`Factorise complètement $18x^2-27x$.`, S`$9x(2x-3)$`, [S`$3x(6x-9)$`, S`$9(2x^2-3x)$`, S`$9x(2x-27)$`], "PGFC 9x."),
  mc(S`Factorise complètement $-6x^2-24x$.`, S`$-6x(x+4)$`, [S`$-6x(x-4)$`, S`$6x(x+4)$`, S`$-6(x^2-4x)$`], "Divise les deux termes par −6x."),
  mc(S`Factorise complètement $4x^2-12x+20$.`, S`$4(x^2-3x+5)$`, [S`$4x(x-3+5)$`, S`$2(2x^2-6x+10)$`, S`$4(x^2-12x+20)$`], "PGFC 4."),
  mc(S`Factorise complètement $8x^3+12x^2$.`, S`$4x^2(2x+3)$`, [S`$4x(2x^2+3x)$`, S`$2x^2(4x+6)$`, S`$4x^2(2x+12)$`], "PGFC 4x²."),
  mc(S`Factorise $3x(x-2)-5(x-2)$.`, S`$(x-2)(3x-5)$`, [S`$(x-2)(3x+5)$`, S`$(3x-5)(x+2)$`, S`$-15x(x-2)$`], "Parenthèse commune."),
  mc(S`Factorise par groupement $x^2+5x+2x+10$.`, S`$(x+5)(x+2)$`, [S`$(x+5)(x+10)$`, S`$x(x+7)+10$`, S`$(x+2)(x+10)$`], "x(x + 5) + 2(x + 5)."),
  mc(S`Factorise par groupement $2x^2-8x+3x-12$.`, S`$(x-4)(2x+3)$`, [S`$(x+4)(2x-3)$`, S`$(x-4)(2x-3)$`, S`$2x(x-4)+3$`], "2x(x − 4) + 3(x − 4)."),
  mc(S`Factorise par groupement $3x^2-6x-x+2$.`, S`$(x-2)(3x-1)$`, [S`$(x-2)(3x+1)$`, S`$(x+2)(3x-1)$`, S`$3x(x-2)-x$`], "3x(x − 2) − 1(x − 2)."),
  num(S`$h(t)=-5t^2+40t$. Factorise et entre le temps non nul où $h=0$.`, 8, "−5t(t − 8)."),
  num(S`$A=2x^2+10x$ est l'aire d'un rectangle de largeur $2x$. Entre sa longueur lorsque $x=3$.`, 8, "A = 2x(x + 5) : longueur x + 5."),
  tf(S`$-x^2+7x=-x(x-7)$.`, true, "−x · x = −x², −x · (−7) = 7x."),
  tf(S`$5x^2-10x=5x(x-10)$.`, false, "10x ÷ 5x = 2: 5x(x − 2)."),
  ms(S`Choisis toutes les factorisations correctes de $12x^2+16x$.`, [S`$4x(3x+4)$`, S`$2x(6x+8)$`, S`$4(3x^2+4x)$`, S`$4x(3x+16)$`], [0, 1, 2], "Les trois sont égales, mais seule 4x(3x + 4) est complètement factorisée."),
  fill(S`$x(2x-1)-(2x-1)=(2x-1)(x\ \square\ 1)$. Le signe manquant est ____.`, ["-", "−"], "Le deuxième terme est −1·(2x − 1)."),
  mx(S`Factorise $-3x^2+21x$ avec un PGFC négatif et écris le résultat.`, "-3*x*(x-7)", "PGFC −3x."),
  num(S`Factorise $x^2-29x$ et sers-t'en pour l'évaluer en $x=129$.`, 12900, "129 · 100."),
  mc("L'aire du rectangle est 15x² − 10x et un côté mesure 5x. Quel est l'autre côté?", S`$3x-2$`, [S`$3x-10$`, S`$10x-2$`, S`$3x+2$`], "Divise par 5x.", areaBox(["?"], ["5x"], [["15x² − 10x"]])),
  mc("La figure montre la parabole y = −2x² + 8x. Quelle forme factorisée explique ses abscisses à l'origine?", S`$-2x(x-4)$`, [S`$-2x(x+4)$`, S`$2x(x-4)$`, S`$-2(x-8)$`], "Zéros 0 et 4.", planeDoc({ view: { xmin: -1, xmax: 5, ymin: -4, ymax: 10 }, curves: [{ f: (x) => -2 * x * x + 8 * x, color: "violet" }], points: [{ x: 0, y: 0, label: "(0, 0)", color: "amber" }, { x: 4, y: 0, label: "(4, 0)", color: "amber" }] })),
  num(S`Quel est le PGFC de $24x^2$, $36x$ et $60$?`, 12, "Le terme constant n'a pas de x."),
  tf(S`Le groupement fonctionne seulement lorsque les deux parenthèses sont identiques.`, true, "On peut alors mettre la parenthèse en évidence."),
];
