// MTH1W 7.1 — Making Financial Decisions (self-study format): unit price, discounts and sales tax,
// comparing plans (break-even), paying over time, inflation and purchasing power, fraud awareness
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice } from "./lib.mjs";
import { hardFor } from "./hard.mjs";
import { formulaSteps } from "./formulaSteps.mjs";
const { define, work, say } = formulaSteps("html");

export const TITLE = "7.1 Making Financial Decisions";

export const blocks = () => [
  intro({
    icon: "💵",
    title: "Making Financial Decisions",
    overview: String.raw`Every purchase is a decision: which size, which plan, cash or monthly payments, now or later. Good decisions come from comparing options with math — unit prices, the real price after discounts and tax, the break-even point between two plans, and the hidden cost of paying over time. You will also see how inflation slowly shrinks what money can buy, and how to recognize common scams before they cost you.`,
    goals: [
      "compare products using unit prices;",
      "calculate prices after discounts and Ontario's 13% HST;",
      "model plans as fixed cost plus variable cost and find the break-even point;",
      "find the true cost of buying on payment plans;",
      "explain inflation and calculate its effect on prices and purchasing power;",
      "recognize warning signs of financial fraud.",
    ],
    curriculum: "F1.1 (financial decisions; how awareness of fraud and of past and current financial situations informs decisions)",
    prior: [
      [String.raw`\(25\%\) of \(80\)?`, String.raw`\(20\).`],
      [String.raw`Increase \(60\) by \(13\%\).`, String.raw`\(60\times1.13=67.80\).`],
      [String.raw`Solve \(20+4n=50\).`, String.raw`\(n=7.5\).`],
    ],
    words: [
      ["Unit price", "cost per unit (per litre, per gram, per item)", "$2.10/L"],
      ["HST", "Harmonized Sales Tax: 13% in Ontario on most purchases", "× 1.13"],
      ["Fixed cost", "the same no matter how much you use", "monthly fee"],
      ["Variable cost", "depends on how much you use", "per GB, per class"],
      ["Break-even point", "where two options cost the same", "set costs equal"],
      ["Inflation", "the general rise in prices over time", "about 2–3% a year"],
    ],
  }),

  section("📌 Unit prices", String.raw`
  <p>Bigger is not always cheaper. Divide the price by the quantity to compare: \(\text{unit price}=\dfrac{\text{price}}{\text{quantity}}\). Use the same units for both products (convert mL to L, g to kg).</p>
  ${table(["Product", "Price", "Size", "Unit price"], [["Cereal A", "$4.99", "450 g", "\\(4.99\\div0.45\\approx\\$11.09\\)/kg"], ["Cereal B", "$7.49", "750 g", "\\(7.49\\div0.75\\approx\\$9.99\\)/kg"]])}
  <p>Cereal B is the better buy — if you will actually use it before it goes stale. A low unit price only saves money when there is no waste.</p>`),

  section("📌 Discounts and sales tax", String.raw`
  ${keyIdea(String.raw`A discount of \(d\%\) multiplies the price by \((1-d)\); 13% HST multiplies by \(1.13\). Final price \(=\text{price}\times(1-d)\times1.13\). The order does not matter, because multiplication is commutative.`)}
  <p>Example: \(\$80\) shoes, \(30\%\) off: \(80\times0.70=\$56\); with tax \(56\times1.13=\$63.28\).</p>`),

  section("📌 Comparing plans: fixed + variable cost", String.raw`
  <p>Phone plans, gyms and car rentals often charge a fixed amount plus a variable amount: \(C=(\text{rate})\times x+(\text{fixed})\). Two such plans are two lines; where they cross is the <strong>break-even point</strong>. Below it one plan is cheaper; above it, the other is.</p>
  <p>Change the fees and rates in the explorer to see the break-even point move.</p>`),

  widget("planCompare"),

  section("📌 Paying over time", String.raw`
  <p>Financing, “buy now, pay later” and instalment plans spread a cost over months. Always compare the <strong>total</strong> of all payments with the cash price: the difference is the cost of borrowing.</p>
  ${table(["Option", "Payments", "Total paid", "Extra cost"], [["Cash", "$1200 now", "$1200", "—"], ["Payment plan", "24 × $59.50", "$1428", "$228 (19%)"]])}`),

  section("📌 Inflation and purchasing power", String.raw`
  <p>Prices tend to rise every year. Statistics Canada tracks this with the Consumer Price Index (CPI), and the Bank of Canada aims to keep inflation near \(2\%\) a year. With inflation \(r\), a price \(P\) becomes \(P(1+r)^n\) after \(n\) years — and a fixed amount of money buys less.</p>`),

  widget("inflationCalc"),

  section("📌 Recognizing fraud", watchOut([
    "Pressure to act immediately (“pay now or your account will be closed”).",
    "Requests for payment by gift cards, cryptocurrency or wire transfer.",
    "Offers that are too good to be true (guaranteed high returns, prizes you never entered for).",
    "Messages asking for passwords, PINs or card numbers. Real banks never ask for these by text or email.",
    "When in doubt, stop, and contact the organization using a number or website you find yourself.",
  ])),

  examples([
    ["Unit price", String.raw`A \(1.89\) L carton of juice costs \(\$4.29\) and a \(2.63\) L jug costs \(\$5.49\). Which is the better buy?`,
      [define([["C_1", "4.29", "carton cost"], ["Q_1", "1.89", "litres"], ["C_2", "5.49", "jug cost"], ["Q_2", "2.63", "litres"]]),
        work("Unit price formula, carton:", [["U_1", String.raw`\frac{C_1}{Q_1}`], ["U_1", String.raw`\frac{4.29}{1.89}`], ["U_1", String.raw`\approx`, String.raw`\$2.27\text{ per L}`]]),
        work("Unit price formula, jug:", [["U_2", String.raw`\frac{C_2}{Q_2}`], ["U_2", String.raw`\frac{5.49}{2.63}`], ["U_2", String.raw`\approx`, String.raw`\$2.09\text{ per L}`]]),
        say("Compare:", String.raw`\(2.09\lt2.27\), so the jug costs less per litre.`)],
      String.raw`the jug (about \(18\) cents less per litre)`],
    ["Discount and HST", String.raw`A \(\$120\) jacket is on sale for \(25\%\) off. Find the price including \(13\%\) HST.`,
      [define([["P", "120", "regular price"], ["d", String.raw`25\%=0.25`, "discount"], ["h", String.raw`13\%=0.13`, "HST"]]),
        work("Final price formula:", [["F", "P(1-d)(1+h)"], ["F", "120(1-0.25)(1+0.13)"], ["F", "120(0.75)(1.13)"], ["F", "90(1.13)"], ["F", "101.70"]])],
      String.raw`\(\$101.70\)`],
    ["Break-even point", String.raw`Gym A charges \(\$30\) a month plus \(\$5\) per class; Gym B charges \(\$75\) a month for unlimited classes. When do they cost the same, and which is better for \(12\) classes a month?`,
      [define([["n", String.raw`\text{classes per month}`], ["C_A", "30+5n"], ["C_B", "75"]], "Define the variables and cost formulas:"),
        work("Break-even: set the costs equal.", [["C_A", "C_B"], ["30+5n", "75"], ["5n", "45"], ["n", "9"]]),
        work("Substitute \\(n=12\\) into each formula:", [["C_A", "30+5n"], ["C_A", "30+5(12)"], ["C_A", "90"], ["C_B", "75"]])],
      String.raw`equal at \(9\) classes; B is cheaper for \(12\)`],
    ["Inflation", String.raw`A basket of groceries costs \(\$50\) today. If inflation averages \(2.5\%\) a year, what will it cost in \(10\) years?`,
      [define([["P", "50", "cost today"], ["r", String.raw`2.5\%=0.025`, "inflation rate"], ["t", "10", "years"]]),
        work("Growth formula:", [["C", String.raw`P(1+r)^t`], ["C", String.raw`50(1+0.025)^{10}`], ["C", String.raw`50(1.025)^{10}`], ["C", String.raw`\approx`, "50(1.28008)"], ["C", String.raw`\approx`, String.raw`\$64.00`]]),
        work("Buying power of today's \\(\\$50\\):", [["B", String.raw`\frac{P}{C}`], ["B", String.raw`\approx`, String.raw`\frac{50}{64.00}`], ["B", String.raw`\approx`, String.raw`0.78=78\%`]])],
      String.raw`about \(\$64.00\)`],
    ["The cost of paying later", String.raw`A TV costs \(\$900\) cash, or \(12\) monthly payments of \(\$84.50\). How much extra does the payment plan cost, as a percent of the cash price?`,
      [define([["C", "900", "cash price"], ["k", "12", "number of payments"], ["p", "84.50", "each payment"]]),
        work("Total paid:", [["T", "kp"], ["T", "12(84.50)"], ["T", "1014"]]),
        work("Extra cost and percent:", [["E", "T-C"], ["E", "1014-900"], ["E", "114"], [String.raw`\%\text{ extra}`, String.raw`\frac{E}{C}\times100\%`], [String.raw`\%\text{ extra}`, String.raw`\frac{114}{900}\times100\%`], [String.raw`\%\text{ extra}`, String.raw`\approx`, String.raw`12.7\%`]])],
      String.raw`\(\$114\) more, about \(12.7\%\)`],
  ]),

  practice([
    q("unit price", String.raw`Which is the better buy?`, choice(["\\(12\\) eggs for \\(\\$4.20\\)", "\\(30\\) eggs for \\(\\$10.80\\)", "they cost the same per egg", "cannot tell"], 0),
      "Find the price per egg.", [work("Unit price \\(U=\\frac{C}{Q}\\):", [["U_{12}", String.raw`\frac{4.20}{12}`], ["U_{12}", "0.35"], ["U_{30}", String.raw`\frac{10.80}{30}`], ["U_{30}", "0.36"]])], "12 for $4.20"),
    q("discount + tax", String.raw`Headphones cost \(\$150\). Find the price after a \(20\%\) discount and \(13\%\) HST (dollars).`, num(135.6, 0.006),
      "Multiply by 0.80, then by 1.13.", [define([["P", "150"], ["d", "0.20"], ["h", "0.13"]]), work("Formula:", [["F", "P(1-d)(1+h)"], ["F", "150(1-0.20)(1+0.13)"], ["F", "150(0.80)(1.13)"], ["F", "120(1.13)"], ["F", "135.60"]])], String.raw`\(\$135.60\)`),
    q("break-even", String.raw`Plan A: \(\$25\) plus \(\$0.10\) per minute. Plan B: \(\$0.25\) per minute, no fee. For how many minutes do they cost the same?`, num(166.67, 0.01),
      "Set the costs equal.", [define([["m", String.raw`\text{minutes}`], ["C_A", "25+0.10m"], ["C_B", "0.25m"]], "Define:"), work("Set the costs equal:", [["C_A", "C_B"], ["25+0.10m", "0.25m"], ["25", "0.15m"], ["m", String.raw`\frac{25}{0.15}`], ["m", String.raw`\approx`, "166.67"]])], String.raw`\(\approx166.67\) min`),
    q("inflation", String.raw`A concert ticket costs \(\$80\). With \(3\%\) inflation a year, what will it cost in \(5\) years (to the cent)?`, num(92.74, 0.006),
      "Multiply by 1.03 five times.", [define([["P", "80"], ["r", "0.03"], ["t", "5"]]), work("Formula:", [["C", String.raw`P(1+r)^t`], ["C", String.raw`80(1+0.03)^{5}`], ["C", String.raw`80(1.03)^{5}`], ["C", String.raw`\approx`, "80(1.15927)"], ["C", String.raw`\approx`, "92.74"]])], String.raw`\(\$92.74\)`),
    q("fraud", "Which message is most likely a scam?", choice(["“Your parcel is held. Pay a $2.99 fee with a gift card within 1 hour.”", "A receipt email for a purchase you made", "A letter from your school about report cards", "Your bank's app showing your balance"], 0),
      "Look for urgency and unusual payment methods.", ["Urgency plus gift-card payment are classic warning signs."], "the parcel message"),
  ]),

  ...hardFor("7.1"),

  wrapUp({
    qas: [
      ["Is the biggest package always the best deal?", "Usually it has the lowest unit price, but not always, and it saves money only if you use it all. Check the unit price and think about waste."],
      ["Why does the order of discount and tax not matter?", "Both are multiplications: 0.75 × 1.13 = 1.13 × 0.75. Any order gives the same final price."],
      ["How do I decide between two plans?", "Estimate how much you will actually use, find the break-even point, and see which side of it you are on. Consider changes in your use, too."],
      ["Is buying on a payment plan always bad?", "Not always: a 0% plan paid on time costs nothing extra. But missed payments often bring high fees and interest, so read the terms."],
      ["Why does inflation matter to a student?", "Money saved under a mattress loses value every year. To keep up, savings need to earn interest at least equal to inflation (7.3)."],
    ],
    summary: [
      "Unit price = price ÷ quantity; compare in the same units.",
      "Final price = price × (1 − discount) × 1.13 in Ontario.",
      "Plans: C = rate × x + fixed; break-even where costs are equal.",
      "Payment plans: compare the total paid with the cash price.",
      "Inflation: P(1 + r)ⁿ; money buys less over time. Watch for fraud warning signs.",
    ],
    next: "7.2 looks at things that gain or lose value over time: appreciation and depreciation.",
  }),
];
