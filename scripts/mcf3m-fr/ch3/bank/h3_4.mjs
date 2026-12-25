// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/bank/h3_4.mjs — modifier i18n/, pas ce fichier.
// 3.4 Solving Problems with Quadratic Equations — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { planeDoc, areaBox } from "../../figs.mjs";
const S = String.raw;

export const TOPIC = "3.4 Résoudre des problèmes à l'aide d'équations du second degré";
export const Q = [
  num(S`Une pelouse de $24$ m sur $16$ m a un sentier de largeur uniforme à l'intérieur de sa bordure; la pelouse restante mesure $240$ m². Entre la largeur du sentier.`, 2, "(24 − 2x)(16 − 2x) = 240 ⇒ x² − 20x + 36 = 0 ⇒ x = 2 (18 est trop large).", areaBox(["24 − 2x"], ["16 − 2x"], [["240"]], "pelouse restante")),
  num(S`Un rectangle a un périmètre de $34$ m et une diagonale de $13$ m. Entre son aire (m²).`, 60, "w² − 17w + 60 = 0 : 5 et 12."),
  num(S`La somme des carrés de deux entiers positifs consécutifs est $181$. Entre le plus grand.`, 10, "n² + (n + 1)² = 181 ⇒ n² + n − 90 = 0."),
  num(S`$h(t)=-5t^2+35t+40$. Entre le temps d'arrivée au sol (s).`, 8, "t² − 7t − 8 = (t − 8)(t + 1)."),
  num(S`$h(t)=-5t^2+35t+40$. Pendant combien de secondes est-il à plus de $70$ m?`, 5, "t² − 7t + 6 = 0 : 1 et 6."),
  num(S`Un magasin vend $(300-15x)$ articles à $(10+x)$ dollars. Entre le plus grand $x$ qui donne un revenu de $3360$ dollars.`, 6, "3000 + 150x − 15x² = 3360 ⇒ x² − 10x + 24 = 0 ⇒ (x − 4)(x − 6) = 0."),
  num(S`Un enclos contre un mur utilise $48$ m de clôture; aire de $280$ m². Entre la plus grande largeur possible (perpendiculaire au mur).`, 14, "x(48 − 2x) = 280 ⇒ x² − 24x + 140 = 0 ⇒ (x − 10)(x − 14)."),
  num(S`Deux trains partent à angle droit; l'un roule $7$ km/h plus vite. Après $1$ h, ils sont à $13$ km l'un de l'autre. Entre la plus petite vitesse.`, 5, "v² + (v + 7)² = 169 ⇒ v² + 7v − 60 = 0."),
  num(S`Une boîte à base carrée de côté $x$ cm et de hauteur $4$ cm a un volume de $196$ cm³. Entre $x$.`, 7, "4x² = 196."),
  num(S`On fabrique une boîte ouverte avec une feuille carrée de $20$ cm en découpant un carré de $x$ cm à chaque coin. L'aire de la base est de $144$ cm². Entre $x$.`, 4, "(20 − 2x)² = 144 ⇒ 20 − 2x = 12 (côté positif) ⇒ x = 4."),
  mc(S`$h(t)=-5t^2+20t+2$. L'objet peut-il atteindre $25$ m?`, "Non : son maximum est 22 m", ["Oui, à t = 2", "Oui, deux fois", "Seulement à t = 0"], "Sommet en t = 2 : −20 + 40 + 2 = 22.", planeDoc({ view: { xmin: -0.3, xmax: 4.5, ymin: -2, ymax: 28 }, curves: [{ f: (t) => -5 * t * t + 20 * t + 2, a: 0, b: 4.1, color: "violet" }], lines: [{ m: 0, b: 25, color: "red", dash: true }], step: { x: 0.5, y: 4 } })),
  mc("Le graphique montre un modèle de revenu R(x) et une droite cible. Combien de prix atteignent la cible?", "deux", ["une", "aucun", "une infinité"], "La droite coupe la parabole deux fois.", planeDoc({ view: { xmin: -1, xmax: 21, ymin: -100, ymax: 2400 }, curves: [{ f: (x) => (8 + x) * (200 - 10 * x), a: 0, b: 20, color: "violet" }], lines: [{ m: 0, b: 1920, color: "green", dash: true }], step: { x: 2, y: 400 } })),
  ms(S`La hauteur d'un projectile est $h(t)=-5(t-1)(t-7)$. Choisis tous les énoncés vrais.`, ["il est lancé à t = 1", "il touche le sol à t = 7", "sa hauteur maximale est de 45 m", "il est à plus de 25 m pendant 4 s"], [0, 1, 2, 3], "Sommet t = 4 : −5(3)(−3) = 45; h = 25 ⇒ t² − 8t + 12 = 0 ⇒ t = 2, 6, donc 4 s à plus de 25 m."),
  tf(S`Si une équation de hauteur $h(t)=k$ a une racine double, l'objet atteint tout juste la hauteur $k$ à son point le plus haut.`, true, "La droite est tangente au sommet."),
  num(S`La longueur d'un rectangle est le double de sa largeur; en réduisant chaque côté de $2$, on obtient une aire de $60$. Entre la largeur de départ.`, 8, "(w − 2)(2w − 2) = 60 ⇒ 2w² − 6w − 56 = 0 ⇒ w² − 3w − 28 = 0."),
  num(S`La hauteur d'un triangle dépasse sa base de $3$ cm; aire de $20$ cm². Entre la base.`, 5, "½b(b + 3) = 20 ⇒ b² + 3b − 40 = 0."),
  mc("Le schéma montre une bordure de largeur x autour d'une photo de 9 × 5, d'aire totale 117. Combien vaut x?", "2", ["3", "4", "1"], "(9 + 2x)(5 + 2x) = 117 ⇒ 4x² + 28x − 72 = 0 ⇒ x² + 7x − 18 = 0.", areaBox(["9", "+2x"], ["5", "+2x"], [["45", "10x"], ["18x", "4x²"]])),
  num(S`Le produit de deux entiers pairs consécutifs dépasse de $28$ le produit de $10$ et du plus grand. Entre le plus petit, s'il est positif.`, 12, "n(n + 2) = 10(n + 2) + 28 ⇒ n² − 8n − 48 = 0 ⇒ (n − 12)(n + 4) = 0."),
  num(S`$h(t)=-4.9t^2+29.4t$. Entre le temps d'arrivée au sol (s).`, 6, "−4.9t(t − 6)."),
  num(S`On lance une balle d'un toit de $25$ m : $h(t)=-5t^2+20t+25$. Entre le temps auquel elle repasse à la hauteur du toit en descendant.`, 4, "−5t² + 20t = 0 ⇒ t = 0, 4."),
];
