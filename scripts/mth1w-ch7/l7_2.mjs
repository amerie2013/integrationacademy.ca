// MTH1W 7.2 — Appreciation & Depreciation (self-study format): percent change, growth and decay factors,
// straight-line vs percentage depreciation, factors that affect value, doubling time
import { intro, section, keyIdea, widget, examples, practice, wrapUp, watchOut, table, q, num, choice } from "./lib.mjs";
import { hardFor } from "./hard.mjs";
import { formulaSteps } from "./formulaSteps.mjs";
const { define, work, say } = formulaSteps("html");

export const TITLE = "7.2 Appreciation & Depreciation";

export const blocks = () => [
  intro({
    icon: "📉",
    title: "Appreciation & Depreciation",
    overview: String.raw`Some things gain value over time — homes, rare collectibles, some investments — and some lose value, like cars, phones and computers. Most of these changes happen by a percentage each year, so they compound: you multiply by the same factor again and again. In this lesson you will calculate future values, compare percentage and straight-line depreciation, and look at what makes values rise or fall.`,
    goals: [
      "calculate a percent increase or decrease and the resulting value;",
      "use growth and decay factors: \\(V=V_0(1+r)^n\\) and \\(V=V_0(1-r)^n\\);",
      "compare straight-line (fixed amount) and percentage (fixed rate) depreciation;",
      "find a rate of change from a starting and ending value;",
      "describe factors that cause appreciation and depreciation and use them in decisions.",
    ],
    curriculum: "F1.2 (appreciation and depreciation: factors and calculations)",
    prior: [
      [String.raw`Write \(15\%\) as a decimal.`, String.raw`\(0.15\).`],
      [String.raw`\(1-0.2=?\)`, String.raw`\(0.8\).`],
      [String.raw`Evaluate \(2000(1.1)^2\).`, String.raw`\(2420\).`],
    ],
    words: [
      ["Appreciation", "an increase in value over time", "a house rising 5% a year"],
      ["Depreciation", "a decrease in value over time", "a car losing 15% a year"],
      ["Growth factor", "1 + r, the multiplier for an increase", "1.05"],
      ["Decay factor", "1 − r, the multiplier for a decrease", "0.85"],
      ["Straight-line depreciation", "losing the same dollar amount each year", "$3000 per year"],
      ["Residual value", "what an item is still worth after some years", ""],
    ],
  }),

  section("📌 Percent change as a multiplier", String.raw`
  ${table(["Change", "Multiply by", "Example"], [["increase by 8%", "\\(1.08\\)", "\\(500\\to540\\)"], ["decrease by 8%", "\\(0.92\\)", "\\(500\\to460\\)"], ["increase by 8% each year for 3 years", "\\(1.08^3\\approx1.2597\\)", "\\(500\\to629.86\\)"]])}
  ${keyIdea(String.raw`After \(n\) years at rate \(r\): appreciation \(V=V_0(1+r)^n\); depreciation \(V=V_0(1-r)^n\). The percent is applied to the <em>current</em> value each year, so the dollar change grows (appreciation) or shrinks (depreciation).`)}
  <p>An increase of \(20\%\) followed by a decrease of \(20\%\) does <strong>not</strong> return to the start: \(1.2\times0.8=0.96\), a net loss of \(4\%\).</p>`),

  section("📌 Two ways to depreciate", String.raw`
  ${table(["", "Straight-line", "Percentage (declining balance)"], [["How", "subtract the same dollar amount each year", "multiply by the same factor each year"], ["Graph", "straight line", "curve that flattens"], ["Model", "\\(V=V_0-dn\\)", "\\(V=V_0(1-r)^n\\)"], ["Reaches 0?", "yes, eventually", "never exactly"]])}
  <p>Switch between depreciation and appreciation in the explorer, and compare the curve with the dashed straight line.</p>`),

  widget("valueTimeline"),

  section("📌 What makes values change?", String.raw`
  ${table(["Tends to appreciate", "Why", "Tends to depreciate", "Why"], [
    ["land and homes", "limited supply, growing population", "cars", "wear, mileage, new models"],
    ["rare collectibles", "scarcity and demand", "phones and computers", "technology improves quickly"],
    ["some investments", "company growth", "clothing, furniture", "wear and changing styles"],
  ])}
  ${watchOut([
    "Use the decay factor 1 − r for depreciation, not −r.",
    "A percent decrease after a percent increase does not cancel out.",
    "Rates are per period: make sure n counts the same periods (years, months).",
    "Past appreciation does not guarantee future appreciation.",
  ])}`),

  examples([
    ["One year of appreciation", String.raw`A painting worth \(\$4500\) appreciates \(6\%\) in a year. Find its new value.`,
      [define([["V_0", "4500", "starting value"], ["r", String.raw`6\%=0.06`], ["t", "1", "year"]]),
        work("Appreciation formula:", [["V", String.raw`V_0(1+r)^t`], ["V", String.raw`4500(1+0.06)^{1}`], ["V", "4500(1.06)"], ["V", "4770"]])],
      String.raw`\(\$4770\)`],
    ["Several years of depreciation", String.raw`A new car costs \(\$32\,000\) and depreciates \(18\%\) per year. Find its value after \(4\) years.`,
      [define([["V_0", "32\\,000"], ["r", String.raw`18\%=0.18`], ["t", "4"]]),
        work("Depreciation formula:", [["V", String.raw`V_0(1-r)^t`], ["V", String.raw`32\,000(1-0.18)^{4}`], ["V", String.raw`32\,000(0.82)^{4}`], ["V", String.raw`\approx`, String.raw`32\,000(0.45212)`], ["V", String.raw`\approx`, String.raw`\$14\,468`]])],
      String.raw`about \(\$14\,468\)`],
    ["Straight-line vs percentage", String.raw`A \(\$2400\) laptop loses value. Compare its value after \(3\) years (a) at \(\$600\) per year (straight-line), (b) at \(30\%\) per year.`,
      [define([["V_0", "2400"], ["d", "600", "dollars lost per year"], ["r", String.raw`30\%=0.30`], ["t", "3"]]),
        work("(a) Straight-line formula:", [["V", "V_0-dt"], ["V", "2400-600(3)"], ["V", "2400-1800"], ["V", "600"]]),
        work("(b) Percentage formula:", [["V", String.raw`V_0(1-r)^t`], ["V", String.raw`2400(1-0.30)^{3}`], ["V", String.raw`2400(0.7)^{3}`], ["V", "2400(0.343)"], ["V", "823.20"]]),
        say("Compare:", "straight-line loses more by year 3 here, because 30% of a shrinking value becomes less than $600 a year.")],
      String.raw`(a) \(\$600\) (b) \(\$823.20\)`],
    ["Finding the rate", String.raw`A house bought for \(\$400\,000\) is worth \(\$441\,000\) two years later. What constant yearly rate of appreciation is that?`,
      [define([["V_0", "400\\,000"], ["V", "441\\,000"], ["t", "2"], ["r", "?"]]),
        work("Substitute into the formula and solve for \\(r\\):", [["V", String.raw`V_0(1+r)^t`], [String.raw`441\,000`, String.raw`400\,000(1+r)^{2}`], [String.raw`(1+r)^2`, String.raw`\frac{441\,000}{400\,000}`], [String.raw`(1+r)^2`, "1.1025"], ["1+r", String.raw`\sqrt{1.1025}`], ["1+r", "1.05"], ["r", String.raw`0.05=5\%`]])],
      String.raw`\(5\%\) per year`],
    ["A decision", String.raw`You can buy a 2-year-old phone for \(\$480\) or a new one for \(\$900\). Phones depreciate about \(25\%\) a year. What would the new phone be worth when it is 2 years old, and what does that suggest?`,
      [define([["V_0", "900"], ["r", String.raw`25\%=0.25`], ["t", "2"]]),
        work("Depreciation formula:", [["V", String.raw`V_0(1-r)^t`], ["V", String.raw`900(1-0.25)^{2}`], ["V", String.raw`900(0.75)^{2}`], ["V", "900(0.5625)"], ["V", "506.25"]]),
        work("Value lost by buying new:", [["L", "V_0-V"], ["L", "900-506.25"], ["L", "393.75"]]) + "The used phone has already absorbed that loss."],
      String.raw`about \(\$506\) — buying used avoids the steepest depreciation`],
  ]),

  practice([
    q("appreciation", String.raw`A coin worth \(\$250\) appreciates \(4\%\) per year. Find its value after \(3\) years (to the cent).`, num(281.22, 0.006),
      "Multiply by 1.04 three times.", [define([["V_0", "250"], ["r", "0.04"], ["t", "3"]]), work("Formula:", [["V", String.raw`V_0(1+r)^t`], ["V", String.raw`250(1+0.04)^{3}`], ["V", String.raw`250(1.04)^{3}`], ["V", "250(1.124864)"], ["V", String.raw`\approx`, "281.22"]])], String.raw`\(\$281.22\)`),
    q("depreciation", String.raw`A \(\$1200\) bike depreciates \(20\%\) per year. What is it worth after \(2\) years?`, num(768),
      "Decay factor 0.8.", [define([["V_0", "1200"], ["r", "0.20"], ["t", "2"]]), work("Formula:", [["V", String.raw`V_0(1-r)^t`], ["V", String.raw`1200(1-0.20)^{2}`], ["V", String.raw`1200(0.8)^{2}`], ["V", "1200(0.64)"], ["V", "768"]])], String.raw`\(\$768\)`),
    q("factor", String.raw`Which factor gives a decrease of \(12\%\)?`, choice(["\\(0.88\\)", "\\(0.12\\)", "\\(1.12\\)", "\\(-0.12\\)"], 0),
      "1 − r.", [String.raw`\(1-0.12=0.88\).`], String.raw`\(0.88\)`),
    q("straight-line", String.raw`A \(\$9000\) machine loses \(\$1500\) per year (straight-line). How many years until it is worth \(\$0\)?`, num(6),
      "Divide the value by the yearly loss.", [define([["V_0", "9000"], ["d", "1500"], ["V", "0"]]), work("Straight-line formula, solve for \\(t\\):", [["V", "V_0-dt"], ["0", "9000-1500t"], ["1500t", "9000"], ["t", "6"]])], String.raw`\(6\) years`),
    q("net change", String.raw`A stock rises \(10\%\) one year and falls \(10\%\) the next. What is the net percent change? (Enter a negative number for a loss.)`, num(-1),
      "Multiply the factors.", [work("Overall factor:", [["F", "(1+0.10)(1-0.10)"], ["F", "(1.1)(0.9)"], ["F", "0.99"]]), String.raw`\(0.99=1-0.01\): a \(1\%\) loss.`], "−1 (a 1% loss)"),
  ]),

  ...hardFor("7.2"),

  wrapUp({
    qas: [
      ["Why doesn't a 10% rise followed by a 10% fall cancel out?", "The fall is 10% of a bigger number. 1.1 × 0.9 = 0.99, so you end 1% below where you started."],
      ["Why does a depreciating car lose the most money in its first years?", "The percentage is taken from the highest value. 18% of $32 000 is $5760; a few years later, 18% of a smaller value is much less."],
      ["Which depreciation method is “right”?", "Both are used: accountants often use straight-line for simplicity; percentage models usually match real resale prices better."],
      ["Do homes always appreciate?", "Not always. Prices depend on interest rates, the economy, location and demand, and they can fall for years."],
      ["How do I find how long it takes to double?", "Try values of n in (1 + r)ⁿ until it reaches 2. A shortcut, the rule of 72: about 72 ÷ (rate in %) years — at 6%, about 12 years."],
    ],
    summary: [
      "Increase by r: × (1 + r); decrease by r: × (1 − r).",
      "Appreciation V = V₀(1 + r)ⁿ; depreciation V = V₀(1 − r)ⁿ.",
      "Straight-line depreciation subtracts a fixed amount each year.",
      "Percent changes do not cancel: multiply the factors.",
      "Supply, demand, condition, age and technology drive value.",
    ],
    next: "7.3 applies the same growth factors to money itself: interest and borrowing.",
  }),
];
