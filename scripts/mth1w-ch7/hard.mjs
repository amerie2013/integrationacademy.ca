// MTH1W chapter 7 — Hard level for every lesson: 2 worked challenges + 3 checked hard questions.
// Solutions follow the chapter's "define, then whole formula" layout (formulaSteps.mjs); all money values computed here.
import { hard } from "../mhf4u-ch1/lib.mjs";
import { q, num, choice } from "./lib.mjs";
import { formulaSteps } from "./formulaSteps.mjs";
import { plane } from "../mth1w-ch4/figs4.mjs";

const S = String.raw;
const { define, work, say } = formulaSteps("html");
const m2 = (v) => (Math.round(v * 100) / 100).toFixed(2);
const r = (v, d = 5) => String(Math.round(v * 10 ** d) / 10 ** d);

// 7.1
const X1 = 240 * 0.8 * 0.85, Y1 = 240 * 0.65;
const tag = 80.43 / 1.13;
// 7.2
const car = (t) => 27000 * 0.85 ** t;
const house = 450000 * 1.035 ** 4;
// 7.3
const simple3 = 5000 + 5000 * 0.06 * 10, comp3 = 5000 * (1 + 0.06 / 12) ** 120;
const q73 = 3000 * 1.004 ** 36, pv = 10000 / 1.05 ** 5;
// 7.4
const gw = 16.75 * 28, gm = (gw * 52) / 12, nm = gm * 0.82;
// 7.5
const card = 1500 * (1 + 0.1999 / 12) ** 24, lap = 1500 * 0.8 ** 2;
const inv = (t) => 4000 * 1.045 ** t;
const q75b = 10000 * (1 + 0.041 / 4) ** 20, q75c = 3200 * 0.88 ** 4;

