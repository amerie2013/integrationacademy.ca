// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/bank/em3_4.mjs — modifier i18n/, pas ce fichier.
// 3.4 Solving Problems with Quadratic Equations — 20 easy + 20 medium
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { planeDoc, areaBox } from "../../figs.mjs";
const S = String.raw;

export const E = [
  num(S`Un rectangle de $w$ sur $(w+2)$ a une aire de $48$. Entre $w$.`, 6, "w² + 2w − 48 = (w + 8)(w − 6)."),
  num(S`Un rectangle de $w$ sur $(w+5)$ a une aire de $66$. Entre $w$.`, 6, "w² + 5w − 66 = (w + 11)(w − 6)."),
  num(S`L'aire d'un carré est de $81$ m². Entre son côté (m).`, 9, "s² = 81, s > 0."),
  num(S`Le produit de deux entiers consécutifs est $72$. Entre le plus petit, s'il est positif.`, 8, "n(n + 1) = 72."),
  num(S`Le carré d'un nombre est égal à $4$ fois ce nombre. Entre le nombre non nul.`, 4, "n² = 4n ⇒ n(n − 4) = 0."),
  num(S`$h(t)=-5t^2+15t$. Entre le temps (s) auquel l'objet touche le sol.`, 3, "−5t(t − 3)."),
  num(S`$h(t)=-5t^2+10t+15$. Entre le temps (s) auquel l'objet touche le sol.`, 3, "t² − 2t − 3 = (t − 3)(t + 1)."),
  num(S`$h(t)=-5t^2+20t$. Entre le premier temps où $h=15$.`, 1, "t² − 4t + 3 = 0."),
  mc(S`Une largeur $w$ vérifie $(w-4)(w+9)=0$. Quelle valeur est la largeur?`, S`$4$`, [S`$-9$`, "les deux", "ni l'une ni l'autre"], "Une largeur est positive."),
  mc(S`Un temps $t$ vérifie $(t-5)(t+2)=0$. Quel temps est valable?`, S`$5$`, [S`$-2$`, "les deux", "ni l'une ni l'autre"], "Le temps après le début."),
  tf("Lorsqu'un modèle du second degré donne une longueur négative, on rejette cette racine.", true, "Les longueurs sont positives."),
  tf("Tout problème écrit qui mène à une équation du second degré a deux réponses valables.", false, "Souvent, on rejette une racine."),
  fill("Une racine qui n'a aucun sens dans la situation est dite ____ (un mot, commence par « in »).", ["inadmissible"], "Racine inadmissible."),
  mc("Un triangle rectangle a pour cathètes x et x + 1 et pour hypoténuse 5. Quelle équation le modélise?", S`$x^2+(x+1)^2=25$`, [S`$x+(x+1)=5$`, S`$x(x+1)=25$`, S`$x^2+(x+1)^2=5$`], "Pythagore."),
  num(S`Un triangle rectangle a pour cathètes $x$ et $x+1$ et pour hypoténuse $5$. Entre $x$.`, 3, "2x² + 2x − 24 = 0 ⇒ x² + x − 12 = 0."),
  mc("Le modèle d'aire montre (x + 3)(x + 4) = 42. Combien vaut x?", "3", ["4", "6", "−10"], "x² + 7x − 30 = (x + 10)(x − 3).", areaBox(["x", "+4"], ["x", "+3"], [["x²", "4x"], ["3x", "12"]])),
  mc("Le graphique montre h(t) = −5t² + 20t. Quand la balle est-elle au sol?", S`$t=0$ et $t=4$`, [S`$t=2$`, S`$t=20$`, S`$t=0$ seulement`], "Les zéros de h.", planeDoc({ view: { xmin: -0.5, xmax: 5, ymin: -2, ymax: 24 }, curves: [{ f: (t) => -5 * t * t + 20 * t, a: 0, b: 4, color: "violet" }], points: [{ x: 0, y: 0, label: "(0, 0)", color: "amber" }, { x: 4, y: 0, label: "(4, 0)", color: "amber" }], step: { x: 1, y: 4 } })),
  num(S`Une photo de $8$ sur $6$ a une bordure de largeur $x$; aire totale $80$. Entre $x$.`, 1, "(8 + 2x)(6 + 2x) = 80 ⇒ x² + 7x − 8 = 0."),
  num(S`La somme d'un nombre et de son carré est $30$. Entre le nombre positif.`, 5, "n² + n − 30 = (n + 6)(n − 5)."),
  num(S`$h(t)=-5t^2+25t$. Entre le temps le plus tardif où $h=30$.`, 3, "t² − 5t + 6 = 0."),
];

