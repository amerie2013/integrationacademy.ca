// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/em1_1.mjs — modifier i18n/, pas ce fichier.
// 1.1 Relations and Functions — 20 easy + 20 medium questions
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { planeDoc, mapDoc } from "../../figs.mjs";
const S = String.raw;
const side = (h, k, c = "violet") => [{ f: (x) => k + Math.sqrt(x - h), a: h, color: c }, { f: (x) => k - Math.sqrt(x - h), a: h, color: c }];

export const E = [
  tf(S`$\{(1,\,2),\,(2,\,3),\,(3,\,4)\}$ est une fonction.`, true, "Toutes les valeurs de x sont différentes."),
  tf(S`$\{(4,\,0),\,(4,\,1),\,(5,\,2)\}$ est une fonction.`, false, "x = 4 a deux sorties."),
  tf(S`$\{(-1,\,6),\,(0,\,6),\,(1,\,6)\}$ est une fonction.`, true, "Les sorties répétées sont permises."),
  tf("Un graphique qu'une droite verticale coupe deux fois n'est pas une fonction.", true, "Cette droite verticale est une entrée avec deux sorties."),
  tf("Un graphique qu'une droite horizontale coupe deux fois ne peut pas être une fonction.", false, "Seules les droites verticales comptent; y = x² est une fonction."),
  num(S`Combien d'éléments y a-t-il dans le domaine de $\{(2,\,5),\,(3,\,5),\,(7,\,1),\,(2,\,5)\}$?`, 3, "Écris chaque x une seule fois : {2, 3, 7}."),
  num(S`Combien d'éléments y a-t-il dans l'image de $\{(0,\,4),\,(1,\,9),\,(2,\,4),\,(3,\,9)\}$?`, 2, "Image = {4, 9}."),
  mc("Quelle relation est une fonction?", S`$\{(1,\,1),\,(2,\,1),\,(3,\,1)\}$`, [S`$\{(1,\,1),\,(1,\,2)\}$`, S`$\{(0,\,0),\,(0,\,5)\}$`, S`$\{(3,\,2),\,(3,\,-2)\}$`], "Seule la première n'a aucun x répété."),
  mc("Quel test utilise-t-on sur un graphique pour décider si c'est une fonction?", "le test de la droite verticale", ["le test de la droite horizontale", "le test de la pente", "le test de l'ordonnée à l'origine"], "Une droite verticale = une entrée."),
  mc("Quelle équation n'est PAS une fonction?", S`$x=3$`, [S`$y=3$`, S`$y=3x$`, S`$y=x^2+3$`], "x = 3 associe une entrée à tous les y."),
  mc("Le diagramme sagittal associe {1, 2, 5} à {3, 4, 6}. Est-ce une fonction?", "Non : une entrée a deux flèches", ["Oui : chaque sortie a une flèche", "Oui : il y a quatre flèches", "Non : deux entrées partagent une sortie"], "Deux flèches partent de l'entrée 2.", mapDoc([[1, 3], [2, 4], [2, 6], [5, 6]])),
  mc("Le diagramme sagittal associe {−2, 0, 3} à {0, 7}. Est-ce une fonction?", "Oui", ["Non : deux entrées partagent la sortie 0", "Non : il y a plus d'entrées que de sorties", "On ne peut pas le savoir"], "Exactement une flèche part de chaque entrée.", mapDoc([[-2, 0], [0, 0], [3, 7]])),
  fill(S`Dans la relation $\{(7,\,a),\,(8,\,b)\}$, le domaine est $\{7,\,\square\}$. Le nombre manquant est ____.`, ["8"], "Domaine = premières coordonnées."),
  fill("Une relation où chaque entrée a exactement une sortie s'appelle une ____.", ["fonction", "function", "une fonction", "a function"], "Définition d'une fonction."),
  mc("Identifie le graphique illustré et décide si c'est une fonction.", "une parabole ouverte vers le haut : une fonction", ["un cercle : pas une fonction", "une parabole couchée : pas une fonction", "une droite verticale : pas une fonction"], "Chaque droite verticale la coupe une seule fois.", planeDoc({ view: { xmin: -4, xmax: 4, ymin: -2, ymax: 8 }, curves: [{ f: (x) => x * x - 1, color: "violet" }] })),
  num(S`Pour $\{(3,\,-1),\,(5,\,2),\,(9,\,-1)\}$, entre le plus grand nombre du domaine.`, 9, "Domaine {3, 5, 9}."),
  tf(S`$y=-2x+5$ est une fonction.`, true, "Toute droite non verticale est une fonction."),
  tf(S`Le cercle $x^2+y^2=1$ est une fonction.`, false, "x = 0 donne y = ±1."),
  mc(S`Quel couple faut-il enlever pour que $\{(1,\,5),\,(2,\,6),\,(1,\,7)\}$ soit une fonction?`, S`$(1,\,5)$ ou $(1,\,7)$`, [S`$(2,\,6)$`, "aucun", "tous"], "x = 1 a deux sorties."),
  num(S`Pour $\{(-4,\,8),\,(-2,\,1),\,(0,\,3)\}$, entre le plus petit nombre de l'image.`, 1, "Image {1, 3, 8}."),
];