const H = {
  "7.1": [[
    ["Stacked discounts", S`A \(\$240\) jacket is \(20\%\) off at Store X, with an extra \(15\%\) off the sale price at the till. Store Y has it at \(35\%\) off. Which is cheaper after \(13\%\) HST, and by how much? Is “\(20\%\) then \(15\%\)” the same as \(35\%\) off?`,
      [define([["P", "240", "regular price"], ["d_1", S`20\%=0.20`], ["d_2", S`15\%=0.15`], ["d", S`35\%=0.35`, "Store Y"]]),
        work("Store X sale price:", [["S_X", "P(1-d_1)(1-d_2)"], ["S_X", "240(1-0.20)(1-0.15)"], ["S_X", "240(0.80)(0.85)"], ["S_X", m2(X1)]]),
        work("Store Y sale price:", [["S_Y", "P(1-d)"], ["S_Y", "240(1-0.35)"], ["S_Y", "240(0.65)"], ["S_Y", m2(Y1)]]),
        work("With HST:", [["T_X", "1.13S_X"], ["T_X", S`1.13(${m2(X1)})`], ["T_X", S`\approx`, m2(X1 * 1.13)], [S`T_Y`, S`1.13(${m2(Y1)})\approx${m2(Y1 * 1.13)}`]]),
        say("Answer:", S`Store Y is cheaper by \(\$${m2(X1 * 1.13 - Y1 * 1.13)}\). Two discounts multiply: \(0.80\times0.85=0.68\), only \(32\%\) off in total.`)],
      S`Store Y, by \(\$${m2(X1 * 1.13 - Y1 * 1.13)}\); stacked = \(32\%\) off`],
    ["Three data plans", S`Plan A: \(\$25\) plus \(\$6\) per GB. Plan B: \(\$45\) plus \(\$3\) per GB. Plan C: \(\$70\) plus \(\$1\) per GB. Which plan is cheapest for each amount of data \(g\)?`,
      [define([["A", "25+6g"], ["B", "45+3g"], ["C", "70+g", "monthly cost in dollars, g in GB"]]),
        work("A = B:", [["25+6g", "45+3g"], ["3g", "20"], ["g", S`\approx`, "6.67"]]),
        work("B = C:", [["45+3g", "70+g"], ["2g", "25"], ["g", "12.5"]]),
        say("Answer:", S`Read the lowest line: A below \(6.67\) GB, B from \(6.67\) to \(12.5\) GB, C above \(12.5\) GB. Check \(g=10\): A \(\$85\), B \(\$75\), C \(\$80\) — B ✓.`)],
      S`A below \(6.67\) GB, B to \(12.5\) GB, then C`,
      plane({ view: { xmin: 0, xmax: 16, ymin: 0, ymax: 110 }, lines: [{ m: 6, b: 25, color: "blue", label: "A", lx: 13 }, { m: 3, b: 45, color: "red", label: "B", lx: 15 }, { m: 1, b: 70, color: "green", label: "C", lx: 15 }], points: [{ x: 20 / 3, y: 65, label: "(6.67, 65)" }, { x: 12.5, y: 82.5, label: "(12.5, 82.5)" }], step: { x: 1, y: 10 }, xlabel: "g (GB)", ylabel: "cost ($)" })],
  ], [
    q("unit price", S`Which is the better buy: \(1.89\) L of juice for \(\$5.49\), or \(2.84\) L for \(\$7.99\)?`, choice(["the 2.84 L size", "the 1.89 L size", "they cost the same per litre"], 0),
      "Compare the price per litre.", [S`\(5.49\div1.89\approx\$2.90\) per L.`, S`\(7.99\div2.84\approx\$2.81\) per L.`], "the 2.84 L size"),
    q("before tax", S`A receipt shows a total of \(\$80.43\), including \(13\%\) HST. What was the price before tax?`, num(Number(m2(tag)), 0.01),
      "Total = 1.13 × price.", [S`\(P=\dfrac{80.43}{1.13}\approx${m2(tag)}\).`], S`\(${m2(tag)}\)`),
    q("membership", S`A gym charges \(\$60\) per month or \(\$650\) for a year paid up front. How much does the yearly option save?`, num(70),
      "12 monthly payments.", [S`\(12(60)=720\).`, S`\(720-650=70\).`], S`\(70\)`),
  ]],

  "7.2": [[
    ["When is the car worth half?", S`A \(\$27\,000\) car loses \(15\%\) of its value each year. In which year does its value first fall below half the purchase price?`,
      [define([["P", "27000", "purchase price"], ["r", S`15\%=0.15`, "depreciation rate"], ["t", "4", "first try"]]),
        work("Depreciation formula:", [["V", "P(1-r)^t"], ["V", "27000(1-0.15)^4"], ["V", "27000(0.85)^4"], ["V", S`\approx`, S`27000(${r(0.85 ** 4)})`], ["V", S`\approx`, m2(car(4))]]),
        work("Try \\(t=5\\):", [["V", "27000(0.85)^5"], ["V", S`\approx`, m2(car(5))]]),
        say("Answer:", S`Half is \(\$13\,500\). After \(4\) years it is still above (\(\$${m2(car(4))}\)); after \(5\) years it is below (\(\$${m2(car(5))}\)). So during year \(5\).`)],
      S`during year \(5\)`,
      plane({ view: { xmin: 0, xmax: 8, ymin: 0, ymax: 30000 }, curves: [{ f: car, a: 0, b: 8, color: "blue", label: "V = 27000(0.85)ᵗ" }], lines: [{ m: 0, b: 13500, color: "red", dash: true, label: "half", lx: 7.2 }], points: [{ x: 4, y: car(4), label: "(4, 14 094)" }, { x: 5, y: car(5), label: "(5, 11 980)", color: "red" }], step: { x: 1, y: 3000 }, xlabel: "t (years)", ylabel: "V ($)" })],
    ["Working backwards", S`After one year of \(15\%\) depreciation, a bike is worth \(\$816\). What did it cost new? Why is the answer not \(816+15\%\) of \(816\)?`,
      [define([["V", "816", "value after 1 year"], ["r", S`15\%=0.15`], ["t", "1"]]),
        work("Depreciation formula, solved for P:", [["V", "P(1-r)^t"], ["816", "P(1-0.15)^1"], ["816", "0.85P"], ["P", S`\dfrac{816}{0.85}`], ["P", "960"]]),
        say("Check:", S`\(960-0.15(960)=960-144=816\) ✓.`),
        say("Why not add 15%?", S`The \(15\%\) was taken from \(\$960\), not from \(\$816\): \(816(1.15)=938.40\ne960\).`)],
      S`\(\$960\)`],
  ], [
    q("appreciation", S`A \(\$450\,000\) house appreciates \(3.5\%\) per year. What is it worth after \(4\) years? Round to the nearest cent.`, num(Number(m2(house)), 0.01),
      "V = P(1 + r)ᵗ.", [S`\(V=450\,000(1.035)^4\approx${m2(house)}\).`], S`\(${m2(house)}\)`),
    q("find the rate", S`An item's value grew from \(\$2500\) to \(\$3025\) in \(2\) years at a constant yearly rate. What was the rate, in percent?`, num(10),
      "(1 + r)² = 3025 ÷ 2500.", [S`\((1+r)^2=1.21\).`, S`\(1+r=1.1\Rightarrow r=10\%\).`], S`\(10\)`),
    q("up then down", S`A price goes up \(25\%\), then the new price goes down \(20\%\). What is the overall percent change?`, num(0),
      "Multiply the factors.", [S`\(1.25\times0.80=1.00\).`, S`No overall change: \(0\%\).`], S`\(0\)`),
  ]],

  "7.3": [[
    ["Simple vs compound", S`\(\$5000\) is invested for \(10\) years at \(6\%\) per year. Compare simple interest with interest compounded monthly.`,
      [define([["P", "5000"], ["r", S`6\%=0.06`], ["n", "12", "monthly"], ["t", "10", "years"]]),
        work("Simple interest:", [["A", "P(1+rt)"], ["A", "5000(1+(0.06)(10))"], ["A", "5000(1.6)"], ["A", m2(simple3)]]),
        work("Compound interest:", [["A", S`P\left(1+\frac{r}{n}\right)^{nt}`], ["A", S`5000\left(1+\frac{0.06}{12}\right)^{(12)(10)}`], ["A", S`5000(1.005)^{120}`], ["A", S`\approx`, S`5000(${r(1.005 ** 120)})`], ["A", S`\approx`, m2(comp3)]]),
        say("Answer:", S`Compounding earns \(\$${m2(comp3 - simple3)}\) more, because interest is earned on earlier interest.`)],
      S`\(\$${m2(simple3)}\) vs \(\$${m2(comp3)}\)`,
      plane({ view: { xmin: 0, xmax: 10, ymin: 4000, ymax: 10000 }, lines: [{ m: 300, b: 5000, color: "red", label: "simple", lx: 8.5 }], curves: [{ f: (t) => 5000 * 1.005 ** (12 * t), a: 0, b: 10, color: "blue", label: "compound" }], points: [{ x: 10, y: simple3, label: "8000" }, { x: 10, y: comp3, label: m2(comp3), color: "blue" }], step: { x: 1, y: 1000 }, xlabel: "t (years)", ylabel: "A ($)" })],
    ["How long to double?", S`Money is invested at \(8\%\) compounded yearly. After how many whole years has it doubled? Compare with the “rule of \(72\)”.`,
      [define([["P", "1", "any amount; use 1 dollar"], ["r", S`8\%=0.08`], ["t", "9", "first try"]]),
        work("Compound interest:", [["A", "P(1+r)^t"], ["A", "1(1.08)^9"], ["A", S`\approx`, r(1.08 ** 9, 4)]]),
        work("Try \\(t=10\\):", [["A", "1(1.08)^{10}"], ["A", S`\approx`, r(1.08 ** 10, 4)]]),
        say("Answer:", S`Just short of double after \(9\) years, more than double after \(10\). Rule of \(72\): \(72\div8=9\) years — a good estimate.`)],
      S`\(10\) whole years (just under \(2\times\) at \(9\))`],
  ], [
    q("simple interest", S`Find the simple interest on \(\$2200\) at \(4.5\%\) per year for \(2\) years.`, num(198),
      "I = Prt.", [S`\(I=2200(0.045)(2)=198\).`], S`\(198\)`),
    q("compound", S`\(\$3000\) is invested at \(4.8\%\) per year compounded monthly for \(3\) years. Find the amount, to the nearest cent.`, num(Number(m2(q73)), 0.01),
      "r ÷ n = 0.004 and nt = 36.", [S`\(A=3000(1.004)^{36}\approx${m2(q73)}\).`], S`\(${m2(q73)}\)`),
    q("present value", S`How much must be invested now at \(5\%\) compounded yearly to have \(\$10\,000\) in \(5\) years? Round to the nearest cent.`, num(Number(m2(pv)), 0.01),
      "Solve A = P(1.05)⁵ for P.", [S`\(P=\dfrac{10\,000}{1.05^5}\approx${m2(pv)}\).`], S`\(${m2(pv)}\)`),
  ]],

  "7.4": [[
    ["From pay to a 50/30/20 budget", S`Maya earns \(\$16.75\) per hour for \(28\) hours a week. Deductions take \(18\%\) of her gross pay. Find her monthly net pay (\(52\) weeks \(=12\) months) and split it with the 50/30/20 rule (needs/wants/savings).`,
      [define([["w", "16.75", "hourly wage"], ["h", "28", "hours per week"], ["d", S`18\%=0.18`, "deductions"]]),
        work("Gross pay:", [["G_{\\text{week}}", "wh"], ["G_{\\text{week}}", "16.75(28)"], ["G_{\\text{week}}", m2(gw)], ["G_{\\text{month}}", S`\dfrac{469(52)}{12}\approx${m2(gm)}`]]),
        work("Net pay:", [["N", "G(1-d)"], ["N", S`${m2(gm)}(1-0.18)`], ["N", S`${m2(gm)}(0.82)`], ["N", S`\approx`, m2(nm)]]),
        say("Budget:", S`Needs \(0.50N\approx\$${m2(nm * 0.5)}\), wants \(0.30N\approx\$${m2(nm * 0.3)}\), savings \(0.20N\approx\$${m2(nm * 0.2)}\).`)],
      S`net \(\approx\$${m2(nm)}\)/month: \(\$${m2(nm * 0.5)}\) / \(\$${m2(nm * 0.3)}\) / \(\$${m2(nm * 0.2)}\)`],
    ["A savings goal", S`Leo wants a \(\$1800\) laptop in \(8\) months. He saves \(\$190\) a month now. How much short will he be, and how much more must he save each month?`,
      [define([["G", "1800", "goal"], ["m", "8", "months"], ["s", "190", "current monthly savings"]]),
        work("Saved at the current rate:", [["T", "sm"], ["T", "190(8)"], ["T", "1520"]]),
        work("Needed per month:", [["s_{\\text{need}}", S`\dfrac{G}{m}`], ["s_{\\text{need}}", S`\dfrac{1800}{8}`], ["s_{\\text{need}}", "225"]]),
        say("Answer:", S`He is \(\$280\) short; he must save \(225-190=\$35\) more per month (e.g. from the “wants” part of his budget).`)],
      S`\(\$280\) short; \(\$35\) more per month`,
      plane({ view: { xmin: 0, xmax: 9, ymin: 0, ymax: 2000 }, lines: [{ m: 190, b: 0, color: "red", label: "$190/month", lx: 7.6 }, { m: 225, b: 0, color: "blue", label: "$225/month", lx: 6.2 }, { m: 0, b: 1800, color: "green", dash: true, label: "goal", lx: 0.6 }], points: [{ x: 8, y: 1520, label: "(8, 1520)", color: "red" }, { x: 8, y: 1800, label: "(8, 1800)", color: "blue" }], step: { x: 1, y: 200 }, xlabel: "months", ylabel: "saved ($)" })],
  ], [
    q("monthly", S`A paycheque of \(\$1040\) arrives every two weeks (\(26\) a year). What is the average monthly pay? Round to the nearest cent.`, num(2253.33, 0.01),
      "Yearly ÷ 12.", [S`\(1040(26)=27\,040\).`, S`\(27\,040\div12\approx2253.33\).`], S`\(2253.33\)`),
    q("percent of budget", S`Rent is \(\$700\) of a \(\$2400\) monthly budget. What percent is that, to the nearest hundredth?`, num(29.17, 0.01),
      "Part ÷ whole × 100.", [S`\(\tfrac{700}{2400}\times100\approx29.17\).`], S`\(29.17\)`),
    q("savings", S`Using the 50/30/20 rule, how much of an \(\$800\) monthly net income goes to savings?`, num(160),
      "20% of 800.", [S`\(0.20(800)=160\).`], S`\(160\)`),
  ]],

  "7.5": [[
    ["The true cost of borrowing", S`A \(\$1500\) laptop is bought on a credit card charging \(19.99\%\) per year compounded monthly, and nothing is paid for \(2\) years. Meanwhile the laptop loses \(20\%\) of its value each year. Compare what is owed with what the laptop is worth.`,
      [define([["P", "1500"], ["r", S`19.99\%=0.1999`], ["n", "12", "monthly"], ["t", "2", "years"], ["d", S`20\%=0.20`, "depreciation"]]),
        work("Amount owed:", [["A", S`P\left(1+\frac{r}{n}\right)^{nt}`], ["A", S`1500\left(1+\frac{0.1999}{12}\right)^{(12)(2)}`], ["A", S`\approx`, S`1500(${r(1 + 0.1999 / 12)})^{24}`], ["A", S`\approx`, m2(card)]]),
        work("Laptop's value:", [["V", "P(1-d)^t"], ["V", "1500(0.80)^2"], ["V", m2(lap)]]),
        say("Answer:", S`The debt is \(\$${m2(card)}\) for a laptop worth \(\$${m2(lap)}\) — about \(\$${m2(card - lap)}\) more than it is worth.`)],
      S`owe \(\$${m2(card)}\); worth \(\$${m2(lap)}\)`,
      plane({ view: { xmin: 0, xmax: 2.2, ymin: 0, ymax: 2400 }, curves: [{ f: (t) => 1500 * (1 + 0.1999 / 12) ** (12 * t), a: 0, b: 2.1, color: "red", label: "owed" }, { f: (t) => 1500 * 0.8 ** t, a: 0, b: 2.1, color: "blue", label: "worth" }], points: [{ x: 2, y: card, label: m2(card), color: "red" }, { x: 2, y: lap, label: m2(lap), color: "blue" }], step: { x: 0.5, y: 400 }, xlabel: "t (years)", ylabel: "$" })],
    ["Reaching a target", S`\(\$4000\) is invested at \(4.5\%\) compounded yearly. After how many whole years is it worth at least \(\$6000\)?`,
      [define([["P", "4000"], ["r", S`4.5\%=0.045`], ["t", "9", "first try"]]),
        work("Compound interest:", [["A", "P(1+r)^t"], ["A", "4000(1.045)^9"], ["A", S`\approx`, m2(inv(9))]]),
        work("Try \\(t=10\\):", [["A", "4000(1.045)^{10}"], ["A", S`\approx`, m2(inv(10))]]),
        say("Answer:", S`Still short after \(9\) years, over \(\$6000\) after \(10\): \(10\) years.`)],
      S`\(10\) years`],
  ], [
    q("simple interest", S`Find the simple interest on \(\$900\) at \(3.2\%\) per year for \(2.4\) years.`, num(69.12, 0.01),
      "I = Prt.", [S`\(I=900(0.032)(2.4)=69.12\).`], S`\(69.12\)`),
    q("quarterly", S`\(\$10\,000\) is invested at \(4.1\%\) per year compounded quarterly for \(5\) years. Find the amount, to the nearest cent.`, num(Number(m2(q75b)), 0.01),
      "n = 4, nt = 20.", [S`\(A=10\,000\left(1+\tfrac{0.041}{4}\right)^{20}\approx${m2(q75b)}\).`], S`\(${m2(q75b)}\)`),
    q("depreciation", S`A \(\$3200\) scooter loses \(12\%\) of its value each year. What is it worth after \(4\) years? Round to the nearest cent.`, num(Number(m2(q75c)), 0.01),
      "V = P(1 − r)ᵗ.", [S`\(V=3200(0.88)^4\approx${m2(q75c)}\).`], S`\(${m2(q75c)}\)`),
  ]],
};

export const hardFor = (code) => hard(...H[code]);
