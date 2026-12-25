// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/bank/h5_4.mjs — modifier i18n/, pas ce fichier.
// 5.4 The Cosine Law — 20 hard questions
import { mc, ms, num, tf } from "../../bank/kit.mjs";
import { n2, sin, cos, asin, L, Ang, sasD } from "./trig.mjs";
const S = String.raw;

export const TOPIC = "5.4 La loi des cosinus";
export const Q = [
  n2(S`Deux randonneurs quittent le camp par des sentiers qui forment un angle de $52^\circ$, à $4.2$ km/h et $5.5$ km/h. À quelle distance sont-ils l'un de l'autre après $1.5$ h?`, L(6.3, 8.25, 52), "Côtés de 6.3 et 8.25 km.", sasD(6.3, 8.25, 52, ["camp", "", ""])),
  n2(S`Les côtés d'un terrain triangulaire mesurent $42$ m, $58$ m et $65$ m. Trouve son aire (trouve d'abord un angle, puis utilise $\tfrac12ab\sin C$).`, 0.5 * 42 * 58 * sin(Ang(65, 42, 58)), "C opposé à 65."),
  n2(S`Un bateau parcourt $12$ km vers l'est, puis tourne de $40^\circ$ vers le nord et parcourt $9$ km. À quelle distance est-il du départ?`, L(12, 9, 140), "Angle intérieur 140°."),
  n2(S`Pour ce bateau, trouve l'angle entre son premier trajet et la ligne de retour au départ.`, Ang(9, 12, L(12, 9, 140)), "CCC avec le côté calculé."),
  n2(S`Un losange de baseball est un carré de $27.4$ m de côté. Le monticule est à $18.4$ m du marbre, sur la diagonale. À quelle distance du premier but est le monticule?`, L(27.4, 18.4, 45), "Angle de 45° au marbre.", sasD(27.4, 18.4, 45, ["marbre", "1st", "butte"])),
  n2(S`Un losange a un côté de $10$ cm et une diagonale de $16$ cm. Trouve l'angle obtus du losange.`, Ang(16, 10, 10), "La diagonale de 16 cm est opposée à l'angle obtus."),
  n2(S`Les tours $A$ et $B$ sont à $7$ km et $11$ km d'un feu, et à $9$ km l'une de l'autre. Trouve l'angle à la tour $A$ entre $B$ et le feu.`, Ang(11, 7, 9), "Le côté opposé à A est 11.", sasD(7, 9, Ang(11, 7, 9), ["A", "feu", "B"])),
  n2(S`Deux forces de $30$ N et $45$ N forment un angle de $65^\circ$ entre elles. La résultante est la diagonale du parallélogramme. Trouve sa grandeur.`, L(30, 45, 115), "Diagonale opposée à 180° − 65° = 115°."),
  n2(S`Dans un triangle, $a=11$, $b=15$, $C=37^\circ$. Trouve $A$.`, asin((11 * sin(37)) / L(11, 15, 37)), "Loi des cosinus pour c, puis loi des sinus pour le plus petit angle A."),
  n2(S`Les côtés d'un triangle mesurent $x$, $x+2$ et $x+4$, avec $x=6$. Trouve son plus grand angle.`, Ang(10, 6, 8), "Côtés 6, 8, 10."),
  ms(S`Choisis tous les énoncés VRAIS.`, ["la loi des cosinus fonctionne pour les angles obtus", "dans le cas CCC, le plus grand angle est toujours opposé au plus grand côté", "la loi des cosinus exige un angle droit", "si c² > a² + b², l'angle C est obtus"], [0, 1, 3], "Compare c² avec a² + b²."),
  tf(S`Si $c^2=a^2+b^2$, alors $C=90^\circ$.`, true, "cos C = 0."),
  num(S`Côtés $5$, $7$, $8$ : entre l'angle moyen (en degrés).`, 60, "cos = (25 + 64 − 49)/80 = ½.", null, 0.01),
  n2(S`Une station radar voit un avion à $48$ km selon un azimut de $038^\circ$ et un deuxième avion à $65$ km selon un azimut de $112^\circ$. À quelle distance les avions sont-ils l'un de l'autre?`, L(48, 65, 74), "Angle 112 − 38 = 74°."),
  mc("Dans le schéma, quelle équation donne l'angle P?", S`$\cos P=\frac{9^2+12^2-14^2}{2(9)(12)}$`, [S`$\cos P=\frac{14^2-9^2-12^2}{2(9)(12)}$`, S`$\sin P=\frac{14}{12}$`, S`$\cos P=\frac{9+12-14}{2}$`], "P est opposé à 14.", sasD(9, 12, Ang(14, 9, 12), ["P", "", ""])),
  n2("Pour ce schéma (côtés 9, 12, 14, avec 14 opposé à P), trouve P.", Ang(14, 9, 12), "CCC."),
  n2(S`Un tunnel traversera une colline en ligne droite de $A$ à $B$. À partir d'un point $C$, $CA=380$ m, $CB=520$ m et $\angle C=63^\circ$. Trouve la longueur du tunnel.`, L(380, 520, 63), "CAC."),
  n2(S`Un poteau de $3.5$ m et un poteau de $4$ m sont joints au sommet; leurs pieds sont à $5$ m l'un de l'autre. Trouve l'angle entre les poteaux.`, Ang(5, 3.5, 4), "Opposé à 5."),
  n2(S`Une pointe de pizza dont les côtés mesurent $18$ cm a un bord de croûte droit de $9$ cm. Trouve l'angle de la pointe.`, Ang(9, 18, 18), "CCC isocèle."),
  n2(S`Le triangle de support d'une antenne parabolique : des côtés de $1.8$ m et $2.1$ m forment un angle de $118^\circ$. Trouve le troisième côté.`, L(1.8, 2.1, 118), "CAC avec un angle obtus : cos est négatif."),
];
