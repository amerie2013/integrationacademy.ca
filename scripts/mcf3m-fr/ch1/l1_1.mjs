// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch1/l1_1.mjs — modifier i18n/, pas ce fichier.
// MCF3M 1.1 — Relations and Functions: five representations, the vertical-line test, deciding from an equation,
// functions in context.
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice, txt, hard, plane, fig, tv } from "../lib.mjs";
import { mapDoc } from "../figs.mjs";
const S = String.raw;

export const TITLE = "1.1 Relations et fonctions";

const side = (h, k, c = "violet") => [{ f: (x) => k + Math.sqrt(x - h), a: h, color: c }, { f: (x) => k - Math.sqrt(x - h), a: h, color: c }];

export const blocks = () => [
  intro({
    icon: "🔗",
    title: "Relations et fonctions",
    overview: S`Une <b>relation</b> est un ensemble de couples \((x,\,y)\) qui relie deux quantités. Une <b>fonction</b> est une relation particulière : chaque valeur d'entrée \(x\) a <b>exactement une</b> valeur de sortie \(y\). Les fonctions sont le langage de tout le cours, car les modèles du second degré, sinusoïdaux et exponentiels prédisent tous une seule valeur pour chaque entrée. Cette leçon montre comment reconnaître une fonction dans une table, un diagramme sagittal, une liste de points, un graphique et une équation.`,
    goals: [
      "expliquer la différence entre une relation et une fonction;",
      "décider si une table, un diagramme sagittal ou un ensemble de couples représente une fonction;",
      "utiliser le test de la droite verticale sur un graphique et expliquer pourquoi il fonctionne;",
      "décider, à partir d'une équation, si \\(y\\) est une fonction de \\(x\\) en isolant \\(y\\);",
      "décider quelle quantité devrait être l'entrée dans une situation réelle.",
    ],
    curriculum: "A2.1 (expliquer le sens du terme fonction et distinguer une fonction d'une relation qui n'est pas une fonction, à l'aide de tables de valeurs, de diagrammes sagittaux, de graphiques, de machines à fonction et d'équations, y compris le test de la droite verticale)",
    prior: [
      [S`Quelles sont les coordonnées du point situé 3 unités à droite de l'origine et 2 unités vers le bas?`, S`\((3,\,-2)\).`],
      [S`Si \(y=2x-5\), que vaut \(y\) lorsque \(x=4\)?`, S`\(y=2(4)-5=3\).`],
      [S`Quels nombres ont pour carré \(9\)?`, S`\(3\) et \(-3\), car \(3^2=9\) et \((-3)^2=9\).`],
    ],
    words: [
      ["Relation", "un ensemble de couples (x, y)", "\\(\\{(1,2),(1,5),(3,4)\\}\\)"],
      ["Fonction", "une relation où chaque x a exactement un y", "\\(\\{(1,2),(2,5),(3,5)\\}\\)"],
      ["Domaine", "l'ensemble de toutes les entrées (premières coordonnées)", "\\(\\{1,2,3\\}\\)"],
      ["Image", "l'ensemble de toutes les sorties (deuxièmes coordonnées)", "\\(\\{2,5\\}\\)"],
      ["Test de la droite verticale", "un graphique représente une fonction si aucune droite verticale ne le coupe plus d'une fois", "une parabole réussit le test; un cercle échoue"],
    ],
  }),

  section("📌 Qu'est-ce qui fait d'une relation une fonction?", S`
  <p>Imagine une fonction comme une machine : tu y mets une valeur de \(x\) et il en sort exactement une valeur de \(y\). Si la même entrée pouvait donner deux sorties différentes, la machine serait imprévisible et la relation ne serait <b>pas</b> une fonction.</p>
  ${keyIdea(S`Une relation est une <b>fonction</b> lorsqu'aucune valeur de \(x\) n'est associée à deux valeurs différentes de \(y\). Les valeurs de \(y\) répétées sont permises : deux entrées différentes peuvent avoir la même sortie.`)}
  ${table(["Représentation", "Comment la vérifier", "Pas une fonction si…"], [
    ["Couples / table", "examine les valeurs de x", "une valeur de x se répète avec un y différent"],
    ["Diagramme sagittal", "compte les flèches qui partent de chaque x", "un x a deux flèches ou plus"],
    ["Graphique", "fais glisser une droite verticale", "une droite verticale coupe le graphique deux fois"],
    ["Équation", "isole y", "un x donne deux valeurs de y (par exemple ±)"],
  ])}
  <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">
  ${fig(mapDoc([[-2, 4], [-1, 1], [1, 1], [2, 4]]), "Une fonction : chaque x a une seule flèche (deux x peuvent partager un y).")}
  ${fig(mapDoc([[4, -2], [1, -1], [1, 1], [4, 2]]), "Pas une fonction : x = 1 et x = 4 ont chacun deux flèches.")}
  </div>`),

  section("📌 Le test de la droite verticale", S`
  <p>Sur un graphique, tous les points situés directement au-dessus ou au-dessous d'une valeur de \(x\) sont sur une même droite verticale. Si une droite verticale coupe le graphique en deux points, ces deux points ont le même \(x\) et des \(y\) différents; la relation n'est donc pas une fonction.</p>
  <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;">
  ${plane({ view: { xmin: -4, xmax: 4, ymin: -2, ymax: 6 }, curves: [{ f: (x) => x * x - 1, color: "violet" }], vlines: [{ x: 1.5, color: "red", dash: true }], points: [{ x: 1.5, y: 1.25, label: "un point", color: "red" }] }, "y = x² − 1 : chaque droite verticale la coupe une seule fois — c'est une fonction.")}
  ${plane({ view: { xmin: -2, xmax: 6, ymin: -4, ymax: 4 }, curves: side(0, 0), vlines: [{ x: 3, color: "red", dash: true }], points: [{ x: 3, y: Math.sqrt(3), label: "(3, 1.73)", color: "red" }, { x: 3, y: -Math.sqrt(3), label: "(3, −1.73)", color: "red" }] }, "x = y² : la droite x = 3 la coupe deux fois — ce n'est pas une fonction.")}
  </div>
  ${watchOut([
    "Une droite horizontale qui coupe un graphique deux fois n'a PAS d'importance : pour y = x², f(−2) = f(2) = 4, et c'est quand même une fonction.",
    "Fais le test avec toutes les droites verticales, pas une seule : un graphique peut réussir en x = 0 et échouer en x = 3.",
    "Un seul point isolé fait quand même partie de la relation; vérifie-le aussi.",
    "x = 5 (une droite verticale) est une relation, mais pas une fonction : l'entrée 5 a une infinité de sorties.",
  ])}`),

  widget("relationTest", {}),

  examples([
    ["Couples et diagramme sagittal", S`Décide si chaque relation est une fonction, et donne son domaine et son image.<br>(a) \(A=\{(-3,\,5),\,(-1,\,2),\,(0,\,2),\,(4,\,7)\}\) &nbsp; (b) \(B=\{(2,\,1),\,(5,\,3),\,(2,\,-4),\,(6,\,0)\}\)`,
      [S`<b>Règle.</b> Une relation est une fonction lorsqu'aucune première coordonnée (\(x\)) n'apparaît avec deux deuxièmes coordonnées (\(y\)) différentes. Le test consiste donc à dresser la liste des valeurs de \(x\) et à chercher une répétition.`,
        S`<b>Relation A.</b> Les valeurs de \(x\) sont \(-3,\,-1,\,0,\,4\). Aucune ne se répète, donc chaque entrée a exactement une sortie. Les deux couples \((-1,\,2)\) et \((0,\,2)\) partagent la sortie \(2\), mais c'est permis : des entrées différentes peuvent donner la même sortie.`,
        S`<b>Domaine et image de A.</b> Domaine = ensemble des entrées = \(\{-3,\,-1,\,0,\,4\}\). Image = ensemble des sorties, chacune écrite une seule fois = \(\{2,\,5,\,7\}\).`,
        S`<b>Relation B.</b> La valeur de \(x\) égale à \(2\) apparaît deux fois : \((2,\,1)\) et \((2,\,-4)\). Une entrée a deux sorties, donc B n'est <b>pas</b> une fonction. Dans le diagramme sagittal, deux flèches partent de \(2\).`,
        S`<b>Domaine et image de B.</b> Une relation a quand même un domaine et une image : domaine \(\{2,\,5,\,6\}\), image \(\{-4,\,0,\,1,\,3\}\).`,
        S`<b>Vérification.</b> Dans le diagramme de B, compte les flèches qui partent de chaque \(x\) : \(2\to\) deux flèches, \(5\to\) une, \(6\to\) une. Tout nombre supérieur à un confirme que ce n'est pas une fonction ✓`],
      S`A est une fonction (D = {−3, −1, 0, 4}, I = {2, 5, 7}); B n'est pas une fonction, car x = 2 a deux sorties (D = {2, 5, 6}, I = {−4, 0, 1, 3}).`,
      fig(mapDoc([[2, 1], [5, 3], [2, -4], [6, 0]]), "Relation B : deux flèches partent de l'entrée 2.")],

    ["Une table de valeurs", S`Une tutrice note le nombre de leçons \(x\) données chaque jour et le nombre d'heures \(y\) travaillées :` + tv([[2, 3], [3, 4.5], [1, 1.5], [3, 5], [4, 6]], "leçons x", "heures y") + S`Est-ce que \(y\) est une fonction de \(x\)? Explique à l'aide de la table et du graphique des points.`,
      [S`<b>But.</b> \(y\) est une fonction de \(x\) seulement si chaque valeur de \(x\) dans la table a une seule valeur de \(y\).`,
        S`<b>Examiner les entrées.</b> Les valeurs de \(x\) sont \(2,\,3,\,1,\,3,\,4\). La valeur \(x=3\) apparaît deux fois.`,
        S`<b>Comparer leurs sorties.</b> Pour \(x=3\), la table donne \(y=4.5\) un jour et \(y=5\) un autre jour. La même entrée a deux sorties différentes.`,
        S`<b>Conclusion selon la règle.</b> Comme \(x=3\) est associé à deux sorties, \(y\) n'est <b>pas</b> une fonction de \(x\). (Un \(x\) répété avec le <i>même</i> \(y\) serait simplement le même point deux fois.)`,
        S`<b>Vérifier avec le graphique.</b> Place les cinq points. La droite verticale \(x=3\) passe par \((3,\,4.5)\) et \((3,\,5)\), deux points, donc le graphique échoue au test de la droite verticale ✓`,
        S`<b>Pourquoi c'est logique.</b> Les leçons peuvent avoir des durées différentes; connaître le nombre de leçons ne détermine donc pas exactement le nombre d'heures.`],
      S`Pas une fonction : l'entrée x = 3 a deux sorties, 4.5 et 5 (la droite x = 3 passe par deux points).`,
      plane({ view: { xmin: 0, xmax: 5, ymin: 0, ymax: 7 }, vlines: [{ x: 3, color: "red", dash: true }], points: [{ x: 1, y: 1.5, label: "(1, 1.5)" }, { x: 2, y: 3, label: "(2, 3)" }, { x: 3, y: 4.5, label: "(3, 4.5)", color: "red" }, { x: 3, y: 5, label: "(3, 5)", color: "red" }, { x: 4, y: 6, label: "(4, 6)" }], xlabel: "leçons", ylabel: "heures" })],

    ["Le test de la droite verticale sur trois graphiques", S`Utilise le test de la droite verticale pour décider quels graphiques sont des fonctions : (a) la parabole \(y=-(x-1)^2+4\); (b) le cercle \(x^2+y^2=9\); (c) la parabole couchée \(x=(y-1)^2-2\).`,
      [S`<b>Règle.</b> Si une droite verticale \(x=c\) coupe le graphique deux fois, l'entrée \(c\) a deux sorties et le graphique n'est pas une fonction. Si chaque droite verticale le coupe au plus une fois, c'est une fonction.`,
        S`<b>(a) Parabole ouverte vers le bas.</b> Pour chaque \(x\), la formule calcule exactement une valeur de \(-(x-1)^2+4\). Chaque droite verticale la coupe donc une seule fois. Par exemple, \(x=3\) donne seulement \(y=-(2)^2+4=0\). <b>C'est</b> une fonction.`,
        S`<b>(b) Cercle.</b> La droite \(x=0\) coupe le cercle en \((0,\,3)\) et \((0,\,-3)\), car \(0^2+3^2=9\) et \(0^2+(-3)^2=9\). Deux sorties pour une entrée : ce n'est <b>pas</b> une fonction.`,
        S`<b>(c) Parabole couchée.</b> La droite \(x=2\) exige \((y-1)^2=4\), donc \(y-1=2\) ou \(y-1=-2\), ce qui donne \(y=3\) ou \(y=-1\). Deux points, \((2,\,3)\) et \((2,\,-1)\) : ce n'est <b>pas</b> une fonction.`,
        S`<b>Vérifier les points.</b> \((2,\,3)\) : \((3-1)^2-2=2\) ✓. \((2,\,-1)\) : \((-1-1)^2-2=2\) ✓. Les deux sont bien sur la courbe, donc le test est valide.`],
      S`Seul (a) est une fonction; le cercle et la parabole couchée échouent chacun pour une droite verticale (x = 0 et x = 2).`,
      plane({ view: { xmin: -4, xmax: 5, ymin: -4, ymax: 5 }, curves: [{ f: (x) => -((x - 1) ** 2) + 4, color: "violet" }, { f: (x) => Math.sqrt(Math.max(0, 9 - x * x)), a: -3, b: 3, color: "blue" }, { f: (x) => -Math.sqrt(Math.max(0, 9 - x * x)), a: -3, b: 3, color: "blue" }, ...side(-2, 1, "green")], vlines: [{ x: 2, color: "red", dash: true }], points: [{ x: 2, y: 3, label: "(2, 3)", color: "green" }, { x: 2, y: -1, label: "(2, −1)", color: "green" }] })],

    ["Décider à partir d'une équation", S`Décide si \(y\) est une fonction de \(x\) : (a) \(y=x^2-3x\); (b) \(x=y^2+1\).`,
      [S`<b>Plan.</b> Isole \(y\) dans l'équation. Si un certain \(x\) produit deux valeurs de \(y\), ce n'est pas une fonction.`,
        S`<b>(a)</b> \(y=x^2-3x\) est déjà isolé en fonction de \(y\). Remplacer \(x\) par un nombre et suivre la priorité des opérations donne un seul nombre. Par exemple, \(x=4\) : \(y=4^2-3(4)=16-12=4\). Il n'y a aucun choix de signe, donc (a) <b>est</b> une fonction.`,
        S`<b>(b) Isoler \(y\).</b> \(x=y^2+1\Rightarrow y^2=x-1\Rightarrow y=\pm\sqrt{x-1}\). Le \(\pm\) signifie deux sorties chaque fois que \(x-1>0\).`,
        S`<b>Tester une entrée.</b> Soit \(x=5\) : \(y^2=4\), donc \(y=2\) ou \(y=-2\). Les points \((5,\,2)\) et \((5,\,-2)\) vérifient tous deux \(x=y^2+1\), car \(2^2+1=5\) et \((-2)^2+1=5\). Donc (b) n'est <b>pas</b> une fonction.`,
        S`<b>Vérifier sur le graphique.</b> Le graphique de (b) est une parabole ouverte vers la droite; la droite \(x=5\) la coupe deux fois ✓. Le graphique de (a) est ouvert vers le haut et réussit le test ✓`],
      S`(a) est une fonction; (b) n'en est pas une, car x = 5 donne y = 2 et y = −2.`,
      plane({ view: { xmin: -2, xmax: 7, ymin: -4, ymax: 5 }, curves: [{ f: (x) => x * x - 3 * x, color: "violet" }, ...side(1, 0, "blue")], vlines: [{ x: 5, color: "red", dash: true }], points: [{ x: 5, y: 2, label: "(5, 2)", color: "blue" }, { x: 5, y: -2, label: "(5, −2)", color: "blue" }, { x: 4, y: 4, label: "(4, 4)", color: "violet" }] })],

    ["Dans quel sens? Une balle lancée", S`Une balle est lancée vers le haut. Sa hauteur est \(h=-5t^2+20t+1\) mètres après \(t\) secondes. (a) Est-ce que \(h\) est une fonction de \(t\)? (b) Est-ce que \(t\) est une fonction de \(h\)? Sers-toi de \(h=16\) pour expliquer.`,
      [S`<b>(a) Entrée \(t\), sortie \(h\).</b> À chaque instant, la balle est à une seule hauteur, et la formule donne une valeur pour chaque \(t\). Donc \(h\) <b>est</b> une fonction de \(t\). Par exemple, \(t=1\) : \(h=-5+20+1=16\).`,
        S`<b>(b) Entrée \(h\), sortie \(t\).</b> Demande-toi quand la hauteur est de \(16\) m : \(-5t^2+20t+1=16\Rightarrow -5t^2+20t-15=0\Rightarrow t^2-4t+3=0\).`,
        S`<b>Résoudre.</b> \(t^2-4t+3=(t-1)(t-3)=0\), donc \(t=1\) ou \(t=3\). Vérification de \(t=3\) : \(h=-5(9)+60+1=16\) ✓`,
        S`<b>Conclusion.</b> La hauteur de \(16\) m est atteinte à deux moments, en montant à \(t=1\) et en descendant à \(t=3\). Une entrée (\(h=16\)) a deux sorties, donc \(t\) n'est <b>pas</b> une fonction de \(h\).`,
        S`<b>Vérification graphique.</b> Sur le graphique \(h\)–\(t\), la droite horizontale \(h=16\) coupe la courbe deux fois. Cela ne change rien pour (a) (les droites verticales la coupent une fois), mais c'est exactement l'échec du test de la droite verticale quand on échange les axes ✓`],
      S`(a) oui : une seule hauteur à chaque instant; (b) non : h = 16 m se produit à t = 1 s et à t = 3 s.`,
      plane({ view: { xmin: 0, xmax: 4.5, ymin: 0, ymax: 24 }, curves: [{ f: (t) => -5 * t * t + 20 * t + 1, a: 0, b: 4.05, color: "violet" }], lines: [{ m: 0, b: 16, color: "blue", dash: true }], points: [{ x: 1, y: 16, label: "(1, 16)", color: "amber" }, { x: 3, y: 16, label: "(3, 16)", color: "amber" }], step: { x: 1, y: 4 }, xlabel: "t (s)", ylabel: "h (m)" })],
  ]),

  practice([
    q("couples", S`Est-ce que \(\{(0,\,4),\,(1,\,4),\,(2,\,4),\,(3,\,4)\}\) est une fonction?`, choice(["Oui", "Non"], 0), "Cherche une valeur de x répétée, pas une valeur de y répétée.", [S`Les valeurs de x \(0,1,2,3\) sont toutes différentes, donc chaque entrée a une seule sortie. Partager la sortie \(4\) est permis.`], S`Oui`),
    q("couples", S`Combien d'éléments y a-t-il dans l'image de \(\{(-2,\,3),\,(0,\,1),\,(2,\,3),\,(4,\,-1)\}\)?`, num(3), "Écris chaque sortie une seule fois.", [S`Image \(=\{-1,\,1,\,3\}\) : trois valeurs.`], S`\(3\)`),
    q("équation", S`Pour \(x=y^2-4\), quelles valeurs de \(y\) correspondent à \(x=12\)?`, choice(["4 et −4", "4 seulement", "8 et −8", "140"], 0), "Résous y² = x + 4.", [S`\(y^2=16\Rightarrow y=\pm4\).`], S`\(\pm4\)`),
    q("graphique", S`Quelle relation n'est <b>pas</b> une fonction?`, choice(["y = 3x² − 2", "y = −4x + 1", "x² + y² = 25", "y = 7"], 2), "Quel graphique est coupé deux fois par une droite verticale?", [S`Le cercle \(x^2+y^2=25\) coupe \(x=0\) en \(y=\pm5\).`], S`\(x^2+y^2=25\)`),
    q("contexte", S`L'âge d'une personne est-il une fonction de sa taille? Écris oui ou non.`, txt("no", "Non", "No", "NON", "NO"), "Deux personnes de la même taille peuvent-elles avoir des âges différents?", [S`Deux personnes qui mesurent 160 cm peuvent avoir 14 ans et 40 ans. Une entrée, deux sorties.`], S`no`),
  ]),

  ...hard([
    ["En faire une fonction", S`La relation \(R=\{(1,\,5),\,(k,\,2),\,(4,\,-1),\,(7,\,2)\}\) doit être une fonction. Quelles valeurs de \(k\) ne sont <b>pas</b> permises? Trouve ensuite la valeur de \(k\) pour laquelle l'image a aussi exactement deux éléments, si elle existe.`,
      [S`<b>Condition pour une fonction.</b> \(k\) ne doit pas être égal à une entrée existante qui a déjà une sortie différente. Les entrées utilisées sont \(1,\,4,\,7\), avec les sorties \(5,\,-1,\,2\).`,
        S`<b>Tester chacune.</b> Si \(k=1\) : \((1,\,5)\) et \((1,\,2)\) sont en conflit, pas permis. Si \(k=4\) : \((4,\,-1)\) et \((4,\,2)\) sont en conflit, pas permis. Si \(k=7\) : \((7,\,2)\) apparaît deux fois, c'est le même point, donc permis.`,
        S`<b>Image.</b> Les sorties sont \(5,\,2,\,-1,\,2\), donc l'image est \(\{-1,\,2,\,5\}\) pour chaque \(k\) permis : toujours trois éléments. Aucune valeur de \(k\) n'en donne exactement deux.`],
      S`k ≠ 1 et k ≠ 4 (k = 7 est permis); l'image a toujours 3 éléments, donc aucun k n'en donne exactement deux`],
    ["Où le test échoue-t-il?", S`Pour la relation \(x=(y-2)^2-1\), trouve chaque entrée \(x\) qui a exactement une sortie, ainsi que les sorties pour \(x=8\).`,
      [S`<b>Isoler \(y\).</b> \((y-2)^2=x+1\Rightarrow y=2\pm\sqrt{x+1}\).`,
        S`<b>Compter les sorties.</b> Si \(x+1>0\), il y a deux valeurs (\(\pm\) une racine positive). Si \(x+1=0\), la racine est \(0\) et il y a une valeur. Si \(x+1<0\), il n'y en a aucune.`,
        S`<b>Exactement une sortie :</b> seulement \(x=-1\), ce qui donne \(y=2\) (le sommet \((-1,\,2)\)).`,
        S`<b>\(x=8\) :</b> \(y=2\pm\sqrt9=2\pm3\), donc \(y=5\) ou \(y=-1\). Vérification : \((5-2)^2-1=8\) ✓ et \((-1-2)^2-1=8\) ✓`],
      S`seul x = −1 a une seule sortie (y = 2); x = 8 donne y = 5 et y = −1`,
      plane({ view: { xmin: -2, xmax: 10, ymin: -3, ymax: 7 }, curves: side(-1, 2), vlines: [{ x: 8, color: "red", dash: true }], points: [{ x: -1, y: 2, label: "(−1, 2)", color: "amber" }, { x: 8, y: 5, label: "(8, 5)", color: "red" }, { x: 8, y: -1, label: "(8, −1)", color: "red" }] })],
  ], [
    q("hard", S`Combien de sorties \(x=9\) a-t-il dans la relation \(x^2+y^2=100\)?`, num(2), "Résous y² = 100 − 81.", [S`\(y^2=19\Rightarrow y=\pm\sqrt{19}\) : deux sorties.`], S`\(2\)`),
    q("hard", S`\(\{(3,\,a),\,(a,\,6),\,(5,\,1)\}\) est une fonction pour toute valeur de \(a\) sauf deux. Entre la somme de ces deux valeurs.`, num(8), "L'entrée a pourrait être égale à 3 ou à 5.", [S`Si \(a=3\) : \((3,\,3)\) et \((3,\,6)\) sont en conflit. Si \(a=5\) : \((5,\,6)\) et \((5,\,1)\) sont en conflit. Tout autre \(a\) convient.`, S`Somme \(=3+5=8\).`], S`\(8\)`),
    q("hard", S`Pour \(x=y^2-6y\), entre la plus petite entrée \(x\) qui a exactement une sortie.`, num(-9), "Complète le carré : x = (y − 3)² − 9.", [S`\(x=(y-3)^2-9\), donc seule l'entrée du sommet \(x=-9\) donne un seul \(y\) (\(y=3\)).`], S`\(-9\)`),
    q("hard", S`Pour la relation \(x^2+(y-1)^2=25\), entre la plus grande sortie lorsque \(x=3\).`, num(5), "(y − 1)² = 16.", [S`\((y-1)^2=25-9=16\Rightarrow y-1=\pm4\Rightarrow y=5\) ou \(y=-3\).`], S`\(5\)`),
    q("hard", S`Combien de ces relations sont des fonctions : \(y=x^2-1\), \(x=y^2\), \(y=-4\), \(x=-4\), \(y=\sqrt{x}\)?`, num(3), "Isole y dans chacune.", [S`Fonctions : \(y=x^2-1\), \(y=-4\), \(y=\sqrt x\). Pas des fonctions : \(x=y^2\) (donne \(\pm\)) et \(x=-4\) (droite verticale).`], S`\(3\)`),
  ]),

  wrapUp({
    qas: [
      ["Une fonction peut-elle avoir deux entrées avec la même sortie?", "Oui. y = x² donne 4 pour x = 2 et pour x = −2, et c'est quand même une fonction."],
      ["Pourquoi le test de la droite verticale fonctionne-t-il?", "Tous les points d'une droite verticale ont le même x; couper le graphique deux fois signifie qu'un x a deux valeurs de y."],
      ["Comment tester une équation?", "Isole y. Un signe ± (ou deux solutions pour y) pour un certain x signifie que ce n'est pas une fonction."],
      ["Une droite verticale est-elle une fonction?", "Non. x = 5 associe l'entrée 5 à toutes les valeurs de y."],
      ["Le choix de l'entrée est-il important?", "Oui. La hauteur est une fonction du temps pour une balle lancée, mais le temps n'est pas une fonction de la hauteur."],
    ],
    summary: [
      "Une fonction donne exactement une sortie pour chaque entrée.",
      "x répété avec un y différent ⇒ pas une fonction; un y répété est permis.",
      "Test de la droite verticale pour les graphiques; isoler y pour les équations.",
      "Domaine = toutes les entrées, image = toutes les sorties.",
    ],
    next: "la leçon 1.2 présente la notation fonctionnelle f(x), une façon concise de nommer une fonction et de l'évaluer.",
  }),
];
