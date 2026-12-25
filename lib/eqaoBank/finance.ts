// EQAO bank — F. Financial Literacy (appreciation/depreciation, interest, down payments, budgets, informed decisions).
import { Built, Rng, Template, drag, dropdown, mc, money, ms, num, pick, rd, ri, steps } from "./core";
import { K, P, plane, table } from "./figs";

const T = (id: string, difficulty: Template["difficulty"], build: (r: Rng) => Built): Template => ({ id, strand: "financial_literacy", difficulty, build });

export const FINANCE: Template[] = [
  // ── easier ─────────────────────────────────────────────────
  T("fb_habits", "easy", (r) => {
    const good = ["making a monthly budget and following it", "paying the full credit card balance every month", "comparing prices before making a large purchase", "putting part of each paycheque into savings"], bad = ["paying only the minimum amount on a credit card", "borrowing from a high-interest lender for a vacation", "buying on impulse because an item is on sale", "ignoring bills until a late fee is charged"];
    const i = ri(r, 0, 3), j = ri(r, 0, 3);
    return ms(r, "Select the TWO options that could best help a person improve their financial position.", [good[i], good[(i + 1) % 4]], [bad[j], bad[(j + 1) % 4]], null, steps("Saving, budgeting and avoiding interest improve a person's financial position.", "The other two options lead to interest, fees or unnecessary spending."));
  }),
  T("fb_app_dep", "easy", (r) => drag(r, "Drag the word that best describes the change in value.", [[pick(r, ["A new car bought for ¤32 000 is worth ¤24 000 two years later.", "A laptop bought for ¤1200 is worth ¤500 three years later."]), "depreciation"], [pick(r, ["A house bought for ¤450 000 is worth ¤520 000 five years later.", "A painting bought for ¤800 is worth ¤1500 ten years later."]), "appreciation"]], ["interest"], null, steps("Appreciation means the value of an item increases over time.", "Depreciation means the value of an item decreases over time."))),

  // ── medium ─────────────────────────────────────────────────
  T("fb_dep_graph", "medium", (r) => {
    const v0 = pick(r, [20, 24, 30, 36]), k = pick(r, [0.75, 0.8, 0.85]), pts = Array.from({ length: 33 }, (_, i): P => [i / 4, v0 * k ** (i / 4)]);
    return mc(r, "The graph shows the value of a car after it is bought. Which statement is true?", "The car loses more value in the first year than in the fifth year.", ["The car loses the same amount of value every year.", "The car is appreciating.", "The car will have no value after 8 years."], plane({ x: [0, 8, 1], y: [0, 40, 5], lines: [{ pts }], xlab: "Time (years)", ylab: "Value (thousands of $)" }),
      steps("The value decreases, so this is depreciation.", "The curve is steepest at the start, so the greatest loss is in the first year.", `First year: from ${v0} to about ${rd(v0 * k, 1)} thousand dollars; fifth year: from about ${rd(v0 * k ** 4, 1)} to ${rd(v0 * k ** 5, 1)} thousand dollars`));
  }),
  T("fb_compound2", "medium", (r) => {
    const p = pick(r, [500, 800, 1000, 2000]), i = pick(r, [4, 5, 6, 10]), v = rd(p * (1 + i / 100) ** 2);
    return num(`${money(p)} is invested at ${i}% per year, compounded annually. What is the value of the investment, in dollars, after 2 years?`, v, 0.011, null, steps(`After 1 year: $${p} \\times ${1 + i / 100} = ${rd(p * (1 + i / 100))}$`, `After 2 years: $${rd(p * (1 + i / 100))} \\times ${1 + i / 100} = ${v}$`, `The value is ${money(v)}.`));
  }),
  T("fb_budget_fix", "medium", (r) => {
    const inc = pick(r, [2400, 2600, 2800]), rent = 1200, food = 450, car = 350, fun = pick(r, [250, 300]), save = inc - rent - food - car - fun, up = pick(r, [60, 80, 100]);
    return mc(r, `The table shows a monthly budget. The rent increases by ${money(up)} per month. Which change keeps the budget balanced AND keeps the amount saved the same?`, `Reduce entertainment to ${money(fun - up)}.`, [`Reduce entertainment to ${money(up)}.`, `Increase food to ${money(food + up)}.`, `Reduce savings to ${money(save - up)}.`], table(["Category", "Amount ($)"], [["Income", inc], ["Rent", rent], ["Food", food], ["Transportation", car], ["Entertainment", fun], ["Savings", save]]),
      steps(`The extra ${money(up)} for rent must be taken from another expense, not from savings.`, `Entertainment: $${fun} - ${up} = ${fun - up}$`, `Check: $${rent + up} + ${food} + ${car} + ${fun - up} + ${save} = ${inc}$`));
  }),
  T("fb_currency", "medium", (r) => {
    const rate = pick(r, [0.72, 0.74, 0.75]), us = pick(r, [45, 60, 90, 120]), cad = rd(us / rate), fee = pick(r, [2, 3]), t = rd(cad * (1 + fee / 100));
    return num(`A game costs ${us} U.S. dollars. One Canadian dollar is worth ${rate} U.S. dollars. A credit card company adds a ${fee}% fee to the cost in Canadian dollars. What is the total cost, in Canadian dollars? Round to the nearest cent.`, t, 0.02, null, steps(`Canadian cost: $${us} \\div ${rate} \\approx ${cad}$`, `With the fee: $${cad} \\times ${1 + fee / 100} \\approx ${t}$`));
  }),

  // ── hard ───────────────────────────────────────────────────
  T("fb_finance_two", "hard", (r) => {
    const p = pick(r, [500, 600, 800, 1200]), d = pick(r, [10, 20]), n1 = 24, n2 = 36, dp = (p * d) / 100, a = rd((p - dp) / n1 + ri(r, 100, 300) / 100), b = rd(p / n2 + ri(r, 100, 320) / 100), A = rd(dp + a * n1), B0 = rd(b * n2), b2 = Math.abs(A - B0) < 1 ? rd(b + 0.5) : b, B = rd(b2 * n2), diff = rd(Math.abs(A - B)), gap = rd(Math.abs(a - b2)), lo = A < B ? "A" : "B", hi = A < B ? "B" : "A", s = (x: string, y: string, v: number) => `Option ${x} costs ${money(v)} less than Option ${y}.`;
    return mc(r, `Joelle wants to buy a ${pick(r, ["laptop", "bicycle", "phone", "guitar"])} for ${money(p)}. She compares two financing options.\nOption A: ${d}% down payment and a monthly payment of ${money(a)} for 2 years\nOption B: no down payment and a monthly payment of ${money(b2)} for 3 years\nWhich statement is correct?`, s(lo, hi, diff), [s(hi, lo, diff), s("B", "A", gap), s("A", "B", gap), s(lo, hi, rd(diff + dp))], null, steps(`Option A: down payment $= ${d / 100} \\times ${p} = ${dp}$`, `Total A $= ${dp} + ${a} \\times 24 = ${A}$`, `Total B $= ${b2} \\times 36 = ${B}$`, `Difference $= ${diff}$, so Option ${lo} costs ${money(diff)} less.`));
  }),
  T("fb_simple_compound", "hard", (r) => {
    const p = pick(r, [1000, 2000, 5000]), i = pick(r, [4, 5, 6]), n = pick(r, [3, 4, 5]), S = p * (1 + (i / 100) * n), C = rd(p * (1 + i / 100) ** n), d = rd(C - S);
    return num(`${money(p)} is invested for ${n} years. Account X pays ${i}% simple interest per year. Account Y pays ${i}% interest per year, compounded annually. How much MORE does Account Y earn than Account X, in dollars? Round to the nearest cent.`, d, 0.02, null, steps(`Simple interest: $A = ${p}(1 + ${i / 100} \\times ${n}) = ${rd(S)}$`, `Compound interest: $A = ${p}(${1 + i / 100})^{${n}} \\approx ${C}$`, `$${C} - ${rd(S)} = ${d}$, so ${money(d)} more`));
  }),
  T("fb_dep_value", "hard", (r) => {
    const v = pick(r, [24000, 30000, 36000, 40000]), d1 = pick(r, [20, 25]), d2 = pick(r, [10, 15]), n = ri(r, 3, 4), x = rd(v * (1 - d1 / 100) * (1 - d2 / 100) ** (n - 1), 0);
    return num(`A car is bought for ${money(v)}. It loses ${d1}% of its value in the first year and ${d2}% of its remaining value in each year after that. What is the car worth after ${n} years, to the nearest dollar?`, x, 1, null, steps(`After year 1: $${v} \\times ${rd(1 - d1 / 100)} = ${rd(v * (1 - d1 / 100))}$`, `Then multiply by $${rd(1 - d2 / 100)}$ for each of the other ${n - 1} years:`, `$${rd(v * (1 - d1 / 100))} \\times ${rd(1 - d2 / 100)}^{${n - 1}} \\approx ${x}$`));
  }),
  T("fb_card", "hard", (r) => {
    const b = pick(r, [800, 1000, 1200, 1500]), m = pick(r, [1.5, 1.6, 2]), pay = pick(r, [100, 150, 200]), b1 = rd(b * (1 + m / 100) - pay), b2 = rd(b1 * (1 + m / 100) - pay);
    return num(`A credit card has a balance of ${money(b)}. Each month, interest of ${m}% is added to the balance, and then a payment of ${money(pay)} is made. No new purchases are made. What is the balance, in dollars, after 2 months? Round to the nearest cent.`, b2, 0.02, table(["Month", "Balance at start ($)", "Interest ($)", "Payment ($)", "Balance at end ($)"], [[1, b, rd((b * m) / 100), pay, "?"], [2, "?", "?", pay, "?"]]), steps(`Month 1: $${b} \\times ${rd(1 + m / 100, 3)} - ${pay} = ${b1}$`, `Month 2: $${b1} \\times ${rd(1 + m / 100, 3)} - ${pay} \\approx ${b2}$`, `The balance is ${money(b2)}.`));
  }),
  T("fb_down_payment", "medium", (r) => {
    const p = pick(r, [10000, 12000, 15000, 20000]), i = pick(r, [5, 6, 8]), n = pick(r, [3, 4, 5]), d1 = 10, d2 = pick(r, [20, 25, 30]), I = (d: number) => (p * (1 - d / 100) * i * n) / 100, s = rd(I(d1) - I(d2));
    return num(`A used car costs ${money(p)}. The amount left after the down payment is borrowed at ${i}% simple interest per year for ${n} years. How much less INTEREST is paid with a ${d2}% down payment than with a ${d1}% down payment, in dollars?`, s, 0.01, null, steps(`${d1}% down: borrow $${rd(1 - d1 / 100)} \\times ${p} = ${p * (1 - d1 / 100)}$; interest $I = Prt = ${p * (1 - d1 / 100)} \\times ${i / 100} \\times ${n} = ${rd(I(d1))}$`, `${d2}% down: borrow $${rd(1 - d2 / 100)} \\times ${p} = ${p * (1 - d2 / 100)}$; interest $= ${rd(I(d2))}$`, `Savings: $${rd(I(d1))} - ${rd(I(d2))} = ${s}$, so ${money(s)}`));
  }),
  T("fb_jobs", "hard", (r) => {
    const w = pick(r, [17, 18, 19]), h = pick(r, [30, 35]), c = pick(r, [5, 8, 10]), b = pick(r, [300, 350, 400]), s = ((w * h - b) * 100) / c, S = Math.round(s);
    const A = w * h;
    return num(`Job A pays ${money(w)} per hour for ${h} hours each week. Job B pays ${money(b)} per week plus ${c}% commission on sales. What amount of weekly sales, in dollars, makes the pay for the two jobs equal?`, S, 0.5, null, steps(`Job A: $${w} \\times ${h} = ${A}$ per week`, `Job B: $${b} + ${c / 100}s$, where $s$ is the weekly sales`, `$${b} + ${c / 100}s = ${A}$`, `$s = \\dfrac{${A - b}}{${c / 100}} = ${S}$, so ${money(S)}`));
  }),
  T("fb_invest_graph", "hard", (r) => {
    const n = pick(r, [4, 5, 6]), a0 = pick(r, [1000, 1200]), mA = 50, mB = mA + pick(r, [50, 100]), b0 = a0 - (mB - mA) * n; // equal after n years
    return dropdown(r, "The graph shows the value of two savings plans. Both lines continue in the same way.", "The plans have the same value after {0} years. After 10 years, the difference between their values is {1}.", [[n, n + 1, n - 1, n + 2], [money((mB - mA) * (10 - n)), money(mB * 10), money((mB - mA) * 10), money(a0 - b0 + 25)]],
      plane({ x: [0, 8, 1], y: [0, 2000, 200], lines: [{ pts: [[0, a0], [8, a0 + 8 * mA]], label: "Plan A" }, { pts: [[0, b0], [8, b0 + 8 * mB]], label: "Plan B", color: K.b }], xlab: "Time (years)", ylab: "Value ($)", h: 260 }),
      steps(`The lines cross at ${n} years.`, `Plan A grows by ${money(mA)} per year and Plan B grows by ${money(mB)} per year.`, `After they are equal, the difference grows by ${money(mB - mA)} each year.`, `From year ${n} to year 10: $${10 - n} \\times ${mB - mA} = ${(mB - mA) * (10 - n)}$`));
  }),
  T("fb_budget_goal", "hard", (r) => {
    const inc = pick(r, [640, 720, 800]), pct = pick(r, [15, 20, 25]), bus = 120, food = pick(r, [140, 160]), phone = pick(r, [45, 55, 65]), goal = pick(r, [900, 1200, 1500]), s = (inc * pct) / 100, left = inc - s - bus - food - phone, months = Math.ceil(goal / s);
    return dropdown(r, `Dani earns ${money(inc)} per month and saves ${pct}% of it. The table shows Dani's other fixed costs. Dani is saving for a trip that costs ${money(goal)}.`, "After saving and paying the fixed costs, Dani has {0} left each month. It will take {1} months to save enough for the trip.", [[money(left), money(inc - bus - food - phone), money(left + phone), money(left + s / 2)], [months, months - 1, Math.ceil(goal / (inc - bus - food - phone)), months + 2]], table(["Expense", "Cost per month ($)"], [["Bus pass", bus], ["Food", food], ["Phone", phone]]),
      steps(`Savings: $${pct / 100} \\times ${inc} = ${s}$ per month`, `Left: $${inc} - ${s} - ${bus} - ${food} - ${phone} = ${left}$`, `Trip: $${goal} \\div ${s} \\approx ${rd(goal / s)}$, so ${months} months`));
  }),
  T("fb_lease_buy", "hard", (r) => {
    const buy = pick(r, [1440, 1680, 1920]), fee = pick(r, [60, 80]), rent = pick(r, [55, 65, 75]), kp = pick(r, [10, 15]), N = Math.floor((buy - fee) / (rent - kp)) + 1;
    return num(`A drum kit can be bought for ${money(buy)} plus ${money(kp)} per month for insurance. It can also be rented for a ${money(fee)} fee plus ${money(rent)} per month, with insurance included. What is the least whole number of months for which buying costs less than renting?`, N, 0, null, steps(`Buying: $C = ${buy} + ${kp}m$;  renting: $C = ${fee} + ${rent}m$`, `Equal costs: $${buy} + ${kp}m = ${fee} + ${rent}m$`, `$${buy - fee} = ${rent - kp}m$, so $m ${(buy - fee) % (rent - kp) === 0 ? "=" : "\\approx"} ${rd((buy - fee) / (rent - kp))}$`, `Buying costs less from month ${N} on.`));
  }),
  T("fb_rate_time", "medium", (r) => {
    const p = pick(r, [3000, 4000, 5000]), a = pick(r, [[9, 2], [8, 2], [10, 2]]), b = pick(r, [[5, 4], [6, 4], [5, 5]]), Ia = (p * a[0] * a[1]) / 100, Ib = (p * b[0] * b[1]) / 100, d = Math.abs(Ia - Ib), X = Ia < Ib ? "A" : "B", Z = Ia < Ib ? "B" : "A", s = (x: string, y: string, v: number) => `Loan ${x} costs ${money(v)} less than Loan ${y}.`;
    return mc(r, `A person needs to borrow ${money(p)} and will pay simple interest.\nLoan A: ${a[0]}% per year for ${a[1]} years\nLoan B: ${b[0]}% per year for ${b[1]} years\nWhich statement is correct?`, d === 0 ? "The two loans cost the same." : s(X, Z, d), [d === 0 ? s("A", "B", p / 50) : s(Z, X, d), s("B", "A", (p * (a[0] - b[0])) / 100), d === 0 ? s("B", "A", p / 25) : "The two loans cost the same.", s(X, Z, d + p / 20)], null, steps(`Loan A: $I = Prt = ${p} \\times ${a[0] / 100} \\times ${a[1]} = ${Ia}$`, `Loan B: $I = ${p} \\times ${b[0] / 100} \\times ${b[1]} = ${Ib}$`, "A lower interest rate does not always mean a lower cost: the length of the loan matters too."));
  }),
  T("fb_compound_compare", "hard", (r) => {
    const p = pick(r, [1000, 2000]), i = pick(r, [6, 8, 12]), n = pick(r, [2, 3]), an = rd(p * (1 + i / 100) ** n), mo = rd(p * (1 + i / 1200) ** (12 * n)), d = rd(mo - an);
    return mc(r, `${money(p)} is invested at ${i}% per year for ${n} years. Which statement correctly compares compounding the interest monthly with compounding it annually?`, `Monthly compounding gives about ${money(d)} more.`, ["Both give the same amount, because the interest rate is the same.", `Annual compounding gives about ${money(d)} more.`, "Monthly compounding gives 12 times as much interest."], null, steps(`Annually: $${p}(${1 + i / 100})^{${n}} \\approx ${an}$`, `Monthly: the rate per month is $${i}\\% \\div 12 = ${rd(i / 12, 4)}\\%$, for ${12 * n} months`, `$${p}(${rd(1 + i / 1200, 6)})^{${12 * n}} \\approx ${mo}$`, `$${mo} - ${an} = ${d}$`));
  }),
  T("fb_house", "hard", (r) => {
    const v = pick(r, [300000, 400000, 500000]), u = pick(r, [10, 20]), d = pick(r, [5, 10]), x = v * (1 + u / 100) * (1 - d / 100), fee = pick(r, [4, 5]), net = rd(x * (1 - fee / 100) - v, 0);
    return num(`A house is bought for ${money(v)}. Its value appreciates by ${u}% over several years and then depreciates by ${d}% in one year. The owner sells it at that value and pays a ${fee}% selling fee. What is the owner's ${net < 0 ? "LOSS" : "PROFIT"}, in dollars?`, Math.abs(net), 1, null, steps(`After appreciation: $${v} \\times ${1 + u / 100} = ${rd(v * (1 + u / 100), 0)}$`, `After depreciation: $${rd(v * (1 + u / 100), 0)} \\times ${rd(1 - d / 100)} = ${rd(x, 0)}$`, `After the fee: $${rd(x, 0)} \\times ${rd(1 - fee / 100)} = ${rd(x * (1 - fee / 100), 0)}$`, `Compared with the purchase price: $${rd(x * (1 - fee / 100), 0)} - ${v} = ${net}$`));
  }),
];
