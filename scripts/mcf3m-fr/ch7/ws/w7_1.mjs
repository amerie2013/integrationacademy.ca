// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/ws/w7_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 7.1 — The Laws of Exponents (teacher edition).
import { svgT } from "../../ws/figT.mjs";
import { stripSvg, rep } from "../efig.mjs";
const S = String.raw;
const ST = (rows, title = "", w = 7.6) => svgT(stripSvg(rows, title), w);

const EXAMPLES = [
  { title: "Loi du produit", q: S`Simplifie $2^3\times2^4$ et évalue.`, fig: ST([{ label: "2³", items: rep("2", 3) }, { label: "2⁴", items: rep("2", 4), color: "green" }, { label: "2⁷", items: rep("2", 7), colors: [...rep("violet", 3), ...rep("green", 4)] }]),
    steps: [S`$3+4=7$ facteurs : $2^7$.`, S`$2^7=128$. Vérification : $8\times16=128$ \checkmark`], ans: S`$2^7=128$` },
  { title: "Loi du quotient", q: S`Simplifie $\frac{10^8}{10^5}$ et évalue.`, fig: ST([{ label: "10⁸", items: rep("10", 8), colors: [...rep("gray", 5), ...rep("violet", 3)] }, { label: "10⁵", items: rep("10", 5), color: "gray" }]),
    steps: [S`Cinq facteurs s'annulent : $10^{8-5}=10^3$.`, S`$=1000$.`], ans: S`$10^3=1000$` },
  { title: "Puissance d'une puissance", q: S`Simplifie $(4^2)^3$ et évalue.`, fig: ST([{ label: "(4²)³", items: rep("4", 6), colors: ["violet", "violet", "green", "green", "blue", "blue"] }]),
    steps: [S`Trois groupes de deux : $4^{2\times3}=4^6$.`, S`$4^6=4096$.`], ans: S`$4^6=4096$` },
  { title: "Base négative", q: S`Simplifie $(-5)^2\times(-5)^3$ et évalue.`, fig: ST([{ label: "(−5)⁵", items: rep("−5", 5), colors: [...rep("violet", 2), ...rep("green", 3)] }]),
    steps: [S`$(-5)^{2+3}=(-5)^5$.`, S`Exposant impair, base négative : $-3125$.`], ans: S`$-3125$` },
  { title: "Base fractionnaire", q: S`Évalue $\frac{\left(\frac23\right)^4\times\left(\frac23\right)^2}{\left(\frac23\right)^5}$.`, fig: ST([{ label: "haut (2/3)⁶", items: rep("2/3", 6), colors: [...rep("gray", 5), "violet"] }, { label: "bas (2/3)⁵", items: rep("2/3", 5), color: "gray" }]),
    steps: [S`Haut : $\left(\frac23\right)^{6}$.`, S`Diviser : $\left(\frac23\right)^{1}=\frac23$.`], ans: S`$\frac23$` },
  { title: "Lois combinées", q: S`Évalue $\frac{3^2\times3^5}{(3^2)^2}$.`, fig: ST([{ label: "haut 3⁷", items: rep("3", 7), colors: [...rep("gray", 4), ...rep("violet", 3)] }, { label: "bas 3⁴", items: rep("3", 4), color: "gray" }]),
    steps: [S`Haut $3^7$, bas $3^4$.`, S`$3^{7-4}=3^3=27$.`], ans: S`$27$` },
  { title: "Variables", q: S`Simplifie $\frac{x^5\cdot x^7}{x^3}$.`, fig: ST([{ label: "haut x¹²", items: rep("x", 12), colors: [...rep("gray", 3), ...rep("violet", 9)] }, { label: "bas x³", items: rep("x", 3), color: "gray" }], "", 8.4),
    steps: [S`$x^{5+7}=x^{12}$.`, S`$x^{12-3}=x^9$.`], ans: S`$x^9$` },
  { title: "Puissance d'un produit", q: S`Simplifie $(-2a^2b^3)^3$.`, fig: ST([{ label: "coefficient", items: rep("−2", 3) }, { label: "a", items: rep("a²", 3), color: "green" }, { label: "b", items: rep("b³", 3), color: "blue" }]),
    steps: [S`$(-2)^3=-8$.`, S`$(a^2)^3=a^6$, $(b^3)^3=b^9$.`, S`$-8a^6b^9$.`], ans: S`$-8a^6b^9$` },
  { title: "Simplification complète", q: S`Simplifie $\frac{(6p^5q^3)(2pq^4)}{4p^3q^5}$.`, fig: ST([{ label: "p: 6 − 3", items: rep("p", 6), colors: [...rep("gray", 3), ...rep("violet", 3)] }, { label: "q: 7 − 5", items: rep("q", 7), colors: [...rep("gray", 5), ...rep("green", 2)] }]),
    steps: [S`Coefficients : $\frac{12}4=3$.`, S`$p^{6-3}=p^3$; $q^{7-5}=q^2$.`, S`$3p^3q^2$. Vérification $p=q=1$ : $\frac{12}{4}=3$ \checkmark`], ans: S`$3p^3q^2$` },
];

