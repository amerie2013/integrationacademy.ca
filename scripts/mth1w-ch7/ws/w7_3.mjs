// Worksheet 7.3 — Interest & Borrowing (teacher edition). Money in LaTeX is written \$.
import { planeT } from "./figT.mjs";
import { formulaSteps } from "../formulaSteps.mjs";
const { define, work, say } = formulaSteps("tex");

const EXAMPLES = [
  { title: "Simple interest", q: String.raw`Find the simple interest and the amount for \$$4200$ at $3.25\%$ per year for $5$ years.`,
    steps: [define([["P", "4200"], ["r", String.raw`3.25\%=0.0325`], ["t", "5"]]),
      work("Simple interest formula:", [["I", "Prt"], ["I", "(4200)(0.0325)(5)"], ["I", "(136.50)(5)"], ["I", "682.50"]]),
      work("Amount formula:", [["A", "P+I"], ["A", "4200+682.50"], ["A", "4882.50"]])], ans: String.raw`$I=\$682.50$, $A=\$4882.50$` },
  { title: "Finding the rate", q: String.raw`\$$1500$ earns \$$135$ simple interest in $2$ years. Find the annual rate.`,
    steps: [define([["I", "135"], ["P", "1500"], ["t", "2"], ["r", "?"]]),
      work("Substitute into the formula and solve for \\(r\\):", [["I", "Prt"], ["135", "(1500)(r)(2)"], ["135", "3000r"], ["r", String.raw`\frac{135}{3000}`], ["r", String.raw`0.045=4.5\%`]])], ans: "4.5\\%" },
  { title: "Finding the time", q: String.raw`How long does it take \$$800$ to earn \$$96$ at $4\%$ simple interest?`,
    steps: [define([["I", "96"], ["P", "800"], ["r", String.raw`4\%=0.04`], ["t", "?"]]),
      work("Substitute into the formula and solve for \\(t\\):", [["I", "Prt"], ["96", "(800)(0.04)(t)"], ["96", "32t"], ["t", String.raw`\frac{96}{32}`], ["t", String.raw`3\text{ years}`]])], ans: "3 years" },
  { title: "Compound interest table", q: String.raw`\$$2000$ is invested at $6\%$ compounded yearly. Show the balance for $3$ years.`,
    steps: [define([["P", "2000"], ["r", String.raw`6\%=0.06`], ["n", "1", "yearly"], ["t", "1,2,3"]]),
      work("Compound interest formula, one year at a time:", [["A", String.raw`P\left(1+\frac{r}{n}\right)^{nt}`], ["A(1)", String.raw`2000\left(1+\frac{0.06}{1}\right)^{(1)(1)}`], ["A(1)", "2120"], ["A(2)", String.raw`2000(1.06)^{2}`], ["A(2)", "2247.20"], ["A(3)", String.raw`2000(1.06)^{3}`], ["A(3)", String.raw`\approx`, "2382.03"]]),
      say("Notice:", String.raw`each year's balance is the year before times \(1.06\): \(2120(1.06)=2247.20\).`)], ans: String.raw`\$$2382.03$` },
  { title: "Monthly compounding", q: String.raw`\$$3500$ is saved at $4.8\%$ compounded monthly for $4$ years. Find the amount and the interest.`,
    steps: [define([["P", "3500"], ["r", String.raw`4.8\%=0.048`], ["n", "12", "monthly"], ["t", "4"]]),
      work("Compound interest formula:", [["A", String.raw`P\left(1+\frac{r}{n}\right)^{nt}`], ["A", String.raw`3500\left(1+\frac{0.048}{12}\right)^{(12)(4)}`], ["A", String.raw`3500(1+0.004)^{48}`], ["A", String.raw`3500(1.004)^{48}`], ["A", String.raw`\approx`, "3500(1.21121)"], ["A", String.raw`\approx`, String.raw`\$4239.22`]]),
      work("Interest earned:", [["I", "A-P"], ["I", "4239.22-3500"], ["I", "739.22"]])], ans: String.raw`$A\approx\$4239.22$` },
  { title: "Frequency comparison", q: String.raw`Compare \$$10\,000$ at $5\%$ for $10$ years compounded yearly, quarterly and monthly.`,
    steps: [define([["P", "10\\,000"], ["r", String.raw`5\%=0.05`], ["t", "10"], ["n", String.raw`1,\ 4,\ 12`]]),
      work("Yearly, \\(n=1\\):", [["A", String.raw`P\left(1+\frac{r}{n}\right)^{nt}`], ["A", String.raw`10\,000\left(1+\frac{0.05}{1}\right)^{(1)(10)}`], ["A", String.raw`10\,000(1.05)^{10}`], ["A", String.raw`\approx`, String.raw`\$16\,288.95`]]),
      work("Quarterly, \\(n=4\\):", [["A", String.raw`10\,000\left(1+\frac{0.05}{4}\right)^{(4)(10)}`], ["A", String.raw`10\,000(1.0125)^{40}`], ["A", String.raw`\approx`, String.raw`\$16\,436.19`]]),
      work("Monthly, \\(n=12\\):", [["A", String.raw`10\,000\left(1+\frac{0.05}{12}\right)^{(12)(10)}`], ["A", String.raw`10\,000\left(1+\frac{0.05}{12}\right)^{120}`], ["A", String.raw`\approx`, String.raw`\$16\,470.09`]])], ans: "more frequent compounding earns a little more" },
  { title: "Simple vs compound graph", q: String.raw`Graph \$$1000$ at $8\%$ simple and compound interest for $20$ years. When does the gap first exceed \$$500$?`,
    fig: planeT({ view: { xmin: 0, xmax: 20, ymin: 0, ymax: 5000 }, lines: [{ m: 80, b: 1000, color: "blue", label: "simple", lx: 15 }], curves: [{ f: (t) => 1000 * 1.08 ** t, color: "green" }], step: { x: 2, y: 500 }, xlabel: "years", ylabel: "amount" }, 5.5),
    steps: [define([["P", "1000"], ["r", String.raw`8\%=0.08`], ["S", "P(1+rt)", "simple"], ["C", String.raw`P(1+r)^t`, "compound, yearly"]], "Define the variables and formulas:"),
      work("Gap formula, try \\(t=11\\):", [["G", "C-S"], ["G", String.raw`1000(1.08)^{11}-1000(1+0.08(11))`], ["G", String.raw`\approx`, "2331.64-1880"], ["G", String.raw`\approx`, String.raw`451.64<500`]]),
      work("Try \\(t=12\\):", [["G", String.raw`1000(1.08)^{12}-1000(1+0.08(12))`], ["G", String.raw`\approx`, "2518.17-1960"], ["G", String.raw`\approx`, String.raw`558.17>500`]])], ans: "in year 12" },
  { title: "Credit-card interest", q: String.raw`A \$$800$ balance is charged $21\%$ per year, compounded monthly. If no payments are made, what is owed after $6$ months?`,
    steps: [define([["P", "800"], ["r", String.raw`21\%=0.21`], ["n", "12", "monthly"], ["t", String.raw`\frac{6}{12}=0.5`, "6 months in years"]]),
      work("Compound interest formula:", [["A", String.raw`P\left(1+\frac{r}{n}\right)^{nt}`], ["A", String.raw`800\left(1+\frac{0.21}{12}\right)^{(12)(0.5)}`], ["A", String.raw`800(1+0.0175)^{6}`], ["A", String.raw`800(1.0175)^{6}`], ["A", String.raw`\approx`, "800(1.10970)"], ["A", String.raw`\approx`, String.raw`\$887.76`]])], ans: String.raw`\$$887.76$` },
  { title: "Comparing loans", q: String.raw`To borrow \$$6000$ for $3$ years: Loan A charges $7\%$ simple interest; Loan B charges $6.5\%$ compounded yearly (paid at the end). Which costs less?`,
    steps: [define([["P", "6000"], ["t", "3"], ["r_A", String.raw`7\%=0.07`, "simple"], ["r_B", String.raw`6.5\%=0.065`, "compound, yearly"]]),
      work("Loan A, simple interest formula:", [["I_A", "Pr_At"], ["I_A", "(6000)(0.07)(3)"], ["I_A", "1260"]]),
      work("Loan B, compound amount minus principal:", [["I_B", String.raw`P(1+r_B)^t-P`], ["I_B", String.raw`6000(1+0.065)^{3}-6000`], ["I_B", String.raw`6000(1.065)^{3}-6000`], ["I_B", String.raw`\approx`, "7247.70-6000"], ["I_B", String.raw`\approx`, "1247.70"]]),
      say("Compare:", String.raw`\(1247.70<1260\), so Loan B costs less.`)], ans: "Loan B, by about \\$12.30" },
];

