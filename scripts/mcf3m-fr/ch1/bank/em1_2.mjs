// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/em1_2.mjs — modifier i18n/, pas ce fichier.
// 1.2 Function Notation — 20 easy + 20 medium questions (answers computed from the rules)
import { mc, ms, num, tf, fill, mx } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const f1 = (x) => 3 * x - 5, g1 = (x) => x * x + 2 * x, h1 = (x) => -2 * x * x + 7;

export const E = [
  num(S`$f(x)=3x-5$. Trouve $f(4)$.`, f1(4), "3(4) − 5."),
  num(S`$f(x)=3x-5$. Trouve $f(-2)$.`, f1(-2), "3(−2) − 5."),
  num(S`$f(x)=3x-5$. Trouve $f(0)$.`, f1(0), "L'ordonnée à l'origine."),
  num(S`$g(x)=x^2+2x$. Trouve $g(3)$.`, g1(3), "9 + 6."),
  num(S`$g(x)=x^2+2x$. Trouve $g(-4)$.`, g1(-4), "(−4)² + 2(−4) = 16 − 8."),
  num(S`$h(x)=-2x^2+7$. Trouve $h(1)$.`, h1(1), "−2 + 7."),
  num(S`$h(x)=-2x^2+7$. Trouve $h(-3)$.`, h1(-3), "−2(9) + 7."),
  mc(S`Que signifie $f(5)=12$?`, "Lorsque l'entrée est 5, la sortie est 12", ["f fois 5 est égal à 12", "Lorsque l'entrée est 12, la sortie est 5", "La pente est 12/5"], "f(entrée) = sortie."),
  mc(S`Si $f(2)=-3$, quel point est sur le graphique de $f$?`, S`$(2,\,-3)$`, [S`$(-3,\,2)$`, S`$(2,\,3)$`, S`$(-2,\,-3)$`], "(entrée, sortie)."),
  tf(S`Pour $f(x)=x^2$, $f(-3)=-9$.`, false, "(−3)² = 9."),
  tf(S`$f(x)$ signifie $f$ multiplié par $x$.`, false, "f(x) est la sortie de f en x."),
  num(S`$p(x)=10-x$. Trouve $p(10)$.`, 0, "10 − 10."),
  num(S`$f(x)=\tfrac12x+4$. Trouve $f(6)$.`, 7, "3 + 4."),
  num(S`$f(x)=4x+1$. Résous $f(x)=21$.`, 5, "4x = 20."),
  num(S`$f(x)=-x+8$. Résous $f(x)=3$.`, 5, "−x = −5."),
  mc("Le graphique de y = f(x) est illustré. Que vaut f(2)?", "3", ["2", "0", "−1"], "Monte à partir de x = 2 jusqu'au graphique.", planeDoc({ view: { xmin: -2, xmax: 5, ymin: -2, ymax: 6 }, curves: [{ f: (x) => -(x * x) + 4 * x - 1, color: "violet" }], points: [{ x: 2, y: 3, label: "(2, 3)", color: "amber" }] })),
  mc("Le graphique de y = g(x) est une droite qui passe par les points illustrés. Que vaut g(0)?", "−2", ["0", "1", "2"], "L'ordonnée à l'origine.", planeDoc({ view: { xmin: -3, xmax: 4, ymin: -4, ymax: 5 }, lines: [{ m: 1.5, b: -2, color: "violet" }], points: [{ x: 0, y: -2, label: "(0, −2)" }, { x: 2, y: 1, label: "(2, 1)" }] })),
  fill(S`$C(n)$ est le coût de $n$ billets. $C(4)=60$ signifie que 4 billets coûtent ____ dollars.`, ["60"], "Sortie = coût."),
  num(S`$f(x)=x^2-1$. Trouve $f(1)+f(2)$.`, 0 + 3, "0 + 3."),
  num(S`$A(r)=3r^2$. Trouve $A(10)$.`, 300, "3(100)."),
];

