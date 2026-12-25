// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/h1_2.mjs — modifier i18n/, pas ce fichier.
// 1.2 Function Notation — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "1.2 La notation fonctionnelle";
export const Q = [
  num(S`$f(x)=ax^2+3$ et $f(2)=-5$. Entre $a$.`, -2, "4a + 3 = −5."),
  num(S`$f(x)=ax^2+bx$ avec $f(1)=5$ et $f(2)=14$. Entre $a$.`, 2, "a + b = 5, 4a + 2b = 14 ⇒ 2a + b = 7 ⇒ a = 2."),
  num(S`$f(x)=x^2-4x+c$ et $f(3)=2$. Trouve $f(-1)$.`, 10, "9 − 12 + c = 2 ⇒ c = 5; f(−1) = 1 + 4 + 5."),
  num(S`$f(x)=x^2+1$. Résous $f(x+1)=f(x)+9$.`, 4, "(x + 1)² + 1 = x² + 10 ⇒ 2x + 1 = 9."),
  num(S`$f(x)=3x-2$. Résous $f(x^2)=f(5x)-6$. Entre la plus grande racine.`, 3, "3x² − 2 = 15x − 8 ⇒ x² − 5x + 6 = 0 ⇒ x = 2, 3."),
  mx(S`$f(x)=x^2-x$. Simplifie $f(a+1)-f(a)$.`, "2*a", "(a + 1)² − (a + 1) − a² + a = 2a."),
  mx(S`$g(x)=2x^2+1$. Simplifie $g(a-1)$.`, "2*a^2-4*a+3", "2(a² − 2a + 1) + 1."),
  num(S`$h(t)=-5t^2+40t+5$. Entre le temps, pendant la DESCENTE, auquel la hauteur est de $80$ m.`, 5, "−5t² + 40t − 75 = 0 ⇒ t² − 8t + 15 = 0 ⇒ t = 3, 5."),
  num(S`$R(p)=-10p^2+600p$. Entre le prix le plus élevé pour lequel $R(p)=8000$.`, 40, "p² − 60p + 800 = 0 ⇒ (p − 20)(p − 40) = 0.", planeDoc({ view: { xmin: 0, xmax: 62, ymin: -500, ymax: 10000 }, curves: [{ f: (p) => -10 * p * p + 600 * p, a: 0, b: 60, color: "violet" }], lines: [{ m: 0, b: 8000, color: "green", dash: true }], step: { x: 10, y: 1000 }, xlabel: "p", ylabel: "R" })),
  num(S`Le graphique de $y=f(x)$ est illustré. Combien de solutions $f(x)=2$ a-t-elle?`, 2, "La droite y = 2 coupe la courbe deux fois.", planeDoc({ view: { xmin: -4, xmax: 4, ymin: -2, ymax: 6 }, curves: [{ f: (x) => -(x * x) + 4, color: "violet" }], lines: [{ m: 0, b: 2, color: "green", dash: true }] })),
  num(S`Le graphique de $y=f(x)$ est illustré. Trouve $f(f(1))$.`, 3, "f(1) = 0, puis f(0) = 3.", planeDoc({ view: { xmin: -3, xmax: 4, ymin: -2, ymax: 5 }, curves: [{ f: (x) => -3 * x + 3, color: "violet" }], points: [{ x: 1, y: 0, label: "(1, 0)", color: "amber" }, { x: 0, y: 3, label: "(0, 3)", color: "amber" }] })),
  mc(S`Pour $f(x)=x^2-9$, quelle valeur de $k$ fait que $f(x)=k$ a exactement une solution?`, S`$-9$`, [S`$0$`, S`$9$`, S`$-10$`], "Seulement à la valeur du sommet."),
  ms(S`$f(x)=-(x-1)^2+4$. Choisis tous les énoncés vrais.`, [S`$f(3)=0$`, S`$f(1)=4$`, S`$f(x)=5$ n'a aucune solution`, S`$f(-1)=f(3)$`, S`$f(0)=5$`], [0, 1, 2, 3], "f(0) = −1 + 4 = 3."),
  num(S`$f(x)=2x+1$ et $g(x)=x^2$. Trouve $g(f(2))$.`, 25, "f(2) = 5, g(5) = 25."),
  num(S`$f(x)=2x+1$ et $g(x)=x^2$. Trouve $f(g(2))$.`, 9, "g(2) = 4, f(4) = 9."),
  tf(S`Si $f(x)=x^2$, alors $f(a+b)=f(a)+f(b)$ pour tout $a,b$.`, false, "(a + b)² = a² + 2ab + b²."),
  num(S`$P(x)=-x^2+12x-20$ est le profit (en milliers de dollars) pour $x$ milliers d'articles. Entre la plus petite valeur de $x$ au seuil de rentabilité.`, 2, "x² − 12x + 20 = 0 ⇒ (x − 2)(x − 10)."),
  mc("Le graphique montre y = f(x) et y = g(x). Où a-t-on f(x) = g(x)?", "x = −1 et x = 2", ["x = 0 seulement", "x = 1 et x = 4", "jamais"], "Lis les coordonnées x des points d'intersection.", planeDoc({ view: { xmin: -3, xmax: 4, ymin: -2, ymax: 6 }, curves: [{ f: (x) => x * x, color: "violet" }], lines: [{ m: 1, b: 2, color: "blue" }], points: [{ x: -1, y: 1, label: "(−1, 1)", color: "amber" }, { x: 2, y: 4, label: "(2, 4)", color: "amber" }] })),
  num(S`$f(x)=x^2-6x+k$ est telle que $f(x)=0$ a exactement une solution. Entre $k$.`, 9, "(x − 3)² = 0."),
  mc("Une piscine se vide : son volume après t heures est V(t) = 5000 − 400t litres. Que t'indique V(t) = 0?", "le temps auquel la piscine est vide", ["le volume de départ", "le taux de vidange", "le volume après 0 heure"], "Résous 5000 − 400t = 0 : t = 12.5 h."),
];
