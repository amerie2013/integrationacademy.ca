// EQAO bank — C. Algebra (expressions and equations, coding, linear and non-linear relations, inequalities, transformations).
import { Built, Rng, Template, drag, dropdown, frac, lead, line, mc, money, ms, num, paren, pick, plus, rd, ri, shuffle, steps } from "./core";
import { El, K, P, draw, plane, table } from "./figs";

const T = (id: string, difficulty: Template["difficulty"], build: (r: Rng) => Built): Template => ({ id, strand: "algebra", difficulty, build });
const nz = (r: Rng, a: number, b: number) => { let v = 0; while (!v) v = ri(r, a, b); return v; };
const code = (...l: string[]) => "```" + l.join("\n") + "```";
const tex = (s: string) => `$${s}$`;
/** Equation of a line, ready to display. */
const Y = (m: number, b: number) => tex(line(m, b));
/** y = (p/q)x + b */
const Yf = (p: number, q: number, b: number) => (p % q === 0 ? Y(p / q, b) : tex(`y = ${frac(p, q)}x${plus(b)}`));
const seg = (m: number, b: number, x0: number, x1: number): P[] => [[x0, m * x0 + b], [x1, m * x1 + b]];
const grid6: { x: [number, number, number]; y: [number, number, number] } = { x: [-6, 6, 2], y: [-6, 6, 2] };
/** Figures 1–3 of a row-of-squares toothpick pattern that starts with n squares. */
const squares = (n: number) => {
  const el: El[] = []; let x = 14;
  for (let f = 1; f <= 3; f++) {
    const k = n + f - 1;
    for (let i = 0; i < k; i++) el.push({ poly: [[x + i * 24, 20], [x + i * 24 + 24, 20], [x + i * 24 + 24, 44], [x + i * 24, 44]], fill: "#fff" });
    el.push({ t: `Figure ${f}`, at: [x + Math.max(k * 12, 22), 66] }); x += Math.max(k * 24, 48) + 34;
  }
  return draw(x, 76, el, 420);
};