const PROBLEMS = [
  { level: 1, q: S`Écris sous forme d'une seule puissance : $7^3\times7^6$.`, ans: S`$7^9$` },
  { level: 1, q: S`Écris sous forme d'une seule puissance : $\frac{9^{10}}{9^4}$.`, ans: S`$9^6$` },
  { level: 1, q: S`Écris sous forme d'une seule puissance : $(11^3)^5$.`, ans: S`$11^{15}$` },
  { level: 2, q: S`Évalue $\frac{4^5\times4^2}{4^6}$.`, ans: S`$4$` },
  { level: 2, q: S`Évalue $\left(\frac12\right)^3\times\left(\frac12\right)^2$.`, ans: S`$\frac1{32}$` },
  { level: 2, q: S`Simplifie $(3x^4)^2$.`, ans: S`$9x^8$` },
  { level: 2, q: S`Simplifie $\frac{15m^7n^2}{5m^3n}$.`, ans: S`$3m^4n$` },
  { level: 2, q: S`Évalue $(-1)^{25}\times(-2)^4$.`, ans: S`$-16$` },
  { level: 3, space: 5, q: S`Évalue $\frac{(2^3)^4\times2^5}{(2^4)^4}$.`, ans: S`$2^{12+5-16}=2$` },
  { level: 3, space: 5, q: S`Simplifie $\frac{(2x^3y^2)^4}{(4x^5y^3)^2}$.`, ans: S`$\frac{16x^{12}y^8}{16x^{10}y^6}=x^2y^2$` },
  { level: 3, space: 5, q: S`Trouve $n$ si $25^3\times5^n=5^{10}$.`, ans: S`$5^{6+n}=5^{10}$: $n=4$` },
  { level: 3, space: 5, q: S`Un élève a écrit $3^4\times3^5=9^9$. Explique l'erreur et donne la bonne réponse.`, ans: S`on garde la base : $3^9=19\,683$` },
  { level: 3, space: 5, q: S`Montre que $\frac{6^5}{2^5}=3^5$ à l'aide de la loi de la puissance d'un quotient, puis évalue.`, ans: S`$\left(\frac62\right)^5=3^5=243$` },
];

export const WS = {
  code: "7.1",
  title: "Les lois des exposants",
  bigideas: S`Une puissance compte des facteurs égaux. Pour une même base : multiplier additionne les exposants ($b^m b^n=b^{m+n}$), diviser les soustrait ($b^m\div b^n=b^{m-n}$), et la puissance d'une puissance les multiplie ($(b^m)^n=b^{mn}$). La puissance d'un produit ou d'un quotient applique l'exposant à chaque facteur : $(ab)^n=a^nb^n$, $\left(\frac ab\right)^n=\frac{a^n}{b^n}$.`,
  goals: ["Expliquer les lois en comptant les facteurs.", "Simplifier des puissances numériques.", "Simplifier des puissances algébriques.", "Simplifier avant d'évaluer."],
  curriculum: "B1.3",
  vocab: [["Puissance", "$b^n$"], ["Loi du produit", "$b^mb^n=b^{m+n}$"], ["Loi du quotient", "$b^m\\div b^n=b^{m-n}$"], ["Puissance d'une puissance", "$(b^m)^n=b^{mn}$"]],
  hook: S`Sans calculatrice, lequel est le plus grand : $2^{30}$ ou $4^{14}$?`,
  concepts: [
    ["1. Compter les facteurs", S`$5^3\times5^2=(5\cdot5\cdot5)(5\cdot5)=5^5$.
${ST([{ label: "5³ × 5²", items: rep("5", 5), colors: [...rep("violet", 3), ...rep("green", 2)] }])}`],
    ["2. Les lois", S`Même base seulement. Les coefficients se multiplient ou se divisent normalement.`],
  ],
  tips: ["Garde la base; change l'exposant.", "$(2x)^3=8x^3$, et non $2x^3$.", "Attention aux parenthèses avec les bases négatives."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
