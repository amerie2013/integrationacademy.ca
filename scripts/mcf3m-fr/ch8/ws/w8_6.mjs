// GÉNÉRÉ par scripts/mcf3m-fr/gen.mjs à partir de scripts/mcf3m/ch8/ws/w8_6.mjs — modifier i18n/, pas ce fichier.
// MCF3M Worksheet 8.6 — Annuities: Present Value (teacher edition).
import { S, f, G, T, PVa, PVl, P, pays } from "./wk.mjs";

const EXAMPLES = [
  { title: "En additionnant", q: S`Trouve la PV de $600$ dollars à la fin de chaque année pendant $3$ ans à $4\%$ composé annuellement en additionnant.`, fig: T({ n: 3, unit: "années", flows: [{ at: 0, label: "PV", up: false }, ...pays(3, "600", true)] }),
    steps: [S`$600(1.04)^{-1}+600(1.04)^{-2}+600(1.04)^{-3}\approx${f(PVl(600, 0.04, 1))}+${f(PVl(600, 0.04, 2))}+${f(PVl(600, 0.04, 3))}$.`, S`$\approx${f(PVa(600, 0.04, 3))}$ dollars.`], ans: S`$\approx${f(PVa(600, 0.04, 3))}$ dollars` },
  { title: "Vérification avec la formule", q: S`Vérifie avec $PV=R\frac{1-(1+i)^{-n}}{i}$.`, fig: T({ n: 3, unit: "années", flows: [{ at: 0, label: f(PVa(600, 0.04, 3)), up: false }, ...pays(3, "600", true)] }),
    steps: [S`$600\cdot\frac{1-1.04^{-3}}{0.04}$.`, S`$\approx${f(PVa(600, 0.04, 3))}$ \checkmark`], ans: S`$\approx${f(PVa(600, 0.04, 3))}$ dollars` },
  { title: "Retraits mensuels", q: S`Combien faut-il maintenant pour retirer $300$ dollars à la fin de chaque mois pendant $3$ ans à $4.2\%$ composé mensuellement?`, fig: T({ n: 36, unit: "mois", flows: [{ at: 0, label: f(PVa(300, 0.0035, 36)), up: false }, ...pays(36, "300", true)] }),
    steps: [S`$i=0.0035$, $n=36$.`, S`$PV\approx${f(PVa(300, 0.0035, 36))}$.`], ans: S`$\approx${f(PVa(300, 0.0035, 36))}$ dollars` },
  { title: "Montant du prêt", q: S`Quel prêt peut-on rembourser avec $275$ dollars par mois pendant $4$ ans à $7.2\%$ composé mensuellement?`, fig: T({ n: 48, unit: "mois", flows: [{ at: 0, label: f(PVa(275, 0.006, 48)), up: false }, ...pays(48, "275", true)] }),
    steps: [S`$i=0.006$, $n=48$.`, S`$PV\approx${f(PVa(275, 0.006, 48))}$.`], ans: S`$\approx${f(PVa(275, 0.006, 48))}$ dollars` },
  { title: "L'intérêt du prêt", q: S`Pour ce prêt, combien d'intérêt paie-t-on?`, fig: G([{ f: (t) => 275 * 12 * t, color: "green" }, { f: (t) => PVa(275, 0.006, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 5, ymin: 0, ymax: 14000 }, step: { x: 1, y: 2000 }, xlabel: "durée (années)", ylabel: "dollars" }),
    steps: [S`Payé $48\times275=13200$.`, S`Intérêt $\approx${f(13200 - PVa(275, 0.006, 48))}$.`], ans: S`$\approx${f(13200 - PVa(275, 0.006, 48))}$ dollars` },
  { title: "Trimestriel", q: S`Trouve la PV de $1000$ dollars par trimestre pendant $6$ ans à $5\%$ composé trimestriellement.`, fig: T({ n: 24, unit: "trimestres", flows: [{ at: 0, label: f(PVa(1000, 0.0125, 24)), up: false }, ...pays(24, "1000", true)] }),
    steps: [S`$i=0.0125$, $n=24$.`, S`$PV\approx${f(PVa(1000, 0.0125, 24))}$.`], ans: S`$\approx${f(PVa(1000, 0.0125, 24))}$ dollars` },
  { title: "Somme forfaitaire ou versements", q: S`Prendre $50\,000$ maintenant ou $6000$ par an pendant $12$ ans à $6\%$ composé annuellement?`, fig: T({ n: 12, unit: "années", flows: [{ at: 0, label: "50 000", up: false }, ...pays(12, "6000", true)] }),
    steps: [S`PV des versements $\approx${f(PVa(6000, 0.06, 12))}$.`, S`${PVa(6000, 0.06, 12) > 50000 ? "Les versements valent plus." : "La somme forfaitaire vaut plus."}`], ans: S`${PVa(6000, 0.06, 12) > 50000 ? "les versements" : "la somme forfaitaire"}` },
  { title: "Durée et montant du prêt", q: S`Avec $400$ par mois à $6\%$ composé mensuellement, quel prêt peut-on obtenir pour $3$, $5$ et $10$ ans?`, fig: G([{ f: (t) => PVa(400, 0.005, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 11, ymin: 0, ymax: 40000 }, step: { x: 1, y: 4000 }, xlabel: "durée (années)", ylabel: "prêt" }),
    steps: [S`$\approx${f(PVa(400, 0.005, 36))}$, $\approx${f(PVa(400, 0.005, 60))}$, $\approx${f(PVa(400, 0.005, 120))}$.`, S`Les durées plus longues aident de moins en moins.`], ans: S`$${f(PVa(400, 0.005, 36))}$, $${f(PVa(400, 0.005, 60))}$, $${f(PVa(400, 0.005, 120))}$` },
  { title: "Taux et montant du prêt", q: S`Avec $400$ par mois pendant $5$ ans, compare les prêts à $3\%$ et à $9\%$ composé mensuellement.`, fig: G([{ f: (t) => PVa(400, 0.0025, 12 * t), color: "green" }, { f: (t) => PVa(400, 0.0075, 12 * t), color: "violet" }], { view: { xmin: 0, xmax: 6, ymin: 0, ymax: 24000 }, step: { x: 1, y: 2000 }, xlabel: "durée (années)", ylabel: "prêt" }),
    steps: [S`$3\%$: $\approx${f(PVa(400, 0.0025, 60))}$.`, S`$9\%$: $\approx${f(PVa(400, 0.0075, 60))}$.`], ans: S`un taux plus bas permet un prêt plus élevé` },
];

const PROBLEMS = [
  { level: 1, q: S`PV de $1000$ à la fin de chaque année pendant $2$ ans à $5\%$ composé annuellement.`, ans: S`$\approx${f(PVa(1000, 0.05, 2))}$ dollars` },
  { level: 1, q: S`Écris la formule de la PV d'une annuité.`, ans: S`$PV=R\frac{1-(1+i)^{-n}}{i}$` },
  { level: 1, q: S`Un prêt est remboursé en $60$ paiements de $200$. Quel est le total payé?`, ans: S`$12\,000$ dollars` },
  { level: 2, q: S`PV de $450$ par mois pendant $2$ ans à $6\%$ composé mensuellement.`, ans: S`$\approx${f(PVa(450, 0.005, 24))}$ dollars` },
  { level: 2, q: S`Quel prêt peut-on rembourser avec $320$ par mois pendant $5$ ans à $4.8\%$ composé mensuellement?`, ans: S`$\approx${f(PVa(320, 0.004, 60))}$ dollars` },
  { level: 2, q: S`Intérêt payé sur le prêt de la question précédente.`, ans: S`$\approx${f(19200 - PVa(320, 0.004, 60))}$ dollars` },
  { level: 2, q: S`PV de $2500$ par trimestre pendant $3$ ans à $8\%$ composé trimestriellement.`, ans: S`$\approx${f(PVa(2500, 0.02, 12))}$ dollars` },
  { level: 2, q: S`Fonds nécessaire pour $1000$ par mois pendant $5$ ans à $3.6\%$ composé mensuellement.`, ans: S`$\approx${f(PVa(1000, 0.003, 60))}$ dollars` },
  { level: 3, space: 5, q: S`Une personne retraitée a besoin de $2500$ par mois pendant $25$ ans à $5.4\%$ composé mensuellement. Trouve le fonds nécessaire et l'intérêt total qu'il rapporte.`, ans: S`$\approx${f(PVa(2500, 0.0045, 300))}$; $\approx${f(750000 - PVa(2500, 0.0045, 300))}$` },
  { level: 3, space: 5, q: S`Un canapé : $1800$ comptant, ou $24$ paiements mensuels de $85$. Quel taux (composé mensuellement) les rend égaux? Essaie $6\%$ et $12\%$.`, ans: S`PV à $6\%$ $\approx${f(PVa(85, 0.005, 24))}$; à $12\%$ $\approx${f(PVa(85, 0.01, 24))}$ — entre les deux` },
  { level: 3, space: 5, q: S`Un prix : $200\,000$ maintenant ou $15\,000$ par an pendant $20$ ans à $5\%$ composé annuellement. Qu'est-ce qui est meilleur?`, ans: S`PV $\approx${f(PVa(15000, 0.05, 20))}$ — ${PVa(15000, 0.05, 20) > 200000 ? "les versements" : "la somme forfaitaire"}` },
  { level: 3, space: 5, q: S`Explique pourquoi la PV d'une annuité est inférieure au total de ses versements.`, ans: S`les versements plus éloignés sont davantage actualisés` },
  { level: 3, space: 5, q: S`Un fonds de bourses verse $1500$ à la fin de chaque semestre pendant $4$ ans à $4\%$ composé semestriellement. Trouve le fonds nécessaire.`, ans: S`$\approx${f(PVa(1500, 0.02, 8))}$ dollars` },
];

export const WS = {
  code: "8.6",
  title: "Annuités : valeur actuelle",
  bigideas: S`La valeur actuelle d'une annuité est le montant qui, placé maintenant, finance tous les versements — ou le prêt que les versements remboursent : $PV=R\cdot\frac{1-(1+i)^{-n}}{i}$. Intérêt d'un prêt $=nR-PV$. Compare une somme forfaitaire à une série de versements en comparant les valeurs actuelles.`,
  goals: ["Calculer la PV d'une annuité.", "Financer des retraits.", "Trouver le montant d'un prêt et l'intérêt.", "Comparer des offres."],
  curriculum: "D2.3, D2.4, D2.5",
  vocab: [["PV d'une annuité", "$R\\frac{1-(1+i)^{-n}}{i}$"], ["Retrait", "somme retirée d'un fonds"], ["Capital", "somme empruntée"], ["Somme forfaitaire", "un seul paiement"]],
  hook: S`Combien te faudrait-il à la banque aujourd'hui pour te verser $1000$ par mois pendant $5$ ans?`,
  concepts: [
    ["1. Actualiser chaque versement", S`${T({ n: 5, unit: "années", flows: [{ at: 0, label: "PV", up: false }, ...pays(5, "R", true)] })}`],
    ["2. Formule", S`$PV=R\cdot\frac{1-(1+i)^{-n}}{i}$.`],
  ],
  tips: ["Exposant $-n$.", "Prêt $=$ PV des paiements.", "Intérêt $=nR-PV$."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
