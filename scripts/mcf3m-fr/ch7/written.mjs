// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/written.mjs — modifier i18n/, pas ce fichier.
// MCF3M chapter 7 written-response questions (Part C of printed tests), each with a figure and a marking guide.
import { stripSvg, rep, eDoc, P } from "./efig.mjs";
import { lesson } from "../plan.mjs";
const S = String.raw;
const W = (code, difficulty, points, prompt, feedback, fig) => ({ topic: lesson(code).full, difficulty, points, prompt, feedback, kind: "long_answer", answer: null, choices: null, fig });
const f = (v) => v.toFixed(2);
const eg = (fn, view, step, o = {}) => eDoc([{ f: fn, color: "violet" }, ...(o.more ?? [])], { view, step, points: o.points ?? [], lines: o.lines ?? [], xlabel: o.xlabel ?? "x", ylabel: o.ylabel ?? "y" });
const below = (fn, lim) => { let t = 0; while (fn(t) >= lim) t++; return t; };
const above = (fn, lim) => { let t = 0; while (fn(t) <= lim) t++; return t; };

export const WRITTEN = [
  W("7.1", "medium", 4, S`(a) Sers-toi du schéma pour expliquer la loi du quotient pour $\frac{5^6}{5^2}$. (b) Évalue $\frac{3^5\times3^4}{(3^2)^3}$. (c) Simplifie $(4x^2y)^3$.`,
    S`(a) deux facteurs s'annulent, il reste $5^{4}$. (b) $3^{9-6}=27$. (c) $64x^6y^3$. [1, 2, 1.]`,
    stripSvg([{ label: "5⁶", items: rep("5", 6), colors: [...rep("gray", 2), ...rep("violet", 4)] }, { label: "5²", items: rep("5", 2), color: "gray" }])),
  W("7.1", "hard", 5, S`(a) Évalue $\frac{16^3\times8^2}{4^7}$. (b) Simplifie $\frac{(2a^3b^2)^4}{8a^{10}b^5}$. (c) Trouve $n$ si $27^n=3^{12}$.`,
    S`(a) $\frac{2^{12}\times2^{6}}{2^{14}}=16$. (b) $\frac{16a^{12}b^8}{8a^{10}b^5}=2a^2b^3$. (c) $3n=12$, $n=4$. [2, 2, 1.]`,
    stripSvg([{ label: "16³ = 2¹²", items: ["2¹²"] }, { label: "8² = 2⁶", items: ["2⁶"], color: "green" }, { label: "4⁷ = 2¹⁴", items: ["2¹⁴"], color: "gray" }])),
  W("7.2", "medium", 4, S`(a) Sers-toi de la régularité du graphique de $y=2^x$ pour expliquer pourquoi $2^0=1$ et $2^{-2}=\frac14$. (b) Évalue $\left(\frac34\right)^{-2}$ et $(-5)^{-2}$.`,
    S`(a) chaque pas vers la gauche divise par deux : $2,1,\frac12,\frac14$. (b) $\frac{16}9$; $\frac1{25}$. [2, 2.]`,
    eg((x) => 2 ** x, { xmin: -3, xmax: 3.3, ymin: -0.5, ymax: 9 }, { x: 1, y: 1 }, { points: [P(-2, 0.25, "(−2, 1/4)"), P(0, 1, "(0, 1)"), P(1, 2, "(1, 2)")] })),
  W("7.2", "hard", 5, S`(a) Évalue $\frac{3^{-2}\times9^{2}}{27^{-1}}$. (b) Simplifie $\left(\frac{2x^{-1}y^{3}}{x^{2}y^{-1}}\right)^{-2}$ avec des exposants positifs. (c) Évalue $\left(5^{-1}-10^{-1}\right)^{-1}$.`,
    S`(a) $3^{-2+4+3}=243$. (b) à l'intérieur $2x^{-3}y^4$; réponse $\frac{x^6}{4y^8}$. (c) $\left(\frac1{10}\right)^{-1}=10$. [2, 2, 1.]`,
    stripSvg([{ label: "exposants de 3", items: ["−2", "+4", "+3", "=", "5"] }])),
  W("7.3", "medium", 4, S`(a) Explique pourquoi $49^{\frac12}=7$. (b) Évalue $27^{\frac43}$ et $16^{-\frac32}$. (c) Écris $\sqrt[3]{x^{2}}$ sous forme de puissance.`,
    S`(a) $49^{\frac12}\cdot49^{\frac12}=49$, donc son carré est $49$. (b) $81$; $\frac1{64}$. (c) $x^{\frac23}$. [1, 2, 1.]`,
    eDoc([{ f: (x) => Math.sqrt(x), a: 0, color: "violet" }], { view: { xmin: -2, xmax: 55, ymin: -0.5, ymax: 8 }, step: { x: 7, y: 1 }, points: [P(49, 7, "(49, 7)")] })),
  W("7.3", "hard", 5, S`(a) Évalue $\left(\frac{16}{625}\right)^{-\frac34}$. (b) Résous $25^{x}=125$. (c) Un cube a un volume de $512$ cm³; utilise des exposants pour trouver son aire totale.`,
    S`(a) $\left(\frac{625}{16}\right)^{\frac34}=\frac{125}8$. (b) $5^{2x}=5^3$, $x=\frac32$. (c) arête $8$, aire $6(64)=384$ cm². [2, 2, 1.]`,
    eg((v) => Math.cbrt(v), { xmin: -10, xmax: 560, ymin: -0.5, ymax: 9 }, { x: 64, y: 1 }, { points: [P(512, 8, "(512, 8)")], xlabel: "V", ylabel: "s" })),
  W("7.4", "medium", 4, S`(a) Trace $y=\left(\frac12\right)^x$ pour $-3\le x\le3$. (b) Donne le domaine, l'image, la coordonnée $y$ à l'origine et l'asymptote. (c) Est-ce une croissance ou une décroissance?`,
    S`(a) points $(-3,8),(0,1),(3,\frac18)$. (b) tous les réels; $y>0$; $1$; $y=0$. (c) décroissance. [2, 1, 1.]`,
    eg((x) => 0.5 ** x, { xmin: -3.5, xmax: 3.5, ymin: -0.5, ymax: 9 }, { x: 1, y: 1 })),
  W("7.4", "hard", 5, S`Le graphique passe par $(0,\,5)$ et $(2,\,45)$. (a) Trouve $y=a\cdot b^x$. (b) Trouve $y$ à $x=3$ et $x=-1$. (c) Montre à l'aide d'une table pourquoi ce n'est pas une fonction du second degré.`,
    S`(a) $a=5$, $b=3$ : $y=5(3)^x$. (b) $135$; $\frac53$. (c) valeurs $5,15,45,135$ : rapports constants $3$, deuxièmes différences $20,60$ non constantes. [2, 2, 1.]`,
    eg((x) => 5 * 3 ** x, { xmin: -1.5, xmax: 3.2, ymin: -10, ymax: 150 }, { x: 0.5, y: 10 }, { points: [P(0, 5, "(0, 5)"), P(2, 45, "(2, 45)")] })),
  W("7.5", "medium", 4, S`Une ville de $14\,000$ habitants croît de $3.5\%$ par an. (a) Écris un modèle. (b) Trouve la population après $8$ ans. (c) En quelle année dépasse-t-elle $20\,000$ pour la première fois?`,
    S`(a) $P=14\,000(1.035)^t$. (b) $\approx${Math.round(14000 * 1.035 ** 8)}$. (c) année $${above((t) => 14000 * 1.035 ** t, 20000)}$. [1, 1, 2.]`,
    eg((t) => 14000 * 1.035 ** t, { xmin: 0, xmax: 20, ymin: 12000, ymax: 30000 }, { x: 2, y: 2000 }, { lines: [{ m: 0, b: 20000, color: "green", dash: true }], xlabel: "t", ylabel: "P" })),
  W("7.5", "hard", 5, S`La culture A commence avec $200$ cellules et double toutes les $4$ h. La culture B commence avec $1600$ et croît de $10\%$ par heure. (a) Écris les deux modèles. (b) Laquelle est la plus grande après $24$ h? (c) Après combien d'heures entières A dépasse-t-elle B pour la première fois?`,
    S`(a) $A=200\cdot2^{t/4}$, $B=1600(1.1)^t$. (b) A $=12\,800$, B $\approx${Math.round(1600 * 1.1 ** 24)}$: B. (c) $t=${above((t) => 200 * 2 ** (t / 4) - 1600 * 1.1 ** t, 0)}$. [2, 1, 2.]`,
    eDoc([{ f: (t) => 200 * 2 ** (t / 4), color: "violet" }, { f: (t) => 1600 * 1.1 ** t, color: "green" }], { view: { xmin: 0, xmax: 50, ymin: 0, ymax: 200000 }, step: { x: 5, y: 20000 }, xlabel: "t (h)", ylabel: "N" })),
  W("7.6", "medium", 4, S`Une voiture de $28\,000$ dollars perd $16\%$ de sa valeur chaque année. (a) Écris un modèle. (b) Trouve sa valeur après $4$ ans. (c) Après combien d'années entières vaut-elle moins de la moitié pour la première fois?`,
    S`(a) $V=28\,000(0.84)^t$. (b) $\approx${f(28000 * 0.84 ** 4)}$ dollars. (c) $${below((t) => 0.84 ** t, 0.5)}$ ans. [1, 1, 2.]`,
    eg((t) => 28000 * 0.84 ** t, { xmin: 0, xmax: 10, ymin: 0, ymax: 30000 }, { x: 1, y: 5000 }, { lines: [{ m: 0, b: 14000, color: "green", dash: true }], xlabel: "t", ylabel: "V" })),
  W("7.6", "hard", 5, S`Un chocolat chaud à $88$ °C refroidit dans une pièce à $22$ °C; la différence diminue de moitié toutes les $7$ min. (a) Écris un modèle. (b) Trouve la température à $21$ min. (c) Quand est-il au-dessous de $30$ °C pour la première fois (minutes entières)? (d) Pourquoi n'atteint-il jamais $22$ °C?`,
    S`(a) $T=22+66\left(\frac12\right)^{t/7}$. (b) $22+66\times\frac18=30.25$ °C. (c) $${below((t) => 22 + 66 * 0.5 ** (t / 7), 30)}$ min. (d) la différence ne fait que diminuer de moitié. [1, 1, 2, 1.]`,
    eg((t) => 22 + 66 * 0.5 ** (t / 7), { xmin: 0, xmax: 42, ymin: 0, ymax: 95 }, { x: 7, y: 10 }, { lines: [{ m: 0, b: 22, color: "red", dash: true }], xlabel: "t (min)", ylabel: "T" })),
];
