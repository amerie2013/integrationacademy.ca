// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/bank/em3_5.mjs — modifier i18n/, pas ce fichier.
// 3.5 Quadratic Models from Data — 20 easy + 20 medium
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const sc = (data, view, curve, step) => planeDoc({ view, points: data.map(([x, y]) => ({ x, y, label: "", color: "blue" })), curves: curve ? [curve] : [], ...(step ? { step } : {}) });

export const E = [
  num(S`Des données ont pour zéros $0$ et $6$ et passent par $(3,\,18)$. Entre $a$ dans $y=ax(x-6)$.`, -2, "18 = a(3)(−3)."),
  num(S`Des données ont leur maximum en $(2,\,10)$ et passent par $(0,\,2)$. Entre $a$ dans $y=a(x-2)^2+10$.`, -2, "2 = 4a + 10."),
  num(S`Un modèle prédit $20$; la valeur réelle est $21.5$. Entre le résidu.`, 1.5, "réel − prédit.", null, 1e-9),
  num(S`Un modèle prédit $8.4$; la valeur réelle est $8.1$. Entre le résidu.`, -0.3, "8.1 − 8.4.", null, 1e-9),
  mc("Quelle régularité dans les données suggère un modèle du second degré?", "les valeurs montent, plafonnent, puis redescendent symétriquement", ["les valeurs augmentent de la même quantité à chaque pas", "les valeurs doublent à chaque pas", "les valeurs restent constantes"], "Une parabole monte et descend."),
  mc("La figure montre un nuage de points. Quel type de modèle convient le mieux?", "second degré", ["affine", "constante", "aucun"], "Les points forment une courbe qui change de direction.", sc([[0, 1], [1, 6], [2, 9], [3, 10], [4, 9], [5, 6], [6, 1]], { xmin: -1, xmax: 7, ymin: 0, ymax: 12 })),
  mc("La figure montre ces six mesures. Quel type de modèle leur convient le mieux?", "affine", ["second degré", "exponentielle", "aucun"], "Les points sont près d'une droite.", sc([[0, 2], [1, 4.1], [2, 5.9], [3, 8.2], [4, 9.9], [5, 12]], { xmin: -1, xmax: 6, ymin: 0, ymax: 14 })),
  tf("Une courbe la mieux ajustée obtenue par la technologie utilise tous les points des données.", true, "C'est son but."),
  tf("Une prédiction loin à l'extérieur de l'étendue des données est aussi fiable qu'une prédiction à l'intérieur.", false, "L'extrapolation est risquée."),
  fill("Prédire à l'intérieur de l'étendue des données s'appelle l'____.", ["interpolation", "interpoler", "interpolating"], "Interpolation."),
  fill("Prédire à l'extérieur de l'étendue des données s'appelle l'____.", ["extrapolation", "extrapoler", "extrapolating"], "Extrapolation."),
  mc(S`Quel point ne faut-il PAS utiliser pour trouver $a$ dans $y=a(x-3)^2+5$?`, S`$(3,\,5)$`, [S`$(0,\,-4)$`, S`$(1,\,1)$`, S`$(5,\,1)$`], "Le sommet donne 5 = 5."),
  mc(S`Quelle forme utiliser si un ensemble de données montre clairement ses deux points d'intersection avec l'axe des $x$?`, "la forme factorisée", ["la forme canonique", "la forme générale", "la forme linéaire"], "a(x − r)(x − s)."),
  mc(S`Quelle forme utiliser si un ensemble de données montre clairement son point le plus haut?`, "la forme canonique", ["la forme factorisée", "la forme linéaire", "aucun"], "a(x − h)² + k."),
  num(S`On utilise un modèle $y=-2(x-1)(x-9)$. Prédis $y$ en $x=5$.`, 32, "−2(4)(−4)."),
  num(S`On utilise un modèle $y=0.5(x-4)^2+1$. Prédis $y$ en $x=8$.`, 9, "0.5(16) + 1."),
  num(S`Des données ont pour zéros $-2$ et $4$ et passent par $(1,\,-9)$. Entre $a$.`, 1, "−9 = a(3)(−3)."),
  tf("Des résidus petits et situés des deux côtés de la courbe indiquent un bon ajustement.", true, "Aucune régularité dans les erreurs."),
  num(S`Le modèle d'une balle est $h=-5t^2+20t$. Prédis $h$ en $t=1.5$.`, 18.75, "−11.25 + 30.", null, 1e-9),
  mc(S`Le modèle $h=-5t^2+20t$ d'une balle prédit $h(6)=-60$. Qu'est-ce que cela montre?`, "le modèle ne s'applique plus après que la balle a touché le sol", ["la balle est sous terre", "les données étaient fausses", "la balle remonte"], "À l'extérieur du domaine."),
];

