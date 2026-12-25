// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch4/ws/w4_5.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 4.5 — Maximum and Minimum Problems (teacher edition)
import { F, pt } from "../../ws/figT.mjs";
const S = String.raw;
const G = (f, view, pts, step, a, b, xl = "x", yl = "y") => F({ view, curves: [{ f, a, b, color: "violet" }], points: pts, step, xlabel: xl, ylabel: yl });

const EXAMPLES = [
  { title: "Hauteur maximale", q: S`$h(t)=-5t^2+40t+5$. Trouve la hauteur maximale.`,
    fig: G((t) => -5 * t * t + 40 * t + 5, { xmin: -0.5, xmax: 8.5, ymin: -2, ymax: 90 }, [pt(4, 85, null, "amber")], { x: 1, y: 10 }, 0, 8.12, "t", "h"),
    steps: [S`$-5(t^2-8t+16-16)+5=-5(t-4)^2+85$.`, S`Maximum de $85$ m à $t=4$ s.`, S`\textbf{Vérification :} $-80+160+5=85$ \checkmark`],
    ans: S`$85$ m à $4$ s` },
  { title: "Rectangle de périmètre fixe", q: S`Trouve la plus grande aire d'un rectangle de périmètre $48$ m.`,
    fig: G((x) => x * (24 - x), { xmin: -1, xmax: 25, ymin: -5, ymax: 160 }, [pt(12, 144, null, "amber")], { x: 2, y: 20 }, 0, 24),
    steps: [S`$A=x(24-x)$; zéros $0$, $24$.`, S`Sommet $x=12$ : $A=144$.`, S`Un carré de $12\times12$.`],
    ans: S`$144$ m$^2$` },
  { title: "Clôture contre un mur", q: S`$90$ m de clôture ferment trois côtés d'un enclos contre un mur. Trouve l'aire maximale.`,
    fig: G((x) => x * (90 - 2 * x), { xmin: -1, xmax: 46, ymin: -20, ymax: 1100 }, [pt(22.5, 1012.5, null, "amber")], { x: 5, y: 100 }, 0, 45),
    steps: [S`$A=x(90-2x)$; zéros $0$, $45$.`, S`$x=22.5$: $A=22.5\times45=1012.5$.`, S`Dimensions $22.5$ m sur $45$ m.`],
    ans: S`$1012.5$ m$^2$` },
  { title: "Revenu (hausse)", q: S`On vend $800$ billets à $15$ dollars; chaque hausse de $1$ dollar fait perdre $40$ ventes. Trouve le meilleur prix.`,
    fig: G((x) => (15 + x) * (800 - 40 * x), { xmin: -16, xmax: 21, ymin: -500, ymax: 14000 }, [pt(2.5, 12250, null, "amber")], { x: 5, y: 2000 }, -15, 20),
    steps: [S`$R=(15+x)(800-40x)$; zéros $-15$, $20$.`, S`$x=2.5$ : prix $17.50$, ventes $700$.`, S`$R=12\,250$ dollars.`],
    ans: S`$17.50$ dollars` },
  { title: "Revenu (baisse)", q: S`Un café vend $150$ boissons à $6$ dollars; chaque baisse de $0.25$ en fait vendre $10$ de plus. Trouve le meilleur prix.`,
    fig: G((x) => (6 - 0.25 * x) * (150 + 10 * x), { xmin: -16, xmax: 25, ymin: -50, ymax: 1050 }, [pt(4.5, 950.625, null, "amber")], { x: 5, y: 100 }, -15, 24),
    steps: [S`$R=(6-0.25x)(150+10x)$; zéros $24$, $-15$; sommet à mi-chemin, en $x=4.5$.`, S`Prix de $6-0.25(4.5)=4.875\approx4.88$ dollars; boissons $150+45=195$.`, S`$R=4.875\times195=950.63$ dollars, en hausse par rapport à $6\times150=900$ \checkmark`],
    ans: S`environ $4.88$ dollars (revenu $950.63$)` },
  { title: "Deux nombres", q: S`La somme de deux nombres est $26$. Trouve leur produit maximal.`,
    fig: G((n) => n * (26 - n), { xmin: -1, xmax: 27, ymin: -10, ymax: 180 }, [pt(13, 169, null, "amber")], { x: 2, y: 20 }),
    steps: [S`$P=n(26-n)$.`, S`Sommet $n=13$ : $P=169$.`],
    ans: S`$169$` },
  { title: "Coût minimal", q: S`$C(x)=2x^2-48x+500$ dollars pour produire $x$ articles. Trouve le coût minimal.`,
    fig: G((x) => 2 * x * x - 48 * x + 500, { xmin: -1, xmax: 25, ymin: 150, ymax: 520 }, [pt(12, 212, null, "amber")], { x: 2, y: 50 }),
    steps: [S`$2(x^2-24x+144-144)+500=2(x-12)^2+212$.`, S`Minimum de $212$ dollars en $x=12$.`],
    ans: S`$212$ dollars pour $12$ articles` },
  { title: "Puissance", q: S`$P=12I-3I^2$ watts. Trouve la puissance maximale.`,
    fig: G((i) => 12 * i - 3 * i * i, { xmin: -0.5, xmax: 4.5, ymin: -2, ymax: 14 }, [pt(2, 12, null, "amber")], { x: 0.5, y: 2 }, 0, 4, "I", "P"),
    steps: [S`Zéros $0$ et $4$; $I=2$.`, S`$P=24-12=12$ W.`],
    ans: S`$12$ W à $2$ A` },
  { title: "Le sommet est-il permis?", q: S`$A=x(30-x)$ pour un enclos, mais les règlements locaux exigent $x\le10$. Trouve l'aire maximale permise.`,
    fig: G((x) => x * (30 - x), { xmin: -1, xmax: 31, ymin: -10, ymax: 240 }, [pt(10, 200, null, "amber"), pt(15, 225)], { x: 5, y: 25 }, 0, 30),
    steps: [S`Le sommet $x=15$ n'est pas permis.`, S`Sur $0<x\le10$, l'aire augmente, donc le maximum est en $x=10$.`, S`$A=10\times20=200$.`],
    ans: S`$200$ en $x=10$` },
];

