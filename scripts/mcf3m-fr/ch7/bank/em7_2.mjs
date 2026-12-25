// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/bank/em7_2.mjs — modifier i18n/, pas ce fichier.
// 7.2 Zero and Negative Exponents — 20 easy + 20 medium
import { mc, ms, num, tf, fill, stripSvg, rep, eDoc, P, n4 } from "./ek.mjs";
const S = String.raw;
const two = eDoc([(x) => 2 ** x], { view: { xmin: -3.5, xmax: 3.5, ymin: -0.5, ymax: 9 }, step: { x: 1, y: 1 }, points: [P(-3, 0.125, "(−3, ?)"), P(0, 1, false), P(3, 8, false)] });

export const E = [
  num(S`Évalue $9^0$.`, 1, "b⁰ = 1."),
  num(S`Évalue $(-15)^0$.`, 1, "Base −15."),
  num(S`Évalue $-15^0$.`, -1, "−(15⁰)."),
  n4(S`Évalue $2^{-2}$ sous forme décimale.`, 0.25, "1/4."),
  n4(S`Évalue $5^{-1}$ sous forme décimale.`, 0.2, "1/5."),
  n4(S`Évalue $10^{-3}$ sous forme décimale.`, 0.001, "1/1000."),
  num(S`Évalue $\left(\frac12\right)^{-3}$.`, 8, "2³."),
  num(S`Évalue $\left(\frac13\right)^{-2}$.`, 9, "3²."),
  num(S`Évalue $4^{-1}\times4^{3}$.`, 16, "4²."),
  num(S`Évalue $\frac{7^{2}}{7^{3}}\times7$.`, 1, "7⁰."),
  mc(S`$3^{-2}$ est égal à …`, S`$\frac19$`, [S`$-9$`, S`$-6$`, S`$\frac16$`], "Inverse de 3²."),
  mc(S`$x^{-4}$ écrit avec un exposant positif est …`, S`$\frac1{x^4}$`, [S`$-x^4$`, S`$x^{\frac14}$`, S`$4x$`], "Inverse."),
  tf(S`Un exposant négatif rend toujours la valeur négative.`, false, "Il donne un inverse."),
  tf(S`$a^0=1$ pour tout $a$ non nul.`, true, "Exposant zéro."),
  fill(S`$b^{-n}=\frac{1}{b^{\square}}$. La lettre manquante est ____.`, ["n"], "Inverse de bⁿ."),
  n4("Le graphique montre y = 2ˣ. Entre la valeur de y à x = −3 (forme décimale).", 0.125, "1/8.", two),
  mc("À l'aide du graphique de y = 2ˣ, que vaut 2⁰?", "1", ["0", "2", "non défini"], "Ordonnée à l'origine.", two),
  num(S`Évalue $2^{-1}\times2^{4}$.`, 8, "2³."),
  n4(S`Évalue $(-2)^{-2}$ sous forme décimale.`, 0.25, "1/4."),
  num(S`Évalue $1^{-50}$.`, 1, "1 à n'importe quelle puissance."),
];

export const M = [
  n4(S`Évalue $\left(\frac45\right)^{-2}$ sous forme décimale.`, 1.5625, "(5/4)² = 25/16."),
  num(S`Évalue $\left(\frac23\right)^{-3}$ sous forme décimale.`, 3.375, "27/8."),
  n4(S`Évalue $(-5)^{-3}$ sous forme décimale.`, -0.008, "−1/125."),
  num(S`Évalue $\frac{6^{-2}}{6^{-4}}$.`, 36, "6²."),
  num(S`Évalue $(3^{-2})^{-1}$.`, 9, "3²."),
  num(S`Évalue $2^{-3}\times2^{-2}\times2^{8}$.`, 8, "2³."),
  n4(S`Évalue $3^{-1}+3^{-2}$ (quatre décimales).`, Math.round((1 / 3 + 1 / 9) * 10000) / 10000, "1/3 + 1/9 = 4/9."),
  num(S`Évalue $\left(2^{-1}+4^{-1}\right)^{-1}$ (quatre décimales).`, Math.round((4 / 3) * 10000) / 10000, "(3/4)⁻¹.", null, 0.0001),
  mc(S`Simplifie $\frac{x^{-2}y^{3}}{x^{4}y^{-1}}$.`, S`$\frac{y^4}{x^6}$`, [S`$\frac{y^2}{x^2}$`, S`$x^6y^4$`, S`$\frac{x^2}{y^4}$`], "x^(−6) y⁴."),
  mc(S`Simplifie $(2m^{-3})^{-2}$.`, S`$\frac{m^6}{4}$`, [S`$4m^6$`, S`$-4m^{6}$`, S`$\frac{4}{m^6}$`], "2⁻² m⁶."),
  ms(S`Choisis toutes les expressions égales à $\frac1{16}$.`, [S`$2^{-4}$`, S`$4^{-2}$`, S`$16^{-1}$`, S`$(-4)^{-2}$`, S`$-2^{4}$`], [0, 1, 2, 3], "−2⁴ = −16."),
  tf(S`$\left(\frac ab\right)^{-1}=\frac ba$.`, true, "Inverse."),
  tf(S`$5x^{-2}=\frac1{5x^2}$.`, false, "Seul x a l'exposant −2 : 5/x²."),
  fill(S`$\left(\frac{a}{b}\right)^{-n}=\left(\frac{\square}{a}\right)^{n}$. La lettre manquante est ____.`, ["b"], "Renverse."),
  mc("Le schéma montre les facteurs qui restent après la division de 5² par 5⁵. De quelle puissance s'agit-il?", S`$5^{-3}$`, [S`$5^{3}$`, S`$5^{-7}$`, S`$5^{7}$`], "2 − 5.", stripSvg([{ label: "haut 5²", items: rep("5", 2), color: "gray" }, { label: "bas 5⁵", items: rep("5", 5), colors: [...rep("gray", 2), ...rep("violet", 3)] }])),
  n4("À l'aide du même schéma, entre 5² ÷ 5⁵ sous forme décimale.", 0.008, "1/125.", stripSvg([{ label: "haut 5²", items: rep("5", 2), color: "gray" }, { label: "bas 5⁵", items: rep("5", 5), colors: [...rep("gray", 2), ...rep("violet", 3)] }])),
  num(S`Trouve $n$ : $3^{n}=\frac1{81}$.`, -4, "81 = 3⁴."),
  num(S`Trouve $n$ : $10^{n}=0.0001$.`, -4, "10⁻⁴."),
  num(S`Évalue $\frac{4^{0}+4^{-1}}{4^{-2}}$.`, 20, "(1 + 1/4) × 16."),
  num(S`Évalue $\left(\frac{1}{10}\right)^{-2}-10^{0}$.`, 99, "100 − 1."),
];
