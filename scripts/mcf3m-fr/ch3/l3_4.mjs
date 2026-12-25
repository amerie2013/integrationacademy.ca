// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch3/l3_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M 3.4 — Solving Problems with Quadratic Equations: area/border, consecutive numbers, projectile times and
// intervals, revenue, right triangles; rejecting inadmissible roots.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, roots, hard, plane, fig } from "../lib.mjs";
import { areaBox } from "../figs.mjs";
const S = String.raw;

export const TITLE = "3.4 Résoudre des problèmes à l'aide d'équations du second degré";

export const blocks = () => [
  intro({
    icon: "🛠️",
    title: "Résoudre des problèmes à l'aide d'équations du second degré",
    overview: S`Bien des questions réelles mènent à une équation du second degré : la largeur d'une bordure qui donne une certaine aire, le moment où une balle atteint une hauteur, le prix qui rapporte un revenu visé. La méthode est toujours la même — définir une variable, écrire une équation, la réécrire sous la forme \(=0\), factoriser, résoudre, puis <b>interpréter</b>. L'interprétation est importante : une équation du second degré donne habituellement deux racines, et c'est la situation qui décide si les deux ont du sens (on rejette une largeur ou un temps négatif).`,
    goals: [
      "définir une variable et traduire une situation par une équation du second degré;",
      "résoudre l'équation en factorisant et interpréter les deux racines;",
      "rejeter les racines qui n'ont aucun sens dans le contexte;",
      "trouver un intervalle de temps pendant lequel une quantité dépasse une valeur donnée;",
      "répondre à la question avec les unités et une vérification.",
    ],
    curriculum: "A3.3 (résoudre des problèmes tirés d'applications réelles à partir de la représentation algébrique d'une fonction du second degré, y compris l'intervalle de temps pendant lequel une balle dépasse une hauteur donnée), A1.4, A2.4",
    prior: [
      [S`Résous \(x^2+2x-48=0\).`, S`\((x+8)(x-6)=0\) : \(x=-8\) ou \(6\).`],
      [S`Un rectangle mesure \(x\) sur \(x+3\). Écris son aire.`, S`\(x(x+3)=x^2+3x\).`],
      [S`Quel est le théorème de Pythagore pour les cathètes \(a,b\) et l'hypoténuse \(c\)?`, S`\(a^2+b^2=c^2\).`],
    ],
    words: [
      ["Énoncé « Soit… »", "définit la variable et ses unités", "soit w la largeur en mètres"],
      ["Racine admissible", "une racine qui a du sens dans la situation", "w = 6"],
      ["Racine inadmissible", "une racine rejetée à cause du contexte", "w = −8"],
      ["Intervalle", "un ensemble continu de valeurs d'entrée", "\\(1<t<4\\)"],
      ["Interpréter", "dire ce que la réponse signifie, avec les unités", "la balle touche le sol après 5 s"],
    ],
  }),

  section("📌 Une démarche de résolution de problèmes", S`
  ${table(["Étape", "Quoi faire"], [
    ["1. Définir", "écris « Soit x … » avec les unités"],
    ["2. Modéliser", "écris une équation à partir des faits (fais un schéma!)"],
    ["3. Réécrire", "mets un membre à zéro"],
    ["4. Résoudre", "factorise et utilise la propriété du produit nul"],
    ["5. Interpréter", "rejette les racines impossibles; réponds à la question en mots avec les unités"],
    ["6. Vérifier", "substitue dans les faits de départ, pas seulement dans l'équation"],
  ])}
  ${keyIdea(S`Pour un modèle de hauteur \(h(t)\), la réponse à « quand l'objet est-il à plus de \(k\) mètres? » est un intervalle : résous \(h(t)=k\) pour obtenir deux temps \(t_1<t_2\); entre les deux, la parabole (ouverte vers le bas) est au-dessus de la droite \(y=k\).`)}
  ${plane({ view: { xmin: -0.3, xmax: 6.5, ymin: -3, ymax: 50 }, curves: [{ f: (t) => -5 * t * t + 30 * t + 5, a: 0, b: 6.16, color: "violet" }], lines: [{ m: 0, b: 30, color: "green", dash: true }], points: [{ x: 1, y: 30, label: "(1, 30)", color: "amber" }, { x: 5, y: 30, label: "(5, 30)", color: "amber" }], step: { x: 1, y: 5 }, xlabel: "t (s)", ylabel: "h (m)" }, "h(t) = −5t² + 30t + 5 dépasse 30 m entre t = 1 et t = 5.")}`),

  widget("heightInterval", { init: [30, 5, 30] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Réponds à la question posée : « quelle est la largeur de la bordure » demande x, mais « quelles sont les dimensions extérieures » en demande plus.",
    "Rejette les longueurs négatives, les temps avant le début et les prix qui donnent des ventes négatives.",
    "Dans un problème d'intervalle, les deux racines comptent — ce sont le début et la fin de l'intervalle.",
    "Vérifie dans les mots du problème : une bordure de 2 m autour d'une piscine de 10 m × 6 m donne 14 m × 10 m.",
    "Garde des unités cohérentes (cm avec cm, s avec s).",
  ])}`),

  examples([
    ["Une bordure de largeur uniforme", S`Une piscine de \(10\) m sur \(6\) m est entourée d'une terrasse de largeur uniforme. La piscine et la terrasse couvrent ensemble \(140\) m². Quelle est la largeur de la terrasse?`,
      [S`<b>Définir.</b> Soit \(x\) la largeur de la terrasse en mètres. Dimensions extérieures : \((10+2x)\) sur \((6+2x)\).`,
        S`<b>Modéliser.</b> \((10+2x)(6+2x)=140\).`,
        S`<b>Réécrire.</b> \(60+32x+4x^2=140\Rightarrow4x^2+32x-80=0\Rightarrow x^2+8x-20=0\).`,
        S`<b>Résoudre.</b> \((x+10)(x-2)=0\Rightarrow x=-10\) ou \(x=2\).`,
        S`<b>Interpréter.</b> Une largeur ne peut pas être négative, donc la terrasse mesure \(2\) m de largeur. Vérification : extérieur \(14\times10=140\) m² ✓`],
      S`2 m (on rejette la racine −10)`,
      fig(areaBox(["10", "+2x"], ["6", "+2x"], [["60", "20x"], ["12x", "4x²"]], "(10 + 2x)(6 + 2x) = 140"), "Piscine (60 m²) et morceaux de terrasse.")],

    ["Entiers consécutifs", S`Le produit de deux entiers impairs consécutifs est \(143\). Trouve les entiers.`,
      [S`<b>Définir.</b> Soit \(n\) et \(n+2\) les entiers.`,
        S`<b>Modéliser.</b> \(n(n+2)=143\Rightarrow n^2+2n-143=0\).`,
        S`<b>Résoudre.</b> Produit \(-143\), somme \(2\) : \(13\) et \(-11\). \((n+13)(n-11)=0\Rightarrow n=11\) ou \(n=-13\).`,
        S`<b>Interpréter.</b> Les deux sont impairs, donc les deux conviennent : \(11\) et \(13\), ou \(-13\) et \(-11\).`,
        S`<b>Vérification.</b> \(11\times13=143\) ✓; \((-13)(-11)=143\) ✓`],
      S`11 et 13, ou −13 et −11`,
      plane({ view: { xmin: -16, xmax: 14, ymin: -160, ymax: 40 }, curves: [{ f: (n) => n * n + 2 * n - 143, color: "violet" }], points: [{ x: 11, y: 0, label: "(11, 0)", color: "amber" }, { x: -13, y: 0, label: "(−13, 0)", color: "amber" }], step: { x: 2, y: 20 } })],

    ["Au-dessus d'une hauteur donnée", S`On botte un ballon : \(h(t)=-5t^2+20t+1\) m. Pendant quel intervalle est-il à plus de \(16\) m?`,
      [S`<b>Temps limites.</b> \(-5t^2+20t+1=16\Rightarrow-5t^2+20t-15=0\Rightarrow t^2-4t+3=0\).`,
        S`<b>Résoudre.</b> \((t-1)(t-3)=0\Rightarrow t=1\) ou \(t=3\).`,
        S`<b>Interpréter.</b> La parabole est ouverte vers le bas, donc elle est au-dessus de \(16\) entre les racines : \(1<t<3\).`,
        S`<b>Vérifier un temps à l'intérieur.</b> \(h(2)=-20+40+1=21>16\) ✓. À l'extérieur, \(h(0.5)=-1.25+10+1=9.75<16\) ✓`],
      S`entre t = 1 s et t = 3 s (2 secondes)`,
      plane({ view: { xmin: -0.3, xmax: 4.5, ymin: -2, ymax: 24 }, curves: [{ f: (t) => -5 * t * t + 20 * t + 1, a: 0, b: 4.05, color: "violet" }], lines: [{ m: 0, b: 16, color: "green", dash: true }], points: [{ x: 1, y: 16, label: "(1, 16)", color: "amber" }, { x: 3, y: 16, label: "(3, 16)", color: "amber" }], step: { x: 0.5, y: 2 }, xlabel: "t (s)", ylabel: "h (m)" })],

    ["Revenu", S`Un club vend \(400-20x\) abonnements à \((25+x)\) dollars chacun lorsque le prix augmente de \(x\) dollars. Pour quelles augmentations de prix le revenu est-il de \(10\,500\) dollars?`,
      [S`<b>Modéliser.</b> \(R=(25+x)(400-20x)=10\,000-500x+400x-20x^2=-20x^2-100x+10\,000\).`,
        S`<b>Équation.</b> \(-20x^2-100x+10\,000=10\,500\Rightarrow-20x^2-100x-500=0\Rightarrow x^2+5x+25=0\).`,
        S`<b>Résoudre?</b> Aucune paire d'entiers n'a pour produit \(25\) et pour somme \(5\); le maximum du graphique de \(R\) est inférieur à \(10\,500\). Ce revenu est donc impossible.`,
        S`<b>Vérifier le maximum.</b> Zéros de \(R\) en \(x=-25\) et \(x=20\); sommet en \(x=-2.5\) : \(R=(22.5)(450)=10\,125<10\,500\) ✓`,
        S`<b>Interpréter.</b> Le club peut gagner au plus \(10\,125\) dollars (avec une baisse de prix de \(2.50\)), donc \(10\,500\) est hors d'atteinte.`],
      S`aucun prix ne convient; le revenu maximal est de 10 125 dollars`,
      plane({ view: { xmin: -26, xmax: 22, ymin: -500, ymax: 11500 }, curves: [{ f: (x) => (25 + x) * (400 - 20 * x), a: -25, b: 20, color: "violet" }], lines: [{ m: 0, b: 10500, color: "red", dash: true }], points: [{ x: -2.5, y: 10125, label: "(−2.5, 10125)", color: "amber" }], step: { x: 5, y: 1000 } })],

    ["Un triangle rectangle", S`Les cathètes d'un triangle rectangle mesurent \(x\) cm et \((x+7)\) cm, et l'hypoténuse mesure \(13\) cm. Trouve les cathètes.`,
      [S`<b>Modéliser (Pythagore).</b> \(x^2+(x+7)^2=13^2\).`,
        S`<b>Développer.</b> \(x^2+x^2+14x+49=169\Rightarrow2x^2+14x-120=0\Rightarrow x^2+7x-60=0\).`,
        S`<b>Résoudre.</b> \((x+12)(x-5)=0\Rightarrow x=5\) (on rejette \(-12\)).`,
        S`<b>Réponse.</b> Cathètes de \(5\) cm et \(12\) cm.`,
        S`<b>Vérification.</b> \(25+144=169=13^2\) ✓`],
      S`5 cm et 12 cm`,
      plane({ view: { xmin: -1, xmax: 7, ymin: -1, ymax: 13 }, segs: [{ pts: [[0, 0], [5, 0], [0, 12], [0, 0]], color: "violet" }], points: [{ x: 2.5, y: 0, label: "x = 5", color: "blue" }, { x: 0, y: 6, label: "x + 7 = 12", color: "blue" }, { x: 2.5, y: 6, label: "13", color: "red" }], step: { x: 1, y: 1 }, bare: true })],
  ]),

  practice([
    q("aire", S`La longueur d'un rectangle dépasse sa largeur de \(4\) m et son aire est de \(96\) m². Entre la largeur.`, num(8), "w(w + 4) = 96.", [S`\(w^2+4w-96=(w+12)(w-8)=0\).`], S`\(8\)`),
    q("nombres", S`Le produit de deux entiers consécutifs est \(210\). Entre le plus petit, s'il est positif.`, num(14), "n(n + 1) = 210.", [S`\(n^2+n-210=(n+15)(n-14)\).`], S`\(14\)`),
    q("hauteur", S`\(h(t)=-5t^2+25t\). Entre les deux temps où \(h=30\).`, roots(2, 3), "−5t² + 25t − 30 = 0.", [S`\(t^2-5t+6=(t-2)(t-3)\).`], S`\(t=2,\ 3\)`),
    q("bordure", S`On ajoute une bordure de largeur \(x\) à une photo de \(6\) cm sur \(4\) cm; l'aire totale est de \(48\) cm². Entre \(x\).`, num(1), "(6 + 2x)(4 + 2x) = 48.", [S`\(4x^2+20x-24=0\Rightarrow x^2+5x-6=(x+6)(x-1)\).`], S`\(1\)`),
    q("rejeter", S`Quelle racine rejette-t-on lorsqu'une longueur vérifie \(x^2-3x-28=0\)?`, choice(["−4", "7", "les deux", "ni l'une ni l'autre"], 0), "Les longueurs sont positives.", [S`\((x-7)(x+4)=0\) : on rejette \(-4\).`], S`\(-4\)`),
  ]),

  ...hard([
    ["Un enclos clôturé", S`Une fermière utilise \(50\) m de clôture pour trois côtés d'un enclos rectangulaire adossé à une grange. L'aire est de \(300\) m². Trouve toutes les dimensions possibles.`,
      [S`<b>Définir.</b> Soit \(x\) chaque côté perpendiculaire à la grange; le côté parallèle mesure \(50-2x\).`,
        S`<b>Modéliser.</b> \(x(50-2x)=300\Rightarrow-2x^2+50x-300=0\Rightarrow x^2-25x+150=0\).`,
        S`<b>Résoudre.</b> \((x-10)(x-15)=0\Rightarrow x=10\) ou \(15\).`,
        S`<b>Interpréter.</b> Deux enclos : \(10\) sur \(30\) m, ou \(15\) sur \(20\) m. Les deux aires sont de \(300\) ✓`],
      S`10 m × 30 m ou 15 m × 20 m`,
      plane({ view: { xmin: 0, xmax: 26, ymin: -20, ymax: 340 }, curves: [{ f: (x) => x * (50 - 2 * x), a: 0, b: 25, color: "violet" }], lines: [{ m: 0, b: 300, color: "green", dash: true }], points: [{ x: 10, y: 300, label: "(10, 300)", color: "amber" }, { x: 15, y: 300, label: "(15, 300)", color: "amber" }], step: { x: 5, y: 50 } })],
    ["Deux trains", S`Deux trains quittent une gare à angle droit. L'un roule \(10\) km/h plus vite que l'autre. Après \(1\) heure, ils sont à \(50\) km l'un de l'autre. Trouve leurs vitesses.`,
      [S`<b>Modéliser.</b> Vitesses \(v\) et \(v+10\); après 1 h, les distances sont \(v\) et \(v+10\) : \(v^2+(v+10)^2=50^2\).`,
        S`<b>Simplifier.</b> \(2v^2+20v+100=2500\Rightarrow v^2+10v-1200=0\).`,
        S`<b>Résoudre.</b> \((v+40)(v-30)=0\Rightarrow v=30\).`,
        S`<b>Réponse.</b> \(30\) km/h et \(40\) km/h; vérification \(900+1600=2500\) ✓`],
      S`30 km/h et 40 km/h`],
  ], [
    q("hard", S`Un jardin de \(12\) m sur \(8\) m a un sentier de largeur uniforme à l'intérieur de sa bordure; l'aire plantée restante est de \(60\) m². Entre la largeur du sentier (m).`, num(1), "(12 − 2x)(8 − 2x) = 60.", [S`\(4x^2-40x+36=0\Rightarrow x^2-10x+9=(x-1)(x-9)\).`, S`\(x=9\) est trop large, donc \(x=1\).`], S`\(1\)`),
    q("hard", S`\(h(t)=-5t^2+40t\). Pendant combien de secondes l'objet est-il à au moins \(60\) m de hauteur?`, num(4), "Résous −5t² + 40t = 60.", [S`\(t^2-8t+12=(t-2)(t-6)\); \(6-2=4\).`], S`\(4\)`),
    q("hard", S`La somme des carrés de deux entiers pairs positifs consécutifs est \(244\). Entre le plus petit.`, num(10), "n² + (n + 2)² = 244.", [S`\(2n^2+4n-240=0\Rightarrow n^2+2n-120=(n+12)(n-10)\).`], S`\(10\)`),
    q("hard", S`Un rectangle a un périmètre de \(34\) cm et une diagonale de \(13\) cm. Entre son plus grand côté.`, num(12), "l + w = 17, l² + w² = 169.", [S`\(w^2+(17-w)^2=169\Rightarrow w^2-17w+60=0\Rightarrow w=5\) ou \(12\).`], S`\(12\)`),
    q("hard", S`Un théâtre vend \(300-10x\) billets à \((20+x)\) dollars. Entre la plus grande augmentation de prix \(x\) qui donne un revenu de \(6000\) dollars.`, num(10), "(20 + x)(300 − 10x) = 6000.", [S`\(6000+100x-10x^2=6000\Rightarrow x(10-x)=0\).`, S`\(x=0\) ou \(10\).`], S`\(10\)`),
  ]),

  wrapUp({
    qas: [
      ["Pourquoi rejette-t-on souvent une racine?", "Les longueurs, les temps et les prix doivent avoir du sens; on rejette les valeurs négatives ou trop grandes."],
      ["Comment trouver quand une balle dépasse une hauteur?", "Résous h(t) = hauteur; la balle est plus haut entre les deux racines."],
      ["Et si l'équation n'a aucune racine réelle?", "La situation est impossible (p. ex. le revenu visé dépasse le maximum)."],
      ["Pourquoi écrire un énoncé « Soit… »?", "Pour que la variable et ses unités soient claires et qu'on puisse interpréter la réponse."],
      ["Comment vérifier ma réponse?", "Utilise les nombres du problème de départ, pas seulement l'équation."],
    ],
    summary: [
      "Définir → modéliser → réécrire → factoriser → résoudre → interpréter → vérifier.",
      "Rejette les racines qui ne conviennent pas au contexte.",
      "Intervalles : entre les deux racines pour une parabole ouverte vers le bas.",
      "Aucune racine réelle = situation impossible.",
    ],
    next: "la leçon 3.5 construit des modèles du second degré à partir de données.",
  }),
];
