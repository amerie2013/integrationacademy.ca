// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/em1_3.mjs — modifier i18n/, pas ce fichier.
// 1.3 Domain and Range — 20 easy + 20 medium questions
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const E = [
  mc(S`Quel est le domaine de $\{(1,\,3),\,(2,\,5),\,(4,\,5)\}$?`, S`$\{1,\,2,\,4\}$`, [S`$\{3,\,5\}$`, S`$\{1,\,2,\,3,\,4,\,5\}$`, S`$\{3,\,5,\,5\}$`], "Premières coordonnées."),
  mc(S`Quelle est l'image de $\{(1,\,3),\,(2,\,5),\,(4,\,5)\}$?`, S`$\{3,\,5\}$`, [S`$\{1,\,2,\,4\}$`, S`$\{3,\,5,\,5\}$`, S`$\{1,\,5\}$`], "Deuxièmes coordonnées, chacune une seule fois."),
  mc(S`Quel est le domaine de $y=3x-8$?`, S`$\{x\in\mathbb{R}\}$`, [S`$\{x\in\mathbb{R}\mid x\ge0\}$`, S`$\{x\in\mathbb{R}\mid x\ge-8\}$`, S`$\{3\}$`], "On peut substituer tout x réel."),
  mc(S`Quelle est l'image de $y=x^2$?`, S`$\{y\in\mathbb{R}\mid y\ge0\}$`, [S`$\{y\in\mathbb{R}\}$`, S`$\{y\in\mathbb{R}\mid y\le0\}$`, S`$\{y\in\mathbb{R}\mid y>0\}$`], "Un carré n'est jamais négatif; 0 est atteint."),
  mc(S`Quelle est l'image de $y=(x-4)^2+1$?`, S`$y\ge1$`, [S`$y\ge4$`, S`$y\le1$`, S`$y\ge-4$`], "Ouverte vers le haut à partir du sommet (4, 1)."),
  mc(S`Quelle est l'image de $y=-(x+2)^2+6$?`, S`$y\le6$`, [S`$y\ge6$`, S`$y\le-2$`, S`$y\ge-2$`], "Ouverte vers le bas à partir du sommet (−2, 6)."),
  tf(S`Le domaine de toute fonction du second degré écrite sous forme d'équation est $\mathbb{R}$.`, true, "On peut élever tout x au carré."),
  tf(S`L'image de $y=5$ est $\mathbb{R}$.`, false, "Image {5}."),
  num(S`Entre la valeur minimale de $y=2(x-1)^2-7$.`, -7, "La valeur de y au sommet."),
  num(S`Entre la valeur maximale de $y=-3(x-5)^2+11$.`, 11, "La valeur de y au sommet."),
  mc("Le graphique est un segment avec un point plein en (−2, 1) et un point vide en (3, 4). Quel est son domaine?", S`$-2\le x<3$`, [S`$-2<x\le3$`, S`$1\le x<4$`, S`$-2\le x\le3$`], "Plein : ≤; vide : <.", planeDoc({ view: { xmin: -4, xmax: 5, ymin: -1, ymax: 6 }, segs: [{ pts: [[-2, 1], [3, 4]], color: "violet" }], points: [{ x: -2, y: 1, label: "plein", color: "violet" }, { x: 3, y: 4, label: "vide", color: "red" }] })),
  mc("Pour le même segment, de (−2, 1) plein à (3, 4) vide, quelle est l'image?", S`$1\le y<4$`, [S`$1<y\le4$`, S`$-2\le y<3$`, S`$1\le y\le4$`], "Hauteurs de 1 (inclus) à 4 (exclu).", planeDoc({ view: { xmin: -4, xmax: 5, ymin: -1, ymax: 6 }, segs: [{ pts: [[-2, 1], [3, 4]], color: "violet" }], lines: [{ m: 0, b: 1, color: "gray", dash: true }, { m: 0, b: 4, color: "gray", dash: true }] })),
  fill("L'ensemble de toutes les entrées d'une fonction s'appelle son ____.", ["domaine", "domain", "le domaine", "the domain"], "Définition."),
  fill("L'ensemble de toutes les sorties d'une fonction s'appelle son ____.", ["image", "range", "l'image", "the range"], "Définition."),
  tf(S`En contexte, on restreint habituellement le temps à $t\ge0$.`, true, "Les modèles commencent à t = 0."),
  num(S`Combien d'éléments y a-t-il dans l'image de $\{(0,\,2),\,(1,\,2),\,(2,\,2)\}$?`, 1, "Image {2}."),
  mc(S`Quelle inégalité décrit « $x$ est au moins $-3$ »?`, S`$x\ge-3$`, [S`$x>-3$`, S`$x\le-3$`, S`$x<-3$`], "« Au moins » inclut −3."),
  mc(S`Quelle est l'image de $y=-4x+1$?`, S`$\{y\in\mathbb{R}\}$`, [S`$y\le1$`, S`$y\ge1$`, S`$y\ge-4$`], "Une droite oblique atteint toutes les hauteurs."),
  num(S`Le modèle d'une balle, $h(t)=-5t^2+20t$, est valide à partir de $t=0$ jusqu'à ce qu'elle touche le sol. Entre le temps d'atterrissage.`, 4, "−5t(t − 4) = 0."),
  tf(S`Un point vide à une extrémité signifie que l'extrémité est incluse.`, false, "Vide = exclu."),
];

