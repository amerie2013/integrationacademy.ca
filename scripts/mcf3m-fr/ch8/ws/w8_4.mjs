// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/ws/w8_4.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 8.4 — Finding the Interest Rate and the Time (teacher edition).
import { S, f, G, T, P, firstN } from "./wk.mjs";
const rate = (ratio, n, m) => (ratio ** (1 / n) - 1) * m * 100;

const EXAMPLES = [
  { title: "Taux, annuel", q: S`$4000$ dollars sont devenus $5200$ dollars en $6$ ans, composé annuellement. Trouve le taux.`, fig: T({ n: 6, unit: "années", flows: [{ at: 0, label: "4000", up: false }, { at: 6, label: "5200" }] }),
    steps: [S`$(1+i)^6=1.3$.`, S`$i=1.3^{\frac16}-1\approx${f(rate(1.3, 6, 1))}\%$.`], ans: S`$\approx${f(rate(1.3, 6, 1))}\%$` },
  { title: "Taux, trimestriel", q: S`$2500$ dollars sont devenus $3100$ dollars en $5$ ans, composé trimestriellement. Trouve le taux annuel.`, fig: T({ n: 20, unit: "trimestres", flows: [{ at: 0, label: "2500", up: false }, { at: 20, label: "3100" }] }),
    steps: [S`$(1+i)^{20}=1.24$; $i=1.24^{\frac1{20}}-1$.`, S`$r=4i\approx${f(rate(1.24, 20, 4))}\%$.`], ans: S`$\approx${f(rate(1.24, 20, 4))}\%$ composé trimestriellement` },
  { title: "Taux, mensuel", q: S`$1200$ dollars sont devenus $1500$ dollars en $4$ ans, composé mensuellement. Trouve le taux annuel.`, fig: T({ n: 48, unit: "mois", flows: [{ at: 0, label: "1200", up: false }, { at: 48, label: "1500" }] }),
    steps: [S`$(1+i)^{48}=1.25$.`, S`$r=12\left(1.25^{\frac1{48}}-1\right)\approx${f(rate(1.25, 48, 12))}\%$.`], ans: S`$\approx${f(rate(1.25, 48, 12))}\%$ composé mensuellement` },
  { title: "Temps, annuel", q: S`Combien d'années entières faut-il pour que $2000$ dollars à $5\%$ composé annuellement atteignent $3000$ dollars?`, fig: G([{ f: (t) => 2000 * 1.05 ** t, color: "violet" }], { view: { xmin: 0, xmax: 12, ymin: 1800, ymax: 3600 }, step: { x: 1, y: 200 }, lines: [{ m: 0, b: 3000, color: "green", dash: true }] }),
    steps: [S`Il faut $1.05^n\ge1.5$ : $1.05^8\approx${(1.05 ** 8).toFixed(4)}$, $1.05^9\approx${(1.05 ** 9).toFixed(4)}$.`, S`$${firstN((n) => 1.05 ** n >= 1.5)}$ ans.`], ans: S`$${firstN((n) => 1.05 ** n >= 1.5)}$ ans` },
  { title: "Temps, mensuel", q: S`Combien de mois faut-il pour que $5000$ dollars à $6\%$ composé mensuellement atteignent $6000$ dollars?`, fig: G([{ f: (t) => 5000 * 1.005 ** t, color: "violet" }], { view: { xmin: 0, xmax: 48, ymin: 4800, ymax: 6400 }, step: { x: 6, y: 200 }, lines: [{ m: 0, b: 6000, color: "green", dash: true }], xlabel: "mois" }),
    steps: [S`Il faut $1.005^n\ge1.2$.`, S`$n=${firstN((n) => 1.005 ** n >= 1.2)}$ mois ($1.005^{${firstN((n) => 1.005 ** n >= 1.2)}}\approx${(1.005 ** firstN((n) => 1.005 ** n >= 1.2)).toFixed(4)}$).`], ans: S`$${firstN((n) => 1.005 ** n >= 1.2)}$ mois` },
  { title: "Doublement, trimestriel", q: S`Combien de temps faut-il pour doubler à $6\%$ composé trimestriellement?`, fig: G([{ f: (t) => 1000 * 1.015 ** (4 * t), color: "violet" }], { view: { xmin: 0, xmax: 14, ymin: 900, ymax: 2400 }, step: { x: 1, y: 200 }, lines: [{ m: 0, b: 2000, color: "red", dash: true }] }),
    steps: [S`Il faut $1.015^n\ge2$ : $n=${firstN((n) => 1.015 ** n >= 2)}$ trimestres.`, S`$=${firstN((n) => 1.015 ** n >= 2) / 4}$ ans.`], ans: S`$${firstN((n) => 1.015 ** n >= 2)}$ trimestres` },
  { title: "Règle de 72", q: S`Estime les temps de doublement à $3\%$ et à $12\%$ avec la règle de 72; vérifie $12\%$ avec une capitalisation annuelle.`, fig: G([{ f: (t) => 1.12 ** t, color: "violet" }], { view: { xmin: 0, xmax: 8, ymin: 0.8, ymax: 2.6 }, step: { x: 1, y: 0.2 }, lines: [{ m: 0, b: 2, color: "red", dash: true }] }),
    steps: [S`$72\div3=24$ ans; $72\div12=6$ ans.`, S`$1.12^6\approx${(1.12 ** 6).toFixed(4)}$ : très près de $2$.`], ans: S`$24$ et $6$ ans` },
  { title: "Taux pour tripler", q: S`Quel taux annuel (composé annuellement) triple l'argent en $15$ ans?`, fig: T({ n: 15, unit: "années", flows: [{ at: 0, label: "P", up: false }, { at: 15, label: "3P" }] }),
    steps: [S`$(1+i)^{15}=3$.`, S`$i=3^{\frac1{15}}-1\approx${f(rate(3, 15, 1))}\%$.`], ans: S`$\approx${f(rate(3, 15, 1))}\%$` },
  { title: "Un objectif avec une date limite", q: S`Est-ce que $7000$ dollars peuvent atteindre $9000$ dollars en $5$ ans à $4.8\%$ composé mensuellement?`, fig: G([{ f: (t) => 7000 * 1.004 ** (12 * t), color: "violet" }], { view: { xmin: 0, xmax: 7, ymin: 6800, ymax: 9800 }, step: { x: 1, y: 250 }, lines: [{ m: 0, b: 9000, color: "green", dash: true }] }),
    steps: [S`$7000(1.004)^{60}\approx${f(7000 * 1.004 ** 60)}$.`, S`Atteint après $${firstN((n) => 7000 * 1.004 ** n >= 9000)}$ mois.`], ans: S`${7000 * 1.004 ** 60 >= 9000 ? "yes" : "no"}; $${firstN((n) => 7000 * 1.004 ** n >= 9000)}$ mois` },
];

