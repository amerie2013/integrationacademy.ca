// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/l4_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M 4.5 — Maximum and Minimum Problems: projectile maximum, fencing area, revenue with price changes,
// two numbers, power in a circuit; vertex by completing the square or zeros.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane } from "../lib.mjs";
const S = String.raw;

export const TITLE = "4.5 Problèmes de maximum et de minimum";

export const blocks = () => [
  intro({
    icon: "🏔️",
    title: "Problèmes de maximum et de minimum",
    overview: S`Bien des questions réelles demandent la <b>meilleure</b> valeur : la plus grande hauteur, la plus grande aire, le revenu le plus élevé, le coût le plus bas. Lorsque la quantité est modélisée par une fonction du second degré, la meilleure valeur est au <b>sommet</b> : un maximum si la parabole est ouverte vers le bas, un minimum si elle est ouverte vers le haut. On peut trouver le sommet en complétant le carré, en faisant la moyenne des zéros ou par factorisation partielle — puis il faut l'interpréter : à la fois la valeur optimale et l'entrée qui la produit.`,
    goals: [
      "écrire un modèle du second degré pour une situation de maximum ou de minimum;",
      "trouver le sommet en complétant le carré, à l'aide des zéros ou par factorisation partielle;",
      "donner à la fois la valeur optimale et l'entrée qui la produit, avec les unités;",
      "résoudre des problèmes de revenu avec des hausses ou des baisses de prix;",
      "vérifier que l'optimum est dans le domaine permis.",
    ],
    curriculum: "A3.3 (résoudre des problèmes tirés d'applications réelles à partir de la représentation algébrique d'une fonction du second degré, portant sur la hauteur maximale et d'autres valeurs optimales), A2.4, A2.11",
    prior: [
      [S`Sommet de \(y=-2(x-5)^2+40\)?`, S`\((5,\,40)\), un maximum.`],
      [S`Zéros de \(y=x(30-x)\)?`, S`\(0\) et \(30\); axe \(x=15\).`],
      [S`Complète le carré : \(-x^2+8x\).`, S`\(-(x-4)^2+16\).`],
    ],
    words: [
      ["Valeur optimale", "le maximum ou le minimum de la quantité", "plus grande aire 200 m²"],
      ["Entrée optimale", "la valeur de la variable qui donne l'optimum", "largeur 10 m"],
      ["Revenu", "prix × nombre vendu", "\\(R=(10+x)(500-20x)\\)"],
      ["Maximum", "sommet d'une parabole ouverte vers le bas", "a < 0"],
      ["Minimum", "sommet d'une parabole ouverte vers le haut", "a > 0"],
    ],
  }),

  section("📌 Trois façons de trouver le sommet", S`
  ${table(["Méthode", "Idéale lorsque", "Exemple : \\(A=x(40-2x)\\)"], [
    ["Faire la moyenne des zéros", "le modèle est sous forme factorisée", "zéros 0 et 20 → x = 10"],
    ["Compléter le carré", "forme générale, il faut le sommet exact", "\\(-2(x-10)^2+200\\)"],
    ["Factorisation partielle / x = −b/(2a)", "vérification rapide à partir de la forme générale", "\\(-2x^2+40x\\): x = 40/4 = 10"],
  ])}
  ${keyIdea(S`Une réponse complète donne les <b>deux</b> nombres : « L'aire maximale est de \(200\) m², lorsque la largeur est de \(10\) m. » Vérifie toujours que l'entrée est permise (un prix négatif ou une largeur plus grande que la clôture n'a aucun sens).`)}
  ${plane({ view: { xmin: -1, xmax: 21, ymin: -10, ymax: 220 }, curves: [{ f: (x) => x * (40 - 2 * x), a: 0, b: 20, color: "violet" }], points: [{ x: 10, y: 200, label: "max. (10, 200)", color: "amber" }, { x: 0, y: 0, label: "(0, 0)", color: "gray" }, { x: 20, y: 0, label: "(20, 0)", color: "gray" }], step: { x: 2, y: 20 } }, "A = x(40 − 2x) : le maximum est à mi-chemin entre les zéros.")}`),

  widget("revenueLab", { init: [12, 500, 1, 20] }),

  section("⚠️ Erreurs fréquentes", S`
  ${watchOut([
    "Le maximum est la valeur de y au sommet; la valeur de x te dit QUAND ou OÙ il se produit.",
    "Dans les problèmes de revenu, le nouveau prix est (ancien prix + x) et la nouvelle quantité est (ancienne quantité − taux·x).",
    "Réponds à la question posée : « quel prix? » demande le prix, pas seulement x.",
    "Vérifie que l'optimum est dans le domaine (p. ex. des largeurs entre 0 et la moitié de la clôture).",
    "Une parabole ouverte vers le haut a un minimum, pas un maximum.",
  ])}`),

  examples([
    ["Hauteur maximale", S`La hauteur d'une balle est \(h(t)=-5t^2+30t+2\) m. Trouve sa hauteur maximale et le moment où elle l'atteint.`,
      [S`<b>Plan.</b> \(a=-5<0\) : le sommet est un maximum.`,
        S`<b>Compléter le carré.</b> \(-5(t^2-6t)+2=-5(t^2-6t+9-9)+2=-5(t-3)^2+45+2\).`,
        S`<b>Forme canonique.</b> \(h=-5(t-3)^2+47\).`,
        S`<b>Réponse.</b> Maximum de \(47\) m à \(t=3\) s.`,
        S`<b>Vérification.</b> \(h(3)=-45+90+2=47\) ✓; symétrie : \(h(2)=h(4)=42\) ✓`],
      S`47 m à 3 s`,
      plane({ view: { xmin: -0.3, xmax: 6.5, ymin: -2, ymax: 52 }, curves: [{ f: (t) => -5 * t * t + 30 * t + 2, a: 0, b: 6.06, color: "violet" }], points: [{ x: 3, y: 47, label: "(3, 47)", color: "amber" }, { x: 2, y: 42, label: "(2, 42)", color: "gray" }, { x: 4, y: 42, label: "(4, 42)", color: "gray" }], step: { x: 1, y: 5 }, xlabel: "t (s)", ylabel: "h (m)" })],

    ["Clôturer un rectangle", S`Une fermière a \(120\) m de clôture pour un champ rectangulaire séparé en deux parties égales par une clôture parallèle à la largeur. Trouve l'aire totale maximale.`,
      [S`<b>Modéliser.</b> Soit \(w\) la largeur (trois clôtures de longueur \(w\)); la longueur est \(\frac{120-3w}2=60-1.5w\).`,
        S`<b>Aire.</b> \(A=w(60-1.5w)\).`,
        S`<b>Zéros.</b> \(w=0\) et \(w=40\); sommet en \(w=20\).`,
        S`<b>Maximum.</b> \(A=20(60-30)=600\) m²; dimensions \(20\) m sur \(30\) m.`,
        S`<b>Vérification.</b> \(w=19\) : \(19(31.5)=598.5<600\) ✓`],
      S`600 m² avec une largeur de 20 m et une longueur de 30 m`,
      plane({ view: { xmin: -1, xmax: 42, ymin: -20, ymax: 660 }, curves: [{ f: (w) => w * (60 - 1.5 * w), a: 0, b: 40, color: "violet" }], points: [{ x: 20, y: 600, label: "(20, 600)", color: "amber" }], step: { x: 5, y: 100 }, xlabel: "w (m)", ylabel: "A (m²)" })],

    ["Revenu avec des hausses de prix", S`Un centre d'entraînement demande \(30\) dollars par mois et a \(600\) membres. À chaque augmentation de \(1\) dollars, il perd \(10\) membres. Quel prix maximise le revenu?`,
      [S`<b>Modéliser.</b> Après \(x\) augmentations : prix \(30+x\), membres \(600-10x\). \(R=(30+x)(600-10x)\).`,
        S`<b>Zéros.</b> \(x=-30\) et \(x=60\); sommet en \(x=\frac{-30+60}2=15\).`,
        S`<b>Optimum.</b> Prix de \(30+15=45\) dollars, \(600-150=450\) membres.`,
        S`<b>Revenu maximal.</b> \(45\times450=20\,250\) dollars par mois.`,
        S`<b>Vérification.</b> En \(x=14\) : \(44\times460=20\,240\); en \(x=16\) : \(46\times440=20\,240\) ✓ les deux sont plus petits.`],
      S`45 dollars par mois (revenu de 20 250 dollars)`,
      plane({ view: { xmin: -32, xmax: 62, ymin: -1000, ymax: 22000 }, curves: [{ f: (x) => (30 + x) * (600 - 10 * x), a: -30, b: 60, color: "violet" }], points: [{ x: 15, y: 20250, label: "(15, 20250)", color: "amber" }, { x: 0, y: 18000, label: "(0, 18000)", color: "blue" }], step: { x: 10, y: 4000 } })],

    ["Deux nombres", S`Deux nombres diffèrent de \(12\). Trouve les nombres dont le produit est le plus petit possible.`,
      [S`<b>Modéliser.</b> Nombres \(n\) et \(n+12\); produit \(P=n(n+12)=n^2+12n\).`,
        S`<b>Ouverte vers le haut.</b> \(a=1>0\) : le sommet est un minimum.`,
        S`<b>Compléter le carré.</b> \(P=(n+6)^2-36\) : minimum \(-36\) en \(n=-6\).`,
        S`<b>Nombres.</b> \(-6\) et \(6\).`,
        S`<b>Vérification.</b> \(-6\times6=-36\); essaie \(-5\) et \(7\) : \(-35>-36\) ✓`],
      S`−6 et 6 (produit −36)`,
      plane({ view: { xmin: -14, xmax: 3, ymin: -40, ymax: 15 }, curves: [{ f: (n) => n * n + 12 * n, color: "violet" }], points: [{ x: -6, y: -36, label: "(−6, −36)", color: "amber" }], step: { x: 2, y: 5 } })],

    ["Puissance dans un circuit", S`Un appareil dans un circuit de \(24\) V et de résistance \(1.5\) Ω utilise une puissance de \(P=24I-1.5I^2\) watts pour un courant de \(I\) ampères. Trouve le courant qui donne la puissance maximale.`,
      [S`<b>Ouverte vers le bas.</b> \(a=-1.5\).`,
        S`<b>Zéros.</b> \(I(24-1.5I)=0\Rightarrow I=0\) ou \(I=16\).`,
        S`<b>Sommet.</b> \(I=8\) A : \(P=192-96=96\) W.`,
        S`<b>Vérifier en complétant le carré.</b> \(-1.5(I^2-16I+64)+96=-1.5(I-8)^2+96\) ✓`],
      S`8 A donne la puissance maximale, 96 W`,
      plane({ view: { xmin: -1, xmax: 17, ymin: -5, ymax: 110 }, curves: [{ f: (i) => 24 * i - 1.5 * i * i, a: 0, b: 16, color: "violet" }], points: [{ x: 8, y: 96, label: "(8, 96)", color: "amber" }], step: { x: 2, y: 10 }, xlabel: "I (A)", ylabel: "P (W)" })],
  ]),

  practice([
    q("hauteur", S`\(h(t)=-5t^2+40t+3\). Entre la hauteur maximale (m).`, num(83), "Sommet t = 4.", [S`\(-80+160+3=83\).`], S`\(83\)`),
    q("aire", S`Un rectangle a un périmètre de \(64\) m. Entre son aire maximale (m²).`, num(256), "A = x(32 − x).", [S`Sommet \(x=16\) : \(256\).`], S`\(256\)`),
    q("revenu", S`\(R=(20+x)(400-10x)\). Entre la valeur de \(x\) qui donne le revenu maximal.`, num(10), "Zéros −20 et 40.", [S`\(x=10\).`], S`\(10\)`),
    q("nombres", S`La somme de deux nombres est \(30\). Entre leur produit maximal.`, num(225), "n(30 − n).", [S`\(n=15\): \(225\).`], S`\(225\)`),
    q("max. ou min.", S`Est-ce que \(y=3x^2-12x+20\) a un maximum ou un minimum?`, choice(["minimum", "maximum", "ni l'une ni l'autre", "les deux"], 0), "a > 0.", [S`Ouverte vers le haut : minimum \(8\) en \(x=2\).`], S`minimum`),
  ]),

  ...hard([
    ["Une baisse de prix", S`Un théâtre vend \(300\) billets à \(40\) dollars. Chaque baisse de \(2\) dollar fait vendre \(30\) billets de plus. Trouve le prix qui donne le revenu maximal.`,
      [S`<b>Modéliser.</b> Après \(x\) baisses : prix \(40-2x\), billets \(300+30x\) : \(R=(40-2x)(300+30x)\).`,
        S`<b>Zéros.</b> \(x=20\) et \(x=-10\); sommet \(x=5\).`,
        S`<b>Optimum.</b> Prix de \(30\) dollars, \(450\) billets, revenu de \(13\,500\) dollars.`,
        S`<b>Vérification.</b> \(x=4\) : \(32(420)=13\,440\); \(x=6\) : \(28(480)=13\,440\) ✓`],
      S`30 dollars (revenu de 13 500 dollars)`,
      plane({ view: { xmin: -11, xmax: 21, ymin: -500, ymax: 15000 }, curves: [{ f: (x) => (40 - 2 * x) * (300 + 30 * x), a: -10, b: 20, color: "violet" }], points: [{ x: 5, y: 13500, label: "(5, 13500)", color: "amber" }], step: { x: 5, y: 3000 } })],
    ["Une clôture le long d'une rivière", S`\(200\) m de clôture entourent un rectangle le long d'une rivière droite (pas de clôture du côté de la rivière). Trouve l'aire maximale et les dimensions.`,
      [S`<b>Modéliser.</b> Deux largeurs \(w\), longueur \(200-2w\) : \(A=w(200-2w)\).`,
        S`<b>Sommet.</b> Zéros \(0\) et \(100\) : \(w=50\).`,
        S`<b>Réponse.</b> \(50\) m sur \(100\) m, aire de \(5000\) m².`],
      S`5000 m² (50 m × 100 m)`],
  ], [
    q("hard", S`Un magasin vend \(500\) articles à \(10\) dollars; chaque hausse de \(0.50\) dollar fait perdre \(20\) ventes. Entre le prix optimal (en dollars).`, num(11.25, 0.001), "R = (10 + 0.5x)(500 − 20x).", [S`Zéros \(x=-20\) et \(25\) : \(x=2.5\).`, S`Prix \(10+1.25=11.25\).`], S`\(11.25\)`),
    q("hard", S`Deux nombres diffèrent de \(8\). Entre le minimum de leur produit.`, num(-16), "n(n + 8) = (n + 4)² − 16.", [S`\(-16\).`], S`\(-16\)`),
    q("hard", S`\(P=18I-2I^2\). Entre la puissance maximale.`, num(40.5, 1e-9), "Sommet I = 4.5.", [S`\(81-40.5=40.5\).`], S`\(40.5\)`),
    q("hard", S`Un rectangle a deux côtés sur les axes positifs et son coin opposé sur la droite \(y=10-2x\). Entre son aire maximale.`, num(12.5, 1e-9), "A = x(10 − 2x).", [S`Zéros \(0\) et \(5\) : \(x=2.5\), \(A=2.5(5)=12.5\).`], S`\(12.5\)`),
    q("hard", S`Un modèle de coût est \(C(x)=0.5x^2-30x+800\) dollars. Entre le coût minimal.`, num(350), "Sommet x = 30.", [S`\(450-900+800=350\).`], S`\(350\)`),
  ]),

  wrapUp({
    qas: [
      ["Où se trouve le maximum ou le minimum d'une fonction du second degré?", "Au sommet : maximum si a < 0, minimum si a > 0."],
      ["Quelles sont les façons les plus rapides de trouver le sommet?", "Faire la moyenne des zéros, compléter le carré ou utiliser x = −b/(2a)."],
      ["Comment construire un modèle de revenu?", "R = (nouveau prix)(nouvelle quantité), chacun écrit en fonction du nombre de changements x."],
      ["Qu'est-ce qui rend une réponse complète?", "La valeur optimale et l'entrée qui la donne, avec les unités."],
      ["Pourquoi vérifier le domaine?", "Le sommet pourrait se trouver là où le modèle n'a pas de sens."],
    ],
    summary: [
      "Optimum = sommet.",
      "Forme factorisée → moyenne des zéros; forme générale → compléter le carré.",
      "Revenu : (prix)(quantité).",
      "Donne la valeur et l'endroit où elle se produit.",
    ],
    next: "la leçon 4.6 révise le chapitre 4.",
  }),
];