export const M = [
  mc(S`Quelle est l'image de $y=x^2-6x$?`, S`$y\ge-9$`, [S`$y\ge-6$`, S`$y\ge0$`, S`$y\le9$`], "Sommet en x = 3 : 9 − 18 = −9."),
  num(S`Entre la plus grande valeur de $y=x^2$ sur $-4\le x\le3$.`, 16, "(−4)² = 16 > 9."),
  num(S`Entre la plus petite valeur de $y=x^2$ sur $-4\le x\le3$.`, 0, "Le sommet x = 0 est dans l'intervalle."),
  num(S`Entre la plus petite valeur de $y=x^2$ sur $1\le x\le3$.`, 1, "Le sommet est à l'extérieur; la fonction est croissante sur [1, 3]."),
  mc(S`Image de $y=(x-2)^2-1$ sur $0\le x\le5$?`, S`$-1\le y\le8$`, [S`$3\le y\le8$`, S`$-1\le y\le3$`, S`$0\le y\le8$`], "Sommet −1 à l'intérieur; extrémités 3 et 8."),
  mc(S`Image de $y=-(x+1)^2+4$ sur $0\le x\le2$?`, S`$-5\le y\le3$`, [S`$-5\le y\le4$`, S`$3\le y\le4$`, S`$y\le4$`], "Le sommet x = −1 est à l'extérieur : y(0) = 3, y(2) = −5."),
  num(S`$h(t)=-5t^2+10t+40$ m. Entre la hauteur maximale.`, 45, "Sommet en t = 1 : −5 + 10 + 40."),
  num(S`$h(t)=-5t^2+10t+40$ m. Entre le temps d'atterrissage (s).`, 4, "t² − 2t − 8 = 0 ⇒ (t − 4)(t + 2) = 0."),
  mc(S`$h(t)=-5t^2+10t+40$ m avec $t\ge0$. Quelle est l'image dans ce contexte?`, S`$0\le h\le45$`, [S`$40\le h\le45$`, S`$h\le45$`, S`$0\le h\le40$`], "Du sol (0) jusqu'au maximum."),
  mc("Un rectangle a un périmètre de 16 m et une largeur x. Quel est le domaine de son aire A(x) = x(8 − x)?", S`$0<x<8$`, [S`$0\le x\le16$`, S`$x>0$`, S`$0<x<16$`], "Les deux côtés doivent être positifs."),
  num(S`Un rectangle a une aire de $A(x)=x(8-x)$. Entre l'aire maximale.`, 16, "En x = 4 : 4 · 4."),
  mc("Le graphique montre une parabole restreinte à −1 ≤ x ≤ 4. Quelle est son image?", S`$-4\le y\le5$`, [S`$0\le y\le5$`, S`$-4\le y\le0$`, S`$y\ge-4$`], "Point le plus bas au sommet (1, −4), point le plus haut en x = 4.", planeDoc({ view: { xmin: -2, xmax: 5, ymin: -5, ymax: 6 }, curves: [{ f: (x) => (x - 1) ** 2 - 4, a: -1, b: 4, color: "violet" }], points: [{ x: -1, y: 0, label: "(−1, 0)" }, { x: 4, y: 5, label: "(4, 5)" }, { x: 1, y: -4, label: "(1, −4)", color: "amber" }] })),
  mc("Le graphique montre une parabole ouverte vers le bas sur tout son domaine. Quelle est son image?", S`$y\le3$`, [S`$y\ge3$`, S`$y\le-1$`, S`$\mathbb{R}$`], "Maximum au sommet (−1, 3).", planeDoc({ view: { xmin: -5, xmax: 3, ymin: -5, ymax: 5 }, curves: [{ f: (x) => -((x + 1) ** 2) + 3, color: "violet" }], points: [{ x: -1, y: 3, label: "(−1, 3)", color: "amber" }] })),
  tf(S`L'image de $y=a(x-h)^2+k$ avec $a<0$ est $y\le k$.`, true, "Ouverte vers le bas; k est le maximum."),
  ms(S`Choisis toutes les fonctions qui ont pour image $y\ge-2$.`, [S`$y=(x-5)^2-2$`, S`$y=3x^2-2$`, S`$y=-(x+1)^2-2$`, S`$y=\tfrac12(x+7)^2-2$`], [0, 1, 3], "Ouverte vers le haut avec k = −2."),
  num(S`$y=(x-3)^2+k$ a pour image $y\ge-5$. Entre $k$.`, -5, "Minimum = k."),
  mc("Le câble d'un pont suspendu forme une parabole entre des tours situées en x = 0 et x = 100 m. Quel est le domaine naturel?", S`$0\le x\le100$`, [S`$x\ge0$`, S`$\mathbb{R}$`, S`$0<x<50$`], "Seulement entre les tours."),
  num(S`La hauteur d'une plongeuse est $H(t)=-5t^2+5t+10$ m. Entre le temps (s) auquel la plongeuse entre dans l'eau.`, 2, "t² − t − 2 = 0 ⇒ (t − 2)(t + 1) = 0."),
  mc(S`Quel est le domaine du modèle de la plongeuse $H(t)=-5t^2+5t+10$ dans ce contexte?`, S`$0\le t\le2$`, [S`$-1\le t\le2$`, S`$t\ge0$`, S`$0\le t\le10$`], "Du départ du tremplin (t = 0) à l'entrée dans l'eau (t = 2)."),
  fill(S`En notation ensembliste, tous les nombres réels supérieurs à $4$ s'écrivent $\{x\in\mathbb{R}\mid x\ \square\ 4\}$. Le symbole est ____.`, [">"], "Strictement supérieur."),
];
