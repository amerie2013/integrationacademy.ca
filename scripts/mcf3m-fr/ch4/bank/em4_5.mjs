// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/bank/em4_5.mjs — modifier i18n/, pas ce fichier.
// 4.5 Maximum and Minimum Problems — 20 easy + 20 medium
import { mc, ms, num, tf, fill } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;
const vy = (a, b, c) => { const h = -b / (2 * a); return a * h * h + b * h + c; };

export const E = [
  num(S`$h(t)=-5t^2+10t+2$. Entre la hauteur maximale.`, vy(-5, 10, 2), "t = 1."),
  num(S`$h(t)=-5t^2+30t$. Entre la hauteur maximale.`, vy(-5, 30, 0), "t = 3."),
  num(S`$h(t)=-5t^2+30t$. Entre le temps du maximum.`, 3, "Zéros 0 et 6."),
  num(S`Entre la valeur minimale de $y=x^2-6x+14$.`, vy(1, -6, 14), "x = 3."),
  num(S`Entre la valeur maximale de $y=-x^2+8x-3$.`, vy(-1, 8, -3), "x = 4."),
  num(S`La somme de deux nombres est $16$. Entre leur produit maximal.`, 64, "8 × 8."),
  num(S`Un rectangle a un périmètre de $40$ m. Entre son aire maximale (m²).`, 100, "10 × 10."),
  num(S`$A=x(20-x)$. Entre la valeur de $x$ qui donne l'aire maximale.`, 10, "Zéros 0, 20."),
  num(S`$R=(10+x)(200-10x)$. Entre la valeur de $x$ pour le revenu maximal.`, 5, "Zéros −10, 20."),
  num(S`$C=x^2-12x+50$. Entre le coût minimal.`, vy(1, -12, 50), "x = 6."),
  mc(S`$y=-3(x-2)^2+7$ a …`, "un maximum de 7", ["un minimum de 7", "un maximum de 2", "un minimum de −3"], "a < 0."),
  mc(S`$y=2(x+1)^2-5$ a …`, "un minimum de −5", ["un maximum de −5", "un minimum de 1", "un maximum de 2"], "a > 0."),
  tf("Le maximum d'une parabole ouverte vers le bas est à son sommet.", true, "Là où la courbe change de direction."),
  tf("Une parabole ouverte vers le haut a une valeur maximale.", false, "Elle a un minimum."),
  fill(S`Revenu = prix × ____.`, ["quantité", "quantity", "nombre vendu", "number sold", "nombre d'articles", "number of items"], "R = pq."),
  mc("Le graphique montre h(t). Quelle est la hauteur maximale?", "45 m", ["3 m", "6 m", "90 m"], "Lis le sommet (3, 45).", planeDoc({ view: { xmin: -0.3, xmax: 6.5, ymin: -2, ymax: 50 }, curves: [{ f: (t) => -5 * t * t + 30 * t, a: 0, b: 6, color: "violet" }], points: [{ x: 3, y: 45, label: "(3, 45)", color: "amber" }], step: { x: 1, y: 5 } })),
  mc("Le graphique montre l'aire d'un enclos. Quelle largeur donne la plus grande aire?", "15 m", ["30 m", "450 m", "0 m"], "Sommet en x = 15.", planeDoc({ view: { xmin: -1, xmax: 31, ymin: -10, ymax: 500 }, curves: [{ f: (x) => x * (60 - 2 * x), a: 0, b: 30, color: "violet" }], points: [{ x: 15, y: 450, label: "(15, 450)", color: "amber" }], step: { x: 5, y: 50 } })),
  num(S`Deux nombres diffèrent de $6$. Entre le minimum de leur produit.`, -9, "n(n + 6) = (n + 3)² − 9."),
  num(S`$P=8I-2I^2$. Entre la puissance maximale.`, 8, "I = 2."),
  num(S`$A=x(50-2x)$. Entre l'aire maximale.`, 312.5, "x = 12.5: 12.5 · 25.", null, 1e-9),
];

