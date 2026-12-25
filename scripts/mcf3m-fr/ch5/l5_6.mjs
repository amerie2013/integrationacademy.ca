// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/l5_6.mjs — modifier i18n/, pas ce fichier.
// MCF3M 5.6 — Chapter 5 Review: primary ratios, two right triangles, sine law, cosine law, area, choosing a method.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, table, q, num, choice, hard, fig } from "../lib.mjs";
import { triD, sasD, rightD, sin, cos, acos } from "../figs.mjs";
const S = String.raw;

export const TITLE = "5.6 Révision du chapitre 5";
const CAC = (b, c, A, labels = ["A", "B", "C"], marks = []) => fig(sasD(b, c, A, labels, { marks }), "");

export const blocks = () => [
  intro({
    icon: "🧩",
    title: "Révision du chapitre 5",
    overview: S`Le chapitre 5 a construit une boîte à outils complète pour les triangles : les rapports de base pour les triangles rectangles, les combinaisons de deux triangles rectangles, la loi des sinus pour une paire côté–angle, la loi des cosinus pour CAC et CCC, et la formule de l'aire \(\tfrac12ab\sin C\). La révision les mélange; la première étape de chaque question est donc de décider quel outil convient.`,
    goals: [
      "résoudre des triangles rectangles avec SOH CAH TOA;",
      "résoudre des problèmes à deux triangles rectangles;",
      "appliquer la loi des sinus et la loi des cosinus;",
      "trouver des aires avec ½ab sin C;",
      "choisir et justifier une méthode.",
    ],
    curriculum: "C1.1–C1.5 (révision du chapitre 5)",
    prior: [
      [S`\(\tan\theta=\frac{\text{?}}{\text{?}}\)`, S`opposé divisé par adjacent.`],
      [S`Loi des sinus?`, S`\(\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}\).`],
      [S`Loi des cosinus?`, S`\(a^2=b^2+c^2-2bc\cos A\).`],
    ],
    words: [
      ["Rapports de base", "sin, cos, tan dans un triangle rectangle", "SOH CAH TOA"],
      ["Loi des sinus", "paires côté–angle opposé", "AAC, ACA, CCA"],
      ["Loi des cosinus", "CAC ou CCC", "troisième côté ou un angle"],
      ["Aire", "\\(\\tfrac12ab\\sin C\\)", "CAC"],
      ["Élévation/dépression", "angles mesurés à partir de l'horizontale", "angles alternes"],
    ],
  }),

  section("📌 Résumé", S`
  ${table(["Leçon", "Outil"], [
    ["5.1", "SOH CAH TOA; rapports inverses pour les angles"],
    ["5.2", "deux triangles rectangles qui partagent un côté; additionner ou soustraire"],
    ["5.3", "loi des sinus (paire côté–angle)"],
    ["5.4", "loi des cosinus (CAC, CCC)"],
    ["5.5", "choisir une méthode; aire ½ab sin C"],
  ])}
  ${keyIdea(S`Pose trois questions : Y a-t-il un angle droit? Ai-je un côté et son angle opposé? Ai-je CAC ou CCC? La réponse choisit l'outil.`)}`),

  widget("lawChooser", { init: "aas" }),

  examples([
    ["Triangle rectangle", S`Une rampe s'élève sous un angle de \(33^\circ\) sur une distance horizontale de \(18\) m. Trouve sa hauteur et sa longueur.`,
      [S`<b>Hauteur.</b> \(18\tan33^\circ\approx11.69\) m.`,
        S`<b>Longueur.</b> \(\frac{18}{\cos33^\circ}\approx21.46\) m.`,
        S`<b>Vérification.</b> \(11.69^2+18^2\approx460.6\approx21.46^2\) ✓`],
      S`hauteur ≈ 11.69 m; longueur ≈ 21.46 m`,
      fig(rightD(18, 11.69, ["33°", "", ""], [[9, -1, "18"], [19, 5.8, "h"]]), "")],

    ["Deux triangles rectangles", S`D'une falaise de \(300\) m, on voit deux bateaux alignés sous des angles de dépression de \(31^\circ\) et \(19^\circ\). À quelle distance sont-ils l'un de l'autre?`,
      [S`<b>Distances.</b> \(\frac{300}{\tan31^\circ}\approx499.29\) et \(\frac{300}{\tan19^\circ}\approx871.26\).`,
        S`<b>Même côté : soustraire.</b> \(\approx371.98\) m.`],
      S`≈ 371.98 m`,
      fig(triD([[0, 300], [0, 0], [871.26, 0]], [], { open: true, extra: [{ pts: [[0, 300], [499.29, 0]], color: "violet" }, { pts: [[0, 300], [871.26, 0]], color: "violet" }] }), "")],

    ["Loi des sinus", S`\(A=66^\circ\), \(B=57^\circ\), \(b=14\). Trouve \(a\) et \(c\).`,
      [S`<b>C.</b> \(180-66-57=57^\circ\), donc le triangle est isocèle avec \(c=b=14\).`,
        S`<b>a.</b> \(\frac{14\sin66^\circ}{\sin57^\circ}\approx15.25\).`,
        S`<b>Vérification.</b> Le plus grand angle \(66^\circ\) fait face au plus grand côté ✓`],
      S`a ≈ 15.25, c = 14`,
      CAC(14, 15.25, 57, ["C", "B", "A"])],

    ["Loi des cosinus", S`Deux côtés d'un triangle mesurent \(16\) et \(21\) et forment un angle de \(58^\circ\). Trouve le troisième côté.`,
      [S`<b>CAC.</b> \(a^2=256+441-672\cos58^\circ\approx340.9\).`,
        S`<b>Côté.</b> \(a\approx18.46\).`],
      S`≈ 18.46`,
      CAC(16, 21, 58)],

    ["Angle et aire à partir de trois côtés", S`Les côtés d'un triangle mesurent \(9\), \(11\), \(14\). Trouve l'angle opposé au côté \(9\) et l'aire.`,
      [S`<b>Angle.</b> \(\cos A=\frac{121+196-81}{308}\approx0.7662\Rightarrow A\approx39.98^\circ\).`,
        S`<b>Aire.</b> \(\tfrac12(11)(14)\sin39.98^\circ\approx49.48\).`],
      S`A ≈ 39.98°; aire ≈ 49.48`,
      fig(sasD(11, 14, 39.98, ["A", "B", "C"], {}), "")],
  ]),

  practice([
    q("rapport", S`Les cathètes d'un triangle rectangle mesurent \(5\) et \(8\). Trouve l'angle opposé au côté \(5\) (deux décimales).`, num(32.01, 0.011), "tan θ = 5/8.", [S`\(32.01^\circ\).`], S`\(32.01^\circ\)`),
    q("le sinus", S`\(A=70^\circ\), \(B=50^\circ\), \(b=12\). Trouve \(a\) (deux décimales).`, num(14.72, 0.011), "Loi des sinus.", [S`\(\frac{12\sin70^\circ}{\sin50^\circ}\approx14.72\).`], S`\(14.72\)`),
    q("cos", S`\(b=7\), \(c=9\), \(A=45^\circ\). Trouve \(a\) (deux décimales).`, num(6.40, 0.011), "Loi des cosinus.", [S`\(\approx6.40\).`], S`\(6.40\)`),
    q("CCC", S`Côtés \(6\), \(8\), \(9\) : trouve l'angle opposé à \(6\) (deux décimales).`, num(40.80, 0.011), "Loi des cosinus.", [S`\(\approx40.80^\circ\).`], S`\(40.80^\circ\)`),
    q("aire", S`Trouve l'aire d'un triangle de côtés \(8\) et \(11\) et d'angle compris \(72^\circ\) (deux décimales).`, num(41.85, 0.011), "½ab sin C.", [S`\(44\sin72^\circ\approx41.85\).`], S`\(41.85\)`),
  ]),

  ...hard([
    ["Résoudre avec la loi des sinus", S`Résous le \(\triangle ABC\) acutangle avec \(a=9\), \(b=8\), \(A=55^\circ\).`,
      [S`<b>B.</b> \(\sin B=\frac{8\sin55^\circ}9\Rightarrow B\approx46.73^\circ\).`,
        S`<b>C.</b> \(180-55-46.73=78.27^\circ\).`,
        S`<b>c.</b> \(\frac{9\sin78.27^\circ}{\sin55^\circ}\approx10.76\).`],
      S`B ≈ 46.73°, C ≈ 78.27°, c ≈ 10.76`,
      fig(sasD(8, 10.76, 55, ["A", "B", "C"], {}), "")],
    ["S'approcher d'une falaise", S`D'un bateau, l'angle d'élévation du haut d'une falaise est de \(35^\circ\). Après s'être rapproché de \(40\) m, il est de \(52^\circ\). Trouve la hauteur de la falaise.`,
      [S`<b>Équations.</b> \(x=\frac h{\tan52^\circ}\), \(x+40=\frac h{\tan35^\circ}\).`,
        S`<b>Soustraire.</b> \(40=h\left(\frac1{\tan35^\circ}-\frac1{\tan52^\circ}\right)\Rightarrow h\approx61.84\) m.`],
      S`≈ 61.84 m`],
  ], [
    q("hard", S`Deux navires quittent le port : l'un parcourt \(1200\) m, l'autre \(900\) m, selon des directions qui forment un angle de \(54^\circ\). Trouve la distance entre eux (deux décimales).`, num(990.14, 0.011), "Loi des cosinus.", [S`\(\approx990.14\).`], S`\(990.14\)`),
    q("hard", S`Trouve l'aire d'un triangle de côtés \(13\) et \(9\) et d'angle compris \(60^\circ\) (deux décimales).`, num(50.66, 0.011), "½ab sin C.", [S`\(58.5\sin60^\circ\approx50.66\).`], S`\(50.66\)`),
    q("hard", S`Quelle est la mesure de chaque angle d'un triangle de côtés \(12\), \(12\), \(12\)?`, num(60), "Équilatéral.", [S`\(60^\circ\).`], S`\(60^\circ\)`),
    q("hard", S`En se rapprochant de \(40\) m d'une falaise, l'angle d'élévation passe de \(35^\circ\) à \(52^\circ\). Entre la distance qui reste jusqu'à la falaise (deux décimales).`, num(48.32, 0.02), "x = h/tan 52°.", [S`\(\frac{61.84}{\tan52^\circ}\approx48.32\).`], S`\(48.32\)`),
    q("hard", S`Quelle méthode donne le troisième côté à partir de CAC?`, choice(["la loi des cosinus", "la loi des sinus", "la tangente", "la formule de l'aire"], 0), "CAC.", [S`Loi des cosinus.`], S`la loi des cosinus`),
  ]),

  wrapUp({
    qas: [
      ["Comment choisir un outil?", "Angle droit → rapports; paire côté–angle → loi des sinus; CAC/CCC → loi des cosinus."],
      ["Comment fonctionnent les problèmes à deux triangles?", "Trouve le côté commun dans un triangle, puis utilise-le dans l'autre."],
      ["Comment trouver une aire?", "½ab sin C avec l'angle compris."],
      ["Quelles vérifications permettent de repérer les erreurs?", "La somme des angles est 180°; les plus grands côtés font face aux plus grands angles; Pythagore pour les triangles rectangles."],
      ["Et ensuite?", "Le chapitre 6 utilise le rapport sinus comme une fonction."],
    ],
    summary: ["SOH CAH TOA.", "Loi des sinus / loi des cosinus.", "Aire ½ab sin C.", "Schéma, choix, résolution, vérification."],
    next: "le chapitre 6 étudie les fonctions périodiques et sinusoïdales.",
  }),
];