const PROBLEMS = [
  { level: 1, q: S`$h(t)=-5t^2+20t+1$. Trouve la hauteur maximale.`, ans: S`$21$ m` },
  { level: 1, q: S`Trouve deux nombres de somme $40$ dont le produit est maximal.`, ans: S`$20$ et $20$` },
  { level: 1, q: S`Trouve la valeur minimale de $y=x^2-10x+30$.`, ans: S`$5$` },
  { level: 2, q: S`Un rectangle a un périmètre de $60$ cm. Trouve son aire maximale.`, ans: S`$225$ cm$^2$` },
  { level: 2, q: S`$R=(8+x)(500-25x)$. Trouve le meilleur prix.`, ans: S`$x=6$ : $14$ dollars` },
  { level: 2, q: S`$C=3x^2-36x+150$. Trouve le coût minimal et la quantité.`, ans: S`$42$ en $x=6$` },
  { level: 2, q: S`$80$ m de clôture contre un mur. Aire maximale?`, ans: S`$800$ m$^2$` },
  { level: 2, q: S`Deux nombres diffèrent de $10$. Produit minimal?`, ans: S`$-25$` },
  { level: 3, space: 5, q: S`Une compagnie d'autobus transporte $1200$ passagers à $3$ dollars. Chaque hausse de $0.10$ lui fait perdre $30$ passagers. Trouve le tarif qui donne le revenu maximal.`, ans: S`$x=5$ : $3.50$ dollars` },
  { level: 3, space: 5, q: S`Un champ rectangulaire utilise $300$ m de clôture et est séparé en trois parties égales par deux clôtures parallèles à la largeur. Trouve l'aire maximale.`, fig: F({ view: { xmin: -2, xmax: 80, ymin: -100, ymax: 3000 }, step: { x: 10, y: 500 } }), ans: S`$4w+2l=300$: $w=37.5$, $A=2812.5$ m$^2$` },
  { level: 3, space: 5, q: S`$P=24I-1.5I^2$. Trouve la puissance maximale et les courants qui donnent $72$ W.`, ans: S`$96$ W à $8$ A; $4$ A et $12$ A` },
  { level: 3, space: 5, q: S`La hauteur maximale d'une balle lancée du sol est de $45$ m à $t=3$ s. Trouve son modèle et le moment où elle touche le sol.`, ans: S`$h=-5(t-3)^2+45$; $6$ s` },
  { level: 3, space: 5, q: S`Montre que, de tous les rectangles de périmètre $P$, c'est le carré qui a la plus grande aire.`, ans: S`$A=x(\frac P2-x)$, sommet $x=\frac P4$` },
];

export const WS = {
  code: "4.5",
  title: "Problèmes de maximum et de minimum",
  bigideas: S`Lorsqu'une quantité est modélisée par une fonction du second degré, sa plus grande ou sa plus petite valeur est au sommet : un maximum lorsque $a<0$, un minimum lorsque $a>0$. Trouve le sommet en faisant la moyenne des zéros, en complétant le carré ou à l'aide de $x=-\frac b{2a}$, et donne à la fois la valeur optimale et l'entrée qui la produit, en vérifiant qu'elle est dans le domaine permis.`,
  goals: ["Modéliser des situations d'optimisation.", "Trouver le sommet efficacement.", "Interpréter la valeur et l'entrée optimales.", "Vérifier le domaine."],
  curriculum: "A3.3, A2.4, A2.11",
  vocab: [["Valeur optimale", "max. ou min."], ["Revenu", "prix $\\times$ quantité"], ["Sommet", "point où la courbe change de direction"], ["Domaine", "entrées permises"]],
  hook: S`Avec $40$ m de corde, quel rectangle entoure la plus grande aire? Essaie $5\times15$, $8\times12$, $10\times10$. Que remarques-tu?`,
  concepts: [
    ["1. Trouver l'optimum", S`Forme factorisée : fais la moyenne des zéros. Forme générale : complète le carré ou utilise $x=-\frac b{2a}$.
${G((x) => x * (20 - x), { xmin: -1, xmax: 21, ymin: -5, ymax: 110 }, [pt(10, 100, null, "amber")], { x: 2, y: 20 }, 0, 20)}`],
    ["2. Modèles de revenu", S`$R=(\text{prix})(\text{quantité})$, chacun écrit en fonction du nombre de changements de prix $x$.`],
    ["3. Répondre en contexte", S`Donne la valeur optimale avec les unités et l'entrée qui la produit; vérifie le domaine.`],
  ],
  tips: ["Faites d'abord écrire séparément les expressions du prix et de la quantité.", "Demandez l'optimum et l'endroit où il se produit.", "Discutez des cas où le sommet est à l'extérieur du domaine."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
