// MTH1W 7.4 — Budgets (self-study format): gross and net income, fixed and variable expenses, needs and wants,
// 50/30/20 guideline, surplus and deficit, adjusting a budget when circumstances change, savings goals
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice } from "./lib.mjs";
import { hardFor } from "./hard.mjs";
import { formulaSteps } from "./formulaSteps.mjs";
const { define, work, say } = formulaSteps("html");
import { barChart } from "../mth1w-ch6/figs6.mjs";

export const TITLE = "7.4 Budgets";

export const blocks = () => [
  intro({
    icon: "🧾",
    title: "Budgets",
    overview: String.raw`A budget is a plan for your money: it lists what comes in, what goes out and what is left to save. With a budget you can cover your needs, afford some wants, reach savings goals and cope when something changes — a raise, a lost job, a rent increase. In this lesson you will build a monthly budget, test it against the 50/30/20 guideline and adjust it when circumstances change.`,
    goals: [
      "distinguish gross income from net income and identify common deductions;",
      "classify expenses as fixed or variable, and as needs or wants;",
      "build a monthly budget and find the surplus or deficit;",
      "compare a budget with the 50/30/20 guideline;",
      "modify a budget when circumstances change and plan for a savings goal.",
    ],
    curriculum: "F1.4 (create and modify budgets for changing circumstances), F1.1",
    prior: [
      [String.raw`\(30\%\) of \(\$2400\)?`, String.raw`\(\$720\).`],
      [String.raw`A weekly amount of \(\$45\) is how much per year?`, String.raw`\(45\times52=\$2340\).`],
      [String.raw`\(1800-1650=?\)`, String.raw`\(150\).`],
    ],
    words: [
      ["Gross income", "pay before deductions", "$2600 a month"],
      ["Net income", "take-home pay after deductions", "$2050"],
      ["Deductions", "income tax, CPP, EI, benefits", ""],
      ["Fixed expense", "the same each month", "rent, phone plan"],
      ["Variable expense", "changes month to month", "groceries, gas"],
      ["Surplus / deficit", "money left over / short", "income − expenses"],
    ],
  }),

  section("📌 Income", String.raw`
  <p>Your <strong>gross</strong> pay is what you earn; your <strong>net</strong> pay is what reaches your bank account after deductions such as income tax, Canada Pension Plan (CPP) contributions and Employment Insurance (EI) premiums. Budget with <strong>net</strong> income.</p>
  ${table(["Pay period", "Times per year", "To get a monthly amount"], [["weekly", "52", "× 52 ÷ 12"], ["every two weeks (bi-weekly)", "26", "× 26 ÷ 12"], ["twice a month (semi-monthly)", "24", "× 2"]])}`),

  section("📌 Expenses: fixed or variable, needs or wants", String.raw`
  ${table(["Expense", "Fixed or variable?", "Need or want?"], [["rent", "fixed", "need"], ["groceries", "variable", "need"], ["phone plan", "fixed", "need (basic) / want (premium)"], ["streaming services", "fixed", "want"], ["eating out", "variable", "want"]])}
  ${keyIdea(String.raw`<strong>Surplus</strong> \(=\) net income \(-\) total expenses. A negative result is a <strong>deficit</strong>. The <strong>50/30/20 guideline</strong> suggests about \(50\%\) of net income for needs, \(30\%\) for wants and \(20\%\) for savings and paying off debt — a starting point, not a rule.`)}
  ${barChart({ bars: [["needs", 50], ["wants", 30], ["savings", 20]], base: 0, top: 60, step: 10, ylabel: "% of net income", color: "green" }, "The 50/30/20 guideline.")}
  <p>Build your own budget in the explorer and compare it with the guideline. Then change the income or rent and rebalance.</p>`),

  widget("budgetBuilder"),

  section("📌 When circumstances change", String.raw`
  <p>Budgets must be adjusted when income or expenses change. A good order: protect needs first, cut or delay wants next, and keep at least some saving going. An <strong>emergency fund</strong> of a few months of expenses cushions surprises.</p>
  ${watchOut([
    "Use net (take-home) pay, not gross pay.",
    "Convert every amount to the same period (usually monthly) before adding.",
    "Irregular costs (gifts, repairs, yearly fees) need a monthly share set aside.",
    "Small daily costs add up: $5 a day is about $150 a month.",
  ])}`),

  examples([
    ["Net income and monthly pay", String.raw`Aisha earns \(\$18\) per hour and works \(25\) hours a week. About \(15\%\) of her pay goes to deductions. Find her monthly net income.`,
      [define([["w", "18", "dollars per hour"], ["h", "25", "hours per week"], ["d", String.raw`15\%=0.15`, "deductions"]]),
        work("Monthly net income formula (52 weeks, 12 months):", [["N", String.raw`\frac{w\,h\,(52)}{12}(1-d)`], ["N", String.raw`\frac{(18)(25)(52)}{12}(1-0.15)`], ["N", String.raw`\frac{23\,400}{12}(0.85)`], ["N", "1950(0.85)"], ["N", "1657.50"]])],
      String.raw`about \(\$1657.50\) per month`],
    ["Surplus or deficit", String.raw`Monthly net income \(\$2200\); expenses: rent \(\$850\), groceries \(\$340\), transit \(\$156\), phone \(\$65\), entertainment \(\$220\), clothing \(\$120\), savings \(\$300\). Find the surplus or deficit.`,
      [define([["I", "2200", "net income"], ["E", String.raw`\text{total expenses}`]]),
        work("Total expenses:", [["E", "850+340+156+65+220+120+300"], ["E", "2051"]]),
        work("Surplus formula:", [["S", "I-E"], ["S", "2200-2051"], ["S", "149"]]) + "Positive, so it is a surplus."],
      String.raw`\(\$149\) surplus`],
    ["Checking against 50/30/20", String.raw`For the budget in Example 2, find the percent spent on needs (rent, groceries, transit, phone), wants (entertainment, clothing) and savings.`,
      [define([["I", "2200"], ["N", "850+340+156+65=1411", "needs"], ["W", "220+120=340", "wants"], ["S", "300", "savings"]]),
        work("Percent formula, \\(\\text{part}\\div I\\times100\\%\\):", [[String.raw`\text{needs}`, String.raw`\frac{1411}{2200}\times100\%`], [String.raw`\text{needs}`, String.raw`\approx`, String.raw`64.1\%`], [String.raw`\text{wants}`, String.raw`\frac{340}{2200}\times100\%`], [String.raw`\text{wants}`, String.raw`\approx`, String.raw`15.5\%`], [String.raw`\text{savings}`, String.raw`\frac{300}{2200}\times100\%`], [String.raw`\text{savings}`, String.raw`\approx`, String.raw`13.6\%`]]),
        say("Compare:", "needs are well above 50%, mainly because of rent; wants are low. With the $149 surplus moved to savings, savings would be about 20%.")],
      "needs 64.1%, wants 15.5%, savings 13.6%"],
    ["A change in circumstances", String.raw`In Example 2, rent rises by \(\$175\) and transit by \(\$20\). Adjust the budget without cutting needs or savings.`,
      [define([["I", "2200"], ["E", "2051+175+20=2246", "new expenses"]]),
        work("Surplus formula:", [["S", "I-E"], ["S", "2200-2246"], ["S", "-46"]]) + String.raw`Negative, so a deficit of \(\$46\).`,
        say("Fix:", String.raw`cut wants by at least \(\$46\), e.g. entertainment \(220\to170\) (\(-\$50\)).`),
        work("New surplus:", [["E", "2246-50"], ["E", "2196"], ["S", "2200-2196"], ["S", "4"]])],
      String.raw`cut wants by \(\$50\); surplus \(\$4\)`],
    ["A savings goal", String.raw`Marco wants \(\$1500\) for a laptop in \(8\) months. He already has \(\$300\) and can save \(\$40\) a week. Will he reach his goal?`,
      [define([["G", "1500", "goal"], ["B", "300", "already saved"], ["w", "40", "per week"], ["m", "8", "months"]]),
        work("Monthly savings (52 weeks, 12 months):", [["s", String.raw`\frac{w(52)}{12}`], ["s", String.raw`\frac{40(52)}{12}`], ["s", String.raw`\approx`, "173.33"]]),
        work("Total after \\(m\\) months:", [["T", "B+sm"], ["T", String.raw`300+\frac{40(52)}{12}(8)`], ["T", String.raw`\approx`, "1686.67"]]) + String.raw`\(1686.67\gt1500\): yes.`],
      String.raw`yes, with about \(\$187\) to spare`],
  ]),

  practice([
    q("monthly income", String.raw`A job pays \(\$600\) every two weeks (bi-weekly). What is the monthly income?`, num(1300),
      "26 pays a year, then ÷ 12.", [define([["p", "600", "per pay"], ["k", "26", "pays a year"]]), work("Formula:", [["M", String.raw`\frac{pk}{12}`], ["M", String.raw`\frac{600(26)}{12}`], ["M", String.raw`\frac{15\,600}{12}`], ["M", "1300"]])], String.raw`\(\$1300\)`),
    q("surplus", String.raw`Net income \(\$1850\); expenses total \(\$1720\). What is the surplus?`, num(130),
      "Income − expenses.", [define([["I", "1850"], ["E", "1720"]]), work("Formula:", [["S", "I-E"], ["S", "1850-1720"], ["S", "130"]])], String.raw`\(\$130\)`),
    q("50/30/20", String.raw`With a net income of \(\$2400\), how much does the 50/30/20 guideline suggest for wants?`, num(720),
      "30% of income.", [define([["I", "2400"], [String.raw`\text{wants share}`, String.raw`30\%=0.30`]]), work("Formula:", [["W", "0.30I"], ["W", "0.30(2400)"], ["W", "720"]])], String.raw`\(\$720\)`),
    q("classify", "Which expense is both variable and a want?", choice(["concert tickets", "rent", "a monthly bus pass", "home insurance"], 0),
      "Changes month to month and is not essential.", ["Concert spending varies and is optional."], "concert tickets"),
    q("savings goal", String.raw`To save \(\$900\) in \(6\) months, how much must be saved each month?`, num(150),
      "Divide the goal by the months.", [define([["G", "900"], ["m", "6"]]), work("Formula:", [["s", String.raw`\frac{G}{m}`], ["s", String.raw`\frac{900}{6}`], ["s", "150"]])], String.raw`\(\$150\)`),
  ]),

  ...hardFor("7.4"),

  wrapUp({
    qas: [
      ["Why budget with net income?", "Deductions are taken before you are paid, so only net income is actually available to spend or save."],
      ["What if my budget always has a deficit?", "Look for wants to reduce, needs that can cost less (cheaper phone plan, transit instead of a car), or ways to increase income. A deficit covered by credit grows into debt."],
      ["Is 50/30/20 realistic for everyone?", "Not always — rent can make needs much more than 50% in big cities. Use it as a guide to notice where money goes, then set your own targets."],
      ["How big should an emergency fund be?", "A common goal is 3 to 6 months of essential expenses, built up gradually."],
      ["How often should I review my budget?", "Monthly, and whenever something changes: a new job, a move, a big purchase."],
    ],
    summary: [
      "Budget with net income; convert everything to monthly amounts.",
      "Expenses: fixed or variable; needs or wants.",
      "Surplus = income − expenses; a negative result is a deficit.",
      "50/30/20 is a guideline for needs, wants and savings.",
      "When circumstances change, protect needs, trim wants, keep saving.",
    ],
    next: "7.5 reviews the whole chapter.",
  }),
];