export const M = [
  num(S`$h(t)=-5t^2+30t$. Pendant combien de secondes est-il à plus de $25$ m?`, 4, "t² − 6t + 5 = 0: t = 1, 5."),
  num(S`$h(t)=-5t^2+40t$. Pendant combien de secondes est-il à plus de $75$ m?`, 2, "t² − 8t + 15 = 0: t = 3, 5."),
  num(S`Une piscine de $12$ sur $8$ a une terrasse de largeur $x$; aire totale $140$. Entre $x$.`, 1, "(12 + 2x)(8 + 2x) = 140 ⇒ x² + 10x − 11 = 0."),
  num(S`La longueur d'un rectangle dépasse de $3$ le double de sa largeur; aire $35$. Entre la largeur.`, 3.5, "w(2w + 3) = 35 ⇒ (2w − 7)(w + 5) = 0.", null, 1e-9),
  num(S`Le produit de deux entiers impairs consécutifs est $195$. Entre le plus petit, s'il est positif.`, 13, "n(n + 2) = 195."),
  num(S`Un triangle rectangle a pour cathètes $x$ et $x+14$ et pour hypoténuse $26$. Entre $x$.`, 10, "x² + (x + 14)² = 676 ⇒ 2x² + 28x − 480 = 0 ⇒ x² + 14x − 240 = (x + 24)(x − 10)."),
  num(S`Un enclos utilise $36$ m de clôture sur trois côtés contre un mur; aire de $160$ m². Entre la plus petite largeur possible.`, 8, "x(36 − 2x) = 160 ⇒ x² − 18x + 80 = 0 ⇒ (x − 8)(x − 10)."),
  num(S`Le revenu après $x$ augmentations d'un dollar est de $(20+x)(100-4x)$ dollars. Entre le plus grand $x$ qui donne $2016$ dollars.`, 4, "2000 + 20x − 4x² = 2016 ⇒ x² − 5x + 4 = 0 ⇒ (x − 1)(x − 4) = 0."),
  mc(S`Une balle atteint une hauteur de $20$ m en $t=1$ et en $t=3$. Quand est-elle à plus de $20$ m?`, S`$1<t<3$`, [S`$t<1$ ou $t>3$`, S`$t=2$ seulement`, S`$0<t<1$`], "Entre les racines."),
  mc(S`Une équation pour un revenu visé n'a aucune racine réelle. Qu'est-ce que cela signifie?`, "le revenu visé est impossible", ["le revenu est nul", "tous les prix conviennent", "le modèle est linéaire"], "La parabole n'atteint jamais cette hauteur."),
  ms("Choisis toutes les racines qu'il faut rejeter si x est une longueur.", ["x = −3", "x = 0", "x = 5", "x = −0.5"], [0, 1, 3], "Les longueurs sont positives."),
  tf(S`Pour $h(t)=-5t^2+20t+1$, l'objet est à plus de $16$ m pendant $2$ secondes.`, true, "Racines 1 et 3."),
  mc("Le graphique montre h(t) et la droite h = 30. Pendant quel intervalle a-t-on h > 30?", S`$1<t<5$`, [S`$t<1$`, S`$0<t<6$`, S`$t>5$`], "Entre les points d'intersection.", planeDoc({ view: { xmin: -0.5, xmax: 7, ymin: -2, ymax: 50 }, curves: [{ f: (t) => -5 * t * t + 30 * t + 5, a: 0, b: 6.16, color: "violet" }], lines: [{ m: 0, b: 30, color: "green", dash: true }], points: [{ x: 1, y: 30, label: "(1, 30)", color: "amber" }, { x: 5, y: 30, label: "(5, 30)", color: "amber" }], step: { x: 1, y: 5 } })),
  mc("Le modèle d'aire montre une terrasse autour d'une piscine de 10 × 4, d'aire totale 112. Quelle équation la modélise?", S`$(10+2x)(4+2x)=112$`, [S`$(10+x)(4+x)=112$`, S`$10\cdot4+2x=112$`, S`$(10+2x)(4+2x)=40$`], "La terrasse ajoute x de chaque côté.", areaBox(["10", "+2x"], ["4", "+2x"], [["40", "8x"], ["20x", "4x²"]])),
  num(S`Résous $(10+2x)(4+2x)=112$ pour trouver la largeur $x$ de la terrasse.`, 2, "4x² + 28x − 72 = 0 ⇒ x² + 7x − 18 = (x + 9)(x − 2)."),
  num(S`Un rectangle a un périmètre de $26$ et une aire de $40$. Entre son plus grand côté.`, 8, "w(13 − w) = 40 ⇒ w² − 13w + 40 = (w − 5)(w − 8)."),
  num(S`Le carré d'un nombre positif dépasse ce nombre de $56$. Entre-le.`, 8, "n² − n − 56 = (n − 8)(n + 7)."),
  num(S`$h(t)=-5t^2+10t+40$. Entre le temps d'arrivée au sol.`, 4, "t² − 2t − 8 = (t − 4)(t + 2)."),
  fill(S`Un modèle donne $t=-1.2$ et $t=4$. La balle touche le sol à $t=$ ____.`, ["4"], "On rejette le temps négatif."),
  num(S`Trouve le nombre positif dont le carré augmenté de son double est $63$.`, 7, "n² + 2n − 63 = (n + 9)(n − 7)."),
];
