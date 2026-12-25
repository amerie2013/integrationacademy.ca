// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/bank/h1_3.mjs — modifier i18n/, pas ce fichier.
// 1.3 Domain and Range — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { planeDoc } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "1.3 Domaine et image";
export const Q = [
  num(S`$f(x)=2(x-3)^2-5$ sur $0\le x\le4$. Entre la plus grande valeur de $f$.`, 13, "f(0) = 18 − 5 = 13; f(4) = −3; sommet −5.", planeDoc({ view: { xmin: -1, xmax: 5, ymin: -6, ymax: 15 }, curves: [{ f: (x) => 2 * (x - 3) ** 2 - 5, a: 0, b: 4, color: "violet" }], step: { x: 1, y: 2 } })),
  num(S`$f(x)=-(x-2)^2+9$ sur $-2\le x\le3$. Entre la plus petite valeur de $f$.`, -7, "f(−2) = −16 + 9 = −7; f(3) = 8; sommet 9."),
  num(S`$y=x^2+4x$ sur $-5\le x\le1$. Entre la longueur de l'intervalle image (max − min).`, 9, "Sommet (−2, −4); y(−5) = 5, y(1) = 5 : 5 − (−4) = 9."),
  num(S`$y=(x-a)^2$ sur $0\le x\le6$ a pour image $0\le y\le16$, et $0<a<3$. Entre $a$.`, 2, "Sommet en a dans [0, 6]; l'extrémité la plus éloignée donne 16 : (6 − a)² = 16 ⇒ a = 2 (alors (0 − 2)² = 4 ≤ 16)."),
  num(S`Une balle : $h(t)=-5t^2+30t+35$ m. Entre la hauteur maximale.`, 80, "Sommet t = 3 : −45 + 90 + 35.", planeDoc({ view: { xmin: -0.5, xmax: 8, ymin: -5, ymax: 90 }, curves: [{ f: (t) => -5 * t * t + 30 * t + 35, a: 0, b: 7, color: "violet" }], step: { x: 1, y: 10 }, xlabel: "t (s)", ylabel: "h (m)" })),
  num(S`Une balle : $h(t)=-5t^2+30t+35$ m. Entre le temps auquel elle touche le sol.`, 7, "t² − 6t − 7 = 0 ⇒ (t − 7)(t + 1) = 0."),
  num(S`Une clôture de $80$ m entoure trois côtés d'un enclos adossé à un mur : $A(x)=x(80-2x)$. Entre l'aire maximale (m²).`, 800, "Zéros 0, 40; sommet x = 20 : 20 · 40."),
  mc(S`Pour $A(x)=x(80-2x)$ en contexte, quel est le domaine?`, S`$0<x<40$`, [S`$0<x<80$`, S`$0\le x\le20$`, S`$x>0$`], "80 − 2x > 0."),
  num(S`$f(x)=a(x-1)^2+k$ a pour image $y\le4$ et passe par $(3,\,-4)$. Entre $a$.`, -2, "k = 4, a(2)² + 4 = −4."),
  mc("Le graphique montre une parabole restreinte à −3 ≤ x < 2 (point vide en x = 2). Quelle est son image?", S`$-1\le y<8$`, [S`$-1\le y\le8$`, S`$0\le y\le8$`, S`$-1<y\le8$`], "Minimum −1 au sommet; la plus grande valeur, 8, se produirait à l'extrémité ouverte x = 2, donc elle est exclue (x = −3 donne seulement 3).", planeDoc({ view: { xmin: -4, xmax: 3, ymin: -2, ymax: 9 }, curves: [{ f: (x) => (x + 1) ** 2 - 1, a: -3, b: 2, color: "violet" }], points: [{ x: -3, y: 3, label: "(−3, 3)" }, { x: 2, y: 8, label: "(2, 8) vide", color: "red" }, { x: -1, y: -1, label: "(−1, −1)", color: "amber" }] })),
  mc(S`Un modèle $h(t)$ pour une fusée est valide pour $0\le t\le12$ et son sommet est en $t=6$ avec $h(6)=180$. Si $h(0)=h(12)=0$, l'image est :`, S`$0\le h\le180$`, [S`$0\le h\le12$`, S`$6\le h\le180$`, S`$h\le180$`], "Du sol au sommet."),
  ms(S`Choisis tous les énoncés VRAIS au sujet de $f(x)=-2(x+3)^2+5$.`, [S`son image est $y\le5$`, S`son domaine est $x\le-3$`, S`elle coupe l'axe des $x$ en deux points`, S`$f(0)=-13$`, S`son maximum se produit en $x=3$`], [0, 2, 3], "Le domaine est ℝ; maximum en x = −3; f(0) = −18 + 5 = −13."),
  num(S`$y=-x^2+bx$ a pour image $y\le9$ et $b>0$. Entre $b$.`, 6, "Sommet en x = b/2 : −b²/4 + b²/2 = b²/4 = 9 ⇒ b = 6."),
  tf(S`Sur un domaine restreint, l'image d'une fonction du second degré vient toujours des deux extrémités.`, false, "Si le sommet est à l'intérieur de l'intervalle, il donne une des valeurs extrêmes."),
  num(S`L'eau d'un boyau suit $h(x)=-0.25x^2+2x+2.25$ m. Entre la distance horizontale (m) à laquelle elle touche le sol.`, 9, "Multiplie par −4 : x² − 8x − 9 = 0 ⇒ (x − 9)(x + 1) = 0; rejette x = −1."),
  mc("Le graphique montre un modèle du saut d'un dauphin. Quel domaine convient au saut?", S`$1\le t\le3$`, [S`$0\le t\le3$`, S`$0\le t\le4$`, S`$t\ge1$`], "Le dauphin est hors de l'eau entre les deux zéros.", planeDoc({ view: { xmin: -0.5, xmax: 4, ymin: -6, ymax: 6 }, curves: [{ f: (t) => -5 * (t - 1) * (t - 3), color: "blue" }], points: [{ x: 1, y: 0, label: "(1, 0)" }, { x: 3, y: 0, label: "(3, 0)" }, { x: 2, y: 5, label: "(2, 5)", color: "amber" }], xlabel: "t (s)", ylabel: "h (m)" })),
  num(S`Un terrain rectangulaire utilise $120$ m de clôture sur ses quatre côtés. Entre son aire maximale possible (m²).`, 900, "A = x(60 − x), max en x = 30."),
  num(S`$y=(x-1)^2+2$ sur $a\le x\le4$ a pour image $2\le y\le11$. Entre le plus petit $a$ possible.`, -2, "(a − 1)² + 2 ≤ 11 ⇒ (a − 1)² ≤ 9 ⇒ a ≥ −2."),
  mc(S`Pourquoi $\{h\mid 0\le h\le45\}$ est-elle l'image pour une balle lancée de $40$ m, même si $h(0)=40$?`, "la balle tombe plus bas que la hauteur du lancer, jusqu'au sol", ["la balle ne peut pas dépasser 40 m", "le temps peut être négatif", "l'image doit commencer à 0 pour toute fonction"], "Les hauteurs entre 0 et 40 se produisent pendant la descente."),
  num(S`Le sommet de $y=a(x-h)^2+k$ est $(2,\,-3)$ et l'image est $y\ge-3$. Si $y(0)=5$, entre $a$.`, 2, "4a − 3 = 5."),
];
