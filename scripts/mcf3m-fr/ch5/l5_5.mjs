// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch5/l5_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M 5.5 — Solving Acute-Triangle Problems: choosing primary ratios / sine law / cosine law, multi-step problems,
// area ½ab sin C, construction, navigation, surveying.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, fig } from "../lib.mjs";
import { triD, sasD, sin, cos, acos } from "../figs.mjs";
const S = String.raw;

export const TITLE = "5.5 Résoudre des problèmes de triangles acutangles";
const CCC = (a, b, c, labels = ["A", "B", "C"], marks = []) => { const A = acos((b * b + c * c - a * a) / (2 * b * c)); return fig(sasD(b, c, A, labels, { marks }), ""); };
const CAC = (b, c, A, labels = ["A", "B", "C"], marks = [], extra) => fig(sasD(b, c, A, labels, { marks, extra }), "");

export const blocks = () => [
  intro({
    icon: "🧭",
    title: "Résoudre des problèmes de triangles acutangles",
    overview: S`Les problèmes réels ne disent pas quelle loi utiliser. Cette leçon exerce cette décision : triangle rectangle → rapports de base; paire côté–angle complète → loi des sinus; CAC ou CCC → loi des cosinus. Bien des problèmes demandent deux ou trois étapes — par exemple, la loi des cosinus pour trouver un côté, puis la loi des sinus pour un angle, puis un triangle rectangle pour une hauteur. On en tire aussi l'aire de tout triangle : \(\text{Aire}=\tfrac12ab\sin C\).`,
    goals: [
      "choisir les rapports de base, la loi des sinus ou la loi des cosinus selon les renseignements donnés;",
      "résoudre des problèmes de triangles à plusieurs étapes en gardant toute la précision;",
      "trouver l'aire d'un triangle avec \\(\\tfrac12ab\\sin C\\);",
      "modéliser des situations de construction, de navigation et d'arpentage par des triangles acutangles;",
      "vérifier si les résultats sont raisonnables.",
    ],
    curriculum: "C1.4 (décrire les conditions qui indiquent quand utiliser la loi des sinus ou la loi des cosinus), C1.5 (résoudre des problèmes qui demandent la loi des sinus ou la loi des cosinus dans des triangles acutangles, y compris en arpentage, en navigation et en construction)",
    prior: [
      [S`Quelle loi pour deux côtés et l'angle compris?`, S`La loi des cosinus.`],
      [S`Quelle loi pour deux angles et un côté?`, S`La loi des sinus.`],
      [S`Aire d'un triangle de base \(10\) et de hauteur \(6\)?`, S`\(30\).`],
    ],
    words: [
      ["Décision", "associer les renseignements donnés à une méthode", "CAC → loi des cosinus"],
      ["Plusieurs étapes", "utiliser un résultat comme donnée à l'étape suivante", "un côté, puis un angle"],
      ["Formule de l'aire", "\\(\\tfrac12ab\\sin C\\)", "deux côtés et l'angle compris entre eux"],
      ["Ferme de toit", "une charpente triangulaire dans un toit ou un pont", "chevrons et portée"],
      ["Ligne de base", "une ligne mesurée, utilisée en arpentage", "250 m"],
    ],
  }),

  section("📌 Un tableau de décision", S`
  ${table(["Donné", "Méthode"], [
    ["triangle rectangle", "SOH CAH TOA (et Pythagore)"],
    ["AAC ou ACA", "loi des sinus (trouve d'abord le troisième angle)"],
    ["CCA dans un triangle acutangle", "loi des sinus pour un angle"],
    ["CAC", "loi des cosinus pour le troisième côté"],
    ["CCC", "loi des cosinus pour un angle"],
    ["aire avec CAC", "\\(\\tfrac12ab\\sin C\\)"],
  ])}
  ${CAC(9, 12, 64, ["", "", ""], [[6, -0.7, "12"], [2.5, 4.4, "9"], [4, 3.5, "h = 9 sin 64°"]], [{ pts: [[9 * cos(64), 9 * sin(64)], [9 * cos(64), 0]], color: "red" }])}
  ${keyIdea(S`Pourquoi \(\tfrac12ab\sin C\)? La hauteur relative au côté \(a\) est \(b\sin C\) (un triangle rectangle), donc l'aire \(=\tfrac12\times\text{base}\times\text{hauteur}=\tfrac12a\,b\sin C\).`)}`),

  widget("lawChooser", { init: "sas" }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Fais d'abord un schéma annoté; la plupart des erreurs viennent de côtés et d'angles mal associés.",
    "N'arrondis pas les résultats intermédiaires; garde-les dans la calculatrice.",
    "Dans la formule de l'aire, C doit être l'angle COMPRIS entre les côtés a et b.",
    "Après avoir trouvé un angle avec la loi des sinus, vérifie qu'il est aigu et que la somme des angles est 180°.",
    "Interprète la réponse avec les unités.",
  ])}`),

  examples([
    ["Une ferme de toit", S`Une ferme de toit a des chevrons de \(6.5\) m et \(5.2\) m qui reposent sur une portée de \(8\) m. Trouve les angles que forment les chevrons avec la portée, et l'angle au faîte.`,
      [S`<b>Donné.</b> Trois côtés : CCC, donc utilise la loi des cosinus.`,
        S`<b>Angle à l'extrémité du chevron de 6.5 m</b> (opposé au chevron de 5.2 m) : \(\cos A=\frac{6.5^2+8^2-5.2^2}{2(6.5)(8)}\Rightarrow A\approx40.39^\circ\).`,
        S`<b>Autre angle à la base</b> (opposé à 6.5) : \(\cos B=\frac{5.2^2+8^2-6.5^2}{2(5.2)(8)}\Rightarrow B\approx54.10^\circ\).`,
        S`<b>Faîte.</b> \(180-40.39-54.10=85.51^\circ\) : aigu, comme prévu pour cette ferme.`],
      S`≈ 40.39°, ≈ 54.10°; faîte ≈ 85.51°`,
      CCC(5.2, 6.5, 8, ["", "", "faîte"], [[4, -0.6, "8 m"], [1.7, 2.4, "6.5"], [6.3, 2.4, "5.2"]])],

    ["Hauteur d'un ballon (deux étapes)", S`Deux observateurs distants de \(80\) m sur un sol plat, de part et d'autre d'un ballon, le voient sous des angles d'élévation de \(50^\circ\) et \(70^\circ\). Trouve la hauteur du ballon.`,
      [S`<b>Triangle.</b> Observateurs \(A\), \(B\) et ballon \(T\) : \(AB=80\), \(\angle A=50^\circ\), \(\angle B=70^\circ\), donc \(\angle T=60^\circ\).`,
        S`<b>Loi des sinus.</b> \(AT=\frac{80\sin70^\circ}{\sin60^\circ}\approx86.81\) m.`,
        S`<b>Triangle rectangle.</b> Hauteur \(=AT\sin50^\circ\approx66.50\) m.`,
        S`<b>Vérification.</b> \(BT\sin70^\circ\) donne la même hauteur : \(BT=\frac{80\sin50^\circ}{\sin60^\circ}\approx70.76\); \(70.76\sin70^\circ\approx66.50\) ✓`],
      S`environ 66.50 m`,
      CAC(86.81, 80, 50, ["A", "B", "T"], [[40, -6, "80 m"]], [{ pts: [[86.81 * cos(50), 86.81 * sin(50)], [86.81 * cos(50), 0]], color: "red" }])],

    ["Naviguer à l'aide de distances", S`Un bateau est à \(11\) km du phare \(P\) et à \(13\) km du phare \(Q\); les phares sont à \(15\) km l'un de l'autre. Trouve l'angle au bateau entre les deux lignes de visée.`,
      [S`<b>Donné.</b> CCC : loi des cosinus pour l'angle opposé à \(PQ=15\).`,
        S`<b>Calculer.</b> \(\cos B=\frac{11^2+13^2-15^2}{2(11)(13)}=\frac{65}{286}\approx0.2273\).`,
        S`<b>Angle.</b> \(B\approx76.86^\circ\).`,
        S`<b>Vérification.</b> Les autres angles mesurent environ \(45.57^\circ\) et \(57.56^\circ\); total \(180^\circ\) ✓`],
      S`≈ 76.86°`,
      CCC(15, 11, 13, ["bateau", "Q", "P"])],

    ["Aire à partir de CAC", S`Deux côtés d'un jardin triangulaire mesurent \(9\) m et \(12\) m et forment un angle de \(64^\circ\). Trouve son aire.`,
      [S`<b>Formule.</b> \(\text{Aire}=\tfrac12ab\sin C\) avec l'angle compris.`,
        S`<b>Substituer.</b> \(\tfrac12(9)(12)\sin64^\circ=54\sin64^\circ\).`,
        S`<b>Évaluer.</b> \(\approx54(0.8988)\approx48.53\) m².`,
        S`<b>Vérification.</b> La hauteur relative au côté de 12 m est \(9\sin64^\circ\approx8.09\); \(\tfrac12(12)(8.09)\approx48.53\) ✓`],
      S`≈ 48.53 m²`,
      CAC(9, 12, 64)],

    ["Aire à partir de trois côtés", S`Les côtés d'un terrain triangulaire mesurent \(40\) m, \(55\) m et \(62\) m. Trouve son aire.`,
      [S`<b>Étape 1 : un angle (loi des cosinus).</b> Opposé à \(62\) : \(\cos C=\frac{40^2+55^2-62^2}{2(40)(55)}\Rightarrow C\approx79.78^\circ\).`,
        S`<b>Étape 2 : l'aire.</b> \(\tfrac12(40)(55)\sin79.78^\circ\approx1082.53\) m².`,
        S`<b>Sens.</b> Un rectangle de \(40\times55\) a une aire de \(2200\) m²; le triangle en fait environ la moitié, comme prévu ✓`],
      S`≈ 1082.53 m²`,
      CCC(62, 40, 55)],
  ]),

  practice([
    q("CCC", S`Les côtés d'un triangle mesurent \(8\), \(9\), \(10\). Trouve l'angle opposé au côté de longueur \(8\) (deux décimales).`, num(49.46, 0.011), "Loi des cosinus.", [S`\(\cos=\frac{81+100-64}{180}=0.65\).`], S`\(49.46^\circ\)`),
    q("AAC", S`\(A=75^\circ\), \(B=62^\circ\), \(c=30\). Trouve \(a\) (deux décimales).`, num(42.49, 0.011), "Loi des sinus; C = 43°.", [S`\(a=\frac{30\sin75^\circ}{\sin43^\circ}\approx42.49\).`], S`\(42.49\)`),
    q("aire", S`Trouve l'aire d'un triangle de côtés \(14\) et \(10\) et d'angle compris \(55^\circ\) (deux décimales).`, num(57.34, 0.011), "½ab sin C.", [S`\(70\sin55^\circ\approx57.34\).`], S`\(57.34\)`),
    q("CAC", S`Deux côtés de \(20\) et \(25\) forment un angle de \(64^\circ\). Trouve le troisième côté (deux décimales).`, num(24.22, 0.011), "Loi des cosinus.", [S`\(\approx24.22\).`], S`\(24.22\)`),
    q("choisir", S`Trois côtés sont donnés : quelle méthode donne un angle?`, choice(["la loi des cosinus", "la loi des sinus", "le rapport tangente", "la formule de l'aire"], 0), "CCC.", [S`Loi des cosinus.`], S`la loi des cosinus`),
  ]),

  ...hard([
    ["Largeur d'une rivière", S`De deux points \(A\) et \(B\) distants de \(60\) m sur une rive, on vise un arbre \(T\) sur l'autre rive avec \(\angle A=70^\circ\) et \(\angle B=58^\circ\). Quelle est la largeur de la rivière (distance perpendiculaire de \(T\) à la rive)?`,
      [S`<b>Angle T.</b> \(180-70-58=52^\circ\).`,
        S`<b>AT</b> (opposé à \(B\)) : \(AT=\frac{60\sin58^\circ}{\sin52^\circ}\approx64.57\) m.`,
        S`<b>Largeur.</b> \(AT\sin70^\circ\approx60.68\) m.`],
      S`≈ 60.68 m`],
    ["Un quadrilatère en deux étapes", S`Dans le quadrilatère \(ABCD\), \(AB=8\), \(BC=10\), \(\angle B=70^\circ\), \(CD=7\) et \(\angle ACD=60^\circ\). Trouve \(AC\) et \(AD\).`,
      [S`<b>AC (loi des cosinus dans ABC).</b> \(AC^2=64+100-160\cos70^\circ\Rightarrow AC\approx10.45\).`,
        S`<b>AD (loi des cosinus dans ACD).</b> \(AD^2=10.45^2+49-2(10.45)(7)\cos60^\circ\Rightarrow AD\approx9.23\).`],
      S`AC ≈ 10.45, AD ≈ 9.23`],
  ], [
    q("hard", S`Trouve l'aire d'un triangle de côtés \(20\) et \(15\) et d'angle compris \(48^\circ\) (deux décimales).`, num(111.47, 0.011), "½ab sin C.", [S`\(150\sin48^\circ\approx111.47\).`], S`\(111.47\)`),
    q("hard", S`Un triangle isocèle a des côtés égaux de \(9\) et un angle au sommet de \(40^\circ\). Trouve sa base (deux décimales).`, num(6.16, 0.011), "Loi des cosinus.", [S`\(\sqrt{162-162\cos40^\circ}\approx6.16\).`], S`\(6.16\)`),
    q("hard", S`Trouve le plus petit angle d'un triangle \(7\)-\(10\)-\(11\) (deux décimales).`, num(38.57, 0.011), "Opposé à 7.", [S`\(\cos=\frac{100+121-49}{220}\).`], S`\(38.57^\circ\)`),
    q("hard", S`Deux stations distantes de \(50\) km voient un avion sous des angles de \(80^\circ\) et \(45^\circ\) par rapport à la ligne de base. Trouve la distance de l'avion à cette ligne (deux décimales).`, num(42.51, 0.011), "Loi des sinus, puis un triangle rectangle.", [S`Angle à l'avion \(55^\circ\); distance de la station de \(45^\circ\) : \(\frac{50\sin80^\circ}{\sin55^\circ}\approx60.11\); \(60.11\sin45^\circ\approx42.51\).`], S`\(42.51\)`),
    q("hard", S`Un triangle équilatéral a un côté de \(6\). Utilise \(\tfrac12ab\sin C\) pour trouver son aire (deux décimales).`, num(15.59, 0.011), "C = 60°.", [S`\(18\sin60^\circ\approx15.59\).`], S`\(15.59\)`),
  ]),

  wrapUp({
    qas: [
      ["Comment choisir une méthode?", "Triangle rectangle : SOH CAH TOA. Paire côté–angle : loi des sinus. CAC ou CCC : loi des cosinus."],
      ["Et si une loi ne suffit pas?", "Utilise son résultat comme donnée à l'étape suivante."],
      ["Comment trouver une aire sans la hauteur?", "Aire = ½ab sin C avec l'angle compris entre a et b."],
      ["Pourquoi garder toute la précision?", "Arrondir trop tôt peut changer les réponses suivantes."],
      ["Comment vérifier?", "La somme des angles est 180°, et les plus grands côtés font face aux plus grands angles."],
    ],
    summary: [
      "Associe les renseignements à la méthode.",
      "Plusieurs étapes : côté → angle → hauteur ou aire.",
      "Aire = ½ab sin C.",
      "Schéma, précision, vérification.",
    ],
    next: "la leçon 5.6 révise le chapitre 5.",
  }),
];