const PROBLEMS = [
  { level: 1, q: S`Trouve le taux : $800$ devient $968$ en $2$ ans, composé annuellement.`, ans: S`$10\%$` },
  { level: 1, q: S`Estime le temps de doublement à $8\%$ avec la règle de 72.`, ans: S`$9$ ans` },
  { level: 1, q: S`Combien d'années entières faut-il pour que $1000$ atteigne $1300$ à $6\%$ composé annuellement?`, ans: S`$${firstN((n) => 1.06 ** n >= 1.3)}$` },
  { level: 2, q: S`Trouve le taux annuel : $3000$ devient $3600$ en $3$ ans, composé mensuellement.`, ans: S`$\approx${f(rate(1.2, 36, 12))}\%$` },
  { level: 2, q: S`Trouve le taux annuel : $6000$ devient $7500$ en $4$ ans, composé semestriellement.`, ans: S`$\approx${f(rate(1.25, 8, 2))}\%$` },
  { level: 2, q: S`Combien de trimestres faut-il pour que $4000$ atteigne $5000$ à $4\%$ composé trimestriellement?`, ans: S`$${firstN((n) => 1.01 ** n >= 1.25)}$ trimestres` },
  { level: 2, q: S`Combien de mois faut-il pour que $900$ atteigne $1000$ à $3.6\%$ composé mensuellement?`, ans: S`$${firstN((n) => 1.003 ** n >= 10 / 9)}$ mois` },
  { level: 2, q: S`Quel taux annuel double l'argent en $10$ ans (capitalisation annuelle)?`, ans: S`$\approx${f(rate(2, 10, 1))}\%$` },
  { level: 3, space: 5, q: S`Un placement de $10\,000$ est devenu $13\,500$ en $5$ ans, composé trimestriellement. Trouve le taux annuel et le taux effectif annuel.`, ans: S`$\approx${f(rate(1.35, 20, 4))}\%$; effectif $\approx${f((1.35 ** 0.2 - 1) * 100)}\%$` },
  { level: 3, space: 5, q: S`Combien d'années entières faut-il pour quadrupler l'argent à $9\%$ composé annuellement? Compare avec deux doublements selon la règle de 72.`, ans: S`$${firstN((n) => 1.09 ** n >= 4)}$ ans; estimation $16$` },
  { level: 3, space: 5, q: S`Deux comptes : $5\%$ composé annuellement et $4.9\%$ composé mensuellement. Lequel atteint $1.5$ fois le dépôt en premier? Donne les deux temps.`, ans: S`annuel : $${firstN((n) => 1.05 ** n >= 1.5)}$ ans; mensuel : $${firstN((n) => (1 + 0.049 / 12) ** n >= 1.5)}$ mois` },
  { level: 3, space: 5, q: S`Explique pourquoi on arrondit le temps à la hausse, à la période entière suivante.`, ans: S`l'intérêt est ajouté seulement à la fin de chaque période` },
  { level: 3, space: 5, q: S`Trouve le taux annuel composé mensuellement qui transforme $2000$ en $2500$ en $3$ ans, et vérifie-le.`, ans: S`$\approx${f(rate(1.25, 36, 12))}\%$` },
];

