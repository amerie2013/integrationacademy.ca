// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/l5_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M 5.1 — The Primary Trigonometric Ratios: SOH CAH TOA, finding sides and angles, angles of elevation and
// depression, solving right triangles.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, fig } from "../lib.mjs";
import { triD, rightD } from "../figs.mjs";
const S = String.raw;

export const TITLE = "5.1 Les rapports trigonométriques de base";

export const blocks = () => [
  intro({
    icon: "📐",
    title: "Les rapports trigonométriques de base",
    overview: S`Dans un triangle rectangle, le rapport de deux côtés dépend seulement de la mesure d'un angle aigu, et non de la grandeur du triangle. Ces rapports ont des noms : <b>sinus</b>, <b>cosinus</b> et <b>tangente</b>. Si tu connais un angle aigu et un côté, tu peux trouver tous les autres côtés; si tu connais deux côtés, tu peux trouver les angles. C'est exactement ce qu'utilisent les arpenteurs, les constructeurs et les navigateurs pour mesurer des hauteurs et des distances inaccessibles.`,
    goals: [
      "nommer le côté opposé, le côté adjacent et l'hypoténuse par rapport à un angle aigu;",
      "écrire \\(\\sin\\theta\\), \\(\\cos\\theta\\) et \\(\\tan\\theta\\) comme des rapports de côtés;",
      "trouver un côté inconnu à l'aide d'un rapport de base;",
      "trouver un angle inconnu à l'aide d'un rapport inverse;",
      "résoudre des problèmes réels avec des angles d'élévation et de dépression.",
    ],
    curriculum: "C1.1 (résoudre des problèmes, y compris des applications réelles comme l'arpentage et la navigation, en déterminant les mesures des côtés et des angles de triangles rectangles à l'aide des rapports trigonométriques de base)",
    prior: [
      [S`Trouve l'hypoténuse d'un triangle rectangle de cathètes \(6\) et \(8\).`, S`\(\sqrt{36+64}=10\).`],
      [S`Résous \(\frac x{12}=0.4\).`, S`\(x=4.8\).`],
      [S`Quelle est la somme des angles d'un triangle?`, S`\(180^\circ\).`],
    ],
    words: [
      ["Hypoténuse", "le côté opposé à l'angle droit (le plus long)", "côté c"],
      ["Opposé", "le côté en face de l'angle θ", "fait face à θ"],
      ["Adjacent", "le côté qui touche θ et qui n'est pas l'hypoténuse", "touche θ"],
      ["Angle d'élévation", "angle mesuré vers le haut à partir de l'horizontale", "regarder le haut d'une tour"],
      ["Angle de dépression", "angle mesuré vers le bas à partir de l'horizontale", "regarder en bas d'une falaise"],
    ],
  }),

  section("📌 SOH CAH TOA", S`
  ${table(["Rapport", "Définition", "Aide-mémoire"], [
    ["\\(\\sin\\theta\\)", "\\(\\dfrac{\\text{opposé}}{\\text{hypoténuse}}\\)", "SOH"],
    ["\\(\\cos\\theta\\)", "\\(\\dfrac{\\text{adjacent}}{\\text{hypoténuse}}\\)", "CAH"],
    ["\\(\\tan\\theta\\)", "\\(\\dfrac{\\text{opposé}}{\\text{adjacent}}\\)", "TOA"],
  ])}
  ${fig(triD([[0, 0], [12, 0], [12, 9]], ["A", "C", "B"], { marks: [[6, -0.9, "adjacent 12"], [13.2, 4.5, "opposé 9"], [5, 5.4, "hypoténuse 15"]] }), "Par rapport à l'angle A : opposé 9, adjacent 12, hypoténuse 15.")}
  ${keyIdea(S`Choisis le rapport qui utilise le côté que tu connais et celui que tu cherches. Pour trouver un angle, utilise le rapport inverse : si \(\tan A=0.75\), alors \(A=\tan^{-1}(0.75)\approx36.87^\circ\). Assure-toi que ta calculatrice est en mode <b>degrés</b>.`)}`),

  widget("sideFinder", { init: [38, 20] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Les côtés opposé et adjacent dépendent de l'angle utilisé; renomme-les lorsque l'angle change.",
    "L'hypoténuse n'est jamais le côté adjacent.",
    "Calculatrice en mode degrés : sin 30° = 0.5. Si tu obtiens −0.988, elle est en radians.",
    "Utilise sin⁻¹, cos⁻¹, tan⁻¹ pour trouver des angles — pas 1/sin.",
    "Si l'inconnue est au dénominateur (x = 8/sin 25°), divise; ne multiplie pas.",
  ])}`),

  examples([
    ["Écrire les trois rapports", S`Dans le \(\triangle ABC\) rectangle avec \(\angle C=90^\circ\), \(BC=9\), \(AC=12\), \(AB=15\), écris \(\sin A\), \(\cos A\), \(\tan A\) et trouve \(\angle A\).`,
      [S`<b>Nommer les côtés par rapport à A.</b> Opposé \(BC=9\); adjacent \(AC=12\); hypoténuse \(AB=15\).`,
        S`<b>Rapports.</b> \(\sin A=\frac9{15}=0.6\); \(\cos A=\frac{12}{15}=0.8\); \(\tan A=\frac9{12}=0.75\).`,
        S`<b>Angle.</b> \(A=\sin^{-1}(0.6)\approx36.87^\circ\).`,
        S`<b>Vérification.</b> \(\tan^{-1}(0.75)\approx36.87^\circ\) aussi ✓; et \(9^2+12^2=225=15^2\) ✓`],
      S`\(\sin A=0.6\), \(\cos A=0.8\), \(\tan A=0.75\); \(A\approx36.87^\circ\)`,
      fig(triD([[0, 0], [12, 0], [12, 9]], ["A", "C", "B"], { marks: [[6, -0.9, "12"], [13, 4.5, "9"], [5.3, 5.3, "15"]] }), "")],

    ["Trouver un côté (multiplier)", S`Dans un triangle rectangle, un angle aigu mesure \(38^\circ\) et l'hypoténuse mesure \(20\) cm. Trouve le côté opposé à l'angle de \(38^\circ\).`,
      [S`<b>Choisir le rapport.</b> Connu : l'hypoténuse. Cherché : le côté opposé. Utilise \(\sin\).`,
        S`<b>Équation.</b> \(\sin38^\circ=\frac x{20}\).`,
        S`<b>Résoudre.</b> \(x=20\sin38^\circ\approx20(0.6157)\approx12.31\) cm.`,
        S`<b>Vérification.</b> Le côté opposé doit être plus court que l'hypoténuse : \(12.31<20\) ✓`],
      S`environ 12.31 cm`,
      fig(triD([[0, 0], [15.76, 0], [15.76, 12.31]], ["38°", "", ""], { marks: [[7, 7.5, "20"], [16.8, 6, "x"]] }), "")],

    ["Trouver un angle", S`Les cathètes d'un triangle rectangle mesurent \(7\) m et \(11\) m. Trouve l'angle opposé au côté de \(7\) m.`,
      [S`<b>Rapport.</b> Opposé \(7\), adjacent \(11\) : tangente.`,
        S`<b>Équation.</b> \(\tan\theta=\frac7{11}\approx0.6364\).`,
        S`<b>Inverse.</b> \(\theta=\tan^{-1}(0.6364)\approx32.47^\circ\).`,
        S`<b>Vérification.</b> L'autre angle aigu est \(90-32.47=57.53^\circ\), opposé à la plus longue cathète — plus grand, comme prévu ✓`],
      S`environ 32.47°`,
      fig(rightD(11, 7, ["θ", "", ""], [[5.5, -0.8, "11"], [11.8, 3.5, "7"]]), "")],

    ["Angle d'élévation", S`D'un point situé à \(45\) m de la base d'une tour, l'angle d'élévation du sommet est de \(28^\circ\). Quelle est la hauteur de la tour?`,
      [S`<b>Schéma.</b> Le sol est le côté adjacent (\(45\) m), la tour est le côté opposé.`,
        S`<b>Rapport.</b> \(\tan28^\circ=\frac h{45}\).`,
        S`<b>Résoudre.</b> \(h=45\tan28^\circ\approx45(0.5317)\approx23.93\) m.`,
        S`<b>Vérification.</b> \(28^\circ<45^\circ\), donc la hauteur doit être inférieure à \(45\) m ✓`],
      S`environ 23.93 m`,
      fig(rightD(45, 23.93, ["28°", "", "haut"], [[22, -3, "45 m"], [47, 12, "h"]]), "")],

    ["Résoudre un triangle rectangle", S`Résous le triangle rectangle d'hypoténuse \(16\) dont un angle aigu mesure \(52^\circ\) (trouve tous les côtés et tous les angles).`,
      [S`<b>Autre angle.</b> \(90^\circ-52^\circ=38^\circ\).`,
        S`<b>Opposé à \(52^\circ\).</b> \(16\sin52^\circ\approx12.61\).`,
        S`<b>Adjacent à \(52^\circ\).</b> \(16\cos52^\circ\approx9.85\).`,
        S`<b>Vérifier avec Pythagore.</b> \(12.61^2+9.85^2\approx159.0+97.0=256=16^2\) ✓`],
      S`angles 52°, 38°, 90°; côtés 12.61, 9.85, 16`,
      fig(rightD(9.85, 12.61, ["52°", "", "38°"], [[4.9, -1, "9.85"], [10.8, 6.3, "12.61"], [3.6, 7.2, "16"]]), "")],
  ]),

  practice([
    q("côté", S`Un triangle rectangle a une hypoténuse de \(14\) et un angle de \(35^\circ\). Trouve le côté adjacent à l'angle de \(35^\circ\) (deux décimales).`, num(11.47, 0.011), "cos 35° = x/14.", [S`\(14\cos35^\circ\approx11.47\).`], S`\(11.47\)`),
    q("angle", S`Dans un triangle rectangle, le côté opposé mesure \(=5\) et l'hypoténuse \(=13\). Trouve l'angle (deux décimales).`, num(22.62, 0.011), "sin θ = 5/13.", [S`\(\sin^{-1}(5/13)\approx22.62^\circ\).`], S`\(22.62^\circ\)`),
    q("élévation", S`À \(30\) m de distance, l'angle d'élévation d'un toit est de \(41^\circ\). Trouve la hauteur du toit (deux décimales).`, num(26.08, 0.011), "tan 41° = h/30.", [S`\(30\tan41^\circ\approx26.08\).`], S`\(26.08\)`),
    q("diviser", S`Le côté opposé à un angle de \(25^\circ\) mesure \(8\) cm. Trouve l'hypoténuse (deux décimales).`, num(18.93, 0.011), "sin 25° = 8/x.", [S`\(x=\frac8{\sin25^\circ}\approx18.93\).`], S`\(18.93\)`),
    q("rapport", S`Quel rapport utilise les côtés opposé et adjacent?`, choice(["la tangente", "le sinus", "le cosinus", "aucun"], 0), "TOA.", [S`\(\tan\theta=\frac{\text{opp}}{\text{adj}}\).`], S`la tangente`),
  ]),

  ...hard([
    ["Une échelle", S`Une échelle de \(6\) m est appuyée contre un mur et forme un angle de \(72^\circ\) avec le sol. À quelle distance du mur est son pied, et à quelle hauteur arrive-t-elle?`,
      [S`<b>Pied.</b> Adjacent à \(72^\circ\) : \(6\cos72^\circ\approx1.85\) m.`,
        S`<b>Hauteur.</b> Opposé : \(6\sin72^\circ\approx5.71\) m.`,
        S`<b>Vérification.</b> \(1.85^2+5.71^2\approx3.42+32.60\approx36\) ✓`],
      S`pied à 1.85 m du mur; atteint 5.71 m`,
      fig(rightD(1.85, 5.71, ["72°", "", ""], [[0.9, -0.5, "1.85"], [2.3, 2.9, "5.71"], [0.5, 3.4, "6"]]), "")],
    ["Une rampe d'accès", S`Le code du bâtiment limite une rampe à \(4.8^\circ\). Quelle distance horizontale faut-il pour une élévation de \(0.75\) m, et quelle est la longueur de la rampe?`,
      [S`<b>Distance horizontale.</b> \(\tan4.8^\circ=\frac{0.75}{x}\Rightarrow x=\frac{0.75}{\tan4.8^\circ}\approx8.93\) m.`,
        S`<b>Rampe.</b> \(\sin4.8^\circ=\frac{0.75}{L}\Rightarrow L\approx8.96\) m.`,
        S`<b>Sens.</b> La rampe est à peine plus longue que la distance horizontale parce que l'angle est petit ✓`],
      S`distance horizontale ≈ 8.93 m; rampe ≈ 8.96 m`],
  ], [
    q("hard", S`Une route s'élève de \(3\) m sur une distance horizontale de \(40\) m. Trouve son angle d'inclinaison (deux décimales).`, num(4.29, 0.011), "tan θ = 3/40.", [S`\(\tan^{-1}(0.075)\approx4.29^\circ\).`], S`\(4.29^\circ\)`),
    q("hard", S`À \(50\) m de distance, les angles d'élévation du bas et du haut d'un mât sur un édifice sont de \(20^\circ\) et \(30^\circ\). Trouve la hauteur du mât (deux décimales).`, num(10.67, 0.011), "Différence de deux hauteurs.", [S`\(50\tan30^\circ-50\tan20^\circ\approx28.87-18.20=10.67\).`], S`\(10.67\)`),
    q("hard", S`La corde d'un cerf-volant forme un angle de \(35^\circ\) avec le sol et le cerf-volant est à \(10\) m de hauteur. Trouve la distance horizontale jusqu'au cerf-volant (deux décimales).`, num(14.28, 0.011), "tan 35° = 10/x.", [S`\(x=\frac{10}{\tan35^\circ}\approx14.28\).`], S`\(14.28\)`),
    q("hard", S`Dans un triangle rectangle, le côté adjacent mesure \(4\) et l'hypoténuse \(7\). Trouve l'angle (deux décimales).`, num(55.15, 0.011), "cos θ = 4/7.", [S`\(\cos^{-1}(4/7)\approx55.15^\circ\).`], S`\(55.15^\circ\)`),
    q("hard", S`Si \(\tan\theta=1.5\), trouve \(\theta\) (deux décimales).`, num(56.31, 0.011), "Tangente inverse.", [S`\(\tan^{-1}1.5\approx56.31^\circ\).`], S`\(56.31^\circ\)`),
  ]),

  wrapUp({
    qas: [
      ["Que signifie SOH CAH TOA?", "sin = opp/hyp, cos = adj/hyp, tan = opp/adj."],
      ["Comment choisir un rapport?", "Utilise celui qui contient le côté que tu connais et celui que tu cherches."],
      ["Comment trouver un angle?", "Forme le rapport de deux côtés, puis utilise l'inverse (sin⁻¹, cos⁻¹, tan⁻¹)."],
      ["Pourquoi ma calculatrice doit-elle être en degrés?", "Ce cours mesure les angles en degrés."],
      ["Comment vérifier un triangle rectangle résolu?", "La somme des angles est 180° et les côtés vérifient le théorème de Pythagore."],
    ],
    summary: [
      "sin = opp/hyp, cos = adj/hyp, tan = opp/adj.",
      "Inconnue au numérateur : multiplier; inconnue au dénominateur : diviser.",
      "Les angles viennent des rapports inverses.",
      "L'élévation et la dépression se mesurent à partir de l'horizontale.",
    ],
    next: "la leçon 5.2 résout des problèmes qui demandent deux triangles rectangles.",
  }),
];
