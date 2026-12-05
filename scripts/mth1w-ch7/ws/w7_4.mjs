// Worksheet 7.4 — Budgets (teacher edition). Money in LaTeX is written \$.
import { barT } from "./figT.mjs";
import { formulaSteps } from "../formulaSteps.mjs";
const { define, work, say } = formulaSteps("tex");

const EXAMPLES = [
  { title: "Gross to net", q: String.raw`Jordan earns a gross salary of \$$3100$ per month. Deductions: income tax \$$390$, CPP \$$170$, EI \$$51$, union dues \$$40$. Find the net pay and the percent deducted.`,
    steps: [define([["G", "3100", "gross pay"], ["D", String.raw`\text{total deductions}`]]),
      work("Total deductions:", [["D", "390+170+51+40"], ["D", "651"]]),
      work("Net pay and percent deducted:", [["N", "G-D"], ["N", "3100-651"], ["N", "2449"], [String.raw`\%\text{ deducted}`, String.raw`\frac{D}{G}\times100\%`], [String.raw`\%\text{ deducted}`, String.raw`\frac{651}{3100}\times100\%`], [String.raw`\%\text{ deducted}`, String.raw`21\%`]])], ans: String.raw`\$$2449$; $21\%$ deducted` },
  { title: "Converting pay periods", q: String.raw`Convert to a monthly amount: (a) \$$520$ weekly (b) \$$1150$ bi-weekly (c) \$$980$ semi-monthly.`,
    steps: [define([["p", String.raw`\text{amount per pay}`], ["k", String.raw`\text{pays per year: }52,\ 26,\ 24`]], "Define:") + String.raw` Formula: \(M=\frac{pk}{12}\).`,
      work("(a) Weekly:", [["M", String.raw`\frac{520(52)}{12}`], ["M", String.raw`\frac{27\,040}{12}`], ["M", String.raw`\approx`, String.raw`\$2253.33`]]),
      work("(b) Bi-weekly:", [["M", String.raw`\frac{1150(26)}{12}`], ["M", String.raw`\frac{29\,900}{12}`], ["M", String.raw`\approx`, String.raw`\$2491.67`]]),
      work("(c) Semi-monthly (twice a month):", [["M", String.raw`\frac{980(24)}{12}`], ["M", String.raw`\frac{23\,520}{12}`], ["M", "1960"]])], ans: String.raw`\$$2253.33$, \$$2491.67$, \$$1960$` },
  { title: "Building a budget", q: String.raw`Net income \$$2450$. Expenses: rent \$$950$, utilities \$$110$, groceries \$$380$, transit \$$156$, phone \$$55$, eating out \$$160$, entertainment \$$120$, savings \$$250$. Find the surplus or deficit.`,
    steps: [define([["I", "2450", "net income"], ["E", String.raw`\text{total expenses}`]]),
      work("Total expenses:", [["E", "950+110+380+156+55+160+120+250"], ["E", "2181"]]),
      work("Surplus formula:", [["S", "I-E"], ["S", "2450-2181"], ["S", "269"]]) + "Positive, so a surplus."], ans: String.raw`\$$269$ surplus` },
  { title: "Comparing with 50/30/20", q: "Classify Example 3's expenses and compare with 50/30/20.",
    fig: barT({ bars: [["needs", 67.4], ["wants", 11.4], ["savings", 10.2]], base: 0, top: 80, step: 20, ylabel: "% of income", color: "green" }, 4.8),
    steps: [define([["I", "2450"], ["N", "950+110+380+156+55=1651", "needs"], ["W", "160+120=280", "wants"], ["S", "250", "savings"]]),
      work("Percent formula, part \\(\\div\\) income \\(\\times100\\%\\):", [[String.raw`\text{needs}`, String.raw`\frac{1651}{2450}\times100\%`], [String.raw`\text{needs}`, String.raw`\approx`, String.raw`67.4\%`], [String.raw`\text{wants}`, String.raw`\frac{280}{2450}\times100\%`], [String.raw`\text{wants}`, String.raw`\approx`, String.raw`11.4\%`], [String.raw`\text{savings}`, String.raw`\frac{250}{2450}\times100\%`], [String.raw`\text{savings}`, String.raw`\approx`, String.raw`10.2\%`]]),
      say("Compare:", "needs exceed 50\\% because of rent; adding the surplus to savings would bring savings to about 21\\%.")], ans: "needs 67.4\\%, wants 11.4\\%, savings 10.2\\%" },
  { title: "Irregular expenses", q: String.raw`Yearly costs: car insurance \$$1680$, gifts \$$360$, school supplies \$$240$. How much should be set aside each month?`,
    steps: [define([["Y", String.raw`\text{yearly total}`], ["M", String.raw`\text{monthly amount}`]], "Define:"),
      work("Yearly total:", [["Y", "1680+360+240"], ["Y", "2280"]]),
      work("Monthly formula:", [["M", String.raw`\frac{Y}{12}`], ["M", String.raw`\frac{2280}{12}`], ["M", "190"]])], ans: String.raw`\$$190$ per month` },
  { title: "Small costs add up", q: String.raw`A student buys a \$$5.75$ drink on each of $20$ school days a month. Find the yearly cost (10 school months) and what it would be if saved at $4\%$ for $5$ years (deposited once a year, compounded yearly).`,
    steps: [define([["c", "5.75", "per drink"], ["d", "20", "days a month"], ["m", "10", "school months"], ["r", String.raw`4\%=0.04`]]),
      work("Yearly cost:", [["Y", "cdm"], ["Y", "(5.75)(20)(10)"], ["Y", "1150"]]),
      work("Each deposit grows by \\(A=P(1+r)^t\\); add the five deposits:", [["A", String.raw`1150(1.04)^{5}+1150(1.04)^{4}+1150(1.04)^{3}+1150(1.04)^{2}+1150(1.04)^{1}`], ["A", String.raw`1150\left[(1.04)^{5}+(1.04)^{4}+(1.04)^{3}+(1.04)^{2}+(1.04)\right]`], ["A", String.raw`\approx`, "1150(5.63298)"], ["A", String.raw`\approx`, String.raw`\$6477.92`]])], ans: String.raw`\$$1150$ a year; $\approx\$6478$ after 5 years` },
  { title: "Income drops", q: String.raw`In Example 3, income falls by $20\%$. Rebalance the budget, protecting needs.`,
    steps: [define([["I", "2450"], ["c", String.raw`20\%=0.20`, "drop"], ["E", "2181"]]),
      work("New surplus formula:", [["S", "I(1-c)-E"], ["S", "2450(1-0.20)-2181"], ["S", "2450(0.8)-2181"], ["S", "1960-2181"], ["S", "-221"]]) + String.raw`Negative: a deficit of \(\$221\).`,
      say("Cut wants first:", String.raw`eating out \(160\to60\), entertainment \(120\to60\) (\(-\$160\)); then savings \(250\to180\) (\(-\$70\)).`),
      work("Check:", [["E", "2181-160-70"], ["E", "1951"], ["S", "1960-1951"], ["S", "9"]])], ans: "cut wants first, then savings; needs stay" },
  { title: "Planning a savings goal", q: String.raw`Priya wants \$$2400$ for a trip in $10$ months. She has \$$450$. How much must she save per month? Per week?`,
    steps: [define([["G", "2400", "goal"], ["B", "450", "already saved"], ["m", "10", "months"]]),
      work("Monthly savings formula:", [["s", String.raw`\frac{G-B}{m}`], ["s", String.raw`\frac{2400-450}{10}`], ["s", String.raw`\frac{1950}{10}`], ["s", "195"]]),
      work("Per week (12 months, 52 weeks):", [["w", String.raw`\frac{12s}{52}`], ["w", String.raw`\frac{12(195)}{52}`], ["w", String.raw`\frac{2340}{52}`], ["w", "45"]])], ans: String.raw`\$$195$ a month (\$$45$ a week)` },
  { title: "Emergency fund", q: String.raw`Essential monthly expenses are \$$1650$. How long will it take to build a $3$-month emergency fund saving \$$275$ a month?`,
    steps: [define([["e", "1650", "essential monthly expenses"], ["s", "275", "saved per month"]]),
      work("Goal:", [["G", "3e"], ["G", "3(1650)"], ["G", "4950"]]),
      work("Time formula:", [["t", String.raw`\frac{G}{s}`], ["t", String.raw`\frac{4950}{275}`], ["t", String.raw`18\text{ months}`]])], ans: "18 months" },
];