export const WS = {
  code: "8.4",
  title: "Trouver le taux d'intérêt et le temps",
  bigideas: S`À partir de $A=P(1+i)^n$ : le taux par période est $i=\left(\frac AP\right)^{\frac1n}-1$, et le taux annuel est $r=mi$. Le nombre de périodes est dans l'exposant, donc on le trouve par essais systématiques (ou à l'aide d'un graphique ou d'une calculatrice financière), en prenant la première période entière qui atteint l'objectif. La règle de 72 estime le temps de doublement : $72\div$ taux.`,
  goals: ["Trouver le taux à l'aide d'une racine.", "Trouver le temps par essais.", "Convertir des périodes en années.", "Utiliser la règle de 72."],
  curriculum: "D1.3, D1.4",
  vocab: [["$i$", "$\\left(\\frac AP\\right)^{1/n}-1$"], ["$r$", "$m\\cdot i$"], ["Essais systématiques", "essayer des $n$ entiers"], ["Règle de 72", "doublement $\\approx72/r$"]],
  hook: S`À quel taux l'argent double-t-il en $8$ ans?`,
  concepts: [
    ["1. Taux", S`Divise, prends la racine, soustrais $1$, multiplie par $m$.`],
    ["2. Temps", S`Essaie $n=1,2,3,\dots$ jusqu'à ce que $P(1+i)^n\ge A$.
${G([{ f: (t) => 1000 * 1.06 ** t, color: "violet" }], { view: { xmin: 0, xmax: 14, ymin: 900, ymax: 2400 }, step: { x: 1, y: 200 }, lines: [{ m: 0, b: 2000, color: "red", dash: true }] })}`],
  ],
  tips: ["L'indice de la racine est le nombre de périodes.", "Arrondis le temps à la hausse.", "La règle de 72 donne seulement une estimation."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
