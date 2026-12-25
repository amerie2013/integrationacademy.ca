// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/bank/em3_2.mjs — modifier i18n/, pas ce fichier.
// 3.2 Solving Quadratic Equations by Graphing — 20 easy + 20 medium
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const g = (f, view, pts = [], lines = [], step) => planeDoc({ view, curves: [{ f, color: "violet" }], points: pts, lines, ...(step ? { step } : {}) });
const z = (x) => ({ x, y: 0, label: `(${String(x).replace("-", "−")}, 0)`, color: "amber" });

export const E = [
  mc("La figure montre le graphique de y = x² − 4x − 5. Quelles sont les racines de x² − 4x − 5 = 0?", S`$-1$ et $5$`, [S`$1$ et $-5$`, S`$-5$`, S`$0$ et $4$`], "Lis les abscisses à l'origine.", g((x) => x * x - 4 * x - 5, { xmin: -3, xmax: 7, ymin: -10, ymax: 8 }, [z(-1), z(5)])),
  mc("La figure montre le graphique de y = x² + 6x + 9. Combien de racines réelles x² + 6x + 9 = 0 a-t-elle?", "une", ["deux", "aucun", "trois"], "Il touche l'axe une seule fois.", g((x) => (x + 3) ** 2, { xmin: -7, xmax: 1, ymin: -1, ymax: 9 }, [z(-3)])),
  mc("La figure montre le graphique de y = x² + 2. Combien de racines réelles x² + 2 = 0 a-t-elle?", "aucun", ["une", "deux", "une infinité"], "Le graphique est au-dessus de l'axe.", g((x) => x * x + 2, { xmin: -3, xmax: 3, ymin: -1, ymax: 10 })),
  tf("Les racines de ax² + bx + c = 0 sont les abscisses à l'origine de y = ax² + bx + c.", true, "Dans les deux cas, y = 0."),
  tf("Une équation du second degré peut avoir trois racines réelles.", false, "Au plus deux."),
  tf("Si une parabole touche l'axe des x à son sommet, l'équation a une seule racine réelle.", true, "Une racine double."),
  num(S`Le graphique de $y=x^2-9$ coupe l'axe des $x$ en $\pm a$. Entre $a$.`, 3, "x² = 9."),
  num(S`Entre la racine positive de $x^2-x-12=0$ (vérifie : le graphique coupe l'axe à cet endroit).`, 4, "(x − 4)(x + 3)."),
  num(S`Combien de racines réelles $x^2-8x+16=0$ a-t-elle?`, 1, "(x − 4)²."),
  num(S`Combien de racines réelles $-x^2-1=0$ a-t-elle?`, 0, "−x² − 1 < 0, toujours."),
  num(S`Combien de racines réelles $x^2-5x=0$ a-t-elle?`, 2, "x(x − 5)."),
  mc(S`Pour résoudre $x^2=3x+10$ en traçant une seule fonction, laquelle faut-il tracer?`, S`$y=x^2-3x-10$`, [S`$y=x^2+3x+10$`, S`$y=x^2$`, S`$y=3x+10$`], "Mets un membre à zéro."),
  mc(S`Pour résoudre $x^2=3x+10$ avec deux graphiques, les racines sont les …`, "coordonnées x des points d'intersection", ["coordonnées y des points d'intersection", "ordonnées à l'origine", "sommets"], "Là où les deux membres sont égaux."),
  fill("Une solution d'une équation s'appelle une ____.", ["racine", "root", "une racine", "a root"], "Racine."),
  mc("La figure montre la parabole y = −x² + 2x + 8. Quelles sont les racines de −x² + 2x + 8 = 0?", S`$-2$ et $4$`, [S`$2$ et $-4$`, S`$8$`, S`$1$ et $9$`], "Lis les abscisses à l'origine.", g((x) => -x * x + 2 * x + 8, { xmin: -4, xmax: 6, ymin: -6, ymax: 10 }, [z(-2), z(4)])),
  num(S`Entre la racine négative de $x^2+3x-10=0$.`, -5, "(x + 5)(x − 2)."),
  mc(S`Quelle équation n'a aucune racine réelle?`, S`$x^2+4=0$`, [S`$x^2-4=0$`, S`$x^2-4x=0$`, S`$x^2-4x+4=0$`], "x² ≥ 0, donc x² + 4 > 0."),
  mc(S`Quelle équation a exactement une racine réelle?`, S`$x^2-10x+25=0$`, [S`$x^2-25=0$`, S`$x^2+25=0$`, S`$x^2-10x=0$`], "(x − 5)²."),
  tf(S`$x=3$ est une racine de $x^2-2x-3=0$.`, true, "9 − 6 − 3 = 0."),
  tf(S`$x=-1$ est une racine de $x^2+2x+3=0$.`, false, "1 − 2 + 3 = 2."),
];