export const M = [
  num(S`Données : $(0,0)$, $(2,16)$, $(4,24)$, $(6,24)$, $(8,16)$, $(10,0)$. Entre $a$ dans $y=ax(x-10)$.`, -1, "16 = a(2)(−8)."),
  num(S`Pour les données ci-dessus, entre la valeur maximale prédite.`, 25, "Sommet en x = 5 : −(5)(−5)."),
  num(S`Un modèle sous forme canonique $y=a(x-5)^2+20$ passe par $(1,\,4)$. Entre $a$.`, -1, "4 = 16a + 20."),
  num(S`Avec $y=-(x-5)^2+20$, prédis $y$ en $x=8$.`, 11, "−9 + 20."),
  num(S`Un modèle prédit $52.6$ en un point où les données montrent $50.0$. Entre le résidu.`, -2.6, "50 − 52.6.", null, 1e-9),
  mc("Deux modèles donnent des résidus en cinq points. Modèle A : 0.2, −0.1, 0.3, −0.2, 0.1. Modèle B : 1.5, 1.2, 1.8, 1.4, 1.6. Lequel s'ajuste le mieux?", "Modèle A", ["Modèle B", "ils s'ajustent aussi bien l'un que l'autre", "on ne peut pas le savoir"], "Les résidus de B sont grands et tous positifs."),
  mc("La figure montre un nuage de points et un modèle. Le modèle s'ajuste-t-il bien?", "bien : les points sont proches et des deux côtés", ["mal : il manque chaque point", "c'est un modèle linéaire", "il n'a aucun résidu"], "Résidus petits et équilibrés.", sc([[0, 0.2], [1, 4.8], [2, 8.1], [3, 8.8], [4, 8.2], [5, 4.7], [6, -0.2]], { xmin: -1, xmax: 7, ymin: -1, ymax: 10 }, { f: (x) => -x * (x - 6), color: "violet" })),
  mc("Le nuage de points montre la température d'une boisson qui refroidit. Une parabole ouverte vers le haut est-elle un bon modèle à long terme?", "non : elle prédirait que la boisson se réchauffe", ["oui : elle s'ajuste aux premiers points", "oui : toutes les données sont du second degré", "non : le refroidissement est linéaire"], "Le refroidissement se stabilise à la température de la pièce.", sc([[0, 90], [5, 70], [10, 56], [15, 46], [20, 40]], { xmin: -2, xmax: 45, ymin: 0, ymax: 100 }, { f: (t) => 0.06 * (t - 30) ** 2 + 36, color: "red", a: 0, b: 45 }, { x: 5, y: 10 })),
  num(S`Une arche mesure $30$ m de largeur et $12$ m de hauteur. Avec les pieds en $0$ et $30$, entre $a$ dans $h=ax(x-30)$ (forme décimale, 4 décimales).`, -0.0533, "12 = a(15)(−15).", null, 0.0002),
  num(S`Pour l'arche $h=-\tfrac{12}{225}x(x-30)$, entre la hauteur (m) en $x=5$ (une décimale).`, 6.7, "−12/225 · 5 · (−25) = 6.67.", null, 0.06),
  ms("Choisis toutes les façons raisonnables de juger un modèle du second degré.", ["vérifier les résidus en des points non utilisés", "comparer avec une courbe la mieux ajustée", "vérifier que la forme a un sens physique", "toujours l'accepter s'il passe par un point"], [0, 1, 2], "Un seul point ne prouve rien."),
  tf(S`Si les deuxièmes différences des données sont à peu près constantes, un modèle du second degré est raisonnable.`, true, "C'est la signature du second degré."),
  num(S`Données : $(1,3)$, $(2,4)$, $(3,3)$, $(4,0)$. Entre $a$ dans $y=a(x-2)^2+4$ à l'aide de $(4,\,0)$.`, -1, "0 = 4a + 4."),
  num(S`Un modèle $h=-4.8t(t-5)$ s'ajuste à une fusée. Prédis sa hauteur maximale (m).`, 30, "Sommet t = 2.5 : −4.8(2.5)(−2.5)."),
  mc(S`On a construit un modèle pour $0\le x\le10$. Quelle prédiction est une extrapolation?`, S`$x=15$`, [S`$x=5$`, S`$x=0.5$`, S`$x=9.9$`], "À l'extérieur de l'étendue."),
  num(S`La courbe la mieux ajustée est $y=-0.98x^2+9.9x+0.1$. Prédis $y$ en $x=5$ (deux décimales).`, 25.1, "−24.5 + 49.5 + 0.1.", null, 0.01),
  num(S`Un modèle construit à la main prédit $24$ en $x=5$ et la valeur réelle est $25$. Entre le résidu.`, 1, "25 − 24."),
  fill(S`Pour trouver $a$ dans $y=a(x-r)(x-s)$, substitue un point des données qui n'est pas un ____ (un mot).`, ["zéro", "zero", "racine", "root", "Abscisse à l'origine", "x-intercept"], "En un zéro, les deux membres valent 0."),
  mc(S`Deux choix de point donnent $a=-2.9$ et $a=-3.1$ pour un modèle. Qu'est-ce que cela suggère?`, "les données sont proches d'une parabole, mais ne la suivent pas exactement", ["l'un des points est faux", "le modèle doit être linéaire", "a = −3 exactement"], "Les données réelles sont dispersées."),
  num(S`Des données passent par $(0,\,6)$ et ont pour zéros $2$ et $3$. Entre $a$ dans $y=a(x-2)(x-3)$.`, 1, "6 = a(−2)(−3)."),
];