export const M = [
  mc(S`Pour $x=y^2+3$, quelles sorties correspondent à l'entrée $x=12$?`, S`$3$ et $-3$`, [S`$3$ seulement`, S`$147$`, S`$9$ et $-9$`], "y² = 9."),
  tf(S`$y=\sqrt{x}$ (racine positive seulement) est une fonction.`, true, "Une seule sortie pour chaque entrée permise."),
  tf(S`$y^2=x$ est une fonction.`, false, "y = ±√x."),
  num(S`Combien de sorties $x=4$ a-t-il dans $x^2+y^2=25$?`, 2, "y² = 9: y = ±3."),
  num(S`Combien de sorties $x=5$ a-t-il dans $x^2+y^2=25$?`, 1, "y² = 0 : seulement y = 0."),
  ms(S`Choisis toutes les relations qui sont des fonctions.`, [S`$y=4x^2-1$`, S`$x=y^2$`, S`$y=-7$`, S`$x^2+y^2=9$`, S`$y=(x+2)^2$`], [0, 2, 4], "Isole y; un ± signifie que ce n'est pas une fonction."),
  mc("Le graphique illustré est une parabole couchée. Quelle droite verticale montre que ce n'est pas une fonction?", S`$x=4$`, [S`$x=-3$`, S`$x=-5$`, "aucune droite verticale ne convient"], "x = 4 coupe la courbe en deux points; x = −3 et x = −5 la coupent au plus une fois.", planeDoc({ view: { xmin: -5, xmax: 7, ymin: -5, ymax: 5 }, curves: side(-3, 0) })),
  mc("Une table associe le numéro d'élève à la classe-foyer. Quel énoncé est vrai?", "La classe-foyer est une fonction du numéro d'élève", ["Le numéro d'élève est une fonction de la classe-foyer", "Aucun des deux n'est une fonction", "Les deux sont des fonctions"], "Chaque élève a une seule classe-foyer, mais une classe-foyer compte plusieurs élèves."),
  mc("Quel énoncé au sujet d'une balle lancée verticalement vers le haut est vrai?", "La hauteur est une fonction du temps", ["Le temps est une fonction de la hauteur", "Aucun des deux n'est une fonction", "La hauteur n'est pas définie au point le plus haut"], "À chaque instant, la balle a une seule hauteur; la plupart des hauteurs se produisent deux fois."),
  num(S`$\{(k,\,3),\,(4,\,1),\,(6,\,3)\}$ n'est PAS une fonction pour exactement une valeur de $k$. Entre cette valeur.`, 4, "k = 6 répète simplement (6, 3); k = 4 est en conflit avec (4, 1)."),
  tf(S`Si deux entrées différentes ont la même sortie, la relation n'est pas une fonction.`, false, "C'est permis : f(−2) = f(2) pour y = x²."),
  num(S`Pour $x=(y-2)^2$, entre la plus grande sortie lorsque $x=9$.`, 5, "y − 2 = ±3."),
  mc(S`On inverse la relation $\{(1,\,4),\,(2,\,5),\,(3,\,6)\}$ (échanger $x$ et $y$). La relation inversée est-elle une fonction?`, "Oui", ["Non", "Seulement si x > 0", "On ne peut pas le savoir"], "{(4,1),(5,2),(6,3)} a des entrées distinctes."),
  mc(S`On inverse $\{(1,\,7),\,(2,\,7)\}$. La relation inversée est-elle une fonction?`, "Non", ["Oui", "Seulement pour x = 7", "Elle est vide"], "(7, 1) et (7, 2) : une entrée, deux sorties."),
  fill(S`Isoler $y$ dans $x=y^2-1$ donne $y=\pm\sqrt{x+\square}$. Le nombre manquant est ____.`, ["1"], "y² = x + 1."),
  mc("Nomme la courbe de la figure et dis si elle réussit le test de la droite verticale.", "un cercle : pas une fonction", ["une parabole : une fonction", "une droite : une fonction", "une ellipse : une fonction"], "x = 0 la coupe deux fois.", planeDoc({ view: { xmin: -5, xmax: 5, ymin: -5, ymax: 5 }, curves: [{ f: (x) => Math.sqrt(Math.max(0, 9 - x * x)), a: -3, b: 3, color: "blue" }, { f: (x) => -Math.sqrt(Math.max(0, 9 - x * x)), a: -3, b: 3, color: "blue" }] })),
  num(S`Le domaine de $\{(a,\,1),\,(3,\,1),\,(5,\,8)\}$ n'a que deux éléments et la relation est quand même une fonction. Entre $a$.`, 3, "a = 3 répète le point (3, 1); a = 5 donnerait (5, 1) et (5, 8), un conflit."),
  mc("La relation « personne → son anniversaire » est-elle une fonction?", "Oui", ["Non", "Seulement les années bissextiles", "Seulement pour les adultes"], "Chaque personne a exactement un anniversaire."),
  mc("La relation « anniversaire → personne née ce jour-là » est-elle une fonction?", "Non", ["Oui", "Seulement dans les petits groupes", "Seulement pour les jumeaux"], "Plusieurs personnes ont le même anniversaire."),
  tf(S`Toute relation a un domaine et une image, même si ce n'est pas une fonction.`, true, "Le domaine et l'image sont définis pour toute relation."),
];
