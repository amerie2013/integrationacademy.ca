// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch6/l6_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M 6.1 — Periodic Functions: cycle, period, maximum/minimum, axis, amplitude; reading periodic graphs,
// predicting values with f(x + p) = f(x), sketching from a description.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard } from "../lib.mjs";
import { SG, sd, cd, repeat, P } from "./sfig.mjs";
const S = String.raw;

export const TITLE = "6.1 Les fonctions périodiques";
const lock = repeat([[0, 2], [6, 10], [8, 10], [12, 2]], 12, 3);
const pedal = (t) => 28 + 17 * sd(120 * t);
const wheel = (t) => 10 - 8 * cd(9 * t);

export const blocks = () => [
  intro({
    icon: "🔁",
    title: "Les fonctions périodiques",
    overview: S`Beaucoup de phénomènes se répètent : les marées, les battements du cœur, la hauteur d'un siège de grande roue, la durée du jour au cours de l'année. Une fonction dont le graphique répète sans cesse le même motif est dite <b>périodique</b>. Dès que tu connais un <b>cycle</b> complet, tu connais tout le graphique — et tu peux prédire des valeurs loin dans l'avenir. Cette leçon présente le vocabulaire utilisé dans le reste du chapitre : période, maximum, minimum, axe et amplitude.`,
    goals: [
      "décider si un graphique ou une situation est périodique;",
      "repérer un cycle et donner la période;",
      "trouver le maximum, le minimum, l'équation de l'axe et l'amplitude;",
      "prédire des valeurs à l'aide de f(x + période) = f(x);",
      "esquisser un graphique périodique à partir d'une description.",
    ],
    curriculum: "C2.1 (décrire les propriétés clés de fonctions périodiques tirées d'applications réelles), C2.2 (prédire, par extrapolation, le comportement futur d'une relation périodique)",
    prior: [
      [S`Trouve la moyenne de \(14\) et \(2\).`, S`\(\frac{14+2}2=8\).`],
      [S`Trouve la moitié de la différence entre \(14\) et \(2\).`, S`\(\frac{14-2}2=6\).`],
      [S`Quel est le reste de la division de \(50\) par \(8\)?`, S`\(50=6\times8+2\), reste \(2\).`],
    ],
    words: [
      ["Fonction périodique", "une fonction dont le graphique répète un motif à intervalles réguliers", "marées, battements du cœur"],
      ["Cycle", "une répétition complète du motif", "d'un sommet au sommet suivant"],
      ["Période", "la longueur horizontale d'un cycle", "12 h pour une marée"],
      ["Axe", "la droite horizontale à mi-chemin entre le max. et le min. : y = (max + min)/2", "y = 6"],
      ["Amplitude", "la moitié de la distance du max. au min. : (max − min)/2", "4"],
    ],
  }),

  section("📌 Lire un graphique périodique", S`
  <p>Le graphique montre la profondeur de l'eau dans une écluse qui se remplit pendant \(6\) minutes, reste pleine pendant \(2\) minutes, puis se vide pendant \(4\) minutes, encore et encore.</p>
  ${SG([], { base: false, segs: [lock], view: { xmin: 0, xmax: 36, ymin: 0, ymax: 12 }, step: { x: 4, y: 2 }, lines: [{ m: 0, b: 6, color: "green", dash: true, label: "axe y = 6" }], xlabel: "t (min)", ylabel: "profondeur (m)", cap: "Un graphique périodique : toutes les 12 minutes, le motif se répète." })}
  ${table(["Propriété", "Comment la trouver", "Écluse"], [
    ["période", "distance horizontale entre deux points correspondants", "12 min"],
    ["maximum / minimum", "plus grande / plus petite valeur de y", "10 m / 2 m"],
    ["équation de l'axe", "\\(y=\\frac{\\max+\\min}2\\)", "\\(y=6\\)"],
    ["amplitude", "\\(\\frac{\\max-\\min}2\\)", "4 m"],
  ])}
  ${keyIdea(S`Si la période est \(p\), alors \(f(x+p)=f(x)\) pour tout \(x\). Pour prédire une valeur éloignée, soustrais des périodes entières jusqu'à ce que tu arrives dans le premier cycle.`)}`),

  widget("periodicReader", { shape: "pulse" }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "La période est une longueur horizontale (un temps), et non une hauteur.",
    "Mesure la période entre des points CORRESPONDANTS (de sommet à sommet, et non de sommet à creux — cela donne une demi-période).",
    "L'amplitude est la moitié de max − min, et non le maximum lui-même.",
    "L'axe est une droite : écris-le sous forme d'équation y = …",
    "Un motif dont la taille change à chaque fois (un rebond amorti) n'est pas périodique.",
  ])}`),

  examples([
    ["Périodique ou non?", S`Décide si chaque élément est périodique : (a) la profondeur de l'écluse montrée ci-dessus; (b) la hauteur d'une balle qui perd de la hauteur à chaque rebond; (c) le chiffre des minutes affiché par une horloge numérique pendant une heure.`,
      [S`<b>(a)</b> La même forme se répète toutes les \(12\) min, donc c'est périodique.`,
        S`<b>(b)</b> Chaque rebond est plus bas que le précédent, donc aucun cycle ne se répète exactement : non périodique.`,
        S`<b>(c)</b> Le chiffre des unités des minutes passe par \(0,1,\dots,9\) et recommence toutes les \(10\) minutes : périodique, de période \(10\) min.`,
        S`<b>Test utilisé.</b> Un graphique est périodique seulement si un morceau, déplacé d'une distance fixe, se superpose exactement au morceau suivant.`],
      S`(a) périodique; (b) non périodique; (c) périodique, période de 10 min`,
      SG([], { base: false, segs: [lock], view: { xmin: 0, xmax: 36, ymin: 0, ymax: 12 }, step: { x: 4, y: 2 }, xlabel: "t (min)", ylabel: "profondeur (m)" })],

    ["Toutes les propriétés", S`Pour l'écluse, donne la période, le maximum, le minimum, l'équation de l'axe et l'amplitude, ainsi que le domaine et l'image pour la première heure.`,
      [S`<b>Période.</b> Les montées commencent à \(t=0,12,24\) : période de \(12\) min.`,
        S`<b>Max. et min.</b> Profondeur la plus grande \(10\) m, la plus petite \(2\) m.`,
        S`<b>Axe.</b> \(y=\frac{10+2}2=6\).`,
        S`<b>Amplitude.</b> \(\frac{10-2}2=4\) m — l'axe est à \(4\) m du max. et du min.`,
        S`<b>Domaine et image.</b> \(0\le t\le60\); \(2\le d\le10\).`],
      S`période 12 min, max. 10 m, min. 2 m, axe y = 6, amplitude 4 m`,
      SG([], { base: false, segs: [lock], view: { xmin: 0, xmax: 36, ymin: 0, ymax: 12 }, step: { x: 4, y: 2 }, lines: [{ m: 0, b: 10, color: "red", dash: true, label: "max. 10" }, { m: 0, b: 2, color: "blue", dash: true, label: "min. 2" }, { m: 0, b: 6, color: "green", dash: true, label: "axe 6" }], xlabel: "t (min)", ylabel: "profondeur (m)" })],

    ["Prédire loin dans l'avenir", S`Pour l'écluse, trouve la profondeur à \(t=50\) min et à \(t=99\) min.`,
      [S`<b>Enlever les périodes entières.</b> \(50=4\times12+2\), donc \(d(50)=d(2)\).`,
        S`<b>Lire le premier cycle.</b> Sur \(0\le t\le6\), la profondeur monte de \(8\) m en \(6\) min, soit \(\frac43\) m/min : \(d(2)=2+\frac43(2)\approx4.67\) m.`,
        S`<b>Deuxième valeur.</b> \(99=8\times12+3\), donc \(d(99)=d(3)=2+\frac43(3)=6\) m.`,
        S`<b>Vérification.</b> À \(t=3\), l'écluse est à moitié remplie, donc la profondeur devrait être sur l'axe \(y=6\) ✓`],
      S`d(50) ≈ 4.67 m, d(99) = 6 m`,
      SG([], { base: false, segs: [lock], view: { xmin: 0, xmax: 36, ymin: 0, ymax: 12 }, step: { x: 4, y: 2 }, points: [P(2, 4.67, "(2, 4.67)"), P(3, 6, "(3, 6)", "red"), P(14, 4.67, "(14, 4.67)")], xlabel: "t (min)", ylabel: "profondeur (m)" })],

    ["Une pédale de vélo", S`On représente la hauteur d'une pédale au-dessus du sol pendant les \(6\) premières secondes d'une promenade. Sers-toi du graphique (sommets à \(t=0.75\) s et \(t=3.75\) s, hauteur maximale \(45\) cm, minimale \(11\) cm) pour trouver la période, l'axe et l'amplitude, ainsi que la hauteur à \(t=7.5\) s.`,
      [S`<b>Période.</b> De sommet à sommet : \(3.75-0.75=3\) s.`,
        S`<b>Axe.</b> \(y=\frac{45+11}2=28\) cm — la hauteur du centre du pédalier.`,
        S`<b>Amplitude.</b> \(\frac{45-11}2=17\) cm — la longueur de la manivelle.`,
        S`<b>Prédiction.</b> \(7.5=2\times3+1.5\), donc \(h(7.5)=h(1.5)\). À \(t=1.5\) s (à mi-chemin entre le sommet à \(0.75\) et le creux à \(2.25\)), la pédale est sur l'axe : \(28\) cm.`],
      S`période 3 s, axe y = 28, amplitude 17 cm, h(7.5) = 28 cm`,
      SG([{ f: pedal, color: "violet" }], { base: false, view: { xmin: 0, xmax: 6, ymin: 0, ymax: 50 }, step: { x: 0.75, y: 10 }, lines: [{ m: 0, b: 28, color: "green", dash: true, label: "y = 28" }], points: [P(0.75, 45), P(2.25, 11), P(3.75, 45)], xlabel: "t (s)", ylabel: "h (cm)" })],

    ["Esquisser à partir d'une description", S`Une grande roue a un rayon de \(8\) m et son moyeu est à \(10\) m au-dessus du sol. Elle fait un tour toutes les \(40\) s, et une personne monte à bord en bas à \(t=0\). Esquisse deux cycles de la hauteur en fonction du temps et donne la hauteur à \(t=20\), \(30\) et \(130\) s.`,
      [S`<b>Valeurs clés.</b> Minimum \(10-8=2\) m (en bas), maximum \(10+8=18\) m (en haut), axe \(y=10\), amplitude \(8\) m, période \(40\) s.`,
        S`<b>Points des quarts de tour.</b> Un quart de tour prend \(10\) s : \((0,2)\), \((10,10)\), \((20,18)\), \((30,10)\), \((40,2)\), puis on répète.`,
        S`<b>Lire les valeurs.</b> \(h(20)=18\) m (en haut), \(h(30)=10\) m (à la hauteur du moyeu).`,
        S`<b>Valeur éloignée.</b> \(130=3\times40+10\Rightarrow h(130)=h(10)=10\) m.`],
      S`min. 2 m, max. 18 m, période 40 s; h(20) = 18, h(30) = 10, h(130) = 10 m`,
      SG([{ f: wheel, color: "violet" }], { base: false, view: { xmin: 0, xmax: 80, ymin: 0, ymax: 20 }, step: { x: 10, y: 2 }, lines: [{ m: 0, b: 10, color: "green", dash: true, label: "axe y = 10" }], points: [P(0, 2), P(20, 18), P(40, 2), P(60, 18)], xlabel: "t (s)", ylabel: "h (m)" })],
  ]),

  practice([
    q("amp.", S`Un graphique périodique a un maximum de \(14\) et un minimum de \(2\). Trouve l'amplitude.`, num(6), "(max − min)/2.", [S`\(\frac{14-2}2=6\).`], S`\(6\)`),
    q("axe", S`Une marée varie entre \(0.8\) m et \(5.2\) m. Trouve \(k\) si l'axe est \(y=k\).`, num(3, 0.001), "(max + min)/2.", [S`\(\frac{0.8+5.2}2=3\).`], S`\(3\)`),
    q("période", S`Deux sommets consécutifs d'un graphique périodique sont à \(t=3\) et \(t=11\). Trouve la période.`, num(8), "De sommet à sommet.", [S`\(11-3=8\).`], S`\(8\)`),
    q("prédire", S`\(f\) est périodique de période \(6\) et \(f(1)=4\). Trouve \(f(25)\).`, num(4), "25 = 1 + 4(6).", [S`\(f(25)=f(1)=4\).`], S`\(4\)`),
    q("lequel", S`Laquelle de ces situations est périodique?`, choice(["la hauteur d'un point sur une roue qui tourne", "la hauteur d'une balle qui rebondit en perdant de l'énergie", "la population d'une ville en croissance", "la température d'un café qui refroidit"], 0), "Un cycle se répète-t-il exactement?", [S`Seule la roue répète le même cycle.`], S`la hauteur d'un point sur une roue qui tourne`),
  ]),

  ...hard([
    ["Horaire des marées", S`La marée haute de \(4.2\) m a lieu à 2:00 du matin, et la marée basse suivante de \(0.6\) m, à 8:15 du matin. Trouve l'amplitude, l'axe, la période et l'heure de la prochaine marée haute.`,
      [S`<b>Amplitude.</b> \(\frac{4.2-0.6}2=1.8\) m.`,
        S`<b>Axe.</b> \(y=\frac{4.2+0.6}2=2.4\).`,
        S`<b>Période.</b> De la marée haute à la marée basse, il y a un demi-cycle : \(6\) h \(15\) min, donc la période est \(12\) h \(30\) min \(=12.5\) h.`,
        S`<b>Prochaine marée haute.</b> 2:00 du matin \(+12\) h \(30\) min \(=\) 2:30 de l'après-midi.`],
      S`amplitude 1.8 m, axe y = 2.4, période 12.5 h, prochaine marée haute à 2:30 de l'après-midi`,
      SG([{ f: (t) => 2.4 + 1.8 * cd(28.8 * (t - 2)), color: "violet" }], { base: false, view: { xmin: 0, xmax: 26, ymin: 0, ymax: 5 }, step: { x: 2, y: 1 }, lines: [{ m: 0, b: 2.4, color: "green", dash: true, label: "y = 2.4" }], points: [P(2, 4.2, "2:00"), P(8.25, 0.6, "8:15"), P(14.5, 4.2, "14:30")], xlabel: "t (h)", ylabel: "profondeur (m)" })],
    ["Compter les cycles", S`Le faisceau d'un phare balaie un bateau toutes les \(7.5\) s. (a) Combien de fois passe-t-il sur le bateau en \(10\) minutes, si le premier passage est à \(t=0\)? (b) Si l'intensité du faisceau au bateau est périodique avec \(B(2)=40\), trouve \(B(902)\).`,
      [S`<b>(a)</b> \(600\div7.5=80\) périodes complètes; passages à \(t=0,7.5,\dots,600\) : \(81\) passages.`,
        S`<b>(b)</b> \(902-2=900=120\times7.5\), un nombre entier de périodes.`,
        S`Donc \(B(902)=B(2)=40\).`],
      S`81 passages; B(902) = 40`],
  ], [
    q("hard", S`Deux maximums consécutifs d'une fonction périodique sont à \(x=40\) et \(x=130\). Trouve la période.`, num(90), "Différence.", [S`\(130-40=90\).`], S`\(90\)`),
    q("hard", S`Une fonction a un maximum de \(7.4\) et un minimum de \(-1.2\). Trouve l'amplitude.`, num(4.3, 0.001), "(max − min)/2.", [S`\(\frac{7.4+1.2}2=4.3\).`], S`\(4.3\)`),
    q("hard", S`Pour la même fonction, l'axe est \(y=k\). Trouve \(k\).`, num(3.1, 0.001), "(max + min)/2.", [S`\(\frac{7.4-1.2}2=3.1\).`], S`\(3.1\)`),
    q("hard", S`\(f\) a une période de \(15\) et \(f(4)=-2\). Trouve \(f(-26)\).`, num(-2), "Ajoute deux périodes.", [S`\(-26+30=4\), donc \(f(-26)=f(4)=-2\).`], S`\(-2\)`),
    q("hard", S`Une grande roue prend \(72\) s par tour. Combien de tours fait-elle en \(15\) minutes?`, num(12.5, 0.001), "900 ÷ 72.", [S`\(\frac{900}{72}=12.5\).`], S`\(12.5\)`),
  ]),

  wrapUp({
    qas: [
      ["Qu'est-ce qui rend une fonction périodique?", "Un cycle se répète exactement à intervalles réguliers : f(x + p) = f(x)."],
      ["Comment trouver la période?", "Mesure la distance horizontale entre deux points correspondants, comme deux sommets consécutifs."],
      ["Comment trouver l'axe?", "y = (max + min)/2."],
      ["Comment trouver l'amplitude?", "(max − min)/2 : la distance de l'axe à un sommet."],
      ["Comment prédire une valeur éloignée?", "Soustrais des périodes entières jusqu'à ce que x soit dans le premier cycle, puis lis le graphique."],
    ],
    summary: [
      "Périodique : répète le même cycle.",
      "Période = longueur d'un cycle.",
      "Axe y = (max + min)/2; amplitude = (max − min)/2.",
      "f(x + p) = f(x) permet de prédire des valeurs éloignées.",
    ],
    next: "la leçon 6.2 construit la fonction périodique la plus importante : y = sin x.",
  }),
];
