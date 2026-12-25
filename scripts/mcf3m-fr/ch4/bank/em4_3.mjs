// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/bank/em4_3.mjs — modifier i18n/, pas ce fichier.
// 4.3 The Quadratic Formula — 20 easy + 20 medium (roots computed by the formula)
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const P = (a, b, c) => `${a === 1 ? "" : a === -1 ? "-" : a}x^2${b === 0 ? "" : b < 0 ? (b === -1 ? "-" : b) + "x" : "+" + (b === 1 ? "" : b) + "x"}${c === 0 ? "" : c < 0 ? c : "+" + c}`;
const R = (a, b, c) => { const d = Math.sqrt(b * b - 4 * a * c); return [(-b + d) / (2 * a), (-b - d) / (2 * a)]; };
const r2 = (v) => Math.round(v * 100) / 100;
const big = (a, b, c) => num(S`Applique la formule quadratique à $${P(a, b, c)}=0$ et entre la plus grande racine (deux décimales).`, r2(Math.max(...R(a, b, c))), `D = ${b * b - 4 * a * c}.`, null, 0.011);
const small = (a, b, c) => num(S`Applique la formule quadratique à $${P(a, b, c)}=0$ et entre la plus petite racine (deux décimales).`, r2(Math.min(...R(a, b, c))), `D = ${b * b - 4 * a * c}.`, null, 0.011);
const D = (a, b, c) => num(S`Entre la valeur de $b^2-4ac$ pour $${P(a, b, c)}=0$.`, b * b - 4 * a * c, "Élève b au carré avec son signe.");

export const E = [
  D(1, 5, 6), D(1, -3, -4), D(2, 1, -3), D(3, -2, 1),
  big(1, -1, -6), small(1, 4, -5), big(1, 0, -7), small(2, 5, 1), big(1, -6, 4), small(1, 2, -2), big(2, -3, -1), small(1, 5, 3),
  mc(S`Dans $3x^2-7x+2=0$, combien valent $a$, $b$, $c$?`, S`$3,\ -7,\ 2$`, [S`$3,\ 7,\ 2$`, S`$-3,\ 7,\ -2$`, S`$3x^2,\ -7x,\ 2$`], "Lis les coefficients avec leurs signes."),
  mc(S`Réécris $2x^2=5x-1$ avant d'utiliser la formule.`, S`$2x^2-5x+1=0$`, [S`$2x^2+5x-1=0$`, S`$2x^2-5x-1=0$`, S`$x^2-5x+1=0$`], "Fais tout passer du même côté."),
  tf(S`La formule quadratique fonctionne pour toute équation du second degré.`, true, "Elle vient de la complétion du carré."),
  tf(S`Dans la formule, on divise seulement la racine carrée par $2a$.`, false, "On divise tout le numérateur par 2a."),
  fill(S`Pour $x^2-4x+1=0$, les racines sont $2\pm\sqrt{\square}$. Le nombre manquant est ____.`, ["3"], "(4 ± √12)/2 = 2 ± √3."),
  mc(S`Résous $x^2+2x+7=0$.`, "aucune racine réelle", [S`$x=-1\pm\sqrt6$`, S`$x=1\pm\sqrt6$`, S`$x=-7$`], "D = 4 − 28 < 0."),
  mc("Le graphique montre y = x² − 2x − 2. Quelle paire correspond à ses racines?", S`$1\pm\sqrt3$`, [S`$-1\pm\sqrt3$`, S`$1\pm\sqrt2$`, S`$2\pm\sqrt3$`], "(2 ± √12)/2.", planeDoc({ view: { xmin: -2, xmax: 4, ymin: -4, ymax: 6 }, curves: [{ f: (x) => x * x - 2 * x - 2, color: "violet" }], points: [{ x: 1 + Math.sqrt(3), y: 0, label: "(2.73, 0)", color: "amber" }, { x: 1 - Math.sqrt(3), y: 0, label: "(−0.73, 0)", color: "amber" }] })),
  mc("Le graphique montre y = 2x² + 4x − 1. Estime sa racine positive.", S`$0.22$`, [S`$2.22$`, S`$-2.22$`, S`$1$`], "(−4 + √24)/4 ≈ 0.22.", planeDoc({ view: { xmin: -3, xmax: 2, ymin: -4, ymax: 6 }, curves: [{ f: (x) => 2 * x * x + 4 * x - 1, color: "violet" }], points: [{ x: (-4 + Math.sqrt(24)) / 4, y: 0, label: "(0.22, 0)", color: "amber" }] })),
];

