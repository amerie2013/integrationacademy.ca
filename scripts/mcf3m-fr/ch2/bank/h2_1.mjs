// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/bank/h2_1.mjs — modifier i18n/, pas ce fichier.
// 2.1 Expanding and Simplifying Quadratic Expressions — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { areaBox, planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "2.1 Développer et simplifier des expressions du second degré";
export const Q = [
  mx(S`Développe et simplifie $2(3x-1)^2-(x+4)(x-4)$.`, "17*x^2-12*x+18", "18x² − 12x + 2 − x² + 16."),
  mx(S`Développe et simplifie $(x-5)^2-(x+5)^2$.`, "-20*x", "−10x − 10x."),
  mx(S`Développe et simplifie $-3(x+2)(x-1)+(2x-1)^2$.`, "x^2-7*x+7", "−3x² − 3x + 6 + 4x² − 4x + 1."),
  mx(S`Développe et simplifie $(x+1)(x+2)+(x+3)(x+4)$.`, "2*x^2+10*x+14", "x² + 3x + 2 + x² + 7x + 12."),
  num(S`$(ax+3)(2x-5)=6x^2+bx-15$. Entre $b$.`, -9, "a = 3; b = −15 + 6."),
  num(S`$(ax-2)^2=9x^2+bx+4$ avec $a>0$. Entre $b$.`, -12, "a = 3; −2(3)(2)."),
  num(S`Pour quel $k$ l'expression $(x+k)(x-6)$ n'a-t-elle aucun terme en $x$?`, 6, "k − 6 = 0."),
  num(S`Pour quel $k$ l'expression $(2x+k)(x+3)$ a-t-elle $-12$ comme terme constant?`, -4, "3k = −12."),
  num(S`$(x+4)^2-(x-4)^2=bx$. Entre $b$.`, 16, "8x + 8x."),
  num(S`Utilise $(x+4)^2-(x-4)^2=16x$ pour calculer $104^2-96^2$.`, 1600, "x = 100."),
  num(S`Utilise une différence de carrés pour calculer $63\times57$.`, 3591, "60² − 3² = 3600 − 9."),
  mx(S`Une piscine de $20$ m sur $12$ m est entourée d'une terrasse de largeur $x$ m. Écris l'aire de la terrasse sous forme générale.`, "4*x^2+64*x", "(20 + 2x)(12 + 2x) − 240.", areaBox(["20", "+2x"], ["12", "+2x"], [["240", "24x"], ["40x", "4x²"]])),
  num(S`La terrasse autour d'une piscine de $20$ m sur $12$ m a une aire de $4x^2+64x$. Entre l'aire de la terrasse lorsque $x=1.5$ (m²).`, 105, "4(2.25) + 96."),
  mx(S`À $(20+x)$ dollars le billet, on vend $(300-10x)$ billets. Écris le revenu sous forme générale.`, "-10*x^2+100*x+6000", "6000 − 200x + 300x − 10x²."),
  mc("Le modèle d'aire est rempli en partie. Quel produit de binômes montre-t-il?", S`$(2x-3)(x+5)$`, [S`$(2x+5)(x-3)$`, S`$(2x-3)(x-5)$`, S`$(x-3)(2x+5)$`], "Colonnes 2x et −3, rangées x et +5.", areaBox(["2x", "−3"], ["x", "+5"], [["2x²", "−3x"], ["10x", "−15"]])),
  ms(S`Choisis toutes les identités VRAIES.`, [S`$(a+b)^2=a^2+2ab+b^2$`, S`$(a-b)^2=a^2-b^2$`, S`$(a+b)(a-b)=a^2-b^2$`, S`$(a-b)^2=(b-a)^2$`], [0, 2, 3], "(a − b)² a un terme du milieu; (b − a)² est le même carré."),
  tf(S`$(x+3)^2$ et $x^2+6x+9$ ont le même graphique.`, true, "Ce sont des expressions équivalentes.", planeDoc({ view: { xmin: -7, xmax: 2, ymin: -1, ymax: 10 }, curves: [{ f: (x) => (x + 3) ** 2, color: "violet" }], points: [{ x: -3, y: 0, label: "(−3, 0)", color: "amber" }] })),
  mc("Le graphique montre y = (x − 2)(x + 4). Quelle forme générale lui correspond?", S`$y=x^2+2x-8$`, [S`$y=x^2-2x-8$`, S`$y=x^2+2x+8$`, S`$y=x^2-8$`], "−2 · 4 = −8; −2 + 4 = 2. L'ordonnée à l'origine du graphique est −8.", planeDoc({ view: { xmin: -6, xmax: 4, ymin: -10, ymax: 8 }, curves: [{ f: (x) => (x - 2) * (x + 4), color: "violet" }], points: [{ x: 0, y: -8, label: "(0, −8)", color: "amber" }, { x: 2, y: 0, label: "(2, 0)" }, { x: -4, y: 0, label: "(−4, 0)" }] })),
  num(S`Dans un rectangle de $(x+6)$ sur $(x+2)$, on enlève un carré de côté $x$. Entre l'aire restante lorsque $x=5$.`, 52, "x² + 8x + 12 − x² = 8x + 12.", areaBox(["x", "+2"], ["x", "+6"], [["x² (enlevé)", "2x"], ["6x", "12"]])),
  mx(S`Simplifie $(x+1)^2+(x+2)^2+(x+3)^2$.`, "3*x^2+12*x+14", "3x² + (2 + 4 + 6)x + (1 + 4 + 9)."),
];
