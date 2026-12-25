// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/l5_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M 5.4 — The Cosine Law: a² = b² + c² − 2bc cos A; finding a side (SAS) and an angle (SSS); connection to
// Pythagoras; navigation and land problems.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, fig } from "../lib.mjs";
import { triD, sasD, sin, cos, acos } from "../figs.mjs";
const S = String.raw;

export const TITLE = "5.4 La loi des cosinus";
const CAC = (b, c, A, labels = ["A", "B", "C"], marks = []) => fig(sasD(b, c, A, labels, { marks }), "");
const CCC = (a, b, c, labels = ["A", "B", "C"], marks = []) => { const A = acos((b * b + c * c - a * a) / (2 * b * c)); return fig(sasD(b, c, A, labels, { marks }), ""); };

export const blocks = () => [
  intro({
    icon: "📐",
    title: "La loi des cosinus",
    overview: S`La loi des sinus exige un côté et son angle opposé. Lorsque tu connais deux côtés et l'angle <b>compris</b> (CAC), ou les trois côtés (CCC), utilise la <b>loi des cosinus</b> : \[a^2=b^2+c^2-2bc\cos A.\] C'est le théorème de Pythagore avec un terme de correction : lorsque \(A=90^\circ\), \(\cos A=0\) et elle devient \(a^2=b^2+c^2\). La loi des cosinus donne le troisième côté d'un triangle CAC, ou n'importe quel angle d'un triangle CCC.`,
    goals: [
      "énoncer la loi des cosinus sous ses trois formes;",
      "expliquer comment elle se ramène à Pythagore lorsque l'angle est de 90°;",
      "trouver le troisième côté lorsque deux côtés et l'angle compris sont connus;",
      "trouver un angle lorsque les trois côtés sont connus;",
      "choisir entre la loi des sinus et la loi des cosinus et résoudre des problèmes réels.",
    ],
    curriculum: "C1.3 (vérifier la loi des cosinus), C1.4 (décrire quand utiliser la loi des sinus ou la loi des cosinus, et les utiliser pour calculer des côtés et des angles dans des triangles acutangles), C1.5 (résoudre des problèmes à l'aide de la loi des cosinus)",
    prior: [
      [S`Évalue \(\cos60^\circ\).`, S`\(0.5\).`],
      [S`\(c^2=25+64\). Trouve \(c\).`, S`\(\sqrt{89}\approx9.43\).`],
      [S`\(\cos A=0.3\). Trouve \(A\).`, S`\(\cos^{-1}0.3\approx72.54^\circ\).`],
    ],
    words: [
      ["Angle compris", "l'angle entre deux côtés connus", "l'angle A entre b et c"],
      ["CAC", "deux côtés et l'angle compris entre eux", "loi des cosinus pour le troisième côté"],
      ["CCC", "trois côtés", "loi des cosinus pour un angle"],
      ["Loi des cosinus", "\\(a^2=b^2+c^2-2bc\\cos A\\)", "tout triangle"],
      ["Forme pour un angle", "\\(\\cos A=\\frac{b^2+c^2-a^2}{2bc}\\)", "trouver un angle"],
    ],
  }),

  section("📌 La loi et quand l'utiliser", S`
  ${table(["Forme", "Utilise"], [
    ["\\(a^2=b^2+c^2-2bc\\cos A\\)", "côté a opposé à l'angle A"],
    ["\\(b^2=a^2+c^2-2ac\\cos B\\)", "côté b opposé à l'angle B"],
    ["\\(\\cos C=\\dfrac{a^2+b^2-c^2}{2ab}\\)", "angle C à partir des trois côtés"],
  ])}
  ${CAC(9, 12, 40, ["A", "B", "C"], [[6, -0.7, "c = 12"], [2.6, 3.4, "b = 9"], [9, 3, "a = ?"]])}
  ${keyIdea(S`<b>Choisir une loi.</b> Tu as une paire complète côté–angle opposé? Utilise la loi des sinus. Tu as CAC ou CCC? Utilise la loi des cosinus. Après une étape avec la loi des cosinus, tu as habituellement une paire complète, et la loi des sinus peut terminer le triangle.`)}`),

  widget("cosineDerive", { init: [8, 10, 60] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "L'angle de la formule est celui COMPRIS entre les deux côtés connus et OPPOSÉ au côté inconnu.",
    "Calcule d'abord 2bc cos A, puis soustrais : 81 + 144 − 216 cos 40°, et non (81 + 144 − 216) cos 40°.",
    "Prends la racine carrée à la fin pour obtenir le côté.",
    "Pour trouver un angle, isole cos A = (b² + c² − a²)/(2bc) avant de prendre cos⁻¹.",
    "Trouve d'abord le plus grand angle avec la loi des cosinus; la loi des sinus est ensuite sûre pour les autres.",
  ])}`),

  examples([
    ["Le troisième côté (CAC)", S`Dans le \(\triangle ABC\), \(b=9\), \(c=12\), \(A=40^\circ\). Trouve \(a\).`,
      [S`<b>Quelle loi?</b> Deux côtés et l'angle compris : loi des cosinus.`,
        S`<b>Substituer.</b> \(a^2=9^2+12^2-2(9)(12)\cos40^\circ=81+144-216\cos40^\circ\).`,
        S`<b>Évaluer.</b> \(216\cos40^\circ\approx165.47\), donc \(a^2\approx225-165.47=59.53\).`,
        S`<b>Racine.</b> \(a\approx7.72\).`,
        S`<b>Sens.</b> Un angle de \(40^\circ\) est petit, donc \(a\) est plus court que \(b\) et que \(c\) ✓`],
      S`a ≈ 7.72`,
      CAC(9, 12, 40, ["A", "B", "C"], [[6, -0.7, "12"], [2.6, 3.4, "9"]])],

    ["Un angle (CCC)", S`Les côtés d'un triangle mesurent \(a=7\), \(b=8\), \(c=9\). Trouve les trois angles.`,
      [S`<b>Angle A.</b> \(\cos A=\frac{8^2+9^2-7^2}{2(8)(9)}=\frac{96}{144}\approx0.6667\Rightarrow A\approx48.19^\circ\).`,
        S`<b>Angle B.</b> \(\cos B=\frac{7^2+9^2-8^2}{2(7)(9)}=\frac{66}{126}\approx0.5238\Rightarrow B\approx58.41^\circ\).`,
        S`<b>Angle C.</b> \(180-48.19-58.41=73.40^\circ\).`,
        S`<b>Vérification.</b> Le plus grand angle est opposé au plus grand côté \(c=9\) ✓`],
      S`A ≈ 48.19°, B ≈ 58.41°, C ≈ 73.40°`,
      CCC(7, 8, 9)],

    ["Deux navires", S`Deux navires quittent le port en même temps. L'un parcourt \(35\) km et l'autre \(48\) km, selon des directions qui forment un angle de \(62^\circ\). À quelle distance sont-ils l'un de l'autre?`,
      [S`<b>Triangle.</b> Le port et les deux navires; côtés \(35\) et \(48\) avec l'angle compris \(62^\circ\).`,
        S`<b>Loi des cosinus.</b> \(d^2=35^2+48^2-2(35)(48)\cos62^\circ\).`,
        S`<b>Évaluer.</b> \(1225+2304-3360\cos62^\circ\approx3529-1577.42=1951.58\).`,
        S`<b>Distance.</b> \(d\approx44.18\) km.`],
      S`environ 44.18 km`,
      CAC(35, 48, 62, ["port", "navire 2", "navire 1"])],

    ["Un sentier dans un parc", S`Deux côtés d'un parc triangulaire mesurent \(60\) m et \(85\) m et se rencontrent à un angle de \(75^\circ\). Quelle est la longueur du troisième côté?`,
      [S`<b>CAC:</b> \(x^2=60^2+85^2-2(60)(85)\cos75^\circ\).`,
        S`<b>Évaluer :</b> \(3600+7225-10200\cos75^\circ\approx10825-2639.95=8185.05\).`,
        S`<b>Racine :</b> \(x\approx90.47\) m.`,
        S`<b>Vérification :</b> le côté opposé au plus grand angle devrait être le plus long; l'angle de \(75^\circ\) est ici le plus grand ✓`],
      S`environ 90.47 m`,
      CAC(60, 85, 75, ["", "", ""])],

    ["Loi des cosinus, puis loi des sinus", S`Résous le \(\triangle ABC\) avec \(b=10\), \(c=14\), \(A=55^\circ\).`,
      [S`<b>Côté a (loi des cosinus).</b> \(a^2=100+196-280\cos55^\circ\approx135.40\Rightarrow a\approx11.64\).`,
        S`<b>Angle B (loi des sinus, plus petit côté donc aigu).</b> \(\sin B=\frac{10\sin55^\circ}{11.64}\approx0.7037\Rightarrow B\approx44.75^\circ\).`,
        S`<b>Angle C.</b> \(180-55-44.75=80.25^\circ\).`,
        S`<b>Vérification.</b> \(c=14\) est le plus grand côté, opposé au plus grand angle ✓`],
      S`a ≈ 11.64, B ≈ 44.75°, C ≈ 80.25°`,
      CAC(10, 14, 55)],
  ]),

  practice([
    q("CAC", S`\(b=6\), \(c=10\), \(A=50^\circ\). Trouve \(a\) (deux décimales).`, num(7.67, 0.011), "a² = 36 + 100 − 120 cos 50°.", [S`\(a\approx7.67\).`], S`\(7.67\)`),
    q("CCC", S`\(a=11\), \(b=9\), \(c=13\). Trouve \(A\) (deux décimales).`, num(56.54, 0.011), "cos A = (81 + 169 − 121)/(2·9·13).", [S`\(\cos A\approx0.5513\Rightarrow A\approx56.54^\circ\).`], S`\(56.54^\circ\)`),
    q("navires", S`Deux sentiers de \(120\) m et \(150\) m se rencontrent à un angle de \(70^\circ\). Trouve la distance entre leurs extrémités (deux décimales).`, num(156.80, 0.011), "CAC.", [S`\(\approx156.80\).`], S`\(156.80\)`),
    q("plus petit", S`Trouve le plus petit angle d'un triangle \(5\)-\(6\)-\(7\) (deux décimales).`, num(44.42, 0.011), "Opposé au plus petit côté.", [S`\(\cos A=\frac{36+49-25}{84}\Rightarrow A\approx44.42^\circ\).`], S`\(44.42^\circ\)`),
    q("choisir", S`Quelle loi donne le troisième côté lorsque deux côtés et l'angle compris sont connus?`, choice(["la loi des cosinus", "la loi des sinus", "Pythagore seulement", "le rapport tangente"], 0), "CAC.", [S`Loi des cosinus.`], S`la loi des cosinus`),
  ]),

  ...hard([
    ["Deux angles à partir de trois côtés", S`Trouve les deux plus petits angles d'un triangle de côtés \(10\), \(13\), \(15\).`,
      [S`<b>Opposé à 13.</b> \(\cos B=\frac{100+225-169}{300}=0.52\Rightarrow B\approx58.67^\circ\).`,
        S`<b>Opposé à 10.</b> \(\cos A=\frac{169+225-100}{390}\approx0.7538\Rightarrow A\approx41.08^\circ\).`,
        S`<b>Troisième.</b> \(180-58.67-41.08\approx80.25^\circ\).`],
      S`≈ 41.08° et ≈ 58.67°`,
      CCC(10, 13, 15)],
    ["Le détour d'un avion", S`Un avion parcourt \(14\) km, tourne de sorte que l'angle entre ses deux trajets est de \(80^\circ\), puis parcourt \(9\) km. À quelle distance est-il du départ?`,
      [S`<b>CAC:</b> \(d^2=196+81-252\cos80^\circ\approx277-43.76=233.24\).`,
        S`<b>Distance :</b> \(d\approx15.27\) km.`],
      S`≈ 15.27 km`],
  ], [
    q("hard", S`\(b=8\), \(c=11\), \(A=58^\circ\). Trouve \(a\) (deux décimales).`, num(9.58, 0.011), "CAC.", [S`\(a^2=64+121-176\cos58^\circ\approx91.73\).`], S`\(9.58\)`),
    q("hard", S`Trouve le plus petit angle d'un triangle de côtés \(12\), \(15\), \(18\) (deux décimales).`, num(41.41, 0.011), "Opposé à 12.", [S`\(\cos=\frac{225+324-144}{540}=0.75\).`], S`\(41.41^\circ\)`),
    q("hard", S`On prévoit creuser un tunnel entre les points \(A\) et \(B\). À partir d'un point \(C\), \(CA=400\) m, \(CB=650\) m, \(\angle C=48^\circ\). Trouve \(AB\) (deux décimales).`, num(484.31, 0.011), "CAC.", [S`\(\approx484.31\).`], S`\(484.31\)`),
    q("hard", S`Quelle est la mesure de chaque angle d'un triangle équilatéral, d'après la loi des cosinus?`, num(60, 0.011), "cos A = (s² + s² − s²)/(2s²).", [S`\(\cos A=\tfrac12\).`], S`\(60^\circ\)`),
    q("hard", S`Pour quel angle \(A\) la loi des cosinus se ramène-t-elle à \(a^2=b^2+c^2\)?`, num(90), "cos A = 0.", [S`\(A=90^\circ\) : Pythagore.`], S`\(90^\circ\)`),
  ]),

  wrapUp({
    qas: [
      ["Que dit la loi des cosinus?", "a² = b² + c² − 2bc cos A."],
      ["Quand l'utiliser?", "Pour CAC (trouver le troisième côté) ou CCC (trouver un angle)."],
      ["Quel est son lien avec Pythagore?", "Si A = 90°, cos A = 0 et la loi devient a² = b² + c²."],
      ["Comment trouver un angle?", "cos A = (b² + c² − a²)/(2bc), puis cos⁻¹."],
      ["Puis-je combiner les deux lois?", "Oui : la loi des cosinus d'abord, puis la loi des sinus pour terminer."],
    ],
    summary: [
      "a² = b² + c² − 2bc cos A.",
      "CAC → côté; CCC → angle.",
      "Associe l'angle au côté qui lui est opposé.",
      "Utilise ensuite la loi des sinus pour terminer.",
    ],
    next: "la leçon 5.5 choisit parmi tous les outils pour résoudre des problèmes de triangles acutangles.",
  }),
];