const PROBLEMS = [
  { level: 1, q: String.raw`Find the simple interest on \$$2400$ at $5\%$ for $3$ years.`, recap: "\\$2400, 5\\%, 3 years simple.", ans: String.raw`\$$360$` },
  { level: 1, q: String.raw`Find the amount when \$$1000$ is compounded yearly at $3\%$ for $4$ years.`, recap: "\\$1000, 3\\%, 4 years compound.", ans: String.raw`\$$1125.51$` },
  { level: 1, q: String.raw`For $6\%$ compounded monthly for $5$ years, state $\frac{r}{n}$ and $nt$.`, recap: "r/n and nt.", ans: "0.005 and 60" },
  { level: 2, q: String.raw`\$$5000$ earns \$$600$ simple interest in $4$ years. Find the rate.`, recap: "Find the simple rate.", ans: "3\\%" },
  { level: 2, q: String.raw`Find the amount: \$$7500$ at $4\%$ compounded quarterly for $6$ years.`, recap: "\\$7500, 4\\% quarterly, 6 years.", ans: String.raw`$7500(1.01)^{24}\approx\$9523.01$` },
  { level: 2, q: String.raw`How much more does \$$3000$ earn in $10$ years at $5\%$ compounded yearly than at $5\%$ simple interest?`, recap: "Compound minus simple.", ans: String.raw`$4886.68-4500=\$386.68$` },
  { level: 2, q: String.raw`A credit card charges $19.5\%$ per year compounded monthly. Find the balance after $1$ year on \$$1500$ with no payments.`, recap: "Card balance after a year.", ans: String.raw`$1500(1.01625)^{12}\approx\$1820.11$` },
  { level: 2, q: String.raw`How many years does it take \$$1000$ to double at $9\%$ compounded yearly? Use the rule of $72$ and check.`, recap: "Doubling at 9\\%.", ans: String.raw`$72\div9=8$; $1.09^8\approx1.993$ ✓` },
  { level: 3, space: 5, q: String.raw`Lena invests \$$3000$ at age $15$ and Max invests \$$6000$ at age $30$, both at $6\%$ compounded yearly.
(a) Find each amount at age $60$.
(b) Explain why Lena ends with more a<hough she invested less.`, recap: "Early vs late investing.", ans: String.raw`(a) Lena $3000(1.06)^{45}\approx\$41\,293.83$; Max $6000(1.06)^{30}\approx\$34\,460.95$ (b) Lena's money compounds for 15 more years` },
  { level: 3, space: 5, q: String.raw`A \$$2000$ credit-card balance at $20\%$ per year (about $1.67\%$ per month) is paid off with \$$100$ each month.
(a) Find the interest charged in month 1 and the balance after the first payment.
(b) Explain why paying only \$$35$ a month would be a poor choice.`, recap: "Credit-card payoff.", ans: String.raw`(a) $\approx\$33.33$; $2000+33.33-100=\$1933.33$ (b) \$$35$ barely exceeds the interest, so the balance falls very slowly and total interest is huge` },
  { level: 3, space: 5, q: String.raw`A store offers a \$$2400$ furniture set with “no payments for 12 months”. If the balance is not paid by then, interest of $29.9\%$ per year compounded monthly is charged from the purchase date.
(a) What would be owed after 12 months in that case?
(b) What advice would you give a buyer?`, recap: "Deferred-payment offer.", ans: String.raw`(a) $2400(1.02492)^{12}\approx\$3224.59$ (b) pay the full balance before the deadline or avoid the offer` },
  { level: 3, space: 5, q: String.raw`Compare two savings accounts for \$$5000$ over $8$ years: Account A pays $4.2\%$ compounded yearly; Account B pays $4.1\%$ compounded monthly. Which earns more and by how much?`, recap: "Two savings accounts.", ans: String.raw`A $\approx\$6948.83$; B $\approx\$6937.07$: A by $\approx\$11.76$` },
  { level: 3, space: 5, q: "Explain the difference between saving and borrowing at the same interest rate, and why interest is called “the price of money”. Give a personal example of each.", recap: "Saving vs borrowing.", ans: "saving: the bank pays you to use your money; borrowing: you pay to use the lender's money; examples vary" },
];

