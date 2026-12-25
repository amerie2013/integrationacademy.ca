// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/bank/h3_5.mjs — modifier i18n/, pas ce fichier.
// 3.5 Quadratic Models from Data — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const sc = (data, view, curves = [], step) => planeDoc({ view, points: data.map(([x, y]) => ({ x, y, label: "", color: "blue" })), curves, ...(step ? { step } : {}) });

export const TOPIC = "3.5 Modèles du second degré à partir de données";
export const Q = [
  num(S`Le câble d'un pont est suspendu entre deux tours distantes de $60$ m, à $2$ m au-dessus de la route au milieu et à $47$ m aux tours. Entre $a$ dans $y=a(x-30)^2+2$.`, 0.05, "47 = 900a + 2.", planeDoc({ view: { xmin: -2, xmax: 62, ymin: 0, ymax: 50 }, curves: [{ f: (x) => 0.05 * (x - 30) ** 2 + 2, a: 0, b: 60, color: "violet" }], points: [{ x: 30, y: 2, label: "(30, 2)", color: "amber" }, { x: 0, y: 47, label: "(0, 47)" }], step: { x: 10, y: 5 } }), 1e-9),
  num(S`Pour le câble $y=0.05(x-30)^2+2$, entre sa hauteur à $10$ m d'une tour.`, 22, "0.05(400) + 2."),
  num(S`Données : $(0,1)$, $(1,9)$, $(2,13)$, $(3,13)$, $(4,9)$, $(5,1)$. Un modèle sous forme canonique utilise le sommet $(2.5,\,14)$ et le point $(0,\,1)$. Entre $a$ (deux décimales).`, -2.08, "1 = 6.25a + 14.", null, 0.01),
  num(S`À l'aide de $y=-2.08(x-2.5)^2+14$, entre le résidu en $(1,\,9)$ (deux décimales).`, -0.32, "Valeur prédite : −2.08(2.25) + 14 = 9.32; 9 − 9.32.", null, 0.01),
  num(S`Le modèle d'une fusée est $h=-4.9t^2+44.1t$. Entre le temps d'arrivée au sol (s).`, 9, "−4.9t(t − 9)."),
  num(S`Pour $h=-4.9t^2+44.1t$, entre la hauteur maximale (m, une décimale).`, 99.2, "Sommet t = 4.5 : −99.225 + 198.45.", null, 0.06),
  mc("La figure montre un nuage de points et deux modèles (violet et vert). Lequel s'ajuste le mieux aux données?", "violet", ["green", "les deux également", "ni l'une ni l'autre"], "La courbe violette passe près de chaque point.", sc([[0, 0.3], [1, 7.2], [2, 11.8], [3, 13.9], [4, 12.1], [5, 7.3], [6, 0.2]], { xmin: -1, xmax: 7, ymin: -1, ymax: 16 }, [{ f: (x) => -1.55 * x * (x - 6), color: "violet" }, { f: (x) => -0.9 * x * (x - 6), color: "green" }], { x: 1, y: 2 })),
  mc("Le nuage de points montre la consommation d'essence d'une voiture en fonction de la vitesse. Les données descendent puis remontent. Quelle forme de modèle convient?", "une parabole ouverte vers le haut", ["une parabole ouverte vers le bas", "une droite horizontale", "une droite décroissante"], "Il y a un minimum (la meilleure vitesse).", sc([[40, 8.1], [60, 6.6], [80, 6.1], [100, 6.6], [120, 8.0]], { xmin: 30, xmax: 130, ymin: 4, ymax: 10 }, [{ f: (v) => 0.0005 * (v - 80) ** 2 + 6.1, color: "violet" }], { x: 10, y: 1 })),
  num(S`Pour le modèle de consommation $F=0.0005(v-80)^2+6.1$, prédis la consommation à $v=110$ km/h (deux décimales).`, 6.55, "0.0005(900) + 6.1.", null, 0.01),
  ms("Choisis tous les énoncés vrais au sujet de l'extrapolation.", ["elle prédit à l'extérieur de l'étendue des données", "elle est toujours exacte pour les modèles du second degré", "le modèle d'une balle peut donner des hauteurs négatives lorsqu'on extrapole", "il faut l'utiliser avec prudence"], [0, 2, 3], "Les modèles peuvent cesser d'être valables à l'extérieur des données."),
  num(S`Des données ont pour zéros $1$ et $11$. Le point $(4,\,42)$ donne $a$; entre la valeur prédite en $x=6$.`, 50, "42 = a(3)(−7) ⇒ a = −2; −2(5)(−5) = 50."),
  num(S`Deux points donnent $a=-1.9$ et $a=-2.1$ pour $y=a(x-1)(x-11)$. Entre la moyenne des valeurs de $a$.`, -2, "(−1.9 − 2.1)/2.", null, 1e-9),
  tf(S`Pour des données de zéros $r$ et $s$, le sommet du modèle est en $x=\frac{r+s}2$, peu importe le point utilisé pour trouver $a$.`, true, "a change la hauteur, pas l'axe."),
  num(S`Une arche est modélisée par $h=-0.08x(x-25)$. Entre la hauteur maximale (m, deux décimales).`, 12.5, "x = 12.5: −0.08(12.5)(−12.5).", null, 0.01),
  num(S`Les distances d'arrêt (m) à $v=20,40,60$ km/h sont $6,\,20,\,42$. En supposant $d=av^2+bv$, entre $a$.`, 0.01, "Premières différences 14, 22; deuxième différence 8 = 2a(20)² = 800a.", null, 1e-6),
  num(S`Pour les données de distance d'arrêt ($d=0.01v^2+0.1v$), prédis $d$ à $80$ km/h.`, 72, "64 + 8."),
  mc(S`Un modèle construit de $t=0$ à $t=4$ s prédit que la hauteur d'une balle à $t=10$ s est de $-300$ m. Que devrais-tu conclure?`, "le modèle n'est pas valable à t = 10", ["la balle est allée sous terre", "les données sont fausses", "le modèle est linéaire"], "Extrapolation au-delà de l'arrivée au sol."),
  num(S`Un projectile passe par $(1,\,25)$ et $(5,\,25)$ et son maximum est $45$. Entre $a$ dans $y=a(x-3)^2+45$.`, -5, "25 = 4a + 45."),
  num(S`Pour $y=-5(x-3)^2+45$, entre le plus grand zéro.`, 6, "(x − 3)² = 9."),
  mc("Les données illustrées sont modélisées par y = a(x − 2)(x − 8). Quelle valeur de a est la plus raisonnable?", S`$a=-1$`, [S`$a=1$`, S`$a=-3$`, S`$a=-0.2$`], "Le sommet en 5 devrait être près de 9 : a(3)(−3) = 9 ⇒ a = −1.", sc([[2, 0.2], [3, 5.1], [4, 7.9], [5, 9.1], [6, 8.0], [7, 4.8], [8, 0.1]], { xmin: 0, xmax: 10, ymin: -1, ymax: 11 }, [], { x: 1, y: 1 })),
];