export const ALGEBRA: Template[] = [
  // ── easier ─────────────────────────────────────────────────
  T("ab_pay", "easy", (r) => {
    const a = pick(r, [12.5, 16.5, 18.5, 24.5]), b = pick(r, [10, 15, 20]), n = ri(r, 4, 12), v = a * n + b, who = pick(r, ["Mia", "Omar", "Priya", "Lucas"]), what = pick(r, ["birdhouses", "paintings", "bracelets"]);
    return mc(r, `${who} calculates the pay earned, $P$, in dollars, for making $n$ ${what} with this equation.\n$P = ${a}n + ${b}$\nWhat is the pay for making ${n} ${what}?`, money(v), [money(a * n), money(a + b), money(v + b), money(a * n - b)], null, steps(`Substitute $n = ${n}$: $P = ${a}(${n}) + ${b}$`, `$P = ${a * n} + ${b} = ${v}$`));
  }),
  T("ab_table_eq", "easy", (r) => {
    const m = nz(r, -4, 5), b = nz(r, -6, 9);
    return mc(r, "Which equation represents the relationship in the table?", Y(m, b), [Y(b, m), Y(m, -b), Y(m + 1, b), Y(-m, b)], table(["x", "y"], [0, 1, 2, 3].map((x) => [x, m * x + b])), steps(`When $x = 0$, $y = ${b}$, so the initial value is $${b}$.`, `Each time $x$ increases by 1, $y$ changes by $${m}$, so the rate of change is $${m}$.`, `The equation is ${Y(m, b)}.`));
  }),
  T("ab_expr_words", "easy", (r) => {
    const k = ri(r, 2, 6), c = ri(r, 7, 12);
    return mc(r, `Which expression represents "${c} less than ${k} times a number, $n$"?`, tex(`${k}n - ${c}`), [tex(`${c} - ${k}n`), tex(`${k}(n - ${c})`), tex(`${k}n + ${c}`)], null, steps(`"${k} times a number" is $${k}n$.`, `"${c} less than" that amount means subtract ${c} from it: $${k}n - ${c}$`));
  }),
  T("ab_inequality_word", "easy", (r) => {
    const n = pick(r, [18, 24, 40, 60]), [w, s] = pick(r, [["at least", "\\ge"], ["no more than", "\\le"], ["more than", ">"], ["fewer than", "<"]]);
    return mc(r, `A bus is carrying ${w} ${n} passengers. Let $p$ be the number of passengers. Which inequality represents this situation?`, tex(`p ${s} ${n}`), ["\\ge", "\\le", ">", "<"].filter((q) => q !== s).map((q) => tex(`p ${q} ${n}`)), null, steps(`"${w}" ${s.startsWith("\\") ? `includes ${n} itself` : `does not include ${n}`}.`, `The inequality is $p ${s} ${n}$.`));
  }),

  // ── medium ─────────────────────────────────────────────────
  T("ab_equiv_drag", "medium", (r) => {
    const a = ri(r, 2, 6), b = ri(r, 2, 5), c = ri(r, 3, 6), d = ri(r, 2, 4);
    return drag(r, "Drag the correct expression to complete each equation.", [[`$x(x - ${a}) =$`, tex(`x^{2} - ${a}x`)], [`$${c}x + ${b + 1} - ${c + d}x - ${b} =$`, tex(`-${d}x + 1`)], [`$${b}(x - ${a}) =$`, tex(`${b}x - ${a * b}`)]], [tex(`x^{2} - ${a}`), tex(`${d}x + 1`), tex(`${b}x - ${a}`)], null,
      steps(`Distribute: $x(x - ${a}) = x^{2} - ${a}x$`, `Collect like terms: $${c}x - ${c + d}x = -${d}x$ and $${b + 1} - ${b} = 1$`, `Distribute: $${b}(x - ${a}) = ${b}x - ${a * b}$`));
  }),
  T("ab_code_perim", "medium", (r) => {
    const w = ri(r, 9, 25), l = ri(r, 6, 30), out = 2 * (w + l);
    return dropdown(r, "This pseudocode calculates the perimeter of a rectangle.\n" + code('output "Enter the width in centimetres."', "store user input as width", 'output "Enter the length in centimetres."', "store user input as length", "perimeter = 2 * width + 2 * length", 'output perimeter, " cm"'), `If a user inputs ${w} as the width and {0} as the length, the output will be ${out} cm.`, [[l, 2 * l, out - w, l + w]], null,
      steps(`$2(${w}) + 2l = ${out}$`, `$2l = ${out} - ${2 * w} = ${2 * l}$`, `$l = ${l}$`));
  }),
  T("ab_code_if", "medium", (r) => {
    const lim = pick(r, [10, 12, 15]), p1 = pick(r, [8, 9, 12]), p2 = p1 - pick(r, [2, 3]), n = lim + ri(r, 1, 8);
    return num("A program calculates the cost of buying tickets.\n" + code(`if tickets <= ${lim}`, `    cost = ${p1} * tickets`, "else", `    cost = ${p2} * tickets + 5`, "output cost") + `What is the output when tickets = ${n}?`, p2 * n + 5, 0, null, steps(`$${n} \\le ${lim}$ is false, so the line after "else" runs.`, `cost $= ${p2} \\times ${n} + 5 = ${p2 * n + 5}$`));
  }),
  T("ab_nonlinear", "medium", (r) => {
    const k = ri(r, 1, 3), s = ri(r, 2, 5), pts = (f: (x: number) => number) => [0, 1, 2, 3].map((x) => `(${x}, ${f(x)})`).join(", ");
    return mc(r, "Three of these options describe a linear relationship. Which one is NON-linear?", pts((x) => k * 2 ** x), [tex(`y = ${s} - ${k + 1}x`), pts((x) => 20 - s * x), tex(`${s}x + y = ${k + 6}`)], null, steps("A linear relationship has a constant rate of change.", `In one list of points, $y$ goes ${k}, ${2 * k}, ${4 * k}, ${8 * k}: it doubles each time, so the first differences are not constant.`, "The other three each have a constant rate of change."));
  }),
  T("ab_transform", "medium", (r) => {
    const m = ri(r, 2, 7), k = pick(r, [2, 3]), d = ri(r, 2, 8), up = r() > 0.5, b = up ? d : -d;
    return mc(r, `A line is represented by the equation $y = ${m}x$. The slope is ${k === 2 ? "doubled" : "tripled"}, and the $y$-intercept ${up ? "increases" : "decreases"} by ${d}. What is the equation of the new line?`, Y(m * k, b), [Y(m * k, -b), Y(m + k, b), Y(m + k, -b), Y(m, b), Y(m, -b)], null, steps(`New slope: $${k} \\times ${m} = ${m * k}$`, `New $y$-intercept: $0 ${up ? "+" : "-"} ${d} = ${b}$`, Y(m * k, b)));
  }),
  T("ab_eqn_graph_neg", "medium", (r) => {
    const [p, q] = pick(r, [[1, 2], [3, 2], [2, 3], [1, 3], [-1, 2], [-3, 2], [-2, 3], [-1, 1], [-2, 1]]), b = nz(r, -3, 3);
    return mc(r, "What is the equation of the line shown?", Yf(p, q, b), [Yf(-p, q, b), Yf(p < 0 ? -q : q, Math.abs(p), b), Yf(p, q, -b), Yf(p * 2, q, b)], plane({ ...grid6, lines: [{ pts: seg(p / q, b, -6, 6) }], pts: [{ at: [0, b] }, { at: [q, p + b] }] }),
      steps(`The line crosses the $y$-axis at $(0, ${b})$, so $b = ${b}$.`, `From $(0, ${b})$ to $(${q}, ${p + b})$: rise $= ${p}$ and run $= ${q}$, so $m = ${frac(p, q)}$.`, Yf(p, q, b)));
  }),
  T("ab_toothpicks", "medium", (r) => {
    const n = ri(r, 1, 3), t = pick(r, [20, 25, 40, 50]), b = 3 * n - 2;
    return dropdown(r, "Toothpicks are used to make this growing pattern of squares.", `The number of toothpicks, $T$, in Figure $f$ is given by {0}. Figure ${t} needs {1} toothpicks.`, [[tex(`T = 3f + ${b}`), tex(`T = 4f${plus(b - 1)}`), tex(`T = 3f + ${b + 3}`), tex(`T = ${lead(b, "f")} + 3`)], [3 * t + b, 4 * t + b - 1, 3 * t + b + 3, b * t + 3]], squares(n),
      steps(`Figure 1 uses ${3 + b} toothpicks, and each new figure adds one square, which needs only 3 more toothpicks.`, `Rate of change $= 3$; value at $f = 0$ is $${3 + b} - 3 = ${b}$.`, `$T = 3f + ${b}$`, `Figure ${t}: $T = 3(${t}) + ${b} = ${3 * t + b}$`));
  }),
  T("ab_best_strategy", "medium", (r) => {
    const n = pick(r, [1250, 2468, 4100, 5075]);
    return mc(r, `A class builds the pattern shown. Which strategy would be quickest for finding the exact number of toothpicks in Figure ${n}?`, "writing an equation for the relationship and substituting", ["continuing the pattern with toothpicks", "extending a table of values to that figure", "drawing a graph by hand and extending it"], squares(1), steps("An equation gives the exact value for any figure number in one step.", `Building or listing ${n} figures takes far too long, and reading a hand-drawn graph is not exact.`));
  }),
  T("ab_solve_frac", "medium", (r) => {
    const d = pick(r, [2, 3, 4, 5]), x = d * nz(r, -5, 6), b = nz(r, -9, 9), c = x / d + b;
    return num(`Solve for $x$.\n$\\dfrac{x}{${d}}${plus(b)} = ${c}$`, x, 0, null, steps(`$\\dfrac{x}{${d}} = ${c}${plus(-b)} = ${x / d}$`, `$x = ${d} \\times ${paren(x / d)} = ${x}$`));
  }),
  T("ab_rentals", "medium", (r) => {
    const x = pick(r, [4, 6, 8]), mA = pick(r, [20, 25, 30]), mB = mA + pick(r, [10, 15, 20]), bB = pick(r, [20, 40]), bA = bB + (mB - mA) * x, top = Math.ceil((mB * 12 + bB) / 100) * 100;
    return mc(r, "The graph shows the total cost of renting a car from two companies. Which statement is true?", `A rental for more than ${x} days costs less at Northway than at City Cars.`, ["The initial cost at City Cars is greater than at Northway.", `A rental for more than ${x} days costs less at City Cars than at Northway.`, "The daily rate at Northway is greater than at City Cars."],
      plane({ x: [0, 12, 2], y: [0, top, top / 5], lines: [{ pts: seg(mA, bA, 0, 12), label: "Northway" }, { pts: seg(mB, bB, 0, 11.4), label: "City Cars", color: K.b }], xlab: "Number of days", ylab: "Total cost ($)" }),
      steps(`The lines meet at ${x} days, where the costs are equal.`, "After that point the Northway line is below the City Cars line, so Northway costs less.", "Northway starts higher on the cost axis (greater initial cost), and its line is less steep (lower daily rate)."));
  }),

  // ── hard: expressions and equations ────────────────────────
  T("ab_solve_both_br", "hard", (r) => {
    const x = nz(r, -5, 7), a = ri(r, 3, 6), b = nz(r, -5, 5), c = ri(r, 2, a - 1), e = nz(r, -4, 4), d = a * (x + b) - c * (x + e);
    return num(`Solve for $x$.\n$${a}(x${plus(b)}) = ${c}(x${plus(e)})${plus(d)}$`, x, 0, null, steps(`Expand: $${a}x${plus(a * b)} = ${c}x${plus(c * e)}${plus(d)}$`, `Simplify: $${a}x${plus(a * b)} = ${c}x${plus(c * e + d)}$`, `Collect like terms: $${lead(a - c, "x")} = ${c * e + d - a * b}$`, a - c === 1 ? `So $x = ${x}$.` : `Divide by ${a - c}: $x = ${x}$`));
  }),
  T("ab_solve_fractions", "hard", (r) => {
    const [p, q] = pick(r, [[2, 3], [3, 4], [2, 5], [3, 5]]), L = p * q, x = L * nz(r, -2, 3), c = nz(r, -4, 5), v = x / p + x / q + c;
    return num(`Solve for $x$.\n$\\dfrac{x}{${p}} + \\dfrac{x}{${q}}${plus(c)} = ${v}$`, x, 0, null, steps(`Multiply every term by the common denominator, ${L}:`, `$${q}x + ${p}x${plus(c * L)} = ${v * L}$`, `$${p + q}x = ${v * L - c * L}$`, `$x = ${x}$`));
  }),
  T("ab_perimeter_eq", "hard", (r) => {
    const x = ri(r, 3, 9), a = ri(r, 2, 4), b = ri(r, 1, 6), c = ri(r, 1, 2), d = ri(r, 2, 7), l = a * x + b, w = c * x + d, A = l * w;
    return num(`The rectangle has a perimeter of ${2 * (l + w)} cm. What is the AREA of the rectangle, in square centimetres?`, A, 0, draw(290, 150, [{ poly: [[40, 25], [210, 25], [210, 105], [40, 105]] }, { t: `${a}x + ${b}`, at: [125, 126] }, { t: `${lead(c, "x")} + ${d}`, at: [218, 69], anchor: "start" }], 320),
      steps(`Perimeter: $2(${a}x + ${b}) + 2(${lead(c, "x")} + ${d}) = ${2 * (l + w)}$`, `$${2 * (a + c)}x + ${2 * (b + d)} = ${2 * (l + w)}$`, `$${2 * (a + c)}x = ${2 * (a + c) * x}$`, `$x = ${x}$`, `Length $= ${a}(${x}) + ${b} = ${l}$ cm, width $= ${c === 1 ? x : `${c}(${x})`} + ${d} = ${w}$ cm`, `Area $= ${l} \\times ${w} = ${A}$ cm²`));
  }),
  T("ab_angles_eq", "hard", (r) => {
    const x = ri(r, 14, 24), b = ri(r, 5, 20), A = 2 * x + b, B = 3 * x, C = 180 - A - B, e = C - x, big = Math.max(A, B, C);
    return num("The expressions show the measures of the angles, in degrees. What is the measure of the LARGEST angle in the triangle?", big, 0, draw(270, 160, [{ poly: [[20, 135], [250, 135], [100, 15]] }, { t: `2x + ${b}`, at: [72, 127] }, { t: "3x", at: [204, 127] }, { t: `x + ${e}`, at: [104, 56] }], 320),
      steps(`Angles in a triangle add to $180°$: $(2x + ${b}) + 3x + (x + ${e}) = 180$`, `$6x + ${b + e} = 180$, so $x = ${x}$`, `The angles are $${A}°$, $${B}°$ and $${C}°$.`, `The largest is $${big}°$.`));
  }),
  T("ab_simplify_mono", "hard", (r) => {
    const a = ri(r, 3, 6), c = pick(r, [2, 3].filter((v) => v < a)), b = ri(r, 2, 6), d = ri(r, 1, 5), A = a - c, B = a * b + c * d, q = (u: number, v: number) => tex(`${lead(u, "x^{2}")}${plus(v, "x")}`);
    return mc(r, `Which expression is equivalent to $${a}x(x + ${b}) - ${c}x(x - ${d})$?`, q(A, B), [q(A, a * b - c * d), q(a + c, B), q(A, b + d), q(a + c, a * b - c * d)], null, steps(`Distribute: $${a}x^{2} + ${a * b}x - ${c}x^{2} + ${c * d}x$`, `Note that $-${c}x \\times (-${d}) = +${c * d}x$.`, `Collect like terms: ${q(A, B)}`));
  }),
  T("ab_consecutive", "medium", (r) => {
    const even = r() > 0.5, n = ri(r, 10, 40) * 2 + (even ? 0 : 1), s = 3 * n + 6;
    return num(`The sum of three consecutive ${even ? "even" : "odd"} integers is ${s}. What is the greatest of the three integers?`, n + 4, 0, null, steps("Let the integers be $n$, $n + 2$ and $n + 4$.", `$n + (n + 2) + (n + 4) = ${s}$`, `$3n + 6 = ${s}$, so $n = ${n}$`, `The greatest is $${n} + 4 = ${n + 4}$.`));
  }),
  T("ab_rearrange", "medium", (r) => {
    const v = pick(r, [0, 1, 2, 2]);
    if (v === 0) return mc(r, "The formula $P = 2l + 2w$ gives the perimeter of a rectangle. Which equation gives $w$ in terms of $P$ and $l$?", "$w = \\dfrac{P - 2l}{2}$", ["$w = \\dfrac{P}{2} - 2l$", "$w = P - l$", "$w = \\dfrac{P + 2l}{2}$"], null, steps("Subtract $2l$: $P - 2l = 2w$", "Divide by 2: $w = \\dfrac{P - 2l}{2}$"));
    if (v === 1) return mc(r, "The formula $V = \\dfrac{1}{3}\\pi r^{2}h$ gives the volume of a cone. Which equation gives $h$ in terms of $V$ and $r$?", "$h = \\dfrac{3V}{\\pi r^{2}}$", ["$h = \\dfrac{V}{3\\pi r^{2}}$", "$h = 3V - \\pi r^{2}$", "$h = \\dfrac{\\pi r^{2}}{3V}$"], null, steps("Multiply by 3: $3V = \\pi r^{2}h$", "Divide by $\\pi r^{2}$: $h = \\dfrac{3V}{\\pi r^{2}}$"));
    const [a, b] = pick(r, [[2, 3], [3, 2], [3, 4], [4, 3], [2, 5], [5, 2], [3, 5], [5, 3]]), c = b * ri(r, 2, 5);
    return mc(r, `Which equation is equivalent to $${a}x - ${b}y = ${c}$?`, Yf(a, b, -c / b), [Yf(-a, b, c / b), Yf(a, b, c / b), Yf(b, a, -c / b), Yf(-a, b, -c / b)], null, steps(`Subtract $${a}x$ from both sides: $-${b}y = -${a}x + ${c}$`, `Divide every term by $-${b}$: $y = ${frac(a, b)}x - ${c / b}$`));
  }),

  // ── hard: coding ───────────────────────────────────────────
  T("ab_code_loop", "hard", (r) => {
    const s = ri(r, 2, 9), k = ri(r, 2, 5), n = ri(r, 4, 6), xs = Array.from({ length: n }, (_, i) => s + i * k), t = xs.reduce((a, b) => a + b, 0);
    return num("What is the output of this program?\n" + code("total = 0", `x = ${s}`, `repeat ${n} times`, "    total = total + x", `    x = x + ${k}`, "output total"), t, 0, null, steps("Trace the values of x that are added:", `$${xs.join(" + ")} = ${t}$`, `x is increased after it is added, so its final value ($${s + n * k}$) is not included.`));
  }),
  T("ab_code_while", "hard", (r) => {
    const b = pick(r, [100, 200, 500]), k = pick(r, [2, 3]), t = b * pick(r, [10, 15, 20]); let v = b, n = 0; while (v < t) { v *= k; n++; }
    return num("A program models the growth of a population of bacteria. What is the output?\n" + code(`population = ${b}`, "hours = 0", `while population < ${t}`, `    population = population * ${k}`, "    hours = hours + 1", "output hours"), n, 0, null, steps("The loop repeats as long as the condition is true.", `population: $${Array.from({ length: n + 1 }, (_, i) => b * k ** i).join(" \\to ")}$`, `After ${n} repetitions the population is ${v}, which is not less than ${t}, so the loop stops.`, `Output: ${n}`));
  }),
  T("ab_code_complete", "hard", (r) => {
    const m = ri(r, 2, 5), c = ri(r, 2, 7);
    const v = pick(r, [
      { q: "A program finds the total price of an item after a sale discount and then 13% tax. Which expression correctly completes the program?", c: code("store user input as itemPrice", "store user input as percentDiscount", "salePrice = itemPrice - itemPrice * percentDiscount / 100", "total = __________", "output total"), a: "salePrice * 1.13", d: ["salePrice + 0.13", "itemPrice * 1.13", "salePrice * 0.13"], w: ["Tax is charged on the sale price, not the original price.", "Adding 13% is the same as multiplying by $1.13$."] },
      { q: "A program finds the hypotenuse of a right triangle from its two legs. Which expression correctly completes the program?", c: code("store user input as a", "store user input as b", "c = __________", "output c"), a: "squareRoot(a * a + b * b)", d: ["squareRoot(a + b)", "a * a + b * b", "squareRoot(a * a) + squareRoot(b * b)"], w: ["Pythagorean theorem: $c = \\sqrt{a^{2} + b^{2}}$", "The squares must be added before taking the square root."] },
      { q: `A program checks whether the point (x, y) lies on the line $y = ${m}x - ${c}$. Which condition correctly completes the program?`, c: code("store user input as x", "store user input as y", "if __________", '    output "on the line"', "else", '    output "not on the line"'), a: `y == ${m} * x - ${c}`, d: [`x == ${m} * y - ${c}`, `y == ${m} * (x - ${c})`, `y - ${c} == ${m} * x`], w: ["A point is on the line if its coordinates satisfy the equation.", `So y must equal ${m} times x, minus ${c}.`] }]);
    return mc(r, v.q + "\n" + v.c, v.a, v.d, null, steps(...v.w));
  }),
  T("ab_code_change", "hard", (r) => {
    const a = ri(r, 2, 5), b = ri(r, 6, 12), n = ri(r, 5, 8), k = ri(r, 2, 4);
    return mc(r, "This program outputs the terms of a linear growing pattern.\n" + code(`for n from 1 to ${n}`, `    term = ${a} * n + ${b}`, "    output term") + `The program must be changed so that the pattern grows by ${k} more each time but the FIRST term stays the same. Which line should replace the second line?`, `term = ${a + k} * n + ${b - k}`, [`term = ${a + k} * n + ${b}`, `term = ${a} * n + ${b + k}`, `term = ${a + k} * n + ${b + k}`], null, steps(`The first term is $${a}(1) + ${b} = ${a + b}$.`, `The new rate of change is $${a} + ${k} = ${a + k}$.`, `Keep the first term: $${a + k}(1) + c = ${a + b}$, so $c = ${b - k}$.`));
  }),
  T("ab_code_count", "hard", (r) => {
    const n = pick(r, [20, 24, 30, 36]), d = pick(r, [3, 4]), lim = pick(r, [8, 10, 12]), list = Array.from({ length: n }, (_, i) => i + 1).filter((i) => i % d === 0 && i > lim);
    return num("What is the output of this program?\n" + code("count = 0", `for i from 1 to ${n}`, `    if i is a multiple of ${d} and i > ${lim}`, "        count = count + 1", "output count"), list.length, 0, null, steps(`The program counts the numbers from 1 to ${n} that satisfy BOTH conditions.`, `They are ${list.join(", ")}.`, `Output: ${list.length}`));
  }),

  // ── hard: relations ────────────────────────────────────────
  T("ab_two_graphs", "hard", (r) => {
    const k = pick(r, [2, 3, 4, 5]), m = pick(r, [2, 3, 4]), M = m * k, bm = pick(r, [1, 2]) * m, bM = pick(r, [0, 1]) * M, aBig = r() > 0.5;
    const mk = (s: number, b: number, title: string) => (plane({ x: [0, 4, 1], y: [0, (b / s + 4) * s, s], lines: [{ pts: seg(s, b, 0, 4) }], title, w: 190, h: 190 }) as { svg: string }).svg.replace("width:400px", "width:290px");
    const [sa, ba, sb, bb] = aBig ? [M, bM, m, bm] : [m, bm, M, bM];
    return dropdown(r, "The graphs of two linear relations are shown.", "Graph {0} has a rate of change that is {1} times the rate of change of the other graph.", [[aBig ? "A" : "B", aBig ? "B" : "A"], [k, ...[2, 3, 4, 5].filter((v) => v !== k)]],
      { type: "svg", svg: `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">${mk(sa, ba, "Graph A")}${mk(sb, bb, "Graph B")}</div>` },
      steps("Read the scale on each $y$-axis: the scales are different.", `Graph A: slope $= ${sa}$`, `Graph B: slope $= ${sb}$`, `$${M} \\div ${m} = ${k}$`));
  }),
  T("ab_meet", "hard", (r) => {
    const x = ri(r, 4, 12), a = pick(r, [15, 20, 25]), b = a + pick(r, [5, 10]), h = (b - a) * x, B = a * (x + 8) + h + 30;
    return num(`Company A charges a ${money(h + 30)} set-up fee plus ${money(a)} per shirt. Company B charges a ${money(30)} set-up fee plus ${money(b)} per shirt.\nA school has ${money(B)} to spend. What is the greatest number of shirts it can buy?`, x + 8, 0, null,
      steps("Find how many shirts each company can make for this budget.", `Company A: $${a}n + ${h + 30} = ${B}$, so $n = ${x + 8}$`, `Company B: $${b}n + 30 = ${B}$, so $n \\approx ${rd((B - 30) / b, 1)}$, which means ${Math.floor((B - 30) / b)} shirts`, `The greatest number is ${x + 8} shirts, from Company A.`, `(The costs are equal at $n = ${x}$; for larger orders Company A is cheaper.)`));
  }),
  T("ab_line_two_pts", "hard", (r) => {
    const m = nz(r, -4, 4), b = nz(r, -9, 9), x1 = nz(r, -4, -1), x2 = ri(r, 1, 5), x3 = ri(r, 8, 14), f = (x: number) => m * x + b;
    return num(`A line passes through the points $(${x1}, ${f(x1)})$ and $(${x2}, ${f(x2)})$. The point $(${x3}, k)$ is on the same line. What is the value of $k$?`, f(x3), 0, null, steps(`Slope: $m = \\dfrac{${f(x2)} - ${paren(f(x1))}}{${x2} - (${x1})} = \\dfrac{${m * (x2 - x1)}}{${x2 - x1}} = ${m}$`, `Use $(${x2}, ${f(x2)})$: $${f(x2)} = ${m}(${x2}) + b$, so $b = ${b}$`, Y(m, b), `$k = ${m}(${x3})${plus(b)} = ${f(x3)}$`));
  }),
  T("ab_candles", "hard", (r) => {
    const rA = pick(r, [2, 3]), rB = rA + pick(r, [1, 2]), t = ri(r, 3, 6), end = ri(r, 4, 9), hA = rA * t + end, hB = rB * t + end;
    return dropdown(r, "Two candles are lit at the same time. The table shows their heights. Each candle burns at a constant rate.", "The candles are the same height after {0} hours. Candle {1} burns out first.", [[t, t + 1, t - 1, t + 2], ["B", "A"]], table(["Time (h)", "Candle A (cm)", "Candle B (cm)"], [0, 1, 2].map((h) => [h, hA - rA * h, hB - rB * h])),
      steps(`Candle A: $h = ${hA} - ${rA}t$`, `Candle B: $h = ${hB} - ${rB}t$`, `Equal heights: $${hA} - ${rA}t = ${hB} - ${rB}t$, so ${rB - rA === 1 ? "" : `$${rB - rA}t = ${hB - hA}$ and `}$t = ${t}$`, `Candle A lasts $${hA} \\div ${rA} \\approx ${rd(hA / rA, 1)}$ h and Candle B lasts $${hB} \\div ${rB} \\approx ${rd(hB / rB, 1)}$ h.`));
  }),
  T("ab_region", "hard", (r) => {
    const m = nz(r, -2, 2), b = nz(r, -3, 3), above = r() > 0.5, strict = r() > 0.5;
    const R = (a: boolean, s: boolean) => tex(line(m, b).replace("=", a ? (s ? ">" : "\\ge") : s ? "<" : "\\le"));
    const f = (x: number) => m * x + b, far = above ? 40 : -40;
    return mc(r, "Which inequality is represented by the shaded region?", R(above, strict), [R(!above, strict), R(above, !strict), R(!above, !strict)], plane({ ...grid6, lines: [{ pts: seg(m, b, -6, 6), dash: strict }], shade: [[-6, f(-6)], [6, f(6)], [6, far], [-6, far]] }),
      steps(`The boundary line is ${Y(m, b)}.`, strict ? "The line is dashed, so points on it are NOT included: use $<$ or $>$." : "The line is solid, so points on it ARE included: use $\\le$ or $\\ge$.", `The region is ${above ? "above" : "below"} the line, so $y$ is ${above ? "greater" : "less"} than the value on the line: ${R(above, strict)}`));
  }),
  T("ab_region_points", "hard", (r) => {
    const a = ri(r, 1, 3), b = ri(r, 1, 3), k = ri(r, 2 * (a + b) + 1, 4 * (a + b)), val = (p: P) => a * p[0] + b * p[1], s = (p: P) => `$(${p[0]}, ${p[1]})$`;
    const all = shuffle(r, Array.from({ length: 49 }, (_, i): P => [i % 7, Math.floor(i / 7)])), edge = all.filter((p) => val(p) === k).slice(0, 1);
    const good = [...edge, ...all.filter((p) => val(p) < k && val(p) >= k - 4)].slice(0, 2), out = all.filter((p) => val(p) > k && val(p) <= k + 4).slice(0, 2);
    return ms(r, `Select the TWO points that satisfy the inequality $${lead(a, "x")} + ${lead(b, "y")} \\le ${k}$.`, good.map(s), out.map(s), null, steps("Substitute the coordinates of each point into the left side.", ...[...good, ...out].map((p) => `${s(p)}: $${a}(${p[0]}) + ${b}(${p[1]}) = ${val(p)}$, ${val(p) <= k ? "true" : "false"}`), `A value equal to ${k} also counts, because the symbol is $\\le$.`));
  }),
  T("ab_rotate", "hard", (r) => {
    const a = ri(r, 2, 5), neg = tex(`y = -${a}x`), perp = tex(`y = ${frac(-1, a)}x`);
    const q = pick(r, [["reflected in the $y$-axis", neg, "Reflecting in the $y$-axis changes $x$ to $-x$"], ["reflected in the $x$-axis", neg, "Reflecting in the $x$-axis changes $y$ to $-y$"], ["rotated 90° about the origin", perp, `The image is perpendicular to $y = ${a}x$, so its slope is the negative reciprocal of ${a}`]]);
    return mc(r, `The line $y = ${a}x$ is ${q[0]}. What is the equation of the image?`, q[1], [tex(`y = ${frac(1, a)}x`), neg, perp, tex(`y = ${a}x - 1`)], plane({ ...grid6, lines: [{ pts: seg(a, 0, -6, 6) }] }), steps(`${q[2]}.`, `The image is ${q[1]}. It still passes through the origin.`));
  }),
  T("ab_translate", "hard", (r) => {
    const a = nz(r, -3, 4), h = ri(r, 1, 4), up = nz(r, -5, 5), b = up - a * h, u = (n: number) => `${n} unit${n === 1 ? "" : "s"}`;
    return mc(r, `The line $y = ${lead(a, "x")}$ is translated ${u(h)} right and ${u(Math.abs(up))} ${up > 0 ? "up" : "down"}. What is the equation of the image?`, Y(a, b), [Y(a, up), Y(a, a * h + up), Y(a, h + up), Y(a, b + 1), Y(a, b - 2)], null, steps(`The point $(0, 0)$ on the line moves to $(${h}, ${up})$.`, `The slope stays $${a}$: $${up} = ${a}(${h}) + b$, so $b = ${b}$`, Y(a, b)));
  }),
  T("ab_intercepts", "hard", (r) => {
    const p = ri(r, 2, 5), q = pick(r, [2, 3, 4, 5].filter((v) => v !== p)), k = p * q * pick(r, [1, 2]), X0 = k / p, Y0 = k / q;
    return num(`The line $${p}x + ${q}y = ${k}$ and the two axes form a triangle. What is the area of the triangle, in square units?`, (X0 * Y0) / 2, 0, plane({ x: [0, X0 + 2, 1], y: [0, Y0 + 2, 1], lines: [{ pts: [[0, Y0], [X0, 0]] }], shade: [[0, 0], [X0, 0], [0, Y0]], w: 260, h: 210 }),
      steps(`$x$-intercept ($y = 0$): $${p}x = ${k}$, so $x = ${X0}$`, `$y$-intercept ($x = 0$): $${q}y = ${k}$, so $y = ${Y0}$`, `Area $= \\dfrac{${X0} \\times ${Y0}}{2} = ${(X0 * Y0) / 2}$ square units`));
  }),
  T("ab_graph_story", "hard", (r) => {
    const t1 = pick(r, [10, 15]), t2 = pick(r, [10, 20]), d = pick(r, [600, 900, 1200]), rest = pick(r, [5, 10]), end = t1 + rest + t2, v1 = d / t1, v2 = d / t2;
    const A = "Sam walked faster going away from home than returning.", B = "Sam walked faster returning than going away from home.", E = "Sam walked at the same speed in both directions.", ok = v1 > v2 ? A : v1 < v2 ? B : E;
    return mc(r, "The graph shows Sam's distance from home during a walk. Which statement is true?", ok, [...[A, B, E].filter((s) => s !== ok), `Sam walked a total distance of ${d} m.`],
      plane({ x: [0, end + 5, 5], y: [0, d + 300, 300], lines: [{ pts: [[0, 0], [t1, d], [t1 + rest, d], [end, 0]] }], xlab: "Time (min)", ylab: "Distance from home (m)" }),
      steps(`Going away: $${d} \\div ${t1} = ${v1}$ m/min`, `The flat part means Sam stopped for ${rest} minutes.`, `Returning: $${d} \\div ${t2} = ${v2}$ m/min`, `The total distance walked is $2 \\times ${d} = ${2 * d}$ m.`));
  }),
  T("ab_shape_compare", "hard", (r) => {
    const s = ri(r, 2, 4), c = pick(r, [50, 100]), k = pick(r, [2, 3]), m = (c / 2) * s, lin = (x: number) => c + m * x, ex = (x: number) => (c / 5) * k ** x;
    let w = 1; while (ex(w) <= lin(w)) w++;
    return num(`The table shows the total amount saved with two plans. Plan A increases by the same amount each week. In Plan B, the total is multiplied by ${k} each week.\nIn which week is the total for Plan B greater than the total for Plan A for the first time?`, w, 0, table(["Week", "Plan A ($)", "Plan B ($)"], [0, 1, 2].map((x) => [x, lin(x), ex(x)])),
      steps("Plan A is linear (constant difference); Plan B is non-linear (constant ratio).", `Plan A: $${c} + ${m}n$ and Plan B: $${c / 5} \\times ${k}^{n}$`, `Week ${w - 1}: A $= ${lin(w - 1)}$, B $= ${ex(w - 1)}$`, `Week ${w}: A $= ${lin(w)}$, B $= ${ex(w)}$, so Plan B is greater for the first time.`));
  }),
  T("ab_xy_k", "hard", (r) => {
    const k = pick(r, [12, 18, 24, 36]), pts = Array.from({ length: 60 }, (_, i): P => { const x = k / 13 + i * 0.2; return [x, k / x]; });
    return ms(r, `The graph shows $xy = ${k}$ for positive values of $x$ and $y$. Select the TWO statements that are true.`, ["As $x$ increases, $y$ decreases at a rate that is not constant.", "If $x$ is doubled, $y$ is divided by 2."], ["The graph meets the $x$-axis if it is extended.", `The relation is linear with a slope of $-${k}$.`], plane({ x: [0, 12, 2], y: [0, 12, 2], lines: [{ pts }] }),
      steps(`$y = \\dfrac{${k}}{x}$, so doubling $x$ halves $y$.`, "The curve is steep at first and then flattens, so the rate of change is not constant: the relation is non-linear.", `$y$ can never be 0, because $x \\times 0 \\neq ${k}$, so the graph never meets the $x$-axis.`));
  }),
  T("ab_tank", "hard", (r) => {
    const out = pick(r, [4, 5, 8]), t1 = pick(r, [5, 10]), V = out * pick(r, [40, 50, 60]), left = V - out * t1, fast = out + pick(r, [2, 3]), tot = t1 + left / fast;
    return num(`A tank holds ${V} L of water and drains at ${out} L/min. After ${t1} minutes the valve is opened more, and the tank then drains at ${fast} L/min. How many minutes after the START is the tank empty? Round to one decimal place.`, rd(tot, 1), 0.051, null, steps(`After ${t1} min: $${V} - ${out}(${t1}) = ${left}$ L left`, `Time for the rest: $${left} \\div ${fast} \\approx ${rd(left / fast)}$ min`, `Total: $${t1} + ${rd(left / fast)} \\approx ${rd(tot, 1)}$ min`));
  }),
  T("ab_match_lines", "hard", (r) => {
    const m = ri(r, 2, 3), b = ri(r, 4, 7);
    return drag(r, "Drag the equation that matches each description of a line.", [[`parallel to $y = ${m}x$, through $(0, ${b})$`, Y(m, b)], [`horizontal, through $(${m}, ${b})$`, tex(`y = ${b}`)], [`vertical, through $(${m}, ${b})$`, tex(`x = ${m}`)], [`falls from left to right, through $(0, ${b})$`, Y(-m, b)]], [tex(`x = ${b}`), tex(`y = ${b}x`)], null, steps("Parallel lines have equal slopes.", `A horizontal line has the same $y$ everywhere: $y = ${b}$`, `A vertical line has the same $x$ everywhere: $x = ${m}$`, "A line that falls from left to right has a negative slope."));
  }),
];