const PROBLEMS = [
  { level: 1, q: String.raw`Classify each expense as fixed or variable and as a need or a want: (a) rent (b) movie tickets (c) groceries (d) a gym membership.`, recap: "Classify four expenses.", ans: "(a) fixed, need (b) variable, want (c) variable, need (d) fixed, want" },
  { level: 1, q: String.raw`A part-time job pays \$$16.50$ per hour for $15$ hours a week. Find the weekly and monthly gross pay.`, recap: "\\$16.50/h, 15 h/week.", ans: String.raw`\$$247.50$; $\approx\$1072.50$` },
  { level: 1, q: String.raw`Net income \$$1980$; expenses \$$2045$. Find the surplus or deficit.`, recap: "Income 1980, expenses 2045.", ans: String.raw`deficit of \$$65$` },
  { level: 2, q: String.raw`Using 50/30/20 with net income \$$2850$, find the amounts for needs, wants and savings.`, recap: "50/30/20 on \\$2850.", ans: String.raw`\$$1425$, \$$855$, \$$570$` },
  { level: 2, q: String.raw`Gross pay is \$$2600$ a month and deductions are $18\%$. Find the net pay.`, recap: "Net from gross with 18\\%.", ans: String.raw`\$$2132$` },
  { level: 2, q: String.raw`Yearly expenses of \$$1440$ (insurance) and \$$600$ (gifts) must be budgeted monthly. Find the monthly amount.`, recap: "Monthly share of yearly costs.", ans: String.raw`\$$170$` },
  { level: 2, q: String.raw`Ben spends \$$12$ on lunch every school day ($20$ days a month). Bringing lunch costs \$$4$ a day. How much does he save in a $10$-month school year?`, recap: "Lunch savings.", ans: String.raw`$8\times20\times10=\$1600$` },
  { level: 2, q: String.raw`To save \$$3000$ in $15$ months, how much per month? If you already have \$$600$?`, recap: "Savings goal.", ans: String.raw`\$$200$; \$$160$` },
  { level: 3, space: 6, q: String.raw`Create a monthly budget for a first apartment with net income \$$2600$: include rent, utilities, groceries, transportation, phone, insurance, entertainment, clothing and savings.
(a) Show the total and the surplus or deficit.
(b) Compare with 50/30/20.`, recap: "First-apartment budget.", ans: "answers vary; must total correctly, classify needs/wants/savings and compare percents" },
  { level: 3, space: 5, q: String.raw`Your budget from problem 9 changes: rent rises by $8\%$ and you get a raise of \$$120$ a month. Adjust the budget and explain your choices.`, recap: "Adjust for rent increase and raise.", ans: "answers vary; recompute rent × 1.08 and income + 120, rebalance wants/savings" },
  { level: 3, space: 5, q: String.raw`A student earns \$$1400$ net a month. She wants a \$$1200$ phone. Option A: save \$$200$ a month and buy it later. Option B: buy now on a plan of \$$59$ a month for $24$ months.
(a) Find the total cost of each option.
(b) How many months until she can buy with Option A?
(c) Recommend an option.`, recap: "Phone: save first vs plan.", ans: String.raw`(a) A \$$1200$ (plus HST if not included); B \$$1416$ (b) $6$ months (c) answers vary; A saves \$$216$` },
  { level: 3, space: 5, q: String.raw`Essential expenses are \$$1800$ a month and you can save \$$300$ a month in an account paying $3\%$ simple interest.
(a) How long to reach a $4$-month emergency fund (ignore interest)?
(b) Why is an emergency fund important in a budget?`, recap: "Emergency fund.", ans: String.raw`(a) $7200\div300=24$ months (b) covers job loss, repairs or illness without debt` },
  { level: 3, space: 5, q: "Track your own (or a made-up) spending for one week. Classify each item as a need or a want, convert the totals to a monthly estimate, and suggest two changes that would increase savings.", recap: "Spending diary.", ans: "answers vary; correct conversion (× 52 ÷ 12) and reasonable suggestions" },
];