export const M = [
  big(3, -4, -2), small(3, -4, -2), big(5, 2, -1), small(4, 7, 2), big(2, 1, -4), small(0.5, 2, -3),
  big(-1, 3, 5), big(-2, 5, 4), small(6, 1, -1),
  mc("Le graphique montre y = 3x² − 6x + 1. Quels sont ses zéros (deux décimales)?", S`$1.82$ et $0.18$`, [S`$1.5$ et $0.5$`, S`$2$ et $0$`, S`$-1.82$ et $-0.18$`], "(6 ± √24)/6.", planeDoc({ view: { xmin: -1, xmax: 3, ymin: -3, ymax: 6 }, curves: [{ f: (x) => 3 * x * x - 6 * x + 1, color: "violet" }], step: { x: 0.5, y: 1 } })),
  num(S`Résous $x(x+3)=5$ avec la formule; entre la racine positive (deux décimales).`, r2((-3 + Math.sqrt(29)) / 2), "x² + 3x − 5 = 0, D = 29.", null, 0.011),
  num(S`Résous $2x^2=7x-2$; entre la plus grande racine (deux décimales).`, r2((7 + Math.sqrt(33)) / 4), "2x² − 7x + 2 = 0, D = 33.", null, 0.011),
  num(S`$h(t)=-5t^2+10t+8$. Entre le temps d'arrivée au sol (deux décimales).`, r2((10 + Math.sqrt(260)) / 10), "D = 100 + 160.", null, 0.011),
  num(S`$h(t)=-4.9t^2+20t+1$. Entre le temps d'arrivée au sol (deux décimales).`, r2((20 + Math.sqrt(400 + 19.6)) / 9.8), "D = 400 + 19.6.", null, 0.011),
  ms(S`Choisis toutes les équations dont les racines sont irrationnelles.`, [S`$x^2-5=0$`, S`$x^2-5x+6=0$`, S`$x^2+x-1=0$`, S`$4x^2-9=0$`], [0, 2], "D n'est pas un carré parfait."),
  tf(S`Les racines de $x^2-6x+7=0$ sont $3\pm\sqrt2$.`, true, "(6 ± √8)/2."),
  mc(S`Quelle est la forme exacte simplifiée des racines de $x^2+4x-8=0$?`, S`$-2\pm2\sqrt3$`, [S`$-2\pm\sqrt{12}$ seulement`, S`$2\pm2\sqrt3$`, S`$-4\pm2\sqrt3$`], "(−4 ± √48)/2 = −2 ± 2√3."),
  mc("Le graphique montre une fusée h(t) = −4.9t² + 30t. Quand retombe-t-elle au sol?", S`$t\approx6.12$ s`, [S`$t\approx3.06$ s`, S`$t=30$ s`, S`$t\approx4.9$ s`], "t(30 − 4.9t) = 0.", planeDoc({ view: { xmin: -0.3, xmax: 7, ymin: -2, ymax: 50 }, curves: [{ f: (t) => -4.9 * t * t + 30 * t, a: 0, b: 6.12, color: "violet" }], step: { x: 1, y: 5 }, xlabel: "t", ylabel: "h" })),
  mc(S`Quelle méthode est la meilleure pour $x^2-9x+20=0$?`, "la factorisation", ["la formule quadratique seulement", "le graphique seulement", "aucune ne fonctionne"], "(x − 4)(x − 5) : la factorisation est la plus rapide."),
  fill(S`$x=\frac{-b\pm\sqrt{b^2-4ac}}{\square}$. Le dénominateur est ____.`, ["2a"], "Le double de a."),
];
