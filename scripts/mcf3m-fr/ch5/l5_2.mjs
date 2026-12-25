// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/l5_2.mjs — modifier i18n/, pas ce fichier.
// MCF3M 5.2 — Problems with Two Right Triangles: same side / opposite sides, angles of depression from a height,
// heights of two buildings, the "walk toward" problem, a shared side.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, fig } from "../lib.mjs";
import { triD } from "../figs.mjs";
const S = String.raw;

export const TITLE = "5.2 Problèmes avec deux triangles rectangles";
const T = (pts, labels, marks, extra) => fig(triD(pts, labels, { open: true, marks, extra }), "");

export const blocks = () => [
  intro({
    icon: "🚁",
    title: "Problèmes avec deux triangles rectangles",
    overview: S`Bien des problèmes de mesure ne se résolvent pas avec un seul triangle rectangle, mais on peut les séparer en <b>deux</b> triangles rectangles qui partagent un côté — habituellement une hauteur ou une distance. Résous d'abord le triangle pour lequel tu as assez de renseignements, puis utilise le côté commun dans le deuxième triangle. La réponse finale est souvent une somme ou une différence de deux longueurs; un schéma clair est donc l'étape la plus importante.`,
    goals: [
      "dessiner et annoter un schéma avec deux triangles rectangles et repérer le côté commun;",
      "décider quel triangle résoudre en premier;",
      "combiner les résultats en additionnant ou en soustrayant des longueurs;",
      "résoudre des problèmes avec des angles d'élévation et de dépression à partir de deux positions;",
      "vérifier que la réponse est raisonnable.",
    ],
    curriculum: "C1.2 (résoudre des problèmes comportant deux triangles rectangles en deux dimensions)",
    prior: [
      [S`\(\tan40^\circ=\frac{h}{25}\). Trouve \(h\).`, S`\(h=25\tan40^\circ\approx20.98\).`],
      [S`Qu'est-ce qu'un angle de dépression?`, S`L'angle sous l'horizontale à partir de l'œil d'un observateur.`],
      [S`Pourquoi l'angle de dépression est-il égal à un angle d'élévation dans bien des schémas?`, S`Angles alternes entre des horizontales parallèles.`],
    ],
    words: [
      ["Côté commun", "un côté qui appartient aux deux triangles", "la hauteur d'un hélicoptère"],
      ["Même côté", "les deux points sont du même côté du pied de la hauteur", "deux bateaux alignés"],
      ["Côtés opposés", "un point de chaque côté de la hauteur", "deux observateurs qui se font face"],
      ["Angles alternes", "angles égaux formés avec des droites parallèles", "dépression = élévation"],
      ["Ligne de visée", "la ligne de l'œil à l'objet", "hypoténuse de chaque triangle"],
    ],
  }),

  section("📌 Stratégie", S`
  ${table(["Étape", "Quoi faire"], [
    ["1. Schéma", "dessine les deux triangles rectangles; marque le côté commun et les angles droits"],
    ["2. Plan", "trouve un triangle dont tu connais un côté et un angle aigu (ou deux côtés)"],
    ["3. Le résoudre", "trouve le côté commun"],
    ["4. Deuxième triangle", "utilise le côté commun pour trouver ce que tu cherches"],
    ["5. Combiner", "additionne (côtés opposés) ou soustrais (même côté) les distances"],
  ])}
  ${T([[-6, 0], [0, 0], [10, 0]], [], [[0, 5.4, "h"], [-5.2, 0.6, "40°"], [8.8, 0.6, "25°"]], [{ pts: [[0, 0], [0, 5]], color: "red" }, { pts: [[-6, 0], [0, 5], [10, 0]], color: "violet" }])}
  ${keyIdea(S`L'angle de dépression à partir d'un point élevé est égal à l'angle d'élévation de ce point à partir du sol (angles alternes); tu peux donc toujours placer l'angle à l'intérieur du triangle rectangle, au niveau du sol.`)}`),

  widget("elevationLab", { init: [30, 35] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Place l'angle de dépression à l'extrémité au sol du triangle (angles alternes), pas près du côté vertical.",
    "Même côté : soustrais les deux distances. Côtés opposés : additionne-les.",
    "Garde toute la précision de la calculatrice jusqu'à la réponse finale pour éviter les erreurs d'arrondi.",
    "Indique de quel triangle vient chaque équation.",
    "Vérifie que la réponse a du sens (p. ex. la distance entre les objets est plus courte que la plus grande distance).",
  ])}`),

  examples([
    ["Deux bateaux vus d'un hélicoptère", S`Un hélicoptère est immobile à \(400\) m au-dessus de la mer. Les angles de dépression de deux bateaux, alignés du même côté, sont de \(55^\circ\) et \(25^\circ\). À quelle distance les bateaux sont-ils l'un de l'autre?`,
      [S`<b>Schéma.</b> La hauteur de \(400\) m est le côté commun. Par les angles alternes, les angles aux bateaux sont \(55^\circ\) et \(25^\circ\).`,
        S`<b>Bateau proche.</b> \(\tan55^\circ=\frac{400}{d_1}\Rightarrow d_1=\frac{400}{\tan55^\circ}\approx280.08\) m.`,
        S`<b>Bateau éloigné.</b> \(d_2=\frac{400}{\tan25^\circ}\approx857.80\) m.`,
        S`<b>Même côté : soustraire.</b> \(857.80-280.08\approx577.72\) m.`,
        S`<b>Vérification.</b> Le plus petit angle correspond au bateau le plus éloigné ✓`],
      S`à environ 577.72 m l'un de l'autre`,
      T([[0, 400], [0, 0], [857.8, 0]], [], [[-40, 200, "400"], [280, -40, "bat. 1"], [857.8, -40, "bat. 2"]], [{ pts: [[0, 400], [280.08, 0]], color: "violet" }, { pts: [[0, 400], [857.8, 0]], color: "violet" }])],

    ["Observateurs de part et d'autre", S`Deux observateurs, de part et d'autre d'une montgolfière, la voient sous des angles d'élévation de \(40^\circ\) et \(30^\circ\). La montgolfière est à \(120\) m de hauteur. À quelle distance les observateurs sont-ils l'un de l'autre?`,
      [S`<b>Côté commun.</b> La hauteur de \(120\) m.`,
        S`<b>Observateur de gauche.</b> \(\frac{120}{\tan40^\circ}\approx143.01\) m.`,
        S`<b>Observateur de droite.</b> \(\frac{120}{\tan30^\circ}\approx207.85\) m.`,
        S`<b>Côtés opposés : additionner.</b> \(143.01+207.85\approx350.86\) m.`],
      S`environ 350.86 m`,
      T([[-143.01, 0], [0, 0], [207.85, 0]], [], [[8, 60, "120"], [-120, 12, "40°"], [180, 12, "30°"]], [{ pts: [[0, 0], [0, 120]], color: "red" }, { pts: [[-143.01, 0], [0, 120], [207.85, 0]], color: "violet" }])],

    ["Hauteur d'un deuxième édifice", S`Du haut d'un édifice de \(30\) m, l'angle de dépression de la base d'un deuxième édifice est de \(50^\circ\) et l'angle d'élévation de son sommet est de \(25^\circ\). Trouve la hauteur du deuxième édifice.`,
      [S`<b>Distance entre les édifices.</b> Triangle du bas : \(\tan50^\circ=\frac{30}{d}\Rightarrow d\approx25.17\) m.`,
        S`<b>Triangle du haut.</b> \(\tan25^\circ=\frac{x}{25.17}\Rightarrow x\approx11.74\) m au-dessus de l'observateur.`,
        S`<b>Total.</b> \(30+11.74\approx41.74\) m.`,
        S`<b>Vérification.</b> Le deuxième édifice est plus haut puisqu'on voit son sommet au-dessus de l'horizontale ✓`],
      S`environ 41.74 m`,
      T([[0, 0], [0, 30], [25.17, 41.74], [25.17, 0]], [], [[-4, 15, "30"], [12, -3, "d"], [27, 36, "x"]], [{ pts: [[0, 30], [25.17, 30]], color: "gray" }, { pts: [[0, 30], [25.17, 0]], color: "violet" }])],

    ["Marcher vers une tour", S`D'un point, l'angle d'élévation du sommet d'une tour est de \(32^\circ\). Après s'être rapproché de \(40\) m, il est de \(48^\circ\). Trouve la hauteur de la tour.`,
      [S`<b>Inconnues.</b> Hauteur \(h\), distance \(x\) à partir du point le plus proche.`,
        S`<b>Deux équations.</b> \(x=\frac h{\tan48^\circ}\) et \(x+40=\frac h{\tan32^\circ}\).`,
        S`<b>Soustraire.</b> \(40=h\left(\frac1{\tan32^\circ}-\frac1{\tan48^\circ}\right)\Rightarrow h\approx57.15\) m.`,
        S`<b>Vérifier.</b> \(x=\frac{57.15}{\tan48^\circ}\approx51.46\); \(\tan32^\circ\approx\frac{57.15}{91.46}=0.625\) ✓`],
      S`environ 57.15 m`,
      T([[-91.46, 0], [0, 0], [0, 57.15]], [], [[-80, 6, "32°"], [-43, 6, "48°"], [-71, -6, "40 m"], [4, 28, "h"]], [{ pts: [[-51.46, 0], [0, 57.15]], color: "violet" }])],

    ["Un côté commun oblique", S`Dans le quadrilatère \(ABCD\), \(\angle ADB=90^\circ\), \(AB=10\), \(\angle A=35^\circ\), et \(\triangle BDC\) est rectangle en \(D\) avec \(\angle C=60^\circ\). Trouve \(BD\) et \(DC\).`,
      [S`<b>Triangle ABD.</b> \(BD=10\sin35^\circ\approx5.74\).`,
        S`<b>Triangle BDC.</b> \(\tan60^\circ=\frac{BD}{DC}\Rightarrow DC=\frac{5.74}{\tan60^\circ}\approx3.31\).`,
        S`<b>En prime.</b> \(AD=10\cos35^\circ\approx8.19\), donc \(AC\approx8.19+3.31=11.50\).`],
      S`BD ≈ 5.74, DC ≈ 3.31`,
      T([[0, 0], [8.19, 5.74], [11.5, 0], [0, 0]], ["A", "B", "C"], [[8.19, -0.6, "D"]], [{ pts: [[8.19, 5.74], [8.19, 0]], color: "red" }])],
  ]),

  practice([
    q("même côté", S`D'une falaise de \(80\) m, les angles de dépression de deux bouées alignées sont de \(60^\circ\) et \(30^\circ\). À quelle distance sont-elles l'une de l'autre (deux décimales)?`, num(92.38, 0.011), "80/tan30° − 80/tan60°.", [S`\(138.56-46.19\approx92.38\).`], S`\(92.38\)`),
    q("opposés", S`On voit une tour de \(50\) m de part et d'autre sous des angles de \(20^\circ\) et \(35^\circ\). Quelle est la distance entre les observateurs (deux décimales)?`, num(208.78, 0.011), "Additionne les deux distances.", [S`\(137.37+71.41\approx208.78\).`], S`\(208.78\)`),
    q("deux", S`À \(25\) m de distance, les angles du haut et du bas d'une enseigne, au-dessus et au-dessous du niveau des yeux, sont de \(40^\circ\) vers le haut et de \(15^\circ\) vers le bas. Trouve la hauteur de l'enseigne (deux décimales).`, num(27.68, 0.011), "Additionne les parties.", [S`\(25\tan40^\circ+25\tan15^\circ\approx20.98+6.70\).`], S`\(27.68\)`),
    q("commun", S`\(AB=15\), \(\angle A=40^\circ\), \(BD\perp AC\). Trouve \(BD\) (deux décimales).`, num(9.64, 0.011), "BD = 15 sin 40°.", [S`\(9.64\).`], S`\(9.64\)`),
    q("lequel", S`Deux points sont du même côté d'une tour. Pour trouver la distance entre eux, il faut …`, choice(["soustraire les distances", "additionner les distances", "les multiplier", "en faire la moyenne"], 0), "Les deux distances se mesurent à partir de la tour.", [S`La plus grande moins la plus petite.`], S`soustraire`),
  ]),

  ...hard([
    ["Deux bateaux vus d'un phare", S`Du haut d'un phare de \(60\) m, on voit deux bateaux plein ouest sous des angles de dépression de \(18^\circ\) et \(12^\circ\). À quelle distance sont-ils l'un de l'autre?`,
      [S`<b>Distances.</b> \(\frac{60}{\tan18^\circ}\approx184.66\) et \(\frac{60}{\tan12^\circ}\approx282.28\).`,
        S`<b>Même côté.</b> \(282.28-184.66\approx97.62\) m.`],
      S`environ 97.62 m`],
    ["Largeur d'une rivière", S`D'un point A sur une rive, l'angle d'élévation du haut d'un arbre sur l'autre rive est de \(35^\circ\). En reculant de \(20\) m en ligne droite, il est de \(22^\circ\). Trouve la hauteur de l'arbre et la largeur de la rivière.`,
      [S`<b>Équations.</b> \(w=\frac h{\tan35^\circ}\), \(w+20=\frac h{\tan22^\circ}\).`,
        S`<b>Soustraire.</b> \(20=h\left(\frac1{\tan22^\circ}-\frac1{\tan35^\circ}\right)\Rightarrow h\approx19.10\) m.`,
        S`<b>Largeur.</b> \(w=\frac{19.10}{\tan35^\circ}\approx27.28\) m.`],
      S`arbre ≈ 19.10 m; rivière ≈ 27.28 m`,
      T([[-47.28, 0], [0, 0], [0, 19.1]], [], [[-42, 2, "22°"], [-24, 2, "35°"], [-37, -2.5, "20 m"], [-13, -2.5, "w"], [1.5, 9.5, "h"]], [{ pts: [[-27.28, 0], [0, 19.1]], color: "violet" }])],
  ], [
    q("hard", S`En marchant \(30\) m vers un édifice, l'angle d'élévation passe de \(25^\circ\) à \(40^\circ\). Trouve la hauteur (deux décimales).`, num(31.49, 0.011), "30 = h(1/tan25 − 1/tan40).", [S`\(h\approx31.49\).`], S`\(31.49\)`),
    q("hard", S`À \(100\) m de distance, les angles d'élévation du bas et du haut d'un mât sur une tour sont de \(30^\circ\) et \(42^\circ\). Trouve la hauteur du mât (deux décimales).`, num(32.31, 0.011), "Différence.", [S`\(90.04-57.74\approx32.31\).`], S`\(32.31\)`),
    q("hard", S`Un poteau de \(45\) m et un poteau de \(20\) m sont côte à côte, à \(60\) m d'un observateur. Trouve la différence entre les angles d'élévation de leurs sommets (deux décimales).`, num(18.43, 0.011), "Deux triangles rectangles de même base 60.", [S`\(\tan^{-1}\tfrac{45}{60}-\tan^{-1}\tfrac{20}{60}\approx36.87-18.43=18.43^\circ\).`], S`\(18.43^\circ\)`),
    q("hard", S`D'un avion à \(200\) m d'altitude, les angles de dépression des deux extrémités d'une piste sont de \(14^\circ\) et \(8^\circ\) (même côté). Trouve la longueur de la piste (deux décimales).`, num(620.92, 0.011), "Soustrais.", [S`\(1423.08-802.16\approx620.92\).`], S`\(620.92\)`),
    q("hard", S`\(AB=15\), \(\angle A=40^\circ\), \(BD\perp AC\) et \(\angle BCD=70^\circ\). Trouve \(BC\) (deux décimales).`, num(10.26, 0.011), "BD = 15 sin 40°; BC = BD/sin 70°.", [S`\(9.64/\sin70^\circ\approx10.26\).`], S`\(10.26\)`),
  ]),

  wrapUp({
    qas: [
      ["Comment commencer un problème à deux triangles?", "Fais un schéma et marque le côté commun."],
      ["Quand faut-il additionner ou soustraire?", "De part et d'autre du côté commun : additionne; du même côté : soustrais."],
      ["Où place-t-on l'angle de dépression?", "Au point au sol, par les angles alternes."],
      ["Comment résoudre le problème « marcher vers »?", "Écris deux équations avec h et soustrais pour éliminer la distance inconnue."],
      ["Comment éviter les erreurs d'arrondi?", "Garde toute la précision jusqu'à la dernière étape."],
    ],
    summary: [
      "Trouve d'abord le côté commun.",
      "Même côté : soustraire; côtés opposés : additionner.",
      "Dépression = élévation (angles alternes).",
      "Garde la précision; vérifie si c'est raisonnable.",
    ],
    next: "la leçon 5.3 passe aux triangles non rectangles avec la loi des sinus.",
  }),
];
