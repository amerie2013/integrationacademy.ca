// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/l4_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M 4.4 — The Discriminant and the Number of Roots: D > 0, D = 0, D < 0; link to x-intercepts; finding k for a
// given number of roots; perfect-square D and factoring; a context (can it reach a height?).
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "4.4 Le discriminant et le nombre de racines";

export const blocks = () => [
  intro({
    icon: "🔎",
    title: "Le discriminant et le nombre de racines",
    overview: S`Dans la formule quadratique, l'expression sous le radical, \(D=b^2-4ac\), s'appelle le <b>discriminant</b>. Il détermine le nombre de racines réelles de l'équation sans la résoudre : un nombre positif a deux racines carrées, zéro en a une seule et un nombre négatif n'en a aucune. Sur le graphique, c'est le nombre de points d'intersection avec l'axe des \(x\). Le discriminant répond aussi, en une ligne de calcul, à des questions comme « cette balle peut-elle atteindre 30 m? ».`,
    goals: [
      "calculer le discriminant \\(D=b^2-4ac\\);",
      "relier \\(D>0\\), \\(D=0\\), \\(D<0\\) à deux racines réelles, une seule ou aucune, et aux abscisses à l'origine;",
      "utiliser le discriminant pour décider si une expression du second degré se factorise sur les entiers;",
      "trouver les valeurs d'un paramètre k qui donnent un nombre de racines voulu;",
      "utiliser le discriminant pour décider si une valeur peut être atteinte en contexte.",
    ],
    curriculum: "A1.7 (relier les racines réelles d'une équation du second degré aux abscisses à l'origine du graphique, et relier le nombre de racines réelles à la valeur du discriminant)",
    prior: [
      [S`Évalue \((-6)^2-4(2)(3)\).`, S`\(36-24=12\).`],
      [S`Combien d'abscisses à l'origine \(y=(x-2)^2\) a-t-elle?`, S`Une.`],
      [S`Est-ce que \(49\) est un carré parfait?`, S`Oui, \(7^2\).`],
    ],
    words: [
      ["Discriminant", "\\(D=b^2-4ac\\)", "\\(x^2-4x+1\\): \\(D=12\\)"],
      ["Deux racines distinctes", "D > 0", "le graphique coupe l'axe deux fois"],
      ["Une racine (double)", "D = 0", "le graphique touche l'axe"],
      ["Aucune racine réelle", "D < 0", "le graphique manque l'axe"],
      ["Racines rationnelles", "D est un carré parfait (a, b, c entiers)", "se factorise sur les entiers"],
    ],
  }),

  section("📌 Ce que t'apprend le discriminant", S`
  ${table(["Discriminant", "Racines réelles", "Graphique de y = ax² + bx + c", "Exemple"], [
    ["\\(D>0\\)", "deux différentes", "coupe l'axe des x deux fois", "\\(x^2-2x-3\\): D = 16"],
    ["\\(D=0\\)", "une (répétée)", "touche l'axe des x au sommet", "\\(x^2-6x+9\\): D = 0"],
    ["\\(D<0\\)", "aucun", "ne coupe pas l'axe des x", "\\(x^2+x+3\\): D = −11"],
  ])}
  ${plane({ view: { xmin: -3, xmax: 6, ymin: -5, ymax: 9 }, curves: [{ f: (x) => x * x - 2 * x - 3, color: "violet" }, { f: (x) => (x - 3) ** 2, color: "blue" }, { f: (x) => x * x + x + 3, color: "red" }], step: { x: 1, y: 1 } }, "Violet D = 16 (deux), bleu D = 0 (une), rouge D = −11 (aucune).")}
  ${keyIdea(S`Pourquoi ça fonctionne : la formule donne \(x=\frac{-b\pm\sqrt D}{2a}\). Si \(D>0\), le \(\pm\) donne deux valeurs différentes; si \(D=0\), les deux valent \(-\frac b{2a}\); si \(D<0\), la racine carrée n'est pas un nombre réel. De plus, lorsque \(a,b,c\) sont des entiers et que \(D\) est un carré parfait, les racines sont rationnelles et l'expression se factorise sur les entiers.`)}`),

  widget("discriminantLab", { init: [1, -4, 1] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Réécris sous la forme ax² + bx + c = 0 avant de lire a, b, c.",
    "Élève b au carré avec son signe : b = −7 donne b² = 49.",
    "−4ac est négatif lorsque a et c sont tous deux négatifs : a = −2, c = −3 donne −4ac = −24.",
    "D = 0 signifie quand même une racine RÉELLE, pas aucune.",
    "Un D positif qui n'est pas un carré parfait donne quand même deux racines réelles (irrationnelles).",
  ])}`),

  examples([
    ["Compter les racines", S`Trouve le nombre de racines réelles de (a) \(2x^2-5x+1=0\); (b) \(4x^2-12x+9=0\); (c) \(3x^2+2x+4=0\).`,
      [S`<b>(a)</b> \(D=25-8=17>0\) : deux racines réelles.`,
        S`<b>(b)</b> \(D=144-144=0\) : une racine réelle (le graphique touche l'axe en \(x=1.5\)).`,
        S`<b>(c)</b> \(D=4-48=-44<0\) : aucune racine réelle.`,
        S`<b>Vérification (b).</b> \(4x^2-12x+9=(2x-3)^2\) ✓`],
      S`(a) deux; (b) une; (c) aucune`,
      plane({ view: { xmin: -2, xmax: 4, ymin: -3, ymax: 9 }, curves: [{ f: (x) => 2 * x * x - 5 * x + 1, color: "violet" }, { f: (x) => 4 * x * x - 12 * x + 9, color: "blue" }, { f: (x) => 3 * x * x + 2 * x + 4, color: "red" }], step: { x: 1, y: 1 } })],

    ["Se factorise-t-elle?", S`Utilise le discriminant pour décider si chacune se factorise sur les entiers : (a) \(6x^2+x-12\); (b) \(x^2+5x+2\).`,
      [S`<b>(a)</b> \(D=1+288=289=17^2\) : un carré parfait, donc elle se factorise. Racines \(\frac{-1\pm17}{12}=\frac43\) ou \(-\frac32\) : \((3x-4)(2x+3)\).`,
        S`<b>(b)</b> \(D=25-8=17\), pas un carré parfait : aucun facteur à coefficients entiers (les racines sont irrationnelles).`,
        S`<b>Vérification (a).</b> \((3x-4)(2x+3)=6x^2+9x-8x-12\) ✓`],
      S`(a) se factorise : (3x − 4)(2x + 3); (b) ne se factorise pas sur les entiers`,
      plane({ view: { xmin: -3, xmax: 3, ymin: -14, ymax: 10 }, curves: [{ f: (x) => 6 * x * x + x - 12, color: "violet" }], points: [{ x: 4 / 3, y: 0, label: "(1.33, 0)", color: "amber" }, { x: -1.5, y: 0, label: "(−1.5, 0)", color: "amber" }], step: { x: 1, y: 2 } })],

    ["Trouver k pour une seule racine", S`Pour quelles valeurs de \(k\) l'équation \(x^2+kx+16=0\) a-t-elle exactement une racine réelle?`,
      [S`<b>Condition.</b> Une seule racine signifie \(D=0\).`,
        S`<b>Discriminant.</b> \(D=k^2-4(1)(16)=k^2-64\).`,
        S`<b>Résoudre.</b> \(k^2=64\Rightarrow k=8\) ou \(k=-8\).`,
        S`<b>Vérification.</b> \(k=8\) : \((x+4)^2\); \(k=-8\) : \((x-4)^2\) ✓`],
      S`k = 8 ou k = −8`,
      plane({ view: { xmin: -7, xmax: 7, ymin: -1, ymax: 12 }, curves: [{ f: (x) => (x + 4) ** 2, color: "violet" }, { f: (x) => (x - 4) ** 2, color: "blue" }], points: [{ x: -4, y: 0, label: "(−4, 0)", color: "violet" }, { x: 4, y: 0, label: "(4, 0)", color: "blue" }], step: { x: 1, y: 2 } })],

    ["Trouver k pour deux racines", S`Pour quelles valeurs de \(k\) l'équation \(2x^2-4x+k=0\) a-t-elle deux racines réelles?`,
      [S`<b>Condition.</b> \(D>0\).`,
        S`<b>Discriminant.</b> \(16-8k\).`,
        S`<b>Inéquation.</b> \(16-8k>0\Rightarrow8k<16\Rightarrow k<2\).`,
        S`<b>Vérifier avec le graphique.</b> \(y=2x^2-4x\) a pour minimum \(-2\) en \(x=1\); additionner \(k\) le fait monter à \(k-2\). Pour deux points d'intersection, il faut \(k-2<0\) ✓`],
      S`k < 2`,
      plane({ view: { xmin: -2, xmax: 4, ymin: -3, ymax: 6 }, curves: [{ f: (x) => 2 * x * x - 4 * x, color: "violet" }, { f: (x) => 2 * x * x - 4 * x + 2, color: "blue" }, { f: (x) => 2 * x * x - 4 * x + 3, color: "red" }], step: { x: 1, y: 1 } })],

    ["Peut-elle atteindre cette hauteur?", S`La hauteur d'une balle est \(h(t)=-5t^2+18t+1\) m. Peut-elle atteindre \(18\) m? \(17\) m?`,
      [S`<b>18 m.</b> \(-5t^2+18t-17=0\) : \(D=324-4(-5)(-17)=324-340=-16<0\). Non.`,
        S`<b>17 m.</b> \(-5t^2+18t-16=0\) : \(D=324-320=4>0\). Oui, à deux moments.`,
        S`<b>Interpréter.</b> La hauteur maximale est entre \(17\) et \(18\) m : sommet en \(t=1.8\), \(h=-16.2+32.4+1=17.2\) m ✓`,
        S`<b>Temps pour 17 m.</b> \(t=\frac{-18\pm2}{-10}=1.6\) ou \(2\).`],
      S`18 m : non (D < 0); 17 m : oui, à t = 1.6 s et 2 s`,
      plane({ view: { xmin: -0.3, xmax: 4, ymin: -1, ymax: 20 }, curves: [{ f: (t) => -5 * t * t + 18 * t + 1, a: 0, b: 3.65, color: "violet" }], lines: [{ m: 0, b: 18, color: "red", dash: true }, { m: 0, b: 17, color: "green", dash: true }], points: [{ x: 1.8, y: 17.2, label: "(1.8, 17.2)", color: "amber" }], step: { x: 0.5, y: 2 }, xlabel: "t (s)", ylabel: "h (m)" })],
  ]),

  practice([
    q("d", S`Entre le discriminant de \(3x^2-7x+2=0\).`, num(25), "49 − 24.", [S`\(D=25\).`], S`\(25\)`),
    q("compter", S`Combien de racines réelles \(x^2-10x+25=0\) a-t-elle?`, num(1), "D = 100 − 100.", [S`\(D=0\).`], S`\(1\)`),
    q("compter", S`Combien de racines réelles \(-2x^2+3x-5=0\) a-t-elle?`, num(0), "D = 9 − 40.", [S`\(D=-31<0\).`], S`\(0\)`),
    q("k", S`Entre la valeur positive de \(k\) pour laquelle \(x^2+kx+25=0\) a une seule racine.`, num(10), "k² = 100.", [S`\(k^2-100=0\).`], S`\(10\)`),
    q("factoriser", S`Est-ce que \(2x^2+7x+4\) se factorise sur les entiers?`, choice(["Non", "Oui"], 0), "D = 49 − 32 = 17.", [S`\(17\) n'est pas un carré parfait.`], S`Non`),
  ]),

  ...hard([
    ["Un intervalle de valeurs de k", S`Pour quelles valeurs de \(k\) l'équation \(kx^2+6x+3=0\) n'a-t-elle aucune racine réelle?`,
      [S`<b>Condition.</b> \(D<0\) : \(36-12k<0\Rightarrow k>3\).`,
        S`<b>Vérifier \(k=4\).</b> \(D=36-48=-12<0\) ✓; \(k=3\) : \(D=0\) (une racine).`,
        S`<b>Réponse.</b> \(k>3\).`],
      S`k > 3`],
    ["Une droite et une parabole", S`Trouve les valeurs de \(m\) pour lesquelles la droite \(y=mx\) touche la parabole \(y=x^2+4\) en exactement un point.`,
      [S`<b>Égaler.</b> \(x^2+4=mx\Rightarrow x^2-mx+4=0\).`,
        S`<b>Un seul point d'intersection.</b> \(D=m^2-16=0\Rightarrow m=\pm4\).`,
        S`<b>Vérifier \(m=4\).</b> \(x^2-4x+4=(x-2)^2\) : contact en \((2,\,8)\) ✓`],
      S`m = 4 ou m = −4`,
      plane({ view: { xmin: -4, xmax: 4, ymin: -12, ymax: 14 }, curves: [{ f: (x) => x * x + 4, color: "violet" }], lines: [{ m: 4, b: 0, color: "blue" }, { m: -4, b: 0, color: "green" }], points: [{ x: 2, y: 8, label: "(2, 8)", color: "amber" }, { x: -2, y: 8, label: "(−2, 8)", color: "amber" }], step: { x: 1, y: 2 } })],
  ], [
    q("hard", S`Entre le plus grand entier \(k\) pour lequel \(x^2-6x+k=0\) a deux racines réelles.`, num(8), "36 − 4k > 0.", [S`\(k<9\).`], S`\(8\)`),
    q("hard", S`Pour quel \(k\) l'équation \(4x^2+kx+9=0\) a-t-elle une seule racine, avec \(k<0\)?`, num(-12), "k² = 144.", [S`\(k=-12\).`], S`\(-12\)`),
    q("hard", S`\(h(t)=-5t^2+20t+2\). Entre le plus grand nombre entier de mètres que l'objet atteint.`, num(22), "Maximum à t = 2.", [S`\(h(2)=22\); pour \(h=23\), \(D=400-4(-5)(-21)=-20<0\).`], S`\(22\)`),
    q("hard", S`Combien de fois la droite \(y=2x-1\) coupe-t-elle \(y=x^2\)?`, num(1), "x² − 2x + 1 = 0.", [S`\(D=4-4=0\).`], S`\(1\)`),
    q("hard", S`Pour quel \(c\) le discriminant de \(x^2+7x+c\) est-il égal à \(1\)? (Elle se factorise alors.)`, num(12), "49 − 4c = 1.", [S`\(c=12\): \((x+3)(x+4)\).`], S`\(12\)`),
  ]),

  wrapUp({
    qas: [
      ["Qu'est-ce que le discriminant?", "D = b² − 4ac, l'expression sous le radical dans la formule quadratique."],
      ["Comment D compte-t-il les racines?", "D > 0 : deux; D = 0 : une; D < 0 : aucune."],
      ["Que signifie D sur le graphique?", "Le nombre d'abscisses à l'origine de y = ax² + bx + c."],
      ["Comment D montre-t-il qu'une expression se factorise?", "Avec des coefficients entiers, D doit être un carré parfait."],
      ["Comment trouver k pour une seule racine?", "Pose D = 0 et isole k."],
    ],
    summary: [
      "D = b² − 4ac.",
      "D > 0 deux racines; D = 0 une; D < 0 aucune.",
      "D carré parfait ⇒ racines rationnelles ⇒ se factorise.",
      "Utilise D pour savoir si une valeur est atteinte ou si une droite touche la courbe.",
    ],
    next: "la leçon 4.5 résout des problèmes de maximum et de minimum à l'aide du sommet.",
  }),
];
