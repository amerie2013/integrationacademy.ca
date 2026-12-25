// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/bank/h7_3.mjs — modifier i18n/, pas ce fichier.
// 7.3 Rational Exponents — 20 hard questions
import { mc, ms, num, tf, stripSvg, eDoc, P, n2, n4 } from "./ek.mjs";
const S = String.raw;

export const TOPIC = "7.3 Les exposants rationnels";
export const Q = [
  num(S`Évalue $\frac{16^{\frac34}\times27^{\frac23}}{6^{2}}$.`, 2, "8 × 9 ÷ 36."),
  num(S`Évalue $\left(\frac{32}{243}\right)^{-\frac25}$ (forme décimale).`, 2.25, "(243/32)^(2/5) = (3/2)²."),
  num(S`Évalue $(-27)^{\frac23}+(-8)^{\frac13}$.`, 7, "9 − 2.", stripSvg([{ label: "(−27)^(2/3)", items: ["∛ = −3", "² = 9"] }, { label: "(−8)^(1/3)", items: ["−2"], color: "green" }])),
  num(S`Résous $27^{x}=9$ (forme décimale, quatre décimales).`, Math.round((2 / 3) * 10000) / 10000, "3^(3x) = 3².", null),
  num(S`Résous $8^{x}=\frac{1}{4}$ (forme décimale, quatre décimales).`, Math.round((-2 / 3) * 10000) / 10000, "2^(3x) = 2⁻²."),
  mc(S`Simplifie $\frac{\left(a^{\frac23}b^{-\frac12}\right)^{6}}{a^{2}b^{-4}}$.`, S`$a^{2}b$`, [S`$a^{2}b^{-1}$`, S`$a^{6}b$`, S`$\frac{a^{2}}{b^{7}}$`], "a⁴b⁻³ ÷ a²b⁻⁴."),
  num(S`Évalue $\left(0.0016\right)^{\frac14}$ (forme décimale).`, 0.2, "0.2⁴ = 0.0016.", null),
  n4(S`Évalue $(0.027)^{-\frac13}$ (quatre décimales).`, Math.round((10 / 3) * 10000) / 10000, "(0.3)⁻¹."),
  ms(S`Choisis tous les énoncés VRAIS.`, [S`$\left(a^{\frac12}\right)^{2}=a$ pour $a\ge0$`, S`$a^{\frac12}+a^{\frac12}=a$`, S`$8^{\frac13}\times8^{\frac23}=8$`, S`$x^{\frac23}=\sqrt[3]{x^{2}}$`], [0, 2, 3], "2√a ≠ a en général."),
  tf(S`$\left(16^{\frac12}\right)^{\frac12}=2$.`, true, "√4."),
  n2("Le graphique montre y = x^(3/2). Entre y à x = 6 (deux décimales).", 6 ** 1.5, "6√6.", eDoc([{ f: (x) => x ** 1.5, a: 0, color: "violet" }], { view: { xmin: -0.5, xmax: 8, ymin: -1, ymax: 24 }, step: { x: 1, y: 2 }, points: [P(4, 8, "(4, 8)"), P(6, 14.7, "(6, ?)")] })),
  num("D'après le même graphique de y = x^(3/2), entre la valeur de x où y = 8.", 4, "x^(3/2) = 8 → x = 8^(2/3).", eDoc([{ f: (x) => x ** 1.5, a: 0, color: "violet" }], { view: { xmin: -0.5, xmax: 8, ymin: -1, ymax: 24 }, step: { x: 1, y: 2 }, lines: [{ m: 0, b: 8, color: "green", dash: true }] })),
  n2(S`Un cube a une aire totale de $150$ cm$^2$. Trouve son volume à l'aide de $V=\left(\frac{A}{6}\right)^{\frac32}$.`, 125, "25^(3/2)."),
  n2(S`Un réservoir en forme de sphère doit contenir $V$ litres. Si son rayon est $r=\left(\frac{3V}{4\pi}\right)^{\frac13}$, entre $r$ pour $V=500$ (deux décimales).`, Math.cbrt((3 * 500) / (4 * Math.PI)), "Racine cubique."),
  num(S`Évalue $\frac{9^{\frac32}-4^{\frac32}}{5^{0}}$.`, 19, "27 − 8."),
  num(S`Trouve $n$ : $\sqrt{2}\times\sqrt[3]{2}=2^{n}$ (quatre décimales).`, Math.round((5 / 6) * 10000) / 10000, "1/2 + 1/3 = 5/6."),
  mc("Le schéma montre 2^(1/2) · 2^(1/2) · 2^(1/2) · 2^(1/2). Quel est le produit?", "4", ["2", "√8", "16"], "2^2.", stripSvg([{ label: "facteurs", items: ["2^½", "2^½", "2^½", "2^½"] }])),
  num(S`Évalue $\left(\frac{1}{16}\right)^{-\frac14}+\left(\frac{1}{27}\right)^{-\frac13}$.`, 5, "2 + 3."),
  num(S`Si $x^{\frac23}=9$ et $x>0$, trouve $x$.`, 27, "x = 9^(3/2)."),
  num(S`Si $x^{-\frac12}=\frac15$, trouve $x$.`, 25, "√x = 5.", stripSvg([{ label: "x^(−1/2) = 1/5", items: ["√x", "=", "5"] }])),
];