export const WS = {
  code: "7.3",
  title: "Interest & Borrowing",
  bigideas: String.raw`Interest is the price of money. Simple interest, $I=Prt$, grows by the same amount each year (linear). Compound interest, $A=P\left(1+\frac rn\right)^{nt}$, adds interest to the balance so it earns interest itself (exponential). Over long times compounding makes a huge difference --- a benefit when saving early, and a danger when carrying high-interest debt such as credit-card balances.`,
  goals: ["Calculate simple interest, rate and time.", "Calculate compound interest for different compounding periods.", "Compare simple and compound growth.", "Calculate the cost of credit-card balances and compare loans."],
  curriculum: "F1.3, F1.1",
  vocab: [["Principal", "amount saved or borrowed"], ["Simple interest", "$I=Prt$"], ["Compound interest", "$A=P(1+\\frac rn)^{nt}$"], ["APR", "annual percentage rate"], ["Compounding period", "how often interest is added"]],
  hook: String.raw`Offer a choice: “\$1000 a day for 30 days, or 1 cent doubled every day for 30 days?” Let students vote, then reveal that the doubling penny reaches over \$5 million on day 30. That is compounding.`,
  concepts: [
    ["1. Simple interest", String.raw`$I=Prt$, $A=P(1+rt)$; $r$ as a decimal, $t$ in years (months $\div12$). Rearrange to find $r$ or $t$.`],
    ["2. Compound interest", String.raw`$A=P\left(1+\frac rn\right)^{nt}$; $n=1, 2, 4, 12$ for yearly, semi-annual, quarterly, monthly. Interest $=A-P$.`],
    ["3. Borrowing", String.raw`Credit cards charge about $20\%$ per year compounded monthly; small payments mostly cover interest. Compare loans by total cost, and pay card balances in full when possible.`],
  ],
  tips: ["Students forget to convert months to years.", "In the compound formula, divide the rate by n AND mu<iply the time by n.", "Report interest separately from the amount.", "Year-by-year tables build understanding before the formula.", "Discuss real credit-card statements and minimum payments."],
  examples: EXAMPLES,
  problems: PROBLEMS,
};
