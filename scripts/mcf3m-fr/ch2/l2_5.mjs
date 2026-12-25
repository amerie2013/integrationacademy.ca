// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch2/l2_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M 2.5 — Factoring Special Quadratics: difference of squares, perfect-square trinomials, GCF first,
// recognising the patterns, and geometric contexts.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, fexpr, hard, plane, fig } from "../lib.mjs";
import { areaBox } from "../figs.mjs";
const S = String.raw;

export const TITLE = "2.5 Factoriser des expressions particulières du second degré";

export const blocks = () => [
  intro({
    icon: "✨",
    title: "Factoriser des expressions particulières du second degré",
    overview: S`Deux modèles tirés du développement reviennent si souvent qu'il vaut la peine de les reconnaître au premier coup d'œil. Une <b>différence de carrés</b> \(a^2-b^2\) se factorise en \((a-b)(a+b)\), et un <b>trinôme carré parfait</b> \(a^2\pm2ab+b^2\) se factorise en \((a\pm b)^2\). Les repérer fait gagner du temps, et leurs graphiques sont particuliers : une différence de carrés \(x^2-k^2\) a pour zéros \(\pm k\), placés symétriquement par rapport à l'axe des \(y\), et un carré parfait touche l'axe des \(x\) en un seul point.`,
    goals: [
      "reconnaître et factoriser une différence de carrés, y compris \\(4x^2-25\\);",
      "reconnaître et factoriser un trinôme carré parfait, y compris \\(9x^2+24x+16\\);",
      "mettre d'abord un facteur commun en évidence, puis appliquer un modèle;",
      "expliquer pourquoi \\(x^2+k^2\\) ne se factorise pas sur les nombres réels;",
      "relier chaque modèle à la forme de son graphique et l'utiliser en contexte.",
    ],
    curriculum: "A1.3 (factoriser des différences de carrés, p. ex. 4x² − 25, et des trinômes carrés parfaits, p. ex. 9x² + 24x + 16, en choisissant et en appliquant une stratégie appropriée)",
    prior: [
      [S`Développe \((x-6)(x+6)\).`, S`\(x^2-36\) : les termes du milieu s'annulent.`],
      [S`Développe \((2x+5)^2\).`, S`\(4x^2+20x+25\).`],
      [S`Est-ce que \(49x^2\) est un carré parfait?`, S`Oui : \((7x)^2\).`],
    ],
    words: [
      ["Carré parfait", "un terme égal au carré de quelque chose", "\\(25x^2=(5x)^2\\)"],
      ["Différence de carrés", "\\(a^2-b^2=(a-b)(a+b)\\)", "\\(x^2-49=(x-7)(x+7)\\)"],
      ["Trinôme carré parfait", "\\(a^2\\pm2ab+b^2=(a\\pm b)^2\\)", "\\(x^2-10x+25=(x-5)^2\\)"],
      ["Somme de carrés", "\\(a^2+b^2\\) — ne se factorise pas sur ℝ", "\\(x^2+9\\)"],
      ["Racine double", "un zéro qui vient d'un facteur répété", "\\((x-5)^2=0\\Rightarrow x=5\\)"],
    ],
  }),

  section("📌 Les deux modèles", S`
  ${table(["Modèle", "Test", "Forme factorisée", "Exemple"], [
    ["Différence de carrés", "deux termes, tous deux des carrés parfaits, séparés par un moins", "\\((a-b)(a+b)\\)", "\\(4x^2-25=(2x-5)(2x+5)\\)"],
    ["Carré parfait (+)", "le premier et le dernier sont des carrés; milieu = +2ab", "\\((a+b)^2\\)", "\\(9x^2+24x+16=(3x+4)^2\\)"],
    ["Carré parfait (−)", "le premier et le dernier sont des carrés; milieu = −2ab", "\\((a-b)^2\\)", "\\(x^2-14x+49=(x-7)^2\\)"],
  ])}
  <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">
  ${fig(areaBox(["2x", "+5"], ["2x", "−5"], [["4x²", "10x"], ["−10x", "−25"]], "(2x − 5)(2x + 5)"), "Les cases du milieu s'annulent : il reste seulement 4x² − 25.")}
  ${fig(areaBox(["3x", "+4"], ["3x", "+4"], [["9x²", "12x"], ["12x", "16"]], "(3x + 4)²"), "Deux cases du milieu égales : 2(12x) = 24x.")}
  </div>
  ${keyIdea(S`Pour tester un trinôme carré parfait, prends les racines carrées du premier et du dernier terme, \(a\) et \(b\), et vérifie que le terme du milieu est exactement \(2ab\). Sinon, utilise la méthode générale de la leçon 2.3 ou 2.4.`)}`),

  widget("specialPatterns", { init: "square" }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "x² + 25 est une SOMME de carrés; elle ne se factorise pas en (x + 5)(x − 5) (qui donne x² − 25).",
    "x² + 6x + 16 n'est pas un carré parfait : √16 = 4, mais 2(4)x = 8x ≠ 6x.",
    "Mets d'abord un facteur commun en évidence : 3x² − 27 = 3(x² − 9) = 3(x − 3)(x + 3).",
    "(x − 4)² n'est PAS x² − 16; un carré parfait a un terme du milieu.",
    "Les deux termes doivent être des carrés : x² − 8 ne se factorise pas sur les entiers.",
  ])}`),

  examples([
    ["Différence de carrés", S`Factorise \(16x^2-81\).`,
      [S`<b>Reconnaître.</b> Deux termes séparés par un signe moins; \(16x^2=(4x)^2\) et \(81=9^2\). C'est \(a^2-b^2\) avec \(a=4x\), \(b=9\).`,
        S`<b>Appliquer.</b> \(a^2-b^2=(a-b)(a+b)\), donc \(16x^2-81=(4x-9)(4x+9)\).`,
        S`<b>Pourquoi ça fonctionne.</b> En développant, les produits du milieu \(+36x\) et \(-36x\) s'annulent : \(16x^2+36x-36x-81\) ✓`,
        S`<b>Vérifier avec le graphique.</b> Zéros en \(x=\tfrac94\) et \(x=-\tfrac94\), symétriques par rapport à l'axe des \(y\), car il n'y a pas de terme en \(x\) ✓`],
      S`\((4x-9)(4x+9)\)`,
      plane({ view: { xmin: -4, xmax: 4, ymin: -90, ymax: 30 }, curves: [{ f: (x) => 16 * x * x - 81, color: "violet" }], points: [{ x: 2.25, y: 0, label: "(2.25, 0)", color: "amber" }, { x: -2.25, y: 0, label: "(−2.25, 0)", color: "amber" }, { x: 0, y: -81, label: "(0, −81)", color: "blue" }], step: { x: 1, y: 15 } })],

    ["Trinôme carré parfait", S`Factorise \(25x^2-30x+9\).`,
      [S`<b>Tester les extrémités.</b> \(25x^2=(5x)^2\) et \(9=3^2\), donc \(a=5x\), \(b=3\).`,
        S`<b>Tester le milieu.</b> \(2ab=2(5x)(3)=30x\); le terme du milieu est \(-30x\), donc le modèle est \((a-b)^2\).`,
        S`<b>Factoriser.</b> \(25x^2-30x+9=(5x-3)^2\).`,
        S`<b>Vérification.</b> \((5x-3)(5x-3)=25x^2-15x-15x+9\) ✓`,
        S`<b>Graphique.</b> Un seul zéro, \(x=\tfrac35\) : la parabole touche l'axe à son sommet \((0.6,\,0)\) ✓`],
      S`\((5x-3)^2\)`,
      plane({ view: { xmin: -0.5, xmax: 1.7, ymin: -1, ymax: 12 }, curves: [{ f: (x) => 25 * x * x - 30 * x + 9, color: "violet" }], points: [{ x: 0.6, y: 0, label: "(0.6, 0)", color: "amber" }, { x: 0, y: 9, label: "(0, 9)", color: "blue" }], step: { x: 0.5, y: 2 } })],

    ["Facteur commun, puis modèle", S`Factorise complètement : \(2x^3-50x\) et \(-3x^2+24x-48\).`,
      [S`<b>Première.</b> PGFC \(2x\) : \(2x(x^2-25)\). La parenthèse est une différence de carrés : \(2x(x-5)(x+5)\).`,
        S`<b>Deuxième.</b> PGFC \(-3\) : \(-3(x^2-8x+16)\). Extrémités \(x^2\), \(16=4^2\); milieu \(2(x)(4)=8x\) ✓ : \(-3(x-4)^2\).`,
        S`<b>Vérifier la première en \(x=1\).</b> \(2-50=-48\) et \(2(1)(-4)(6)=-48\) ✓`,
        S`<b>Vérifier la deuxième en \(x=0\).</b> \(-48\) et \(-3(16)=-48\) ✓`],
      S`\(2x(x-5)(x+5)\); \(-3(x-4)^2\)`,
      plane({ view: { xmin: -1, xmax: 8, ymin: -50, ymax: 5 }, curves: [{ f: (x) => -3 * x * x + 24 * x - 48, color: "violet" }], points: [{ x: 4, y: 0, label: "(4, 0)", color: "amber" }, { x: 0, y: -48, label: "(0, −48)", color: "blue" }], step: { x: 1, y: 10 } })],

    ["Quel modèle, s'il y en a un?", S`Décide quelles expressions sont particulières et factorise-les : (a) \(x^2+16\); (b) \(x^2+8x+16\); (c) \(x^2+10x+16\); (d) \(9-x^2\).`,
      [S`<b>(a)</b> Une somme de carrés : \(x^2+16>0\) pour chaque \(x\); elle n'a donc aucun zéro et ne peut pas avoir de facteurs linéaires réels. Non factorisable.`,
        S`<b>(b)</b> \(\sqrt{16}=4\), \(2(4)x=8x\) ✓: \((x+4)^2\).`,
        S`<b>(c)</b> \(2(4)x=8x\ne10x\) : pas un carré parfait, mais le produit \(16\) et la somme \(10\) donnent \(2\) et \(8\) : \((x+2)(x+8)\).`,
        S`<b>(d)</b> \(9-x^2=3^2-x^2=(3-x)(3+x)\).`,
        S`<b>Vérifier (a) avec le graphique.</b> La parabole \(y=x^2+16\) est entièrement au-dessus de l'axe; il n'y a donc aucun zéro et aucun facteur \(x-r\) ✓`],
      S`(a) non factorisable; (b) \((x+4)^2\); (c) \((x+2)(x+8)\); (d) \((3-x)(3+x)\)`,
      plane({ view: { xmin: -10, xmax: 3, ymin: -12, ymax: 30 }, curves: [{ f: (x) => x * x + 16, color: "red" }, { f: (x) => x * x + 8 * x + 16, color: "violet" }, { f: (x) => x * x + 10 * x + 16, color: "blue" }], points: [{ x: -4, y: 0, label: "(−4, 0)", color: "violet" }, { x: -2, y: 0, label: "(−2, 0)", color: "blue" }, { x: -8, y: 0, label: "(−8, 0)", color: "blue" }], step: { x: 1, y: 4 } })],

    ["Une bordure carrée", S`On découpe un trou carré de côté \(4\) cm au centre d'un carreau carré de côté \(x\) cm. Écris l'aire restante, factorise-la et trouve l'aire lorsque \(x=10\) de deux façons.`,
      [S`<b>Modéliser.</b> Aire restante \(=x^2-16\).`,
        S`<b>Factoriser.</b> Différence de carrés : \(x^2-16=(x-4)(x+4)\).`,
        S`<b>Évaluer des deux façons en \(x=10\).</b> \(100-16=84\) et \((6)(14)=84\) cm² ✓`,
        S`<b>Sens.</b> On peut découper la bordure restante et la réarranger en un rectangle de \((x-4)\) sur \((x+4)\).`,
        S`<b>Raccourci de calcul.</b> Le même modèle donne \(46\times54=(50-4)(50+4)=2500-16=2484\).`],
      S`\(x^2-16=(x-4)(x+4)\); 84 cm² en x = 10`,
      fig(areaBox(["x", "+4"], ["x", "−4"], [["x²", "4x"], ["−4x", "−16"]], "(x − 4)(x + 4) = x² − 16"), "Les cases ±4x s'annulent.")],
  ]),

  practice([
    q("différence", S`Factorise \(x^2-121\).`, fexpr("(x-11)*(x+11)"), "121 = 11².", [S`\((x-11)(x+11)\).`], S`\((x-11)(x+11)\)`),
    q("différence", S`Factorise \(9x^2-49\).`, fexpr("(3*x-7)*(3*x+7)"), "(3x)² − 7².", [S`\((3x-7)(3x+7)\).`], S`\((3x-7)(3x+7)\)`),
    q("carré parfait", S`Factorise \(x^2+18x+81\).`, fexpr("(x+9)^2"), "√81 = 9; 2·9 = 18.", [S`\((x+9)^2\).`], S`\((x+9)^2\)`),
    q("carré parfait", S`Factorise \(4x^2-28x+49\).`, fexpr("(2*x-7)^2"), "(2x)² − 2(2x)(7) + 7².", [S`\((2x-7)^2\).`], S`\((2x-7)^2\)`),
    q("lequel", S`Quelle expression ne peut PAS être factorisée sur les entiers?`, choice(["x² + 36", "x² − 36", "x² − 12x + 36", "36 − x²"], 0), "Une somme de carrés.", [S`\(x^2+36\) est une somme de carrés.`], S`\(x^2+36\)`),
  ]),

  ...hard([
    ["Deux fois le modèle", S`Factorise complètement : \(x^4-81\).`,
      [S`<b>Première différence.</b> \(x^4-81=(x^2)^2-9^2=(x^2-9)(x^2+9)\).`,
        S`<b>Encore une fois.</b> \(x^2-9=(x-3)(x+3)\); \(x^2+9\) est une somme de carrés, donc on s'arrête.`,
        S`<b>Résultat.</b> \((x-3)(x+3)(x^2+9)\). Vérification en \(x=1\) : \(1-81=-80\) et \((-2)(4)(10)=-80\) ✓`],
      S`(x − 3)(x + 3)(x² + 9)`],
    ["En faire un carré parfait", S`Trouve toutes les valeurs de \(k\) qui font de \(9x^2+kx+25\) un trinôme carré parfait, et factorise chacun.`,
      [S`<b>Extrémités.</b> \(9x^2=(3x)^2\), \(25=5^2\).`,
        S`<b>Milieu.</b> \(k=\pm2(3)(5)=\pm30\).`,
        S`<b>Facteurs.</b> \(k=30\) : \((3x+5)^2\); \(k=-30\) : \((3x-5)^2\).`],
      S`k = ±30`,
      plane({ view: { xmin: -3, xmax: 3, ymin: -2, ymax: 30 }, curves: [{ f: (x) => 9 * x * x + 30 * x + 25, color: "violet" }, { f: (x) => 9 * x * x - 30 * x + 25, color: "blue" }], points: [{ x: -5 / 3, y: 0, label: "(−1.67, 0)", color: "violet" }, { x: 5 / 3, y: 0, label: "(1.67, 0)", color: "blue" }], step: { x: 1, y: 5 } })],
  ], [
    q("hard", S`Factorise complètement : \(5x^2-80\).`, fexpr("5*(x-4)*(x+4)"), "PGFC 5.", [S`\(5(x^2-16)=5(x-4)(x+4)\).`], S`\(5(x-4)(x+4)\)`),
    q("hard", S`Factorise complètement : \(-2x^2-20x-50\).`, fexpr("-2*(x+5)^2"), "PGFC −2.", [S`\(-2(x^2+10x+25)=-2(x+5)^2\).`], S`\(-2(x+5)^2\)`),
    q("hard", S`Évalue \(73^2-27^2\) en factorisant.`, num(4600), "(73 − 27)(73 + 27).", [S`\(46\times100=4600\).`], S`\(4600\)`),
    q("hard", S`Factorise \((x+3)^2-16\).`, fexpr("(x-1)*(x+7)"), "a = x + 3, b = 4.", [S`\((x+3-4)(x+3+4)=(x-1)(x+7)\).`], S`\((x-1)(x+7)\)`),
    q("hard", S`\(x^2-12x+c\) est un carré parfait. Entre \(c\).`, num(36), "(x − 6)².", [S`\(c=6^2=36\).`], S`\(36\)`),
  ]),

  wrapUp({
    qas: [
      ["Comment reconnaître une différence de carrés?", "Deux termes, tous deux des carrés parfaits, séparés par un signe moins."],
      ["Comment tester un trinôme carré parfait?", "Prends les racines a et b des termes extrêmes; le milieu doit être ±2ab."],
      ["Est-ce que x² + 49 se factorise?", "Pas sur les nombres réels : c'est une somme de carrés et elle n'est jamais nulle."],
      ["À quoi ressemble un carré parfait sur un graphique?", "La parabole touche l'axe des x en un seul point (une racine double)."],
      ["Qu'est-ce qui vient en premier, le PGFC ou le modèle?", "Le PGFC; cherche ensuite un modèle dans la parenthèse."],
    ],
    summary: [
      "a² − b² = (a − b)(a + b).",
      "a² ± 2ab + b² = (a ± b)².",
      "Les sommes de carrés ne se factorisent pas sur ℝ.",
      "PGFC d'abord, puis le modèle; vérifie en développant.",
    ],
    next: "la leçon 2.6 révise toutes les stratégies de factorisation du chapitre.",
  }),
];
