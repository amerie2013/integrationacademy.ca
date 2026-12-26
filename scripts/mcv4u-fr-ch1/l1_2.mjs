// MCV4U-FR 1.2 — Taux de variation à partir d'équations : le quotient de différence (f(a + h) − f(a))/h, tables avec et
// sans simplification, taux instantanés exacts pour des fonctions polynomiales, rationnelles et racines, et tangentes
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane } from "./lib.mjs";
import { lessonId } from "../mcv4u-fr/common.mjs";
import { tv } from "../mcr3u-extables.mjs";

export const TITLE = "1.2 Taux de variation à partir d'équations";
export const ID = lessonId(1, 2);

const S = String.raw;
export const blocks = () => [
  intro({
    icon: "🧮",
    title: "Taux de variation à partir d'équations",
    overview: S`Quand une fonction a une équation, la pente de la sécante de \(x=a\) à \(x=a+h\) peut s'écrire comme une seule expression, le <strong>quotient de différence</strong> \(\dfrac{f(a+h)-f(a)}{h}\). En remplaçant \(h\) par de petites valeurs, on estime le taux instantané; mais si tu <em>simplifies</em> d'abord l'expression, de sorte que \(h\) disparaisse du dénominateur, tu peux faire tendre \(h\) vers 0 et obtenir la valeur exacte. C'est l'algèbre qui se cache derrière chaque dérivée du cours.`,
    goals: [
      "écrire le quotient de différence d'une fonction en x = a;",
      "estimer des taux instantanés en remplaçant h par de petites valeurs (sans simplifier);",
      "simplifier le quotient de différence et faire tendre h vers 0 pour obtenir le taux exact;",
      "traiter des fonctions polynomiales, rationnelles et racines carrées;",
      "écrire l'équation d'une tangente.",
    ],
    curriculum: "A1.3, A1.5 (relier le taux moyen sur [a, a + h] à (f(a + h) − f(a))/h et le taux instantané à sa limite), A1.6 (comparer le calcul du taux instantané avec et sans simplification avant de remplacer h par des valeurs qui tendent vers 0)",
    prior: [
      [S`Développe \((2+h)^2\).`, S`\(4+4h+h^2\).`],
      [S`Simplifie \(\frac{6h+h^2}{h}\) pour \(h\ne0\).`, S`\(6+h\).`],
      [S`Rationalise \(\frac{1}{\sqrt5+2}\).`, S`\(\sqrt5-2\).`],
    ],
    words: [
      ["Quotient de différence (taux d'accroissement)", "\\(\\frac{f(a+h)-f(a)}{h}\\)", "pente de la sécante de a à a + h"],
      ["h", "la variation horizontale de la sécante; peut être positive ou négative", ""],
      ["Simplifier d'abord", "éliminer le facteur h avant de faire tendre h vers 0", ""],
      ["Tangente", "\\(y-f(a)=m(x-a)\\), où m est le taux instantané", ""],
    ],
  }),

  section("📌 Le quotient de différence", S`
  ${plane({ view: { xmin: -0.5, xmax: 4, ymin: -1, ymax: 14 }, curves: [{ f: (x) => x * x, color: "violet" }, { f: (x) => 1 + 3 * (x - 1), color: "amber" }, { f: (x) => 1 + 2 * (x - 1), color: "green" }], points: [{ x: 1, y: 1, label: "(a, f(a))", color: "red" }, { x: 2, y: 4, label: "(a + h, f(a + h))", color: "amber" }], step: { x: 0.5, y: 2 } }, "y = x², a = 1, h = 1 : la sécante a une pente de (4 − 1)/1 = 3 = 2a + h; quand h → 0, elle s'approche de la pente de la tangente, 2.")}
  ${table(["h", "1", "0.1", "0.01", "0.001", "simplifié : 2 + h"], [
    ["(f(1 + h) − f(1))/h pour f(x) = x²", "3", "2.1", "2.01", "2.001", "→ 2 quand h → 0"],
  ])}
  ${keyIdea(S`Sans simplifier, tu peux seulement remplacer \(h\) par des valeurs \(h\ne0\) et observer une régularité. Après la simplification, \(h\) ne divise plus rien; poser \(h=0\) donne alors le taux instantané exact : \(\displaystyle\lim_{h\to0}\frac{f(a+h)-f(a)}{h}\).`)}`),

  section("📌 Explore", S`<p>Choisis une fonction, un point \(a\) et une variation horizontale \(h\). La sécante orange a une pente égale au quotient de différence; la table montre sa valeur des deux côtés quand \(h\) diminue.</p>`),

  widget("differenceQuotient", { init: { fn: "cube", a: 1, h: 0.8 } }),

  section("📌 Outils algébriques", S`
  <p>Polynômes : développe \(f(a+h)\), soustrais, puis mets \(h\) en évidence. Fonctions rationnelles : réduis au même dénominateur pour obtenir une seule fraction. Racines carrées : multiplie par le conjugué.</p>
  ${watchOut([
    "f(a + h) veut dire remplacer x par a + h partout où x apparaît — et non f(a) + h.",
    "Soustrais TOUT f(a) : utilise des parenthèses.",
    "N'élimine h qu'après qu'il est devenu un facteur de chaque terme du numérateur.",
    "Tu ne peux pas poser h = 0 avant de simplifier : 0/0 est non défini.",
    "La tangente a aussi besoin d'un point : (a, f(a)).",
  ])}`),

  examples([
    ["Une fonction du second degré", S`Trouve le taux de variation instantané de \(f(x)=3x^2-x\) en \(x=2\).`,
      [S`<b>Règle.</b> Le taux instantané à \(x=a\) est la valeur dont s'approche le quotient de différence \(\dfrac{f(a+h)-f(a)}{h}\) quand \(h\to0\). C'est la pente de la sécante de \(x=a\) à \(x=a+h\); quand \(h\) rétrécit, la sécante devient la tangente.`,
        S`<b>Les deux valeurs de la fonction.</b> \(f(2)=3(4)-2=10\). Développe avec soin : \(f(2+h)=3(2+h)^2-(2+h)=3(4+4h+h^2)-2-h=10+11h+3h^2\).`,
        S`<b>Forme le quotient.</b> \(\dfrac{f(2+h)-f(2)}{h}=\dfrac{10+11h+3h^2-10}{h}=\dfrac{11h+3h^2}{h}\).`,
        S`<b>Simplifie avant de faire tendre \(h\to0\).</b> On peut diviser par \(h\) parce que \(h\ne0\) dans une sécante : \(\dfrac{h(11+3h)}{h}=11+3h\).`,
        S`<b>Fais tendre \(h\to0\).</b> \(11+3h\to11\). La tangente à la parabole en \((2,10)\) a une pente de 11.`,
        S`<b>Vérification numérique.</b> Avec \(h=0.01\) : \(f(2.01)=3(4.0401)-2.01=10.1103\), et \(\frac{10.1103-10}{0.01}=11.03=11+3(0.01)\) ✓`],
      S`\(11\)`,
      plane({ view: { xmin: -1, xmax: 3.2, ymin: -3, ymax: 24 }, curves: [{ f: (x) => 3 * x * x - x, color: "violet", label: "f(x) = 3x² − x" }, { f: (x) => 10 + 11 * (x - 2), a: 1, b: 3, color: "green", label: "tangente : pente 11" }], points: [{ x: 2, y: 10, label: "(2, 10)", color: "red" }], step: { x: 0.5, y: 4 } }, "la tangente en (2, 10) monte de 11 pour chaque unité vers la droite")],
    ["Avec et sans simplification", S`Pour \(f(x)=x^3\) en \(a=1\), calcule le quotient pour \(h=0.1, 0.01, 0.001\), puis simplifie-le.`,
      [S`<b>Deux façons de trouver une limite.</b> Les nombres peuvent <em>suggérer</em> la valeur dont s'approche le quotient; l'algèbre peut la <em>prouver</em>. On fait les deux, puis on compare.`,
        S`<b>Numériquement.</b> \(f(1)=1\). ${tv(["\\(h\\)", "0.1", "0.01", "0.001"], ["\\(f(1+h)\\)", "1.331", "1.030301", "1.003003001"], ["\\(\\dfrac{f(1+h)-1}{h}\\)", "3.31", "3.0301", "3.003001"])} Les quotients s'approchent de plus en plus de 3.`,
        S`<b>Algébriquement.</b> Développe le cube : \((1+h)^3=1+3h+3h^2+h^3\). Alors \(\dfrac{(1+h)^3-1}{h}=\dfrac{3h+3h^2+h^3}{h}=3+3h+h^2\) pour \(h\ne0\).`,
        S`<b>Fais tendre \(h\to0\).</b> \(3+3h+h^2\to3+0+0=3\).`,
        S`<b>Compare.</b> La formule \(3+3h+h^2\) explique chaque nombre du tableau : pour \(h=0.1\), elle donne \(3+0.3+0.01=3.31\) ✓. Le tableau montrait seulement la tendance; l'algèbre montre que la limite est <em>exactement</em> 3.`],
      S`les nombres suggèrent 3; la simplification prouve que c'est exactement 3`,
      plane({ view: { xmin: -0.5, xmax: 1.8, ymin: -1, ymax: 5 }, curves: [{ f: (x) => x ** 3, color: "violet", label: "f(x) = x³" }, { f: (x) => 1 + 3.31 * (x - 1), a: 0.6, b: 1.6, color: "amber" }, { f: (x) => 1 + 3 * (x - 1), color: "green", label: "tangente y = 3x − 2" }], points: [{ x: 1, y: 1, label: "(1, 1)", color: "red" }, { x: 1.1, y: 1.331, color: "amber" }], step: { x: 0.5, y: 1 } }, "la sécante ambrée (h = 0.1, pente 3.31) est déjà près de la tangente verte (pente 3)")],
    ["Une vitesse", S`La hauteur d'une balle est \(h(t)=-4.9t^2+20t\) m. Trouve sa vitesse à \(t=2\).`,
      [S`<b>Signification.</b> La vitesse est le taux de variation instantané de la hauteur; il faut donc \(\displaystyle\lim_{k\to0}\frac{h(2+k)-h(2)}{k}\). On utilise \(k\) pour l'accroissement parce que \(h\) désigne déjà la fonction hauteur.`,
        S`<b>Les valeurs.</b> \(h(2)=-4.9(4)+40=20.4\). \(h(2+k)=-4.9(4+4k+k^2)+40+20k=20.4+0.4k-4.9k^2\).`,
        S`<b>Quotient.</b> \(\dfrac{h(2+k)-h(2)}{k}=\dfrac{0.4k-4.9k^2}{k}=0.4-4.9k\).`,
        S`<b>Limite.</b> Quand \(k\to0\), \(0.4-4.9k\to0.4\) m/s.`,
        S`<b>Interprète.</b> La vitesse est positive mais petite : la balle monte encore, juste avant le sommet. Au sommet, la vitesse est 0. D'après \(20-9.8t=0\) (la même méthode à un temps quelconque), cela se produit à \(t\approx2.04\) s, juste après \(t=2\) ✓`],
      S`0.4 m/s (elle monte encore, presque au sommet)`,
      plane({ view: { xmin: 0, xmax: 4.3, ymin: 0, ymax: 24 }, curves: [{ f: (t) => -4.9 * t * t + 20 * t, a: 0, b: 4.08, color: "violet", label: "h(t) = −4.9t² + 20t" }, { f: (t) => 20.4 + 0.4 * (t - 2), a: 1, b: 3, color: "green", label: "pente 0.4" }], points: [{ x: 2, y: 20.4, label: "(2, 20.4)", color: "red" }], step: { x: 0.5, y: 4 }, xlabel: "t (s)", ylabel: "h (m)" }, "près du sommet, la tangente est presque horizontale")],
    ["Une fonction rationnelle", S`Trouve le taux de variation instantané de \(f(x)=\dfrac2x\) en \(x=1\).`,
      [S`<b>Mise en place.</b> \(f(1)=2\) et \(f(1+h)=\dfrac{2}{1+h}\). Le quotient de différence est \(\dfrac{\frac{2}{1+h}-2}{h}\).`,
        S`<b>Combine les fractions du numérateur.</b> Utilise le dénominateur commun \(1+h\) : \(\dfrac{2}{1+h}-2=\dfrac{2-2(1+h)}{1+h}=\dfrac{-2h}{1+h}\).`,
        S`<b>Divise par \(h\).</b> \(\dfrac{-2h}{1+h}\cdot\dfrac1h=\dfrac{-2}{1+h}\) (permis, car \(h\ne0\)).`,
        S`<b>Fais tendre \(h\to0\).</b> \(\dfrac{-2}{1+h}\to\dfrac{-2}{1}=-2\).`,
        S`<b>Interprète.</b> Le taux est négatif, ce qui concorde avec le graphique : \(y=\frac2x\) diminue quand \(x\) augmente, pour \(x\gt0\).`,
        S`<b>Vérification.</b> \(h=0.01\) : \(\frac{2/1.01-2}{0.01}=\frac{1.980198-2}{0.01}\approx-1.98\), près de \(-2\) ✓`],
      S`\(-2\)`,
      plane({ view: { xmin: 0, xmax: 4, ymin: 0, ymax: 6 }, curves: [{ f: (x) => 2 / x, a: 0.34, b: 4, color: "violet", label: "f(x) = 2/x" }, { f: (x) => 2 - 2 * (x - 1), color: "green", label: "tangente y = 4 − 2x" }], points: [{ x: 1, y: 2, label: "(1, 2)", color: "red" }], step: { x: 0.5, y: 1 } })],
    ["Une racine carrée", S`Trouve le taux de variation instantané de \(f(x)=\sqrt x\) en \(x=4\).`,
      [S`<b>Mise en place.</b> \(\dfrac{f(4+h)-f(4)}{h}=\dfrac{\sqrt{4+h}-2}{h}\). La substitution de \(h=0\) donne \(\frac00\); il faut donc d'abord récrire l'expression.`,
        S`<b>Rationalise le numérateur.</b> Multiplie le haut et le bas par le conjugué \(\sqrt{4+h}+2\). Le haut devient une différence de carrés : \((\sqrt{4+h})^2-2^2=(4+h)-4=h\).`,
        S`<b>Simplifie.</b> \(\dfrac{h}{h(\sqrt{4+h}+2)}=\dfrac{1}{\sqrt{4+h}+2}\).`,
        S`<b>Fais tendre \(h\to0\).</b> \(\dfrac{1}{\sqrt4+2}=\dfrac14\).`,
        S`<b>Vérification.</b> \(h=0.01\) : \(\sqrt{4.01}\approx2.0024984\), quotient \(\approx\frac{0.0024984}{0.01}=0.24984\approx0.25\) ✓. La tangente en \((4,2)\) est \(y=2+\tfrac14(x-4)=\tfrac14x+1\).`],
      S`\(\tfrac14\)`,
      plane({ view: { xmin: -0.5, xmax: 9, ymin: -0.5, ymax: 4 }, curves: [{ f: (x) => Math.sqrt(x), a: 0, b: 9, color: "violet", label: "f(x) = √x" }, { f: (x) => 0.25 * x + 1, color: "green", label: "tangente y = ¼x + 1" }], points: [{ x: 4, y: 2, label: "(4, 2)", color: "red" }], step: { x: 1, y: 1 } })],
  ]),

  practice([
    q("limite", S`Pour \(f(x)=x^2\) en \(a=5\), le quotient simplifié est \(10+h\). Quel est le taux instantané?`, num(10),
      "Fais tendre h vers 0.", [S`\(10+0\).`], S`\(10\)`),
    q("affine", S`Quel est le taux de variation instantané de \(f(x)=4x-7\) en \(x=3\)?`, num(4),
      "Une droite a le même taux partout.", [S`\(\frac{4h}{h}=4\).`], S`\(4\)`),
    q("quotient", S`Évalue \(\dfrac{f(1+h)-f(1)}{h}\) pour \(f(x)=x^2+2x\) et \(h=0.1\).`, num(4.1, 0.0001),
      "f(1.1) = 3.41, f(1) = 3.", [S`\(\frac{0.41}{0.1}\).`], S`\(4.1\)`),
    q("cubique", S`Trouve le taux de variation instantané de \(f(x)=x^3\) en \(x=2\).`, num(12),
      "Développe (2 + h)³.", [S`\(\frac{12h+6h^2+h^3}{h}\to12\).`], S`\(12\)`),
    q("tangente", S`Laquelle est la tangente à \(y=x^2\) en \(x=-1\)?`, choice([S`\(y=-2x-1\)`, S`\(y=-2x+1\)`, S`\(y=2x+1\)`, S`\(y=-x\)`], 0),
      "Pente 2a = −2, passant par (−1, 1).", [S`\(y-1=-2(x+1)\).`], S`\(y=-2x-1\)`),
  ]),

  ...hard([
    ["Un point quelconque", S`Pour \(f(x)=x^2-4x\), trouve le taux instantané en \(x=a\). Où la tangente est-elle horizontale, et où sa pente vaut-elle 6?`,
      [S`\(\dfrac{(a+h)^2-4(a+h)-(a^2-4a)}{h}=\dfrac{2ah+h^2-4h}{h}=2a+h-4\to2a-4\).`, S`Horizontale : \(2a-4=0\Rightarrow a=2\), point \((2,-4)\). Pente 6 : \(2a-4=6\Rightarrow a=5\), point \((5,5)\).`],
      S`taux \(2a-4\); horizontale en \((2,-4)\); pente 6 en \((5,5)\)`,
      plane({ view: { xmin: -1, xmax: 6, ymin: -6, ymax: 8 }, curves: [{ f: (x) => x * x - 4 * x, color: "violet" }, { f: () => -4, color: "green" }, { f: (x) => 5 + 6 * (x - 5), color: "amber" }], points: [{ x: 2, y: -4, label: "(2, −4)", color: "red" }, { x: 5, y: 5, label: "(5, 5)", color: "red" }], step: { x: 1, y: 2 } })],
    ["Tangente à une courbe rationnelle", S`Trouve l'équation de la tangente à \(f(x)=\dfrac1{x+1}\) en \(x=1\).`,
      [S`\(\dfrac{\frac1{2+h}-\frac12}{h}=\dfrac{2-(2+h)}{2h(2+h)}=\dfrac{-1}{2(2+h)}\to-\dfrac14\).`, S`Point \(\left(1,\tfrac12\right)\) : \(y-\tfrac12=-\tfrac14(x-1)\).`],
      S`\(y=-\tfrac14x+\tfrac34\)`],
  ], [
    q("difficile", S`Trouve le taux de variation instantané de \(f(x)=\sqrt x\) en \(x=9\) (4 décimales).`, num(0.1667, 0.0005),
      "Rationalise; le résultat est 1/(√(9 + h) + 3).", [S`\(\frac16\).`], S`\(0.1667\)`),
    q("difficile", S`Trouve le taux de variation instantané de \(f(x)=\dfrac3x\) en \(x=-1\).`, num(-3),
      "Le quotient se simplifie en −3/(a(a + h)).", [S`\(-\frac{3}{(-1)^2}\).`], S`\(-3\)`),
    q("difficile", S`Pour quelle valeur de x la tangente à \(y=x^2+3x\) a-t-elle une pente de 7?`, num(2),
      "Le taux en a est 2a + 3.", [S`\(2a+3=7\).`], S`\(2\)`),
  ]),

  wrapUp({
    qas: [
      ["Pourquoi simplifier avant de faire tendre h vers 0?", "Avant la simplification, h = 0 donne 0/0. Après avoir éliminé le facteur h, l'expression est définie en h = 0 et donne le taux exact."],
      ["Est-ce que j'obtiens la même réponse avec des tables?", "Les tables suggèrent la valeur (2.1, 2.01, 2.001 → 2) mais ne peuvent pas la prouver; la simplification la prouve."],
      ["h peut-il être négatif?", "Oui — un h négatif donne une sécante vers la gauche. Pour une fonction lisse, les deux côtés devraient s'approcher de la même valeur."],
      ["Comment traiter une √ dans le quotient?", "Multiplie le numérateur et le dénominateur par le conjugué pour que les racines disparaissent du numérateur."],
      ["Et ensuite?", "Les leçons 1.3 et 1.4 rendent « h → 0 » précis à l'aide des limites, et la leçon 1.5 transforme le taux en a en une fonction de x : la dérivée."],
    ],
    summary: [
      "Quotient de différence = pente de la sécante de a à a + h.",
      "Un petit h donne une estimation; la simplification donne le taux exact.",
      "Développe, réduis au même dénominateur ou rationalise.",
      "Tangente : y − f(a) = m(x − a).",
    ],
    next: "la leçon 1.3 étudie les limites.",
  }),
];
