// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/bank/em4_4.mjs — modifier i18n/, pas ce fichier.
// 4.4 The Discriminant and the Number of Roots — 20 easy + 20 medium (D computed)
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const P = (a, b, c) => `${a === 1 ? "" : a === -1 ? "-" : a}x^2${b === 0 ? "" : b < 0 ? (b === -1 ? "-" : b) + "x" : "+" + (b === 1 ? "" : b) + "x"}${c === 0 ? "" : c < 0 ? c : "+" + c}`;
const D = (a, b, c) => b * b - 4 * a * c;
const nr = (a, b, c) => num(S`Combien de racines réelles $${P(a, b, c)}=0$ a-t-elle?`, D(a, b, c) > 0 ? 2 : D(a, b, c) === 0 ? 1 : 0, `D = ${D(a, b, c)}.`);
const dq = (a, b, c) => num(S`Entre le discriminant de $${P(a, b, c)}=0$.`, D(a, b, c), "b² − 4ac.");

export const E = [
  dq(1, 4, 3), dq(1, -6, 9), dq(2, 3, 5), dq(1, 0, -16), dq(3, -1, -2),
  nr(1, 2, -8), nr(1, 8, 16), nr(1, 1, 1), nr(2, -4, 2), nr(-1, 3, 4), nr(5, 0, 2),
  mc(S`Si $D>0$, le graphique de $y=ax^2+bx+c$ …`, "coupe l'axe des x deux fois", ["touche l'axe des x une seule fois", "manque l'axe des x", "est une droite"], "Deux racines."),
  mc(S`Si $D=0$, l'équation a …`, "une racine réelle", ["deux racines réelles", "aucune racine réelle", "une infinité de racines"], "Une racine double."),
  tf(S`Si $D<0$, la parabole ne coupe pas l'axe des $x$.`, true, "Aucune racine réelle."),
  tf(S`$D=b^2+4ac$.`, false, "D = b² − 4ac."),
  fill(S`Pour $x^2-10x+25=0$, $D=$ ____.`, ["0"], "100 − 100."),
  mc("La figure montre le graphique de y = ax² + bx + c. Que peux-tu dire de D?", S`$D<0$`, [S`$D>0$`, S`$D=0$`, "on ne peut pas le savoir"], "Il manque l'axe des x.", planeDoc({ view: { xmin: -3, xmax: 3, ymin: -1, ymax: 8 }, curves: [{ f: (x) => x * x + 2, color: "violet" }] })),
  mc("Cette parabole touche l'axe des x en (2, 0). Quelle est la valeur de son discriminant?", S`$D=0$`, [S`$D>0$`, S`$D<0$`, "on ne peut pas le savoir"], "Elle touche l'axe des x une seule fois.", planeDoc({ view: { xmin: -1, xmax: 5, ymin: -1, ymax: 6 }, curves: [{ f: (x) => (x - 2) ** 2, color: "violet" }], points: [{ x: 2, y: 0, label: "(2, 0)", color: "amber" }] })),
  num(S`Pour quel $c$ l'équation $x^2+6x+c=0$ a-t-elle exactement une racine?`, 9, "36 − 4c = 0."),
  dq(1, 7, 10),
];

export const M = [
  dq(-2, 5, 3), dq(4, -12, 9), dq(0.5, 2, 3),
  nr(3, -7, 5), nr(-2, 3, 6), nr(4, 20, 25), nr(0.25, -1, 1),
  num(S`Entre la valeur positive de $k$ pour laquelle $x^2+kx+9=0$ a une seule racine.`, 6, "k² − 36 = 0."),
  num(S`Entre le plus grand entier $k$ pour lequel $x^2-4x+k=0$ a deux racines réelles.`, 3, "16 − 4k > 0 ⇒ k < 4."),
  num(S`Entre le plus petit entier $k$ pour lequel $x^2+2x+k=0$ n'a aucune racine réelle.`, 2, "4 − 4k < 0 ⇒ k > 1."),
  num(S`Pour quel $a$ l'équation $ax^2+8x+4=0$ a-t-elle une seule racine?`, 4, "64 − 16a = 0."),
  mc(S`Est-ce que $6x^2+x-2$ se factorise sur les entiers?`, "yes", ["no", "seulement avec des décimales", "on ne peut pas le savoir"], "D = 1 + 48 = 49 = 7²."),
  mc(S`Est-ce que $2x^2+3x-4$ se factorise sur les entiers?`, "no", ["yes", "seulement si x > 0", "on ne peut pas le savoir"], "D = 9 + 32 = 41, pas un carré parfait."),
  ms(S`Choisis toutes les équations qui ont deux racines réelles.`, [S`$x^2-3=0$`, S`$x^2+3=0$`, S`$-x^2+x+1=0$`, S`$x^2-2x+1=0$`, S`$2x^2-x-5=0$`], [0, 2, 4], "D > 0."),
  tf(S`Si $a>0$ et $c<0$, alors $ax^2+bx+c=0$ a deux racines réelles.`, true, "−4ac > 0, donc D > b² ≥ 0."),
  mc("En combien de points la droite y = 2x coupe-t-elle la parabole y = x² + 1?", "une", ["deux", "aucun", "trois"], "x² − 2x + 1 = 0: D = 0.", planeDoc({ view: { xmin: -2, xmax: 4, ymin: -2, ymax: 8 }, curves: [{ f: (x) => x * x + 1, color: "violet" }], lines: [{ m: 2, b: 0, color: "blue" }], points: [{ x: 1, y: 2, label: "(1, 2)", color: "amber" }] })),
  mc("La figure montre la parabole y = x² − 4x + k pour k = 3, 4 et 5. Quelle valeur ne donne aucune racine réelle?", "k = 5", ["k = 3", "k = 4", "tous"], "D = 16 − 4k < 0 ⇒ k > 4.", planeDoc({ view: { xmin: -1, xmax: 5, ymin: -2, ymax: 6 }, curves: [{ f: (x) => x * x - 4 * x + 3, color: "violet" }, { f: (x) => x * x - 4 * x + 4, color: "blue" }, { f: (x) => x * x - 4 * x + 5, color: "red" }] })),
  num(S`$h(t)=-5t^2+20t+1$. Entre le discriminant de $h(t)=25$.`, -80, "−5t² + 20t − 24 = 0: 400 − 480."),
  fill(S`$h(t)=k$ n'a aucune solution réelle lorsque $D$ est plus ____ que $0$.`, ["petit", "less", "inférieur", "smaller"], "D < 0."),
  nr(1, -5, 7),
];