export const M = [
  mc("La figure montre les graphiques de y = x² et y = x + 6. Quelles sont les solutions de x² = x + 6?", S`$-2$ et $3$`, [S`$4$ et $9$`, S`$2$ et $-3$`, S`$0$ et $6$`], "Les coordonnées x des points d'intersection.", planeDoc({ view: { xmin: -4, xmax: 5, ymin: -2, ymax: 12 }, curves: [{ f: (x) => x * x, color: "violet" }], lines: [{ m: 1, b: 6, color: "blue" }], points: [{ x: -2, y: 4, label: "(−2, 4)", color: "amber" }, { x: 3, y: 9, label: "(3, 9)", color: "amber" }] })),
  mc("La figure montre le graphique de y = f(x) et la droite y = 5. Combien de solutions f(x) = 5 a-t-elle?", "deux", ["une", "aucun", "trois"], "La droite coupe la parabole deux fois.", planeDoc({ view: { xmin: -4, xmax: 4, ymin: -2, ymax: 8 }, curves: [{ f: (x) => x * x + 1, color: "violet" }], lines: [{ m: 0, b: 5, color: "green", dash: true }] })),
  num(S`Estime la racine positive de $x^2-10=0$ à une décimale près.`, 3.2, "√10 ≈ 3.16.", null, 0.06),
  num(S`Estime la racine positive de $x^2-2x-5=0$ à une décimale près.`, 3.4, "1 + √6 ≈ 3.45.", null, 0.06),
  num(S`Pour $y=x^2-6x+k$, quelle valeur de $k$ donne exactement une racine?`, 9, "(x − 3)²."),
  num(S`$h(t)=-5t^2+20t+60$. Entre le temps (s) auquel l'objet touche le sol.`, 6, "t² − 4t − 12 = 0."),
  num(S`$h(t)=-5t^2+30t$. Entre le temps le plus tardif où $h=40$.`, 4, "t² − 6t + 8 = 0."),
  num(S`Pendant combien de secondes $h(t)=-5t^2+30t$ dépasse-t-elle $40$ m?`, 2, "Entre 2 et 4."),
  ms(S`Choisis toutes les équations qui ont deux racines réelles.`, [S`$x^2-1=0$`, S`$x^2+1=0$`, S`$(x-2)^2=0$`, S`$x^2-3x=0$`, S`$-(x-1)^2+4=0$`], [0, 3, 4], "Deux points d'intersection."),
  tf(S`$-2(x+3)^2+8=0$ a deux racines réelles.`, true, "Ouverte vers le bas à partir de (−3, 8)."),
  tf(S`$3(x-1)^2+2=0$ a deux racines réelles.`, false, "Minimum 2 > 0."),
  mc(S`Le sommet de $y=ax^2+bx+c$ est $(2,\,-3)$ et $a>0$. Combien de racines réelles $ax^2+bx+c=0$ a-t-elle?`, "deux", ["une", "aucun", "on ne peut pas le savoir"], "Ouverte vers le haut à partir d'un point sous l'axe."),
  mc(S`Le sommet de $y=ax^2+bx+c$ est $(2,\,-3)$ et $a<0$. Combien y a-t-il de racines réelles?`, "aucun", ["une", "deux", "on ne peut pas le savoir"], "Ouverte vers le bas à partir d'un point sous l'axe."),
  fill(S`Si $y=f(x)$ coupe $y=k$ en $x=-1$ et $x=5$, les solutions de $f(x)=k$ sont $-1$ et ____.`, ["5"], "Lis les coordonnées x."),
  mc("La figure montre le graphique de y = −x² + 6x − 5 et la droite y = 3. Résous −x² + 6x − 5 = 3.", S`$x=2$ ou $x=4$`, [S`$x=1$ ou $x=5$`, S`$x=3$`, "aucune solution"], "x² − 6x + 8 = 0.", planeDoc({ view: { xmin: -1, xmax: 7, ymin: -6, ymax: 6 }, curves: [{ f: (x) => -x * x + 6 * x - 5, color: "violet" }], lines: [{ m: 0, b: 3, color: "green", dash: true }], points: [{ x: 2, y: 3, label: "(2, 3)", color: "amber" }, { x: 4, y: 3, label: "(4, 3)", color: "amber" }] })),
  num(S`Le graphique de $y=x^2-4x+1$ a pour sommet $(2,\,-3)$. Une racine est environ $0.27$. Utilise la symétrie pour estimer l'autre (deux décimales).`, 3.73, "2 + (2 − 0.27).", null, 0.02),
  num(S`Pour quel entier $k$ la courbe $y=x^2+kx-6$ coupe-t-elle l'axe des $x$ en $(3,\,0)$?`, -1, "9 + 3k − 6 = 0."),
  mc(S`Pourquoi une solution graphique est-elle souvent seulement approximative?`, "les points d'intersection peuvent se trouver entre les lignes du quadrillage", ["les graphiques sont toujours faux", "les paraboles n'ont pas de zéros exacts", "l'axe des y n'est pas gradué"], "Les valeurs exactes exigent l'algèbre."),
  num(S`Les graphiques de $y=x^2$ et $y=2x+3$ se coupent en deux points. Entre la coordonnée $x$ positive.`, 3, "x² − 2x − 3 = 0."),
  num(S`$y=-(x-1)^2+9$. Entre la racine positive de $-(x-1)^2+9=0$.`, 4, "x − 1 = ±3."),
];
