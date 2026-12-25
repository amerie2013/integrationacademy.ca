// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/bank/em7_1.mjs — modifier i18n/, pas ce fichier.
// 7.1 The Laws of Exponents — 20 easy + 20 medium
import { mc, ms, num, tf, fill, stripSvg, rep } from "./ek.mjs";
const S = String.raw;

export const E = [
  num(S`$6^2\times6^5=6^n$. Entre $n$.`, 7, "2 + 5."),
  num(S`$\frac{8^9}{8^3}=8^n$. Entre $n$.`, 6, "9 − 3."),
  num(S`$(5^4)^2=5^n$. Entre $n$.`, 8, "4 × 2."),
  num(S`Évalue $2^2\times2^3$.`, 32, "2⁵."),
  num(S`Évalue $\frac{3^7}{3^5}$.`, 9, "3²."),
  num(S`Évalue $(2^2)^3$.`, 64, "2⁶."),
  num(S`Évalue $10^4\div10^2$.`, 100, "10²."),
  num(S`Évalue $(-1)^{8}\times(-1)^{3}$.`, -1, "(−1)¹¹."),
  num(S`$x^3\cdot x^9=x^n$. Entre $n$.`, 12, "3 + 9."),
  num(S`$\frac{y^{10}}{y^{4}}=y^n$. Entre $n$.`, 6, "10 − 4."),
  num(S`$(m^5)^3=m^n$. Entre $n$.`, 15, "5 × 3."),
  mc(S`$4^3\times4^2$ est égal à …`, S`$4^5$`, [S`$16^5$`, S`$4^6$`, S`$8^5$`], "Garde la base."),
  mc(S`$(3x)^2$ est égal à …`, S`$9x^2$`, [S`$3x^2$`, S`$6x^2$`, S`$9x$`], "Élève les deux facteurs au carré."),
  tf(S`$2^3\times5^2$ peut s'écrire $10^5$.`, false, "Bases différentes."),
  tf(S`$(a^2)^3=a^6$.`, true, "Multiplie les exposants."),
  fill(S`Quand on multiplie des puissances de même base, il faut ____ les exposants.`, ["additionner", "add"], "Loi du produit."),
  mc("Le schéma montre les facteurs d'un produit. De quelle puissance s'agit-il?", S`$7^5$`, [S`$7^6$`, S`$49^5$`, S`$7^{6}\div7$`], "3 + 2 facteurs de 7.", stripSvg([{ label: "7³", items: rep("7", 3) }, { label: "7²", items: rep("7", 2), color: "green" }])),
  num("Le schéma montre (2³)² sous forme de groupes de facteurs. Entre le nombre total de facteurs de 2.", 6, "2 groupes de 3.", stripSvg([{ label: "(2³)²", items: rep("2", 6), colors: [...rep("violet", 3), ...rep("green", 3)] }])),
  num(S`Évalue $\left(\frac13\right)^2\times\left(\frac13\right)^{1}\times27$.`, 1, "(1/3)³ × 27."),
  num(S`Évalue $(-2)^3$.`, -8, "Puissance impaire d'un nombre négatif."),
];

export const M = [
  num(S`Évalue $\frac{5^6\times5^2}{5^5}$.`, 125, "5³."),
  num(S`Évalue $\frac{(3^3)^2}{3^4}$.`, 9, "3²."),
  num(S`Évalue $\frac{2^{10}}{(2^2)^4}$.`, 4, "2²."),
  num(S`Évalue $\frac{(-3)^7}{(-3)^4}$.`, -27, "(−3)³."),
  num(S`$27^2=3^n$. Entre $n$.`, 6, "27 = 3³."),
  num(S`$4^5=2^n$. Entre $n$.`, 10, "4 = 2²."),
  num(S`$(2x^3)^4=kx^n$. Entre $k$.`, 16, "2⁴."),
  num(S`$(2x^3)^4=kx^n$. Entre $n$.`, 12, "3 × 4."),
  num(S`$\frac{12a^9}{3a^4}=ka^n$. Entre $k+n$.`, 9, "4a⁵."),
  mc(S`Simplifie $(-3p^2q)^3$.`, S`$-27p^6q^3$`, [S`$-9p^6q^3$`, S`$27p^6q^3$`, S`$-27p^5q^3$`], "Élève chaque facteur au cube."),
  mc(S`Simplifie $\frac{(x^4)^2\cdot x}{x^5}$.`, S`$x^4$`, [S`$x^3$`, S`$x^{8}$`, S`$x^{2}$`], "x⁹ ÷ x⁵."),
  ms(S`Choisis toutes les expressions égales à $2^{12}$.`, [S`$(2^4)^3$`, S`$2^6\times2^6$`, S`$4^6$`, S`$2^{15}\div2^{3}$`, S`$8^3$`], [0, 1, 2, 3], "8³ = 2⁹."),
  tf(S`$\left(\frac{2}{5}\right)^3=\frac{8}{125}$.`, true, "Puissance d'un quotient."),
  tf(S`$-3^2=(-3)^2$.`, false, "−9 vs 9."),
  fill(S`$(ab)^n=a^n\,\square^n$. La lettre manquante est ____.`, ["b"], "Chaque facteur."),
  mc("Dans le schéma, les facteurs gris s'annulent. Quelle puissance reste-t-il?", S`$x^4$`, [S`$x^{3}$`, S`$x^{11}$`, S`$x^{7}$`], "7 − 3.", stripSvg([{ label: "haut x⁷", items: rep("x", 7), colors: [...rep("gray", 3), ...rep("violet", 4)] }, { label: "bas x³", items: rep("x", 3), color: "gray" }])),
  num("D'après le schéma (haut : 10 facteurs de y, bas : 4), entre l'exposant qui reste.", 6, "10 − 4.", stripSvg([{ label: "haut", items: rep("y", 10), colors: [...rep("gray", 4), ...rep("violet", 6)] }, { label: "bas", items: rep("y", 4), color: "gray" }])),
  num(S`Évalue $\frac{6^5}{3^5}$.`, 32, "(6/3)⁵ = 2⁵."),
  num(S`Évalue $(0.5)^3\times2^3$.`, 1, "(0.5 × 2)³."),
  num(S`$\frac{x^a\cdot x^4}{x^2}=x^9$. Entre $a$.`, 7, "a + 4 − 2 = 9."),
];
