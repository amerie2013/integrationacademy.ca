// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/h1_1.mjs — modifier i18n/, pas ce fichier.
// 1.1 Relations and Functions — 20 hard questions
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { planeDoc, mapDoc } from "../../figs.mjs";
const S = String.raw;
const side = (h, k, c = "violet") => [{ f: (x) => k + Math.sqrt(x - h), a: h, color: c }, { f: (x) => k - Math.sqrt(x - h), a: h, color: c }];

export const TOPIC = "1.1 Relations et fonctions";
export const Q = [
  num(S`Pour $x=(y+2)^2-5$, entre la seule entrée $x$ qui a exactement une sortie.`, -5, "Seule l'entrée du sommet donne (y + 2)² = 0."),
  num(S`Pour $x=(y-1)^2+3$, entre la somme des deux sorties lorsque $x=19$.`, 2, "y − 1 = ±4 : y = 5 et y = −3."),
  num(S`$\{(p,\,2),\,(4,\,p),\,(7,\,0)\}$ n'est pas une fonction pour deux valeurs de $p$. Entre leur produit.`, 28, "p = 4 donne (4, 2), (4, 4); p = 7 donne (7, 2), (7, 0). Produit 28."),
  num(S`Combien de points du cercle $x^2+y^2=169$ vérifient $x=5$?`, 2, "y² = 144: y = ±12."),
  num(S`La hauteur d'une balle est $h=-5t^2+20t$. Entre le dernier instant où $h=15$.`, 3, "t² − 4t + 3 = 0 : t = 1 ou 3."),
  mc("Le graphique montre une parabole couchée. Quelle entrée a exactement une sortie?", S`$x=-2$`, [S`$x=0$`, S`$x=2$`, S`$x=-3$`], "Le sommet (−2, 1) est le seul point sur sa droite verticale.", planeDoc({ view: { xmin: -4, xmax: 6, ymin: -3, ymax: 5 }, curves: side(-2, 1), points: [{ x: -2, y: 1, label: "(−2, 1)", color: "amber" }] })),
  mc("Quelle description donne une relation qui n'est PAS une fonction?", "Chaque nombre est associé à tous les nombres dont le carré lui est égal", ["Chaque nombre est associé à son carré", "Chaque nombre est associé à son double", "Chaque nombre est associé à 0"], "4 est associé à 2 et à −2."),
  ms("Choisis toutes les relations où y est une fonction de x.", [S`$y=x^2-4x$`, S`$x=|y|$`, S`$y=|x|$`, S`$x=y^3$`, S`$x^2-y=1$`], [0, 2, 3, 4], "x = |y| donne y = ±x; x = y³ donne une seule racine cubique réelle."),
  mc("On inverse le diagramme sagittal (les flèches pointent dans l'autre sens). La relation inversée est-elle une fonction?", "Non", ["Oui", "Seulement si les sorties sont positives", "On ne peut pas le savoir à partir d'un diagramme"], "Deux entrées partagent une sortie; une fois la relation inversée, deux flèches partent donc de cette sortie.", mapDoc([[-1, 2], [1, 2], [3, 5]])),
  tf("L'inverse de toute fonction (échanger x et y) est aussi une fonction.", false, "y = x² est une fonction; x = y² n'en est pas une."),
  tf(S`Pour la relation $y^2=x+9$, l'entrée $x=-9$ a exactement une sortie.`, true, "y² = 0 donne y = 0."),
  num(S`Pour $y^2=x+9$, combien d'entrées parmi $x=-10,\,-9,\,0$ ont au moins une sortie?`, 2, "x = −10 donne y² = −1 : aucune."),
  mc("Une fonction contient (2, 5), et tu ne connais pas ses autres couples. Quel couple peut-on ajouter en étant certain qu'elle reste une fonction?", S`$(2,\,5)$ de nouveau`, [S`$(5,\,2)$`, S`$(3,\,5)$`, S`$(2,\,6)$`], "Répéter (2, 5) n'ajoute rien de nouveau. Une nouvelle entrée (5 ou 3) pourrait être en conflit avec un couple inconnu, et (2, 6) est certainement en conflit."),
  num(S`Pour $x=y^2-6y+5$, entre l'entrée qui a exactement une sortie.`, -4, "x = (y − 3)² − 4 : l'entrée du sommet est −4."),
  mc("Le graphique montre un demi-cercle (la moitié supérieure). Est-ce une fonction?", "Oui : chaque x a un seul y", ["Non : c'est une partie d'un cercle", "Non : il échoue au test de la droite horizontale", "Seulement sur la moitié droite"], "Enlever la moitié inférieure laisse un seul point par droite verticale.", planeDoc({ view: { xmin: -5, xmax: 5, ymin: -1, ymax: 5 }, curves: [{ f: (x) => Math.sqrt(Math.max(0, 16 - x * x)), a: -4, b: 4, color: "violet" }] })),
  mc(S`Quelle restriction fait de $x=y^2$ une fonction de $x$?`, S`$y\ge0$`, [S`$x\ge0$`, S`$x\le4$`, S`$y\in\mathbb{R}$`], "Garde une seule branche : y = √x."),
  num(S`Pour la relation $(x-2)^2+(y+1)^2=25$, entre la plus grande sortie en $x=5$.`, 3, "(y + 1)² = 16 : y = 3 ou −5."),
  tf("Une relation qui a exactement un couple est toujours une fonction.", true, "Une entrée, une sortie."),
  mc("Le graphique montre deux morceaux. Pourquoi échoue-t-il au test de la droite verticale?", S`les deux morceaux ont des points où $x=1$`, ["les morceaux sont de couleurs différentes", "un des morceaux est une droite", "les morceaux ne se touchent pas"], "En x = 1, il y a un point sur chaque morceau.", planeDoc({ view: { xmin: -3, xmax: 5, ymin: -3, ymax: 6 }, curves: [{ f: (x) => x + 2, a: -3, b: 1, color: "violet" }, { f: (x) => -x + 1, a: 1, b: 5, color: "blue" }], points: [{ x: 1, y: 3, label: "(1, 3)", color: "violet" }, { x: 1, y: 0, label: "(1, 0)", color: "blue" }] })),
  num(S`Un rectangle a un périmètre de $20$. Son aire $A$ est une fonction de sa largeur $w$ : $A=w(10-w)$. Entre l'autre largeur qui donne la même aire que $w=3$.`, 7, "3(7) = 21 = 7(3) : deux entrées, une sortie (permis)."),
];
