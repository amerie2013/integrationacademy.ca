// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/l5_3.mjs — modifier i18n/, pas ce fichier.
// MCF3M 5.3 — The Sine Law: verifying a/sin A = b/sin B = c/sin C, finding sides (AAS/ASA) and angles (acute SSA),
// surveying and navigation.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, fig } from "../lib.mjs";
import { triD, sin, cos } from "../figs.mjs";
const S = String.raw;

export const TITLE = "5.3 La loi des sinus";
// triangle from angles A, B and side c (AB): A at origin, B at (c,0)
const ABc = (A, B, c, labels = ["A", "B", "C"], marks = []) => { const C = 180 - A - B; const b = (c * sin(B)) / sin(C); return fig(triD([[0, 0], [c, 0], [b * cos(A), b * sin(A)]], labels, { marks }), ""); };

export const blocks = () => [
  intro({
    icon: "📏",
    title: "La loi des sinus",
    overview: S`Les rapports de base fonctionnent seulement dans les triangles rectangles. Pour tout triangle acutangle, la <b>loi des sinus</b> relie chaque côté au sinus de l'angle qui lui est opposé : \[\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}.\] On l'obtient en traçant une hauteur qui sépare le triangle en deux triangles rectangles. Utilise-la lorsque tu connais un côté et son angle opposé, ainsi qu'un autre côté ou un autre angle — une situation que rencontrent les arpenteurs lorsqu'ils peuvent mesurer des angles à partir d'une ligne de base sans pouvoir atteindre le point éloigné.`,
    goals: [
      "vérifier la loi des sinus en mesurant ou en calculant les rapports a/sin A, b/sin B, c/sin C;",
      "expliquer d'où vient la loi des sinus à l'aide d'une hauteur;",
      "utiliser la loi des sinus pour trouver un côté (deux angles et un côté connus);",
      "utiliser la loi des sinus pour trouver un angle dans un triangle acutangle (deux côtés et un angle opposé connus);",
      "résoudre des problèmes d'arpentage et de navigation.",
    ],
    curriculum: "C1.3 (vérifier la loi des sinus), C1.4 (décrire quand utiliser la loi des sinus et l'utiliser pour calculer des côtés et des angles dans des triangles acutangles), C1.5 (résoudre des problèmes à l'aide de la loi des sinus)",
    prior: [
      [S`Dans le \(\triangle\) rectangle, \(\sin A=\frac{\text{opp}}{\text{hyp}}\). Si hyp \(=10\) et \(A=30^\circ\), trouve opp.`, S`\(5\).`],
      [S`Trouve le troisième angle d'un triangle dont deux angles mesurent \(48^\circ\) et \(77^\circ\).`, S`\(55^\circ\).`],
      [S`Résous \(\frac x{\sin40^\circ}=\frac{9}{\sin65^\circ}\).`, S`\(x=\frac{9\sin40^\circ}{\sin65^\circ}\approx6.38\).`],
    ],
    words: [
      ["Triangle acutangle", "les trois angles mesurent moins de 90°", "50°, 60°, 70°"],
      ["Côté opposé", "le côté a est opposé à l'angle A", "convention de notation"],
      ["Loi des sinus", "\\(\\frac a{\\sin A}=\\frac b{\\sin B}=\\frac c{\\sin C}\\)", "tout triangle"],
      ["AAC / ACA", "deux angles et un côté connus", "utiliser la loi des sinus pour un côté"],
      ["Ligne de base", "une ligne mesurée à partir de laquelle on vise des angles", "arpentage"],
    ],
  }),

  section("📌 Pourquoi la loi des sinus fonctionne", S`
  <p>Trace la hauteur \(h\) de \(C\) au côté \(AB\). Dans les deux triangles rectangles, \(h=b\sin A\) et \(h=a\sin B\). Donc \(b\sin A=a\sin B\), ce qui devient \(\frac a{\sin A}=\frac b{\sin B}\). Le même raisonnement avec une autre hauteur donne aussi \(c\).</p>
  ${fig(triD([[0, 0], [10, 0], [3.6, 6]], ["A", "B", "C"], { marks: [[1.2, 3.6, "b"], [7.4, 3.6, "a"], [5, -0.7, "c"], [4, 2.8, "h"]], extra: [{ pts: [[3.6, 6], [3.6, 0]], color: "red" }] }), "La hauteur h = b sin A = a sin B.")}
  ${table(["Tu connais", "Tu cherches", "Utilise"], [
    ["deux angles et un côté quelconque (AAC, ACA)", "un autre côté", "\\(\\frac{x}{\\sin X}=\\frac{a}{\\sin A}\\)"],
    ["deux côtés et l'angle opposé à l'un d'eux", "un angle", "\\(\\frac{\\sin X}{x}=\\frac{\\sin A}{a}\\)"],
    ["deux côtés et l'angle compris (CAC) ou trois côtés (CCC)", "—", "loi des cosinus (5.4)"],
  ])}
  ${keyIdea(S`Il te faut une <b>paire complète</b> : un côté et l'angle qui lui est opposé. Mets l'inconnue au numérateur : \(\frac{x}{\sin X}=\frac a{\sin A}\) pour les côtés, \(\frac{\sin X}{x}=\frac{\sin A}{a}\) pour les angles.`)}`),

  widget("sineDerive", { init: [55, 65, 8] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Associe chaque côté à l'angle qui lui est OPPOSÉ, pas à un angle adjacent.",
    "Trouve d'abord le troisième angle lorsque deux angles sont donnés (leur somme est 180°).",
    "Pour trouver un angle, prends sin⁻¹ à la fin : sin B = 0.743 ⇒ B ≈ 47.98°.",
    "La loi des sinus exige une paire côté–angle complète; pour CAC ou CCC, utilise la loi des cosinus.",
    "Vérifie : le plus grand côté est opposé au plus grand angle.",
  ])}`),

  examples([
    ["Vérifier la loi", S`Dans un triangle, \(A=50^\circ\), \(B=60^\circ\), \(C=70^\circ\) et \(a=8\). Trouve \(b\) et \(c\), et vérifie que les trois rapports sont égaux.`,
      [S`<b>Rapport commun.</b> \(\frac a{\sin A}=\frac8{\sin50^\circ}\approx10.44\).`,
        S`<b>Côtés.</b> \(b=10.44\sin60^\circ\approx9.04\); \(c=10.44\sin70^\circ\approx9.81\).`,
        S`<b>Vérifier les rapports.</b> \(\frac{9.04}{\sin60^\circ}\approx10.44\) et \(\frac{9.81}{\sin70^\circ}\approx10.44\) ✓`,
        S`<b>Vérifier l'ordre.</b> Le plus grand angle \(70^\circ\) est opposé au plus grand côté \(c\approx9.81\) ✓`],
      S`b ≈ 9.04, c ≈ 9.81; tous les rapports ≈ 10.44`,
      ABc(50, 60, 9.81, ["A", "B", "C"], [[4.9, -0.6, "c ≈ 9.81"]])],

    ["Trouver un côté (AAC)", S`Dans le \(\triangle ABC\) acutangle, \(A=42^\circ\), \(B=73^\circ\), \(a=12\). Trouve \(b\) et \(c\).`,
      [S`<b>Troisième angle.</b> \(C=180-42-73=65^\circ\).`,
        S`<b>Côté b.</b> \(\frac b{\sin73^\circ}=\frac{12}{\sin42^\circ}\Rightarrow b\approx17.15\).`,
        S`<b>Côté c.</b> \(c=\frac{12\sin65^\circ}{\sin42^\circ}\approx16.25\).`,
        S`<b>Vérification.</b> Le plus grand angle \(73^\circ\) est opposé au plus grand côté \(b\) ✓`],
      S`b ≈ 17.15, c ≈ 16.25`,
      ABc(42, 73, 16.25)],

    ["Trouver un angle", S`Dans le \(\triangle ABC\) acutangle, \(a=15\), \(b=12\), \(A=68^\circ\). Trouve \(B\), \(C\) et \(c\).`,
      [S`<b>Angle B.</b> \(\frac{\sin B}{12}=\frac{\sin68^\circ}{15}\Rightarrow\sin B\approx0.7417\Rightarrow B\approx47.88^\circ\).`,
        S`<b>Angle C.</b> \(180-68-47.88=64.12^\circ\).`,
        S`<b>Côté c.</b> \(c=\frac{15\sin64.12^\circ}{\sin68^\circ}\approx14.56\).`,
        S`<b>Vérification.</b> L'ordre des angles \(68>64.12>47.88\) correspond à \(15>14.56>12\) ✓`],
      S`B ≈ 47.88°, C ≈ 64.12°, c ≈ 14.56`,
      ABc(68, 47.88, 14.56)],

    ["Arpenter de part et d'autre d'un lac", S`Des arpenteurs tracent une ligne de base \(AB\) de \(250\) m. Les angles de \(A\) et \(B\) vers une bouée \(P\) sont de \(\angle A=64^\circ\) et \(\angle B=71^\circ\). Trouve \(AP\) et \(BP\).`,
      [S`<b>Troisième angle.</b> \(\angle P=180-64-71=45^\circ\), opposé à la ligne de base.`,
        S`<b>AP</b> (opposé à \(B\)) : \(\frac{AP}{\sin71^\circ}=\frac{250}{\sin45^\circ}\Rightarrow AP\approx334.29\) m.`,
        S`<b>BP</b> (opposé à \(A\)) : \(BP=\frac{250\sin64^\circ}{\sin45^\circ}\approx317.77\) m.`,
        S`<b>Vérification.</b> \(AP>BP\) parce que \(71^\circ>64^\circ\) ✓`],
      S`AP ≈ 334.29 m, BP ≈ 317.77 m`,
      ABc(64, 71, 250, ["A", "B", "P"], [[125, -15, "250 m"]])],

    ["Un navire vu de deux stations", S`Deux stations côtières distantes de \(8\) km voient un navire sous des angles de \(55^\circ\) et \(60^\circ\) par rapport à la côte. À quelle distance le navire est-il de la première station, et à quelle distance de la côte?`,
      [S`<b>Angle au navire.</b> \(180-55-60=65^\circ\).`,
        S`<b>Distance de la station 1</b> (opposée à l'angle de \(60^\circ\)) : \(\frac{8\sin60^\circ}{\sin65^\circ}\approx7.64\) km.`,
        S`<b>Distance de la côte.</b> Un triangle rectangle : \(7.64\sin55^\circ\approx6.26\) km.`,
        S`<b>Vérification.</b> La distance perpendiculaire est plus courte que les deux distances obliques ✓`],
      S`≈ 7.64 km de la station 1; ≈ 6.26 km de la côte`,
      ABc(55, 60, 8, ["S1", "S2", "navire"])],
  ]),

  practice([
    q("côté", S`\(A=48^\circ\), \(B=65^\circ\), \(a=10\). Trouve \(b\) (deux décimales).`, num(12.20, 0.011), "b/sin B = a/sin A.", [S`\(\frac{10\sin65^\circ}{\sin48^\circ}\approx12.20\).`], S`\(12.20\)`),
    q("angle", S`\(a=11\), \(b=9\), \(A=72^\circ\) (triangle acutangle). Trouve \(B\) (deux décimales).`, num(51.09, 0.011), "sin B = 9 sin 72°/11.", [S`\(B\approx51.09^\circ\).`], S`\(51.09^\circ\)`),
    q("troisième", S`\(A=54^\circ\), \(B=61^\circ\), \(c=20\). Trouve \(a\) (deux décimales).`, num(17.85, 0.011), "C = 65°.", [S`\(a=\frac{20\sin54^\circ}{\sin65^\circ}\approx17.85\).`], S`\(17.85\)`),
    q("lequel", S`Quels renseignements te permettent d'utiliser la loi des sinus?`, choice(["deux angles et un côté", "trois côtés", "deux côtés et l'angle compris", "trois angles"], 0), "Il faut une paire côté–angle.", [S`Avec deux angles, on connaît le troisième, ce qui donne une paire complète.`], S`deux angles et un côté`),
    q("rapport", S`Dans un triangle, \(B=50^\circ\), \(C=70^\circ\), \(b=14\). Trouve \(c\) (deux décimales).`, num(17.17, 0.011), "c = b sin C / sin B.", [S`\(\frac{14\sin70^\circ}{\sin50^\circ}\approx17.17\).`], S`\(17.17\)`),
  ]),

  ...hard([
    ["Résoudre complètement", S`Résous le \(\triangle ABC\) acutangle avec \(a=9\), \(b=11\), \(A=40^\circ\) (prends \(B\) aigu).`,
      [S`<b>B.</b> \(\sin B=\frac{11\sin40^\circ}9\approx0.7856\Rightarrow B\approx51.78^\circ\).`,
        S`<b>C.</b> \(180-40-51.78=88.22^\circ\).`,
        S`<b>c.</b> \(\frac{9\sin88.22^\circ}{\sin40^\circ}\approx13.99\).`],
      S`B ≈ 51.78°, C ≈ 88.22°, c ≈ 13.99`,
      ABc(40, 51.78, 13.99)],
    ["Un bateau vu de deux points", S`Les points \(A\) et \(B\) sont à \(500\) m l'un de l'autre sur une rive droite. On voit un bateau \(T\) avec \(\angle TAB=48^\circ\) et \(\angle TBA=73^\circ\). Trouve \(AT\) et \(BT\).`,
      [S`<b>Angle T.</b> \(180-48-73=59^\circ\).`,
        S`<b>AT.</b> \(\frac{500\sin73^\circ}{\sin59^\circ}\approx557.79\) m.`,
        S`<b>BT.</b> \(\frac{500\sin48^\circ}{\sin59^\circ}\approx433.49\) m.`],
      S`AT ≈ 557.79 m, BT ≈ 433.49 m`],
  ], [
    q("hard", S`\(a=8\), \(b=7\), \(A=80^\circ\). Trouve \(B\) (deux décimales).`, num(59.51, 0.011), "sin B = 7 sin 80°/8.", [S`\(B\approx59.51^\circ\).`], S`\(59.51^\circ\)`),
    q("hard", S`\(A=52^\circ\), \(B=67^\circ\), \(a=24\). Trouve \(c\) (deux décimales).`, num(24 * Math.sin((61 * Math.PI) / 180) / Math.sin((52 * Math.PI) / 180), 0.011), "C = 61°.", [S`\(c=\frac{24\sin61^\circ}{\sin52^\circ}\).`], S`\(\approx26.64\)`),
    q("hard", S`Deux stations distantes de \(30\) km voient un feu sous des angles de \(75^\circ\) et \(60^\circ\) par rapport à la droite qui les relie. À quelle distance de cette droite est le feu (deux décimales)?`, num(35.49, 0.011), "Trouve une distance oblique, puis utilise un triangle rectangle.", [S`Angle au feu \(45^\circ\); distance de la station de \(75^\circ\) : \(\frac{30\sin60^\circ}{\sin45^\circ}\approx36.74\); \(36.74\sin75^\circ\approx35.49\).`], S`\(35.49\)`),
    q("hard", S`Dans le \(\triangle ABC\), \(\frac a{\sin A}=12\). Si \(B=35^\circ\), trouve \(b\) (deux décimales).`, num(6.88, 0.011), "b = 12 sin B.", [S`\(12\sin35^\circ\approx6.88\).`], S`\(6.88\)`),
    q("hard", S`\(a=10\), \(A=70^\circ\), \(b=10\). Trouve \(C\).`, num(40, 0.011), "Isocèle : B = A.", [S`\(B=70^\circ\Rightarrow C=40^\circ\).`], S`\(40^\circ\)`),
  ]),

  wrapUp({
    qas: [
      ["Que dit la loi des sinus?", "a/sin A = b/sin B = c/sin C : chaque côté divisé par le sinus de son angle opposé."],
      ["Quand puis-je l'utiliser?", "Lorsque tu connais une paire complète côté–angle opposé et un autre côté ou un autre angle."],
      ["Comment trouver un angle avec cette loi?", "Utilise sin X / x = sin A / a, puis sin⁻¹."],
      ["D'où vient-elle?", "D'une hauteur h = b sin A = a sin B."],
      ["Comment vérifier une réponse?", "Le plus grand côté doit être opposé au plus grand angle."],
    ],
    summary: [
      "a/sin A = b/sin B = c/sin C.",
      "AAC/ACA : trouver des côtés; CCA (acutangle) : trouver des angles.",
      "Trouve d'abord le troisième angle.",
      "CAC ou CCC demandent la loi des cosinus.",
    ],
    next: "la leçon 5.4 présente la loi des cosinus pour les triangles CAC et CCC.",
  }),
];