export const WS = {
  code: "7.4",
  title: "Budgets",
  bigideas: String.raw`A budget compares net income with expenses so you can cover needs, afford some wants and save. Expenses are fixed or variable, needs or wants. Surplus $=$ income $-$ expenses; a negative resu< is a deficit. The 50/30/20 guideline (needs, wants, savings) is a useful check. Budgets must be adjusted when circumstances change: protect needs, trim wants, keep saving, and build an emergency fund.`,
  goals: ["Find net income and convert pay periods.", "Classify expenses.", "Build a budget and find the surplus or deficit.", "Compare with 50/30/20.", "Adjust a budget and plan savings goals."],
  curriculum: "F1.4, F1.1",
  vocab: [["Gross / net income", "before / after deductions"], ["Deductions", "income tax, CPP, EI"], ["Fixed / variable expense", "same each month / changes"], ["Surplus / deficit", "money left / money short"], ["Emergency fund", "savings for unexpected costs"]],
  hook: String.raw`Ask students to estimate what it costs per month to live on their own in your city: rent, food, phone, transit. Compare guesses with real listings and prices, then ask what hourly wage would cover it.`,
  concepts: [
    ["1. Income", String.raw`Budget with net pay. Monthly from weekly: $\times52\div12$; bi-weekly: $\times26\div12$; semi-monthly: $\times2$.`],
    ["2. Expenses and the 50/30/20 check", String.raw`Needs, wants and savings as percents of net income; irregular yearly costs divided by 12.
${barT({ bars: [["needs", 50], ["wants", 30], ["savings", 20]], base: 0, top: 60, step: 10, ylabel: "% of net income", color: "green" }, 4.4)}`],
    ["3. Changing circumstances", String.raw`Recompute, find the new surplus or deficit, protect needs, trim wants, keep some saving, and plan goals by dividing the amount needed by the months available.`],
  ],
  tips: ["Students often budget gross pay.", "Insist on one time period (monthly) before adding.", "Irregular expenses are the most commonly forgotten.", "Let students research real local prices.", "Discuss that 50/30/20 is a guide, not a rule."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
