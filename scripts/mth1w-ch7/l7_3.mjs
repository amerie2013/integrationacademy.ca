// MTH1W 7.3 — Interest & Borrowing (self-study format): simple and compound interest, compounding periods,
// saving vs borrowing, credit cards, comparing loans
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice } from "./lib.mjs";
import { hardFor } from "./hard.mjs";
import { formulaSteps } from "./formulaSteps.mjs";
const { define, work, say } = formulaSteps("html");

export const TITLE = "7.3 Interest & Borrowing";

export const blocks = () => [
  intro({
    icon: "🏦",
    title: "Interest & Borrowing",
    overview: String.raw`Interest is the price of using money. When you save or invest, a bank pays you interest; when you borrow — a car loan, a student loan, a credit card balance — you pay interest. In this lesson you will calculate simple and compound interest, see why compounding matters so much over time, and work out the real cost of carrying a credit-card balance.`,
    goals: [
      "calculate simple interest with \\(I=Prt\\) and the amount \\(A=P(1+rt)\\);",
      "calculate compound interest with \\(A=P\\left(1+\\frac{r}{n}\\right)^{nt}\\);",
      "explain how the compounding frequency and the time affect growth;",
      "compare saving and borrowing options with different rates;",
      "estimate the cost and time of paying off a credit-card balance.",
    ],
    curriculum: "F1.3 (simple and compound interest; borrowing and saving; credit), F1.1",
    prior: [
      [String.raw`\(4\%\) of \(\$2500\)?`, String.raw`\(\$100\).`],
      [String.raw`Write \(3.5\%\) as a decimal.`, String.raw`\(0.035\).`],
      [String.raw`Evaluate \(1000(1.05)^2\).`, String.raw`\(1102.50\).`],
    ],
    words: [
      ["Principal (P)", "the amount saved or borrowed", "$2000"],
      ["Interest rate (r)", "percent per year, as a decimal", "0.04"],
      ["Simple interest", "interest on the principal only", "I = Prt"],
      ["Compound interest", "interest earned on interest as well", "A = P(1 + r/n)ⁿᵗ"],
      ["Compounding period", "how often interest is added (n times a year)", "monthly: n = 12"],
      ["APR", "annual percentage rate charged on a loan or card", "19.99%"],
    ],
  }),

  section("📌 Simple interest", String.raw`
  ${keyIdea(String.raw`\(I=Prt\) and \(A=P+I=P(1+rt)\), with \(r\) as a decimal and \(t\) in years. Simple interest grows by the same amount every year: a <strong>linear</strong> relation.`)}
  <p>Months must be changed to years: \(9\) months is \(t=\frac{9}{12}=0.75\).</p>`),

  section("📌 Compound interest", String.raw`
  <p>With compound interest, each period's interest is added to the balance, and the next period's interest is calculated on the new, larger balance.</p>
  ${table(["Year", "Start", "Interest at 5%", "End"], [["1", "$1000.00", "$50.00", "$1050.00"], ["2", "$1050.00", "$52.50", "$1102.50"], ["3", "$1102.50", "$55.13", "$1157.63"]])}
  ${keyIdea(String.raw`\(A=P\left(1+\dfrac{r}{n}\right)^{nt}\), where \(n\) is the number of compounding periods per year (\(1\) yearly, \(2\) semi-annually, \(4\) quarterly, \(12\) monthly). Compound growth is <strong>exponential</strong>.`)}
  <p>Compare the two kinds of interest in the explorer. Try 40 years, and try monthly compounding.</p>`),

  widget("interestGrowth"),

  section("📌 Borrowing and credit cards", String.raw`
  <p>Credit cards are convenient, but unpaid balances are charged high interest (often around \(20\%\) a year), compounded monthly. Paying only the minimum can stretch a small balance into years of payments. Paying the full balance by the due date avoids interest entirely.</p>`),

  widget("creditPayoff"),

  section("📌 Strategy", watchOut([
    "Convert the rate to a decimal and the time to years.",
    "For compound interest, divide the yearly rate by n and multiply the years by n.",
    "Interest earned = A − P; don't report A as the interest.",
    "Compare loans by total cost, not just by the monthly payment.",
  ])),

  examples([
    ["Simple interest", String.raw`Find the simple interest on \(\$2500\) at \(4\%\) per year for \(3\) years, and the total amount.`,
      [define([["P", "2500", "principal"], ["r", String.raw`4\%=0.04`], ["t", "3", "years"]]),
        work("Simple interest formula:", [["I", "Prt"], ["I", String.raw`(2500)(0.04)(3)`], ["I", "100(3)"], ["I", "300"]]),
        work("Amount formula:", [["A", "P+I"], ["A", "2500+300"], ["A", "2800"]])],
      String.raw`\(I=\$300\), \(A=\$2800\)`],
    ["Simple interest for months", String.raw`A \(\$1800\) loan is charged \(6.5\%\) simple interest for \(8\) months. How much interest is owed?`,
      [define([["P", "1800"], ["r", String.raw`6.5\%=0.065`], ["t", String.raw`\frac{8}{12}`, "8 months written in years"]]),
        work("Simple interest formula:", [["I", "Prt"], ["I", String.raw`(1800)(0.065)\left(\frac{8}{12}\right)`], ["I", String.raw`(117)\left(\frac{8}{12}\right)`], ["I", "78"]])],
      String.raw`\(\$78\)`],
    ["Compound interest, yearly", String.raw`\(\$1500\) is invested at \(5\%\) compounded yearly for \(10\) years. Find the amount and the interest earned.`,
      [define([["P", "1500"], ["r", String.raw`5\%=0.05`], ["n", "1", "yearly"], ["t", "10"]]),
        work("Compound interest formula:", [["A", String.raw`P\left(1+\frac{r}{n}\right)^{nt}`], ["A", String.raw`1500\left(1+\frac{0.05}{1}\right)^{(1)(10)}`], ["A", String.raw`1500(1+0.05)^{10}`], ["A", String.raw`1500(1.05)^{10}`], ["A", String.raw`\approx`, "1500(1.62889)"], ["A", String.raw`\approx`, String.raw`\$2443.34`]]),
        work("Interest earned:", [["I", "A-P"], ["I", "2443.34-1500"], ["I", "943.34"]]) + String.raw`Simple interest would give only \((1500)(0.05)(10)=\$750\).`],
      String.raw`\(A\approx\$2443.34\); interest \(\approx\$943.34\)`],
    ["Compounding monthly", String.raw`\(\$2000\) is saved at \(3.6\%\) compounded monthly for \(5\) years. Find the amount.`,
      [define([["P", "2000"], ["r", String.raw`3.6\%=0.036`], ["n", "12", "monthly"], ["t", "5"]]),
        work("Compound interest formula:", [["A", String.raw`P\left(1+\frac{r}{n}\right)^{nt}`], ["A", String.raw`2000\left(1+\frac{0.036}{12}\right)^{(12)(5)}`], ["A", String.raw`2000(1+0.003)^{60}`], ["A", String.raw`2000(1.003)^{60}`], ["A", String.raw`\approx`, "2000(1.19689)"], ["A", String.raw`\approx`, String.raw`\$2393.79`]])],
      String.raw`about \(\$2393.79\)`],
    ["The cost of a credit-card balance", String.raw`A student owes \(\$1000\) on a card charging \(19.8\%\) per year, compounded monthly, and makes no payments for one year. How much is owed?`,
      [define([["P", "1000", "the balance"], ["r", String.raw`19.8\%=0.198`], ["n", "12", "monthly"], ["t", "1"]]),
        work("Compound interest formula:", [["A", String.raw`P\left(1+\frac{r}{n}\right)^{nt}`], ["A", String.raw`1000\left(1+\frac{0.198}{12}\right)^{(12)(1)}`], ["A", String.raw`1000(1+0.0165)^{12}`], ["A", String.raw`1000(1.0165)^{12}`], ["A", String.raw`\approx`, "1000(1.21699)"], ["A", String.raw`\approx`, String.raw`\$1216.99`]]),
        work("Interest charged:", [["I", "A-P"], ["I", "1216.99-1000"], ["I", "216.99"]]) + String.raw`That is almost \(22\%\) of the balance in one year.`],
      String.raw`about \(\$1216.99\)`],
  ]),

  practice([
    q("simple", String.raw`Find the simple interest on \(\$3200\) at \(3.5\%\) per year for \(4\) years.`, num(448),
      "I = Prt.", [define([["P", "3200"], ["r", "0.035"], ["t", "4"]]), work("Formula:", [["I", "Prt"], ["I", "(3200)(0.035)(4)"], ["I", "448"]])], String.raw`\(\$448\)`),
    q("simple, months", String.raw`Find the simple interest on \(\$900\) at \(8\%\) per year for \(6\) months.`, num(36),
      "t = 6/12.", [define([["P", "900"], ["r", "0.08"], ["t", String.raw`\frac{6}{12}=0.5`]]), work("Formula:", [["I", "Prt"], ["I", "(900)(0.08)(0.5)"], ["I", "36"]])], String.raw`\(\$36\)`),
    q("compound", String.raw`\(\$1000\) is invested at \(4\%\) compounded yearly for \(3\) years. Find the amount (to the cent).`, num(1124.86, 0.006),
      "A = P(1 + r/n)ⁿᵗ with n = 1.", [define([["P", "1000"], ["r", "0.04"], ["n", "1"], ["t", "3"]]), work("Formula:", [["A", String.raw`P\left(1+\frac{r}{n}\right)^{nt}`], ["A", String.raw`1000\left(1+\frac{0.04}{1}\right)^{(1)(3)}`], ["A", String.raw`1000(1.04)^{3}`], ["A", "1124.864"]])], String.raw`\(\$1124.86\)`),
    q("compound quarterly", String.raw`\(\$5000\) at \(6\%\) compounded quarterly for \(2\) years. Find the amount (to the cent).`, num(5632.46, 0.006),
      "n = 4.", [define([["P", "5000"], ["r", "0.06"], ["n", "4"], ["t", "2"]]), work("Formula:", [["A", String.raw`P\left(1+\frac{r}{n}\right)^{nt}`], ["A", String.raw`5000\left(1+\frac{0.06}{4}\right)^{(4)(2)}`], ["A", String.raw`5000(1.015)^{8}`], ["A", String.raw`\approx`, "5632.46"]])], String.raw`\(\$5632.46\)`),
    q("better option", String.raw`Which grows \(\$1000\) more in \(10\) years?`, choice(["\\(5\\%\\) compounded yearly", "\\(5.5\\%\\) simple interest", "they grow the same", "cannot tell"], 0),
      "Compute both.", [work("Compound, n = 1:", [["A", String.raw`1000\left(1+\frac{0.05}{1}\right)^{(1)(10)}`], ["A", String.raw`1000(1.05)^{10}`], ["A", String.raw`\approx`, "1628.89"]]), work("Simple:", [["A", "P(1+rt)"], ["A", String.raw`1000(1+(0.055)(10))`], ["A", "1000(1.55)"], ["A", "1550"]])], "5% compounded yearly"),
  ]),

  ...hardFor("7.3"),

  wrapUp({
    qas: [
      ["Why does compound interest beat simple interest over time?", "Each year's interest is added to the balance and then earns interest itself. The effect is small at first and huge after decades."],
      ["Does compounding more often help a lot?", "A little. Monthly compounding beats yearly at the same rate, but the rate and the time matter far more than the frequency."],
      ["Why start saving early?", "Time is the most powerful factor in compound growth: money invested at 15 grows for many more periods than money invested at 35."],
      ["Is a low monthly payment a good deal?", "Not necessarily. A longer loan means lower payments but more interest in total. Compare total costs."],
      ["How do I avoid credit-card interest?", "Pay the full statement balance by the due date every month. Interest is charged only on balances carried over."],
    ],
    summary: [
      "Simple interest: I = Prt, A = P(1 + rt) — linear growth.",
      "Compound interest: A = P(1 + r/n)ⁿᵗ — exponential growth.",
      "Interest = A − P.",
      "Rate and time matter most; frequency adds a little.",
      "Credit-card balances grow quickly at high rates: pay in full when possible.",
    ],
    next: "7.4 puts income, spending and saving together in a budget.",
  }),
];
