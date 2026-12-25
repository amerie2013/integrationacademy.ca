// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/bank/em7_3.mjs — modifier i18n/, pas ce fichier.
// 7.3 Rational Exponents — 20 easy + 20 medium
import { mc, ms, num, tf, fill, stripSvg, eDoc, P, n2, n4 } from "./ek.mjs";
const S = String.raw;
const roots = eDoc([{ f: (x) => Math.sqrt(x), a: 0, color: "violet" }], { view: { xmin: -2, xmax: 70, ymin: -0.5, ymax: 9 }, step: { x: 8, y: 1 }, points: [P(64, 8, "(64, ?)")] });

export const E = [
  num(S`Évalue $25^{\frac12}$.`, 5, "√25."),
  num(S`Évalue $100^{\frac12}$.`, 10, "√100."),
  num(S`Évalue $8^{\frac13}$.`, 2, "∛8."),
  num(S`Évalue $1000^{\frac13}$.`, 10, "∛1000."),
  num(S`Évalue $16^{\frac14}$.`, 2, "⁴√16."),
  num(S`Évalue $32^{\frac15}$.`, 2, "⁵√32."),
  num(S`Évalue $4^{\frac32}$.`, 8, "2³."),
  num(S`Évalue $9^{\frac32}$.`, 27, "3³."),
  num(S`Évalue $8^{\frac23}$.`, 4, "2²."),
  n4(S`Évalue $4^{-\frac12}$ (forme décimale).`, 0.5, "1/2."),
  mc(S`$x^{\frac13}$ signifie …`, S`$\sqrt[3]{x}$`, [S`$\frac x3$`, S`$x^3$`, S`$3x$`], "Racine cubique."),
  mc(S`Dans $b^{\frac mn}$, le dénominateur $n$ indique …`, "quelle racine prendre", ["la puissance", "par quoi multiplier", "l'inverse"], "Racine."),
  tf(S`$49^{\frac12}=24.5$.`, false, "C'est 7."),
  tf(S`$(-8)^{\frac13}=-2$.`, true, "(−2)³ = −8."),
  fill(S`$b^{\frac12}$ est la ____ carrée de $b$.`, ["racine", "root"], "√b."),
  num("Le graphique montre y = x^(1/2). Entre y à x = 64.", 8, "√64.", roots),
  mc("D'après le graphique de y = x^(1/2), quel point y est situé?", "(64, 8)", ["(64, 32)", "(8, 64)", "(64, 4)"], "√64 = 8.", roots),
  num(S`Évalue $81^{\frac12}\times81^{\frac14}$ (nombre entier).`, 27, "9 × 3."),
  num(S`Évalue $27^{\frac13}+16^{\frac12}$.`, 7, "3 + 4."),
  n2(S`Évalue $2^{\frac12}$ à deux décimales près.`, Math.SQRT2, "√2."),
];

export const M = [
  num(S`Évalue $125^{\frac23}$.`, 25, "5²."),
  num(S`Évalue $16^{\frac54}$.`, 32, "2⁵."),
  num(S`Évalue $32^{\frac45}$.`, 16, "2⁴."),
  n4(S`Évalue $27^{-\frac23}$ (quatre décimales).`, Math.round((1 / 9) * 10000) / 10000, "1/9."),
  n4(S`Évalue $16^{-\frac34}$ (forme décimale).`, 0.125, "1/8."),
  n4(S`Évalue $\left(\frac{9}{25}\right)^{\frac12}$ (forme décimale).`, 0.6, "3/5."),
  n4(S`Évalue $\left(\frac{1}{8}\right)^{-\frac23}$.`, 4, "8^(2/3)."),
  num(S`Évalue $7^{\frac13}\times7^{\frac53}$.`, 49, "7²."),
  num(S`Évalue $\left(5^{\frac14}\right)^{8}$.`, 25, "5²."),
  num(S`Évalue $\frac{6^{\frac52}}{6^{\frac12}}$.`, 36, "6²."),
  mc(S`Simplifie $\left(x^{\frac34}\right)^{4}$.`, S`$x^3$`, [S`$x^{\frac{19}{4}}$`, S`$x^{\frac{3}{16}}$`, S`$x^{4}$`], "3/4 × 4."),
  mc(S`Écris $\sqrt[5]{a^{2}}$ sous forme de puissance.`, S`$a^{\frac25}$`, [S`$a^{\frac52}$`, S`$a^{10}$`, S`$a^{-\frac25}$`], "Racine 5, puissance 2."),
  ms(S`Choisis toutes les expressions égales à $4$.`, [S`$16^{\frac12}$`, S`$64^{\frac13}$`, S`$8^{\frac23}$`, S`$2^{\frac12}\times2^{\frac32}$`, S`$32^{\frac25}$`], [0, 1, 2, 3, 4], "Toutes valent 4."),
  tf(S`$(-64)^{\frac12}$ est un nombre réel.`, false, "Racine paire d'un nombre négatif."),
  fill(S`$b^{\frac mn}=\left(\sqrt[n]{b}\right)^{\square}$. La lettre manquante est ____.`, ["m"], "Puissance."),
  mc("Le schéma montre les étapes pour 81^(3/4). Quelle valeur est le résultat?", "27", ["9", "243", "60.75"], "⁴√81 = 3, puis le cube.", stripSvg([{ label: "⁴√81", items: ["3"], color: "green" }, { label: "cube", items: ["3", "3", "3"] }])),
  num("À l'aide du schéma, entre ⁴√81.", 3, "3⁴ = 81.", stripSvg([{ label: "⁴√81", items: ["?"], color: "green" }, { label: "cube", items: ["?", "?", "?"] }])),
  num(S`Résous $4^{x}=8$; entre $x$ sous forme décimale.`, 1.5, "2^(2x) = 2³."),
  n2(S`Un carré a une aire de $45$ cm$^2$. Entre la longueur de son côté $45^{\frac12}$ (deux décimales).`, Math.sqrt(45), "√45."),
  n2(S`Un cube a un volume de $200$ cm$^3$. Entre son arête $200^{\frac13}$ (deux décimales).`, Math.cbrt(200), "∛200."),
];
