// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/h1_5.mjs — modifier i18n/, pas ce fichier.
// 1.5 Transformations of Quadratic Functions — 20 hard questions
import { mc, ms, num, tf, mx } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const P0 = { f: (x) => x * x, color: "gray" };

export const TOPIC = "1.5 Transformations des fonctions du second degré";
export const Q = [
  num(S`$y=(x-h)^2$ passe par $(2,\,25)$ et $(12,\,25)$. Entre $h$.`, 7, "Axe à mi-chemin : (2 + 12)/2."),
  num(S`$y=a(x-3)^2$ passe par $(5,\,-12)$. Entre $a$.`, -3, "4a = −12."),
  num(S`$y=ax^2$ passe par $(-6,\,9)$. Entre $a$ sous forme décimale.`, 0.25, "36a = 9.", null, 1e-9),
  num(S`$y=x^2+k$ et $y=-x^2+7$ se coupent lorsque $x=\pm1$. Entre $k$.`, 5, "1 + k = −1 + 7."),
  num(S`$y=x^2+k$ touche $y=2x$ en exactement un point. Entre $k$.`, 1, "x² − 2x + k = 0 a une seule racine lorsque k = 1 : (x − 1)² = 0."),
  mc(S`L'image de $(3,\,9)$ par une transformation de $y=x^2$ est $(3,\,-27)$, et le sommet ne bouge pas. Quelle est l'équation?`, S`$y=-3x^2$`, [S`$y=x^2-36$`, S`$y=-x^2-18$`, S`$y=(x-3)^2-27$`], "a · 9 = −27; un sommet fixe signifie que seul a change."),
  mc(S`L'image de $(3,\,9)$ par une translation de $y=x^2$ est $(3,\,-27)$. Quelle est l'équation?`, S`$y=x^2-36$`, [S`$y=-3x^2$`, S`$y=(x-36)^2$`, S`$y=x^2-27$`], "Translation de 36 vers le bas."),
  ms(S`Choisis toutes les transformations qui NE déplacent PAS le sommet de $y=x^2$.`, ["un étirement vertical", "une réflexion par rapport à l'axe des x", "une translation de 2 vers le haut", "une compression verticale", "une translation de 1 vers la droite"], [0, 1, 3], "a multiplie seulement y; (0, 0) reste en place."),
  tf(S`Pour $y=x^2$, un étirement vertical de facteur $9$ donne le même graphique qu'une compression horizontale de facteur $\frac13$.`, true, "9x² = (3x)²."),
  num(S`La parabole $y=(x-h)^2$ coupe l'axe des $y$ en $36$, et $h<0$. Entre $h$.`, -6, "h² = 36 avec h < 0."),
  num(S`Le sommet de $y=x^2+k$ est à $5$ unités au-dessous de l'axe des $x$. Entre la distance entre ses points d'intersection avec l'axe des $x$, sous forme décimale (deux décimales).`, 4.47, "x = ±√5; distance 2√5 ≈ 4.47.", null, 0.01),
  mc("La parabole rouge est obtenue par une seule transformation de y = x² (gris). Laquelle?", "une translation de 3 unités vers la gauche", ["une translation de 3 unités vers la droite", "un étirement de facteur 3", "une translation de 3 unités vers le haut"], "Le sommet est passé de (0, 0) à (−3, 0); la forme est inchangée.", planeDoc({ view: { xmin: -7, xmax: 3, ymin: -1, ymax: 9 }, curves: [P0, { f: (x) => (x + 3) ** 2, color: "red" }] })),
  mc("La parabole rouge est y = ax². Utilise le point marqué pour trouver a.", S`$a=-\tfrac14$`, [S`$a=-4$`, S`$a=4$`, S`$a=\tfrac14$`], "−4 = a(4)² ⇒ a = −¼.", planeDoc({ view: { xmin: -6, xmax: 6, ymin: -8, ymax: 2 }, curves: [{ f: (x) => -0.25 * x * x, color: "red" }], points: [{ x: 4, y: -4, label: "(4, −4)", color: "amber" }] })),
  mc("Quelle parabole de la figure est y = 2x²?", "la plus étroite (bleue)", ["la plus large (verte)", "la grise", "aucune d'elles"], "Un étirement de facteur 2 est plus étroit que y = x².", planeDoc({ view: { xmin: -4, xmax: 4, ymin: -1, ymax: 9 }, curves: [P0, { f: (x) => 2 * x * x, color: "blue" }, { f: (x) => 0.5 * x * x, color: "green" }] })),
  num(S`Une parabole $y=a x^2$ passe par $(2,\,p)$ et $(6,\,45)$. Entre $p$.`, 5, "36a = 45 ⇒ a = 1.25; p = 4a."),
  mx(S`$y=x^2$ subit une réflexion par rapport à l'axe des $x$, puis une translation de 4 unités vers le haut. Écris l'équation.`, "-x^2+4", "Réflexion : −x²; 4 vers le haut."),
  mx(S`$y=x^2$ subit une translation de 4 unités vers le haut, PUIS une réflexion par rapport à l'axe des $x$. Écris l'équation.`, "-x^2-4", "x² + 4, puis change le signe de chaque sortie : −x² − 4."),
  num(S`Pour $y=(x-h)^2$, l'image de $(-1,\,1)$ est $(6,\,1)$. Entre $h$.`, 7, "−1 + h = 6."),
  tf(S`$y=(x-5)^2$ et $y=(5-x)^2$ sont la même fonction.`, true, "(5 − x)² = (x − 5)²."),
  num(S`Une antenne parabolique a pour coupe transversale $y=ax^2$; elle mesure $1.8$ m de largeur et $0.27$ m de profondeur. Entre $a$ avec deux décimales.`, 0.33, "Bord (0.9, 0.27) : 0.81a = 0.27 ⇒ a = 1/3.", planeDoc({ view: { xmin: -1.2, xmax: 1.2, ymin: -0.1, ymax: 0.4 }, curves: [{ f: (x) => x * x / 3, a: -0.9, b: 0.9, color: "violet" }], points: [{ x: 0.9, y: 0.27, label: "(0.9, 0.27)", color: "amber" }], step: { x: 0.3, y: 0.1 } }), 0.01),
];
