// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch7/l7_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M 7.4 — Exponential Functions and Their Graphs: y = bˣ (b > 1 and 0 < b < 1), key properties
// (domain, range, intercept, asymptote, increasing/decreasing), y = a·bˣ, telling exponential from linear and
// quadratic by first differences, second differences and ratios.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { EG, P } from "./efig.mjs";
const S = String.raw;

export const TITLE = "7.4 Les fonctions exponentielles et leurs graphiques";
const V = { view: { xmin: -4, xmax: 4, ymin: -1, ymax: 10 }, step: { x: 1, y: 1 } };

export const blocks = () => [
  intro({
    icon: "📈",
    title: "Les fonctions exponentielles et leurs graphiques",
    overview: S`Dans une <b>fonction exponentielle</b> \(y=b^x\), la variable est l'exposant. Chaque fois que \(x\) augmente de \(1\), \(y\) est multiplié par le même nombre \(b\). Ce <b>rapport</b> constant — au lieu d'une différence constante — fait monter la courbe de plus en plus vite quand \(b>1\), ou la fait décroître vers zéro quand \(0<b<1\). Grâce aux leçons 7.2 et 7.3, \(b^x\) a un sens pour des \(x\) négatifs et fractionnaires, donc le graphique est une seule courbe lisse.`,
    goals: [
      "faire une table de valeurs et tracer y = bˣ pour b > 1 et 0 < b < 1;",
      "donner le domaine, l'image, l'ordonnée à l'origine et l'asymptote, et dire si la fonction est croissante ou décroissante;",
      "interpréter a dans y = a·bˣ comme l'ordonnée à l'origine (valeur initiale);",
      "distinguer les relations exponentielles, affines et du second degré à l'aide des différences et des rapports;",
      "comparer la vitesse de croissance des fonctions exponentielles et du second degré.",
    ],
    curriculum: "B1.1 (tracer y = aˣ et expliquer pourquoi c'est une fonction), B1.2 (propriétés clés : domaine, image, coordonnées à l'origine, croissance/décroissance, asymptote), B1.4 (distinguer les fonctions exponentielles des fonctions affines et du second degré à l'aide de tables, de différences finies et de graphiques)",
    prior: [
      [S`Évalue \(3^{-2}\) et \(3^0\).`, S`\(\frac19\); \(1\).`],
      [S`Quelles sont les premières différences de \(2,5,8,11\)?`, S`\(3,3,3\) : affine.`],
      [S`Quelles sont les deuxièmes différences de \(1,4,9,16\)?`, S`\(2,2\) : du second degré.`],
    ],
    words: [
      ["Fonction exponentielle", "y = bˣ avec b > 0, b ≠ 1", "y = 3ˣ"],
      ["Base b", "le facteur de croissance par unité de x", "3"],
      ["Asymptote", "une droite dont le graphique s'approche sans jamais l'atteindre", "y = 0"],
      ["Valeur initiale", "a dans y = a·bˣ : l'ordonnée à l'origine", "5 dans y = 5(2)ˣ"],
      ["Rapport commun", "valeur de y ÷ valeur de y précédente dans une table où x augmente par pas égaux", "constant pour une exponentielle"],
    ],
  }),

  section("📌 Deux formes", S`
  ${EG([{ f: (x) => 2 ** x, color: "violet" }, { f: (x) => 0.5 ** x, color: "green" }], { ...V, lines: [{ m: 0, b: 0, color: "red", dash: true, label: "asymptote y = 0" }], points: [P(0, 1, "(0, 1)")], cap: "violet : y = 2ˣ (croissance) · vert : y = (½)ˣ (décroissance)" })}
  ${table(["Propriété", "y = bˣ, b > 1", "y = bˣ, 0 < b < 1"], [
    ["domaine", "tous les x réels", "tous les x réels"],
    ["image", "y > 0", "y > 0"],
    ["ordonnée à l'origine", "1", "1"],
    ["asymptote", "y = 0 (à gauche)", "y = 0 (à droite)"],
    ["comportement", "croissante", "décroissante"],
  ])}
  ${keyIdea(S`Pour une fonction exponentielle, des pas égaux en \(x\) donnent un <b>rapport</b> constant en \(y\). Affine : premières différences constantes. Second degré : deuxièmes différences constantes. Exponentielle : rapports constants (et les différences elles-mêmes augmentent selon ce rapport).`)}`),

  widget("growthCompare", { init: [1, 2] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "2ˣ n'est pas 2x : à x = 5, 2⁵ = 32 mais 2(5) = 10.",
    "Le graphique ne touche jamais y = 0, donc l'image est y > 0, et non y ≥ 0.",
    "Toute fonction y = bˣ passe par (0, 1); y = a·bˣ passe par (0, a).",
    "Une base entre 0 et 1 donne une DÉCROISSANCE, et non des valeurs négatives.",
    "Vérifie les rapports seulement quand les valeurs de x augmentent par pas égaux.",
  ])}`),

  examples([
    ["Tracer une fonction de croissance", S`Fais une table de valeurs pour \(y=3^x\), \(-2\le x\le2\), trace le graphique et donne ses propriétés clés.`,
      [S`<b>Table.</b> \(x=-2,-1,0,1,2\) : \(y=\frac19,\ \frac13,\ 1,\ 3,\ 9\).`,
        S`<b>Forme.</b> Chaque pas vers la droite multiplie par \(3\); vers la gauche, les valeurs diminuent vers \(0\), mais restent positives.`,
        S`<b>Propriétés.</b> Domaine : tous les nombres réels; image \(y>0\); coordonnée \(y\) à l'origine \(1\); asymptote \(y=0\); croissante.`,
        S`<b>Vérification.</b> \(3^{-1}=\frac13\approx0.33\) est sur la courbe ✓`],
      S`image y > 0, ordonnée à l'origine 1, asymptote y = 0, croissante`,
      EG([(x) => 3 ** x], { ...V, points: [P(-2, 0.11, "(−2, 1/9)"), P(-1, 0.33, "(−1, 1/3)"), P(0, 1, "(0, 1)"), P(1, 3, "(1, 3)"), P(2, 9, "(2, 9)")] })],

    ["Tracer une fonction de décroissance", S`Trace \(y=\left(\frac12\right)^x\) et compare-la à \(y=2^x\).`,
      [S`<b>Table.</b> \(x=-3,\dots,3\) : \(8,4,2,1,\frac12,\frac14,\frac18\).`,
        S`<b>Forme.</b> Décroissante : chaque pas vers la droite réduit \(y\) de moitié.`,
        S`<b>Comparer.</b> \(\left(\frac12\right)^x=2^{-x}\), donc c'est la réflexion de \(y=2^x\) par rapport à l'axe des \(y\).`,
        S`<b>Points communs.</b> Les deux ont l'image \(y>0\), la coordonnée \(y\) à l'origine \(1\) et l'asymptote \(y=0\).`],
      S`décroissante; image miroir de y = 2ˣ par rapport à l'axe des y`,
      EG([{ f: (x) => 0.5 ** x, color: "violet" }, { f: (x) => 2 ** x, color: "gray" }], { ...V, points: [P(-3, 8, "(−3, 8)"), P(3, 0.125, false), P(0, 1, "(0, 1)")] })],

    ["Quel type de relation?", S`Classe chaque table (\(x=0,1,2,3,4\)) : A : \(3,7,11,15,19\); B : \(1,3,9,27,81\); C : \(2,3,6,11,18\).`,
      [S`<b>A.</b> Premières différences \(4,4,4,4\) : affine.`,
        S`<b>B.</b> Premières différences \(2,6,18,54\) (non constantes), rapports \(3,3,3,3\) : exponentielle.`,
        S`<b>C.</b> Premières différences \(1,3,5,7\); deuxièmes différences \(2,2,2\) : du second degré.`,
        S`<b>Vérification graphique.</b> B dépasse rapidement les autres ✓`],
      S`A affine, B exponentielle, C du second degré`,
      EG([{ f: (x) => 3 + 4 * x, color: "green" }, { f: (x) => 3 ** x, color: "violet" }, { f: (x) => x * x + 2 - 0 * x, color: "amber" }], { view: { xmin: 0, xmax: 4.2, ymin: 0, ymax: 30 }, step: { x: 1, y: 5 }, points: [P(3, 27, "B", "violet"), P(4, 19, "A", "green"), P(4, 18, false, "amber")], cap: "vert A · violet B · ambre C" })],

    ["La valeur initiale a", S`Trace \(y=5(2)^x\) et compare-la à \(y=2^x\). Quel est l'effet du \(5\)?`,
      [S`<b>Table.</b> \(x=-1,0,1,2\) : \(2.5,\ 5,\ 10,\ 20\).`,
        S`<b>Ordonnée à l'origine.</b> À \(x=0\), \(y=5\cdot1=5\) : la valeur initiale.`,
        S`<b>Effet.</b> Chaque valeur de \(y\) de \(2^x\) est multipliée par \(5\) : un étirement vertical. Le rapport est toujours \(2\).`,
        S`<b>Ce qui ne change pas.</b> Asymptote \(y=0\), image \(y>0\).`],
      S`ordonnée à l'origine 5; étirement vertical d'un facteur 5`,
      EG([{ f: (x) => 5 * 2 ** x, color: "violet" }, { f: (x) => 2 ** x, color: "gray" }], { view: { xmin: -3, xmax: 2.5, ymin: -1, ymax: 22 }, step: { x: 1, y: 2 }, points: [P(0, 5, "(0, 5)"), P(2, 20, "(2, 20)")] })],

    ["L'exponentielle l'emporte sur le second degré", S`Compare \(y=2^x\) et \(y=x^2\) pour \(x\ge0\). Où sont-elles égales, et laquelle est la plus grande pour un grand \(x\)?`,
      [S`<b>Table.</b> \(x=0..6\) : \(2^x=1,2,4,8,16,32,64\); \(x^2=0,1,4,9,16,25,36\).`,
        S`<b>Égalité.</b> À \(x=2\) (\(4=4\)) et à \(x=4\) (\(16=16\)).`,
        S`<b>Entre les deux.</b> Pour \(2<x<4\), \(x^2\) est plus grande (p. ex. \(9>8\)).`,
        S`<b>Au-delà de 4.</b> \(2^x\) l'emporte et l'écart explose : à \(x=10\), \(1024\) contre \(100\).`],
      S`égales à x = 2 et 4; 2ˣ plus grande pour x > 4`,
      EG([{ f: (x) => 2 ** x, color: "violet" }, { f: (x) => x * x, color: "green" }], { view: { xmin: 0, xmax: 6, ymin: 0, ymax: 40 }, step: { x: 1, y: 5 }, points: [P(2, 4, "(2, 4)"), P(4, 16, "(4, 16)")] })],
  ]),

  practice([
    q("ord. orig.", S`Trouve le point d'intersection de \(y=7^x\) avec l'axe des \(y\).`, num(1), "7⁰.", [S`\(1\).`], S`\(1\)`),
    q("éval.", S`Évalue \(y=4(3)^x\) en \(x=2\).`, num(36), "4 × 9.", [S`\(36\).`], S`\(36\)`),
    q("rapport", S`La table \(2,6,18,54\) (pas égaux en \(x\)) est exponentielle. Trouve le rapport commun.`, num(3), "6 ÷ 2.", [S`\(3\).`], S`\(3\)`),
    q("décroissance", S`Évalue \(y=\left(\frac13\right)^x\) en \(x=-2\).`, num(9), "3².", [S`\(9\).`], S`\(9\)`),
    q("lequel", S`Quelle fonction est décroissante?`, choice(["y = 0.6ˣ", "y = 1.6ˣ", "y = 6ˣ", "y = 2(1.1)ˣ"], 0), "0 < b < 1.", [S`Base \(0.6<1\).`], S`y = 0.6ˣ`),
  ]),

  ...hard([
    ["Trouver a et b", S`Une fonction exponentielle \(y=a\cdot b^x\) passe par \((0,\,3)\) et \((2,\,48)\). Trouve \(a\) et \(b\), puis \(y\) à \(x=3\).`,
      [S`<b>a.</b> À \(x=0\), \(y=a=3\).`,
        S`<b>b.</b> \(3b^2=48\Rightarrow b^2=16\Rightarrow b=4\) (\(b>0\)).`,
        S`<b>Valeur.</b> \(y=3(4)^3=192\).`,
        S`<b>Vérification.</b> \(3(4)^2=48\) ✓`],
      S`a = 3, b = 4; y(3) = 192`,
      EG([(x) => 3 * 4 ** x], { view: { xmin: -1, xmax: 3.2, ymin: -10, ymax: 200 }, step: { x: 0.5, y: 20 }, points: [P(0, 3, "(0, 3)"), P(2, 48, "(2, 48)"), P(3, 192, "(3, 192)", "red")] })],
    ["Un modèle à partir d'une table", S`Une table a \(x=0,1,2,3\) et \(y=2,\ 5,\ 12.5,\ 31.25\). Montre qu'elle est exponentielle, écris l'équation et prédis \(y\) à \(x=6\).`,
      [S`<b>Rapports.</b> \(5\div2=2.5\), \(12.5\div5=2.5\), \(31.25\div12.5=2.5\).`,
        S`<b>Équation.</b> \(y=2(2.5)^x\).`,
        S`<b>Prédire.</b> \(2(2.5)^6=2\times244.140625\approx488.28\).`],
      S`y = 2(2.5)ˣ; y(6) ≈ 488.28`],
  ], [
    q("hard", S`\(y=a\cdot b^x\) passe par \((1,\,6)\) et \((3,\,54)\). Trouve \(a\).`, num(2), "b² = 9, b = 3, a = 6/3.", [S`\(a=2\).`], S`\(2\)`),
    q("hard", S`Résous \(2^x=8\).`, num(3), "8 = 2³.", [S`\(x=3\).`], S`\(3\)`),
    q("hard", S`Pour \(x>0\), combien de fois \(y=2^x\) et \(y=x^2\) se coupent-elles?`, num(2), "x = 2 et x = 4.", [S`\(2\).`], S`\(2\)`),
    q("hard", S`Évalue \(y=3(0.5)^x\) en \(x=4\).`, num(0.1875, 0.0001), "3/16.", [S`\(0.1875\).`], S`\(0.1875\)`),
    q("hard", S`Évalue \(y=10(1.5)^x\) en \(x=3\).`, num(33.75, 0.001), "10 × 3.375.", [S`\(33.75\).`], S`\(33.75\)`),
  ]),

  wrapUp({
    qas: [
      ["Qu'est-ce qui rend une fonction exponentielle?", "Des pas égaux en x multiplient y par le même rapport b : y = a·bˣ."],
      ["Quelles sont les propriétés clés de y = bˣ?", "Domaine : tous les réels; image y > 0; ordonnée à l'origine 1; asymptote y = 0."],
      ["Croissance ou décroissance?", "b > 1 : croissante (croissance); 0 < b < 1 : décroissante (décroissance)."],
      ["Comment distinguer des tables affines, du second degré et exponentielles?", "Premières différences constantes, deuxièmes différences constantes, rapports constants."],
      ["Quel est l'effet de a dans y = a·bˣ?", "C'est l'ordonnée à l'origine (valeur initiale), et il étire le graphique verticalement."],
    ],
    summary: [
      "y = bˣ : image y > 0, ordonnée à l'origine 1, asymptote y = 0.",
      "b > 1 croît; 0 < b < 1 décroît.",
      "Rapport constant ⇒ exponentielle.",
      "y = a·bˣ commence à a.",
    ],
    next: "la leçon 7.5 utilise y = a(1 + r)ᵗ pour modéliser la croissance.",
  }),
];
