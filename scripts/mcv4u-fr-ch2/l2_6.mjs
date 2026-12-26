// MCV4U-FR 2.6 — Problèmes de taux de variation : coût, revenu et profit marginaux, la dérivée comme estimation de l'unité
// suivante, taux de variation en sciences (population, température, concentration, pression), interprétation du signe et des unités
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, hard, plane, rat } from "./lib.mjs";
import { lessonId } from "../mcv4u-fr/common.mjs";
import { tv } from "../mcr3u-extables.mjs";

export const TITLE = "2.6 Problèmes de taux de variation";
export const ID = lessonId(2, 6);

const S = String.raw;
export const blocks = () => [
  intro({
    icon: "📈",
    title: "Problèmes de taux de variation",
    overview: S`Toute dérivée est un taux : ses unités sont « unités de sortie par unité d'entrée ». En affaires, la dérivée de la fonction de coût \(C(x)\) est le <strong>coût marginal</strong> \(C'(x)\) : une très bonne estimation de ce que coûte la fabrication d'un article de plus. De la même façon, \(R'(x)\) est le revenu marginal et \(P'(x)=R'(x)-C'(x)\) est le profit marginal. En sciences, la dérivée indique à quelle vitesse une population croît, un liquide refroidit ou une pression diminue. L'habileté visée dans cette leçon : lire un modèle, le dériver et expliquer ce que signifie le nombre obtenu, avec ses unités.`,
    goals: [
      "interpréter la dérivée comme un taux avec des unités;",
      "trouver et interpréter le coût, le revenu et le profit marginaux;",
      "comparer le coût marginal au coût réel de l'article suivant;",
      "trouver quand un taux est nul et expliquer ce que cela signifie;",
      "appliquer les dérivées à des modèles tirés des sciences naturelles et sociales.",
    ],
    curriculum: "A3.5 (résoudre des problèmes, à l'aide de la dérivée, portant sur des taux de variation instantanés, y compris des problèmes tirés d'applications concrètes)",
    prior: [
      [S`Unités de \(\frac{\Delta C}{\Delta x}\) si \(C\) est en dollars et \(x\) en articles?`, S`Dollars par article.`],
      [S`Dérivée de \(0.02x^2\)?`, S`\(0.04x\).`],
      [S`Revenu si \(x\) articles se vendent à \(p\) dollars chacun?`, S`\(R=xp\).`],
    ],
    words: [
      ["Coût marginal", "\\(C'(x)\\) : coût approximatif de l'article suivant", "dollars par article"],
      ["Revenu marginal", "\\(R'(x)\\) : revenu approximatif tiré de l'article suivant", ""],
      ["Profit", "\\(P(x)=R(x)-C(x)\\)", "\\(P'=R'-C'\\)"],
      ["Fonction de demande", "le prix \\(p\\) en fonction de la quantité \\(x\\)", "\\(p=60-0.2x\\)"],
    ],
  }),

  section("📌 La dérivée comme coût d'un article de plus", S`
  ${table(["Quantité", "Signification", "Unités"], [
    ["\\(C(x)\\)", "coût total de x articles", "dollars"],
    ["\\(C(x+1)-C(x)\\)", "coût réel de l'article numéro x + 1", "dollars"],
    ["\\(C'(x)\\)", "coût marginal (très proche de la ligne ci-dessus)", "dollars par article"],
    ["\\(\\frac{C(x)}{x}\\)", "coût moyen par article", "dollars par article"],
  ])}
  ${plane({ view: { xmin: 0, xmax: 200, ymin: 0, ymax: 4000 }, curves: [{ f: (x) => 1500 + 12 * x + 0.02 * x * x, color: "violet" }, { f: (x) => 1500 + 12 * 100 + 0.02 * 1e4 + 16 * (x - 100), color: "green" }], points: [{ x: 100, y: 2900, label: "(100, 2900)", color: "red" }], step: { x: 25, y: 500 } }, "C(x) = 1500 + 12x + 0.02x² (violet) avec sa tangente en x = 100 (vert) : pente de 16 dollars par article.")}
  ${keyIdea(S`La dérivée \(f'(a)\) est le taux de variation instantané de \(f\) en \(a\), en unités de \(f\) par unité de \(x\). Coût marginal \(C'(x)\approx C(x+1)-C(x)\), et profit marginal \(P'(x)=R'(x)-C'(x)\).`)}`),

  section("📌 Explore", S`<p>L'explorateur utilise \(C(x)=F+ax+bx^2\). Fais varier le nombre d'articles : compare le coût marginal \(C'(x)\) au coût réel d'un article de plus, \(C(x+1)-C(x)\). Ils diffèrent exactement de \(b\). Change ensuite \(F\) : le coût fixe déplace le graphique vers le haut, mais ne change jamais le coût marginal.</p>`),

  widget("marginalCost", { init: { F: 500, a: 20, b: 0.05, x: 100 } }),

  section("📌 Interpréter la réponse", S`
  <p>Donne le nombre, ses unités et ce qu'il signifie dans la situation : « \(C'(100)=16\) : quand 100 articles ont été fabriqués, chaque article supplémentaire coûte environ 16 dollars. »</p>
  ${watchOut([
    "C′(100) est un taux (dollars par article), pas un coût total.",
    "Un taux négatif signifie que la quantité diminue : dis-le en mots.",
    "Le revenu est maximal là où R′(x) = 0, et non là où R(x) = 0.",
    "Profit P = R − C, donc P′ = R′ − C′ : dérive après avoir soustrait, ou soustrais les dérivées.",
    "Vérifie que la réponse a du sens dans le contexte (pas de nombre d'articles négatif, pas de temps avant t = 0).",
  ])}`),

  examples([
    ["Coût marginal", S`\(C(x)=1500+12x+0.02x^2\) dollars pour \(x\) articles. Trouve \(C'(100)\) et compare-le au coût réel du 101e article.`,
      [S`<b>Signification.</b> Le coût marginal \(C'(x)\) est le taux auquel le coût augmente par article supplémentaire. Il donne une approximation du coût d'un article de plus : \(C(x+1)-C(x)\approx C'(x)\).`,
        S`<b>Dérivée.</b> \(C'(x)=12+0.04x\), donc \(C'(100)=12+4=16\) dollars par article.`,
        S`<b>Coût exact de l'article 101.</b> \(C(100)=1500+1200+200=2900\); \(C(101)=1500+1212+204.02=2916.02\). Différence : \(16.02\).`,
        S`<b>Compare.</b> L'estimation n'est qu'à 2 cents près. Le coût marginal est la pente de la tangente; le vrai coût supplémentaire est la pente de la sécante de 100 à 101.`,
        S`<b>Pourquoi si près?</b> Sur un seul article, la courbe est presque droite : l'erreur est \(0.02(1)^2=0.02\), la courbure du terme \(0.02x^2\) ✓`],
      S`environ 16 dollars par article; le coût réel du 101e article est de 16.02 dollars`,
      plane({ view: { xmin: 0, xmax: 250, ymin: 1000, ymax: 5500 }, curves: [{ f: (x) => 1500 + 12 * x + 0.02 * x * x, color: "violet", label: "C(x) = 1500 + 12x + 0.02x²" }, { f: (x) => 2900 + 16 * (x - 100), a: 30, b: 200, color: "green", label: "tangente : pente 16" }], points: [{ x: 100, y: 2900, label: "(100, 2900)", color: "red" }], step: { x: 25, y: 500 }, xlabel: "x (articles)", ylabel: "C ($)" })],
    ["Revenu marginal", S`\(R(x)=50x-0.1x^2\) dollars. Trouve \(R'(100)\) et le nombre d'articles qui donne le revenu le plus élevé.`,
      [S`<b>Dérivée.</b> \(R'(x)=50-0.2x\).`,
        S`<b>À 100 articles.</b> \(R'(100)=50-20=30\) : la vente du 101e article ajoute environ 30 \$.`,
        S`<b>Revenu maximal.</b> Le revenu augmente tant que \(R'\gt0\) et diminue quand \(R'\lt0\). \(R'(x)=0\Rightarrow0.2x=50\Rightarrow x=250\).`,
        S`<b>Valeur du revenu maximal.</b> \(R(250)=12500-6250=6250\) dollars.`,
        S`<b>Vérification.</b> \(R(240)=12\,000-5760=6240\) et \(R(260)=13\,000-6760=6240\) : les deux sont inférieurs à 6250 ✓`],
      S`\(R'(100)=30\) dollars par article; revenu maximal à 250 articles`,
      plane({ view: { xmin: 0, xmax: 500, ymin: 0, ymax: 7000 }, curves: [{ f: (x) => 50 * x - 0.1 * x * x, color: "violet", label: "R(x) = 50x − 0.1x²" }, { f: (x) => 4000 + 30 * (x - 100), a: 20, b: 190, color: "green", label: "pente 30" }, { f: () => 6250, a: 190, b: 310, color: "green" }], points: [{ x: 250, y: 6250, label: "(250, 6250)", color: "red" }, { x: 100, y: 4000, label: "(100, 4000)", color: "red" }], step: { x: 50, y: 1000 }, xlabel: "x (articles)", ylabel: "R ($)" })],
    ["Profit marginal", S`\(R(x)=50x-0.1x^2\) et \(C(x)=800+12x+0.02x^2\). Quand le profit marginal est-il nul?`,
      [S`<b>Profit.</b> \(P=R-C=(50x-0.1x^2)-(800+12x+0.02x^2)=-800+38x-0.12x^2\).`,
        S`<b>Profit marginal.</b> \(P'(x)=38-0.24x\). De façon équivalente, \(P'=R'-C'=(50-0.2x)-(12+0.04x)\).`,
        S`<b>Résous.</b> \(38-0.24x=0\Rightarrow x=\dfrac{38}{0.24}\approx158.3\).`,
        S`<b>Interprète.</b> En dessous de 158 articles, un article de plus ajoute plus de revenu que de coût (\(R'\gt C'\)); au-dessus, c'est l'inverse. Le profit est donc maximal près de 158 articles.`,
        S`<b>Vérification.</b> ${tv(["\\(x\\)", "150", "158", "166"], ["\\(P(x)\\)", "2200", "2208.32", "2201.28"])} La valeur du milieu est la plus grande ✓`],
      S`à environ 158 articles (là où le profit est le plus élevé)`,
      plane({ view: { xmin: 0, xmax: 320, ymin: -1000, ymax: 2600 }, curves: [{ f: (x) => -800 + 38 * x - 0.12 * x * x, color: "violet", label: "P(x) = −800 + 38x − 0.12x²" }], points: [{ x: 158.3, y: -800 + 38 * 158.3 - 0.12 * 158.3 ** 2, label: "max près de x ≈ 158", color: "red" }], step: { x: 40, y: 500 }, xlabel: "x (articles)", ylabel: "P ($)" })],
    ["Croissance d'une population", S`Une culture de bactéries compte \(P(t)=2000+150t-3t^2\) cellules après \(t\) heures. Trouve le taux de croissance à 10 h, et le moment où la croissance s'arrête.`,
      [S`<b>Taux de croissance.</b> \(P'(t)=150-6t\) cellules par heure.`,
        S`<b>À 10 h.</b> \(P'(10)=150-60=90\) cellules par heure.`,
        S`<b>La croissance s'arrête.</b> \(P'(t)=0\Rightarrow t=25\) h. Avant, \(P'\gt0\); après, \(P'\lt0\) et la culture décline.`,
        S`<b>Population maximale.</b> \(P(25)=2000+3750-1875=3875\) cellules.`,
        S`<b>Vérification.</b> La tangente verte à \(t=10\) passe par \(P(10)=2000+1500-300=3200\) avec une pente de 90 ✓. Le taux diminue de 6 cellules/h chaque heure, de 150 à \(t=0\) jusqu'à 0 à \(t=25\).`],
      S`90 cellules par heure à \(t=10\); la croissance s'arrête à \(t=25\) h`,
      plane({ view: { xmin: 0, xmax: 50, ymin: 0, ymax: 4200 }, curves: [{ f: (t) => 2000 + 150 * t - 3 * t * t, color: "violet", label: "P(t) = 2000 + 150t − 3t²" }, { f: (t) => 3200 + 90 * (t - 10), a: 0, b: 19, color: "green", label: "pente 90" }], points: [{ x: 10, y: 3200, label: "t = 10", color: "red" }, { x: 25, y: 3875, label: "t = 25", color: "red" }], step: { x: 5, y: 500 }, xlabel: "t (h)", ylabel: "P" })],
    ["Refroidissement", S`La température d'une boisson est \(T(t)=20+\dfrac{80}{t+1}\) °C après \(t\) minutes. Trouve \(T'(3)\) et interprète-le.`,
      [S`<b>Récris.</b> \(T(t)=20+80(t+1)^{-1}\).`,
        S`<b>Dérive (règle de dérivation en chaîne).</b> \(T'(t)=80(-1)(t+1)^{-2}=-\dfrac{80}{(t+1)^2}\).`,
        S`<b>À 3 minutes.</b> \(T'(3)=-\dfrac{80}{16}=-5\) °C/min. La température est de \(T(3)=20+20=40\) °C.`,
        S`<b>Interprète.</b> À \(t=3\), la boisson refroidit de 5 °C par minute. Le taux diminue avec le temps : \(T'(9)=-0.8\). La boisson s'approche de la température de la pièce, 20 °C (la droite grise).`,
        S`<b>Vérification.</b> \(T(3)-T(4)=40-36=4\) : au cours de la minute suivante, elle perd en réalité 4 °C, un peu moins que 5, parce que le refroidissement ralentit ✓`],
      S`\(-5\) °C par minute : après 3 minutes, la boisson refroidit de 5 degrés par minute`,
      plane({ view: { xmin: 0, xmax: 15, ymin: 0, ymax: 100 }, curves: [{ f: (t) => 20 + 80 / (t + 1), color: "violet", label: "T(t) = 20 + 80/(t + 1)" }, { f: (t) => 40 - 5 * (t - 3), a: 0, b: 8, color: "green", label: "pente −5" }, { f: () => 20, color: "gray", label: "pièce 20 °C" }], points: [{ x: 3, y: 40, label: "(3, 40)", color: "red" }], step: { x: 1, y: 10 }, xlabel: "t (min)", ylabel: "T (°C)" })],
  ]),

  practice([
    q("marginal", S`\(C(x)=800+5x+0.03x^2\) dollars. Trouve le coût marginal à \(x=100\) (dollars par article).`, num(11),
      "C′ = 5 + 0.06x.", [S`\(5+6\).`], S`\(11\)`),
    q("marginal", S`\(R(x)=40x-0.1x^2\) dollars. Trouve \(R'(100)\).`, num(20),
      "R′ = 40 − 0.2x.", [S`\(40-20\).`], S`\(20\)`),
    q("maximum", S`\(R(x)=240x-x^2\) dollars. Pour combien d'articles le revenu est-il le plus élevé?`, num(120),
      "R′ = 0.", [S`\(240-2x=0\).`], S`\(120\)`),
    q("sciences", S`La concentration d'un polluant est \(C(t)=5+\dfrac{60}{t+2}\) mg/L après \(t\) jours. Trouve \(C'(1)\) (4 décimales).`, num(-6.6667, 0.0005),
      "C′ = −60/(t + 2)².", [S`\(-\frac{60}{9}\).`], S`\(-6.6667\)`),
    q("signification", S`\(R'(200)=-3\) dollars par article. Qu'est-ce que cela signifie?`, choice(["Vendre un article de plus après le 200e ferait baisser le revenu d'environ 3 dollars", "Le revenu pour 200 articles est de −3 dollars", "Chaque article se vend 3 dollars de moins", "Les 200 articles font perdre 3 dollars au total"], 0),
      "Une dérivée est un taux, pas un total.", ["Revenu marginal négatif : la vente suivante réduit le revenu total."], "le revenu baisse d'environ 3 dollars par article supplémentaire"),
  ]),

  ...hard([
    ["Prix, quantité et revenu", S`La demande d'un produit est \(p=60-0.2x\) dollars, où \(x\) articles sont vendus. Trouve le nombre d'articles et le prix qui maximisent le revenu, ainsi que le revenu maximal.`,
      [S`\(R(x)=xp=60x-0.2x^2\).`, S`\(R'(x)=60-0.4x=0\Rightarrow x=150\).`, S`\(p=60-30=30\) dollars; \(R=150\cdot30=4500\) dollars.`],
      S`150 articles à 30 $ chacun donnent le revenu maximal, soit 4500 $`,
      plane({ view: { xmin: 0, xmax: 300, ymin: 0, ymax: 5000 }, curves: [{ f: (x) => 60 * x - 0.2 * x * x, color: "violet" }], points: [{ x: 150, y: 4500, label: "(150, 4500)", color: "red" }], step: { x: 50, y: 1000 } })],
    ["Pression et volume", S`Pour un gaz à température constante, \(P=\dfrac{1000}{V}\) (kPa, \(V\) en litres). (a) Trouve \(\dfrac{dP}{dV}\) lorsque \(V=20\). (b) Si le volume augmente de 2 L par minute, à quel rythme la pression varie-t-elle à ce moment?`,
      [S`(a) \(\dfrac{dP}{dV}=-\dfrac{1000}{V^2}=-\dfrac{1000}{400}=-2.5\) kPa par L.`, S`(b) Règle de dérivation en chaîne : \(\dfrac{dP}{dt}=\dfrac{dP}{dV}\cdot\dfrac{dV}{dt}=-2.5\cdot2=-5\) kPa par min.`],
      S`(a) \(-2.5\) kPa par L; (b) la pression diminue de 5 kPa par minute`,
      plane({ view: { xmin: 0, xmax: 60, ymin: 0, ymax: 120 }, curves: [...rat((v) => 1000 / v, [0], { xmin: 8, xmax: 60 }), { f: (v) => 50 - 2.5 * (v - 20), color: "green", a: 4, b: 40 }], points: [{ x: 20, y: 50, label: "(20, 50)", color: "red" }], step: { x: 10, y: 20 } })],
  ], [
    q("difficile", S`\(R(x)=100x-0.05x^2\) dollars. Pour combien d'articles le revenu marginal est-il nul?`, num(1000),
      "R′ = 100 − 0.1x.", [S`\(x=1000\).`], S`\(1000\)`),
    q("difficile", S`Une soupe refroidit selon \(T(t)=20+\dfrac{90}{t+1}\) °C. À quel moment \(t\) (min) refroidit-elle de 10 °C par minute?`, num(2),
      "T′ = −90/(t + 1)² = −10.", [S`\((t+1)^2=9\Rightarrow t=2\).`], S`\(t=2\)`),
    q("difficile", S`Le coût moyen par article est \(A(x)=x+\dfrac{100}{x}\) dollars. Pour quelle valeur de \(x\) a-t-on \(A'(x)=0\)?`, num(10),
      "A′ = 1 − 100/x².", [S`\(x^2=100\).`], S`\(10\)`),
  ]),

  wrapUp({
    qas: [
      ["Pourquoi C′(x) est-il proche de C(x + 1) − C(x)?", "Sur un seul article, la courbe de coût est presque droite, donc la pente de la tangente et la pente sur un pas sont presque égales."],
      ["Pourquoi le coût fixe n'influence-t-il pas le coût marginal?", "La dérivée d'une constante est 0 : le loyer coûte la même chose, qu'on fabrique 100 ou 101 articles."],
      ["Que m'apprend un taux nul?", "La quantité a cessé d'augmenter ou de diminuer à ce moment : c'est souvent un maximum ou un minimum (p. ex. le revenu maximal)."],
      ["Comment choisir les unités?", "Les unités de la sortie divisées par celles de l'entrée : dollars par article, cellules par heure, °C par minute."],
      ["Où intervient la règle de dérivation en chaîne?", "Quand l'entrée elle-même varie avec le temps : dP/dt = dP/dV · dV/dt."],
    ],
    summary: [
      "f′(a) = taux, en unités de sortie par unité d'entrée.",
      "Coût marginal C′(x) ≈ C(x + 1) − C(x).",
      "P′ = R′ − C′; R est maximal là où R′ = 0.",
      "Interprète toujours : nombre, unités, signification.",
    ],
    next: "La leçon 2.7 fait la révision de tout le chapitre.",
  }),
];