export const M = [
  num(S`$100$ m de clôture ferment trois côtés d'un enclos contre un mur. Entre l'aire maximale.`, 1250, "x(100 − 2x) en x = 25."),
  num(S`Un magasin vend $300$ chapeaux à $20$ dollars; chaque hausse de $1$ dollar fait perdre $10$ ventes. Entre le meilleur prix.`, 25, "(20 + x)(300 − 10x) : zéros −20, 30 ⇒ x = 5."),
  num(S`Pour les chapeaux ci-dessus, entre le revenu maximal (en dollars).`, 6250, "25 × 250."),
  num(S`Une boulangerie vend $200$ tartes à $12$ dollars; chaque baisse de $1$ dollar en fait vendre $20$ de plus. Entre le meilleur prix.`, 11, "(12 − x)(200 + 20x) : zéros 12, −10 ⇒ x = 1."),
  num(S`$h(t)=-4.9t^2+24.5t+2$. Entre la hauteur maximale (deux décimales).`, 32.63, "t = 2.5: −30.625 + 61.25 + 2.", null, 0.011),
  num(S`$C=0.2x^2-8x+100$. Entre le nombre d'articles qui minimise le coût.`, 20, "x = 8/0.4."),
  num(S`Pour $C=0.2x^2-8x+100$, entre le coût minimal.`, 20, "0.2(400) − 160 + 100."),
  num(S`Un rectangle a un côté contre un mur et $36$ m de clôture pour les trois autres côtés. Entre l'aire maximale.`, 162, "x(36 − 2x) en x = 9."),
  num(S`La somme de deux nombres est $15$. Entre le maximum de leur produit (forme décimale).`, 56.25, "7.5 × 7.5.", null, 1e-9),
  ms(S`Choisis tous les énoncés VRAIS au sujet de $R=(10+x)(400-20x)$.`, ["les zéros sont x = −10 et x = 20", "le maximum est en x = 5", "le meilleur prix est 15", "le revenu maximal est 4500"], [0, 1, 2, 3], "15 × 300 = 4500."),
  tf(S`Pour $A=x(40-2x)$ avec $x\le5$, l'aire maximale permise est en $x=5$.`, true, "Le sommet x = 10 est à l'extérieur; A augmente jusqu'à x = 5."),
  mc("Le graphique montre une fonction de coût. Quand le coût est-il le plus bas?", "à x = 15 articles", ["à x = 0 article", "à x = 30 articles", "il n'a pas de minimum"], "Sommet d'une parabole ouverte vers le haut.", planeDoc({ view: { xmin: -1, xmax: 31, ymin: 0, ymax: 600 }, curves: [{ f: (x) => 2 * (x - 15) ** 2 + 120, a: 0, b: 30, color: "violet" }], points: [{ x: 15, y: 120, label: "(15, 120)", color: "amber" }], step: { x: 5, y: 100 } })),
  mc("Le graphique montre le revenu en fonction de l'augmentation de prix x. Quel est le meilleur prix si le prix actuel est de 8 dollars?", "11 dollars", ["3 dollars", "8 dollars", "1210 dollars"], "Sommet en x = 3.", planeDoc({ view: { xmin: -9, xmax: 15, ymin: -50, ymax: 1300 }, curves: [{ f: (x) => (8 + x) * (140 - 10 * x), a: -8, b: 14, color: "violet" }], points: [{ x: 3, y: 1210, label: "(3, 1210)", color: "amber" }], step: { x: 2, y: 200 } })),
  num(S`$P=20I-2.5I^2$. Entre le courant (A) qui donne la puissance maximale.`, 4, "I = 20/5."),
  num(S`On lance une balle du sol et elle retombe après $6$ s, avec $h=-5t(t-6)$. Entre sa hauteur maximale.`, 45, "t = 3."),
  fill(S`Pour trouver le sommet de $y=a(x-r)(x-s)$, on fait la moyenne de ____ et de $s$.`, ["r"], "x = (r + s)/2."),
  num(S`Une fermière a $240$ m de clôture pour un rectangle séparé en deux par une clôture parallèle à la largeur. Entre l'aire totale maximale.`, 2400, "3w + 2l = 240: A = w(120 − 1.5w), w = 40."),
  num(S`La somme d'un nombre et du double d'un autre est $24$. Entre le produit maximal des deux nombres.`, 72, "x + 2y = 24: P = y(24 − 2y), y = 6, x = 12."),
  mc(S`Pourquoi le sommet pourrait-il ne pas être la réponse dans un contexte?`, "il peut se trouver à l'extérieur du domaine permis", ["le sommet n'est jamais la réponse", "les paraboles n'ont pas de sommet", "on ne peut pas maximiser un revenu"], "Vérifier le domaine."),
  num(S`$R=(5+0.5x)(400-20x)$. Entre le meilleur prix (en dollars).`, 7.5, "Zéros −10, 20 ⇒ x = 5 : 5 + 2.5.", null, 1e-9),
];