const f2 = (x) => 2 * x * x - 3 * x + 4;
export const M = [
  num(S`$f(x)=2x^2-3x+4$. Trouve $f(-1)$.`, f2(-1), "2 + 3 + 4."),
  num(S`$f(x)=2x^2-3x+4$. Trouve $f(\tfrac12)$.`, f2(0.5), "0.5 − 1.5 + 4.", null, 1e-9),
  mx(S`$f(x)=x^2-3x$. Simplifie $f(a+2)$ (utilise $a$).`, "a^2+a-2", "(a + 2)² − 3(a + 2) = a² + 4a + 4 − 3a − 6."),
  mx(S`$g(x)=5-2x$. Simplifie $g(3a)$.`, "5-6*a", "Remplace x par 3a."),
  mc(S`Pour $f(x)=x^2$, laquelle est égale à $f(3)+2$?`, "11", ["25", "36", "18"], "9 + 2."),
  mc(S`Pour $f(x)=x^2$, laquelle est égale à $f(3+2)$?`, "25", ["11", "13", "10"], "f(5) = 25."),
  mc(S`Pour $f(x)=x^2+1$, laquelle est $2f(3)$?`, "20", ["37", "19", "10"], "2(10)."),
  num(S`$f(x)=x^2-6$. Entre la solution positive de $f(x)=30$.`, 6, "x² = 36."),
  num(S`$f(x)=x^2+4$. Combien de solutions réelles $f(x)=1$ a-t-elle?`, 0, "x² = −3 n'en a aucune."),
  num(S`$f(x)=-3x+12$ et $f(a)=0$. Entre $a$.`, 4, "−3a + 12 = 0."),
  num(S`$H(t)=-5t^2+20t$ m. Trouve $H(1)$.`, 15, "−5 + 20."),
  num(S`$H(t)=-5t^2+20t$ m. Entre le temps (autre que $t=0$) auquel $H(t)=0$.`, 4, "−5t(t − 4) = 0."),
  mc("Le graphique de y = f(x) est illustré. Quelles valeurs de x donnent f(x) = 3?", "x = 0 et x = 4", ["x = 3 seulement", "x = 1 et x = 3", "x = −1 et x = 5"], "Lis horizontalement à partir de y = 3.", planeDoc({ view: { xmin: -2, xmax: 6, ymin: -3, ymax: 6 }, curves: [{ f: (x) => (x - 2) ** 2 - 1, color: "violet" }], lines: [{ m: 0, b: 3, color: "green", dash: true }], points: [{ x: 0, y: 3, label: "(0, 3)", color: "green" }, { x: 4, y: 3, label: "(4, 3)", color: "green" }] })),
  mc("Le graphique de y = g(x) est illustré. Quelle est la valeur de g(−1)?", "4", ["−1", "0", "2"], "Monte à partir de x = −1.", planeDoc({ view: { xmin: -4, xmax: 3, ymin: -2, ymax: 6 }, curves: [{ f: (x) => -(x * x) - 2 * x + 3, color: "violet" }], points: [{ x: -1, y: 4, label: "(−1, 4)", color: "amber" }] })),
  num(S`$C(n)=0.8n+15$ dollars. Pour combien d'articles a-t-on $C(n)=47$?`, 40, "0.8n = 32."),
  tf(S`Pour $f(x)=3x$, $f(2x)=2f(x)$.`, true, "f(2x) = 6x = 2(3x)."),
  tf(S`Pour $f(x)=x^2$, $f(2x)=2f(x)$.`, false, "f(2x) = 4x², mais 2f(x) = 2x²."),
  num(S`$f(x)=x^2-2x$, $g(x)=x+4$. Entre la solution positive de $f(x)=g(x)$.`, 4, "x² − 3x − 4 = 0 ⇒ (x − 4)(x + 1) = 0."),
  num(S`$P(x)=-x^2+10x-16$ (milliers de dollars). Trouve $P(5)$.`, 9, "−25 + 50 − 16."),
  fill(S`$f(x)=2x+b$ et $f(3)=1$. Alors $b=$ ____.`, ["-5", "−5"], "6 + b = 1."),
];
