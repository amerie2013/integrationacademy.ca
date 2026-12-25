// EQAO bank — B. Number (number sets, density, powers, rational numbers, rates, percents, proportions).
import { Built, Rng, Template, drag, dropdown, frac, gcd, mc, money, ms, num, paren, pick, rd, ri, shuffle, steps } from "./core";
import { El, K, P, dots, draw, table } from "./figs";

const T = (id: string, difficulty: Template["difficulty"], build: (r: Rng) => Built): Template => ({ id, strand: "number", difficulty, build });
/** Scientific notation, as LaTeX. */
const sci = (m: number, e: number) => `${rd(m, 8)} \\times 10^{${e}}`;
const toSci = (v: number): [number, number] => { const e = Math.floor(Math.log10(v) + 1e-12); return [rd(v / 10 ** e, 8), e]; };
/** Positive fraction as a mixed number in lowest terms. */
const mixed = (n: number, d: number) => {
  const g = gcd(n, d); n /= g; d /= g;
  const w = Math.floor(n / d), k = n % d;
  return k === 0 ? `${w}` : w === 0 ? `\\dfrac{${k}}{${d}}` : `${w}\\dfrac{${k}}{${d}}`;
};
/** Power of a variable: "", x, x^{n}. */
const pw = (v: string, n: number) => (n === 0 ? "" : n === 1 ? v : `${v}^{${n}}`);

export const NUMBER: Template[] = [
  // ── easier ─────────────────────────────────────────────────
  T("nb_irrational", "easy", (r) => {
    const n = pick(r, [2, 3, 5, 7, 10, 11]), s = pick(r, [4, 9, 16, 25, 36]);
    return mc(r, "Which of these numbers is irrational?", `$\\sqrt{${n}}$`, [`$\\sqrt{${s}}$`, `$-\\dfrac{${ri(r, 1, 4)}}{7}$`, `$${ri(r, 1, 8)}.\\overline{3}$`], null,
      steps("A rational number can be written as a fraction of two integers.", `$\\sqrt{${s}} = ${Math.sqrt(s)}$ is an integer, and fractions and repeating decimals are rational.`, `$${n}$ is not a perfect square, so $\\sqrt{${n}}$ is irrational.`));
  }),
  T("nb_neg_exp", "easy", (r) => {
    const a = ri(r, 2, 6), n = ri(r, 2, 3), v = a ** n;
    return mc(r, `What is the value of $${a}^{-${n}}$?`, `$\\dfrac{1}{${v}}$`, [`$-${v}$`, `$-${a * n === v ? v + 1 : a * n}$`, `$\\dfrac{1}{${a * n === v ? v + 2 : a * n}}$`], null,
      steps("A negative exponent means the reciprocal of the positive power.", `$${a}^{-${n}} = \\dfrac{1}{${a}^{${n}}} = \\dfrac{1}{${v}}$`));
  }),
  T("nb_mixed_add", "easy", (r) => {
    const [p, q] = pick(r, [[3, 4], [2, 5], [3, 5], [4, 5], [2, 7], [3, 7]]), w1 = ri(r, 1, 5), w2 = ri(r, 1, 4), a = ri(r, 1, p - 1), b = ri(r, 1, q - 1);
    const N = (w1 * p + a) * q + (w2 * q + b) * p, D = p * q;
    return mc(r, `What is the value of $${w1}\\dfrac{${a}}{${p}} + ${w2}\\dfrac{${b}}{${q}}$?`, `$${mixed(N, D)}$`, [`$${w1 + w2}\\dfrac{${a + b}}{${p + q}}$`, `$${mixed(N + p, D)}$`, `$${mixed(N - q, D)}$`, `$${mixed(N + D, D)}$`], null,
      steps(`Common denominator: $${D}$`, `$${w1}\\dfrac{${a * q}}{${D}} + ${w2}\\dfrac{${b * p}}{${D}}$`, `$= ${w1 + w2} + \\dfrac{${a * q + b * p}}{${D}} = ${mixed(N, D)}$`));
  }),

  // ── medium ─────────────────────────────────────────────────
  T("nb_sets_drag", "medium", (r) => {
    const q = pick(r, [2, 3, 5, 6, 7]);
    return drag(r, "Drag one number to each set. Each number goes to the MOST SPECIFIC set it belongs to.", [
      ["natural numbers", `$${pick(r, ["\\sqrt{49}", "\\sqrt{81}", "12", "\\dfrac{18}{3}"])}$`], ["integers", `$${pick(r, ["-8", "-\\sqrt{16}", "-\\dfrac{20}{4}"])}$`],
      ["rational numbers", `$${pick(r, ["-0.75", "\\dfrac{5}{9}", "2.\\overline{6}"])}$`], ["irrational numbers", `$${pick(r, ["\\pi", `\\sqrt{${q}}`, `-\\sqrt{${q}}`])}$`]], [], null,
      steps("Simplify each number first.", "Natural numbers are 1, 2, 3, …  Integers also include 0 and the negatives.", "Rational numbers can be written as fractions (terminating or repeating decimals).", "Irrational numbers have decimals that never end and never repeat."));
  }),
  T("nb_simplify_quotient", "medium", (r) => {
    const c = ri(r, 2, 6), k = ri(r, 2, 9), s1 = pick(r, [-1, 1]), s2 = pick(r, [-1, 1]), a1 = ri(r, 4, 8), a2 = ri(r, 1, 3), b1 = ri(r, 4, 8), b2 = ri(r, 1, 3), q = s1 * s2 * k;
    const t = (co: number, x: number, y: number) => `$${co}${pw("a", x)}${pw("b", y)}$`;
    return mc(r, `What is the simplified form of this expression?\n$\\dfrac{${s1 * c * k}${pw("a", a1)}${pw("b", b1)}}{${s2 * c}${pw("a", a2)}${pw("b", b2)}}$`, t(q, a1 - a2, b1 - b2), [t(-q, a1 - a2, b1 - b2), t(q, a1 + a2, b1 + b2), t(-q, a1 + a2, b1 + b2)], null,
      steps(`Coefficients: $${s1 * c * k} \\div ${paren(s2 * c)} = ${q}$`, `Subtract the exponents: $a^{${a1}-${a2}}$ and $b^{${b1}-${b2}}$`, `Result: ${t(q, a1 - a2, b1 - b2)}`));
  }),
  T("nb_walk", "medium", (r) => {
    const m = [ri(r, 30, 90), ri(r, 30, 90), ri(r, 60, 120), ri(r, 40, 120)];
    if (m[0] - m[1] - m[2] + m[3] === 0) m[0] += 1;
    const d = m[0] - m[1] - m[2] + m[3], tot = m.reduce((a, b) => a + b, 0), say = (n: number) => `${Math.abs(n)} m to the ${n > 0 ? "right" : "left"}`;
    const arrow = (y: number, len: number, right: boolean, l: string): El[] => [
      { seg: [[150 - len / 2, y], [150 + len / 2, y]] as [P, P] },
      { raw: `<path d="M${right ? 150 + len / 2 : 150 - len / 2} ${y}l${right ? "-9" : "9"} -5v10z" fill="${K.ink}"/>` },
      { t: l, at: [150, y - 8] }];
    return dropdown(r, "The arrows show a student's movement along a straight line, in order from top to bottom.", "At the final position, the student is {0} of the initial position.", [[say(d), say(-d), say(tot), say(-tot)]],
      draw(300, 165, m.flatMap((v, i) => arrow(28 + i * 40, v * 1.8, i === 0 || i === 3, `${v} m`))),
      steps("Let right be positive and left be negative.", `$${m[0]} + (-${m[1]}) + (-${m[2]}) + ${m[3]} = ${d}$`, `The student is ${say(d)} of the start.`));
  }),
  T("nb_temp_table", "medium", (r) => {
    const days = ["Mon", "Tue", "Wed", "Thu"], lo = days.map(() => ri(r, -22, -6)), hi = lo.map((l) => l + ri(r, 5, 17)), b = ri(r, 0, 3);
    hi[b] = lo[b] + Math.max(...hi.map((h, i) => h - lo[i])) + ri(r, 1, 3);
    const g = hi[b] - lo[b];
    return dropdown(r, "The table shows the low and high temperatures in Timmins on four days.", "The greatest temperature change was on {0}, when the temperature rose by {1} °C.", [[days[b], ...days.filter((_, i) => i !== b)], [g, Math.abs(hi[b] + lo[b]), g + 2, g - 3]],
      table(["Day", "Low (°C)", "High (°C)"], days.map((d, i) => [d, lo[i], hi[i]])), steps("Change = high − low.", ...days.map((d, i) => `${d}: $${hi[i]} - (${lo[i]}) = ${hi[i] - lo[i]}$`), `The greatest is ${days[b]}, ${g} °C.`));
  }),
  T("nb_recipe_frac", "medium", (r) => {
    const [n, d] = pick(r, [[3, 4], [2, 3], [5, 4], [3, 2], [5, 3]]), from = pick(r, [6, 8, 12]), k = pick(r, [2, 3, 4]), to = from * k + from / 2, N = n * (2 * k + 1), D = d * 2;
    return mc(r, `A muffin recipe uses $${mixed(n, d)}$ cups of oats to make ${from} muffins. How many cups of oats are needed to make ${to} muffins?`, `$${mixed(N, D)}$`, [`$${mixed(n * k, d)}$`, `$${mixed(n * (k + 1), d)}$`, `$${mixed(n * 2 + d * (2 * k + 1), D)}$`, `$${mixed(N + d, D)}$`], null,
      steps(`Scale factor: $${to} \\div ${from} = ${k + 0.5} = \\dfrac{${2 * k + 1}}{2}$`, `$\\dfrac{${n}}{${d}} \\times \\dfrac{${2 * k + 1}}{2} = \\dfrac{${N}}{${D}} = ${mixed(N, D)}$ cups`));
  }),
  T("nb_sci_drag", "medium", (r) => {
    const a = ri(r, 11, 98) / 10, e = ri(r, 4, 6);
    return drag(r, "Drag the correct scientific notation beside each number.", [[String(rd(a * 10 ** e, 0)), `$${sci(a, e)}$`], [String(rd(a * 10 ** (e - 2), 0)), `$${sci(a, e - 2)}$`], [(a / 10 ** (e - 1)).toFixed(e), `$${sci(a, 1 - e)}$`]], [`$${sci(a, 2 - e)}$`, `$${sci(a, e + 1)}$`], null,
      steps(`Every number uses the digits $${a}$; only the power of 10 changes.`, "Count the places the decimal point moves to get a number between 1 and 10.", "Large numbers give positive exponents; numbers between 0 and 1 give negative exponents."));
  }),
  T("nb_rate_rank", "medium", (r) => {
    const ppl = shuffle(r, ["Ava", "Ben", "Chen", "Dev"]), sp = shuffle(r, [ri(r, 10, 12), ri(r, 13, 14), ri(r, 15, 16), ri(r, 17, 19)]), mins = shuffle(r, [30, 45, 60, 90]);
    const km = sp.map((s, i) => rd((s * mins[i]) / 60, 2)), b = sp.indexOf(Math.max(...sp));
    return mc(r, "Four cyclists each record a ride. Who has the greatest average speed?", ppl[b], ppl.filter((_, i) => i !== b), table(["Cyclist", "Distance (km)", "Time (min)"], ppl.map((p, i) => [p, km[i], mins[i]])),
      steps("Write every rate in the same unit, km/h: distance ÷ minutes × 60.", ...ppl.map((p, i) => `${p}: $${km[i]} \\div ${mins[i]} \\times 60 = ${sp[i]}$ km/h`)));
  }),

  // ── hard ───────────────────────────────────────────────────
  T("nb_power_sci", "hard", (r) => {
    const b = pick(r, [2, 4, 5]), tot = b === 2 ? ri(r, 7, 12) : b === 4 ? ri(r, 4, 7) : ri(r, 4, 8), p = ri(r, 3, 6), q = ri(r, 2, 5), s = -ri(r, 2, 4), u = ri(r, 2, 4), w = p + q + s - tot - u;
    const V = b ** tot, [m, e] = toSci(V), alt = (x: number) => { const [y, z] = toSci(b ** x); return `$${sci(y, z)}$`; };
    return mc(r, `What is the value of this expression in scientific notation?\n$\\dfrac{${b}^{${p}} \\times ${b}^{${q}} \\times ${b}^{${s}}}{${b}^{${u}} \\times ${b}^{${w}}}$`, `$${sci(m, e)}$`, [`$${sci(m, -e)}$`, alt(tot - 1), alt(tot - 2), alt(tot + 1)], null,
      steps(`Numerator: $${b}^{${p}+${q}+(${s})} = ${b}^{${p + q + s}}$`, `Denominator: $${b}^{${u}+${paren(w)}} = ${b}^{${u + w}}$`, `Divide: $${b}^{${p + q + s}-${paren(u + w)}} = ${b}^{${tot}} = ${V}$`, `Scientific notation: $${sci(m, e)}$`));
  }),
  T("nb_find_exp", "hard", (r) => {
    const n = ri(r, 2, 7), a = ri(r, 2, 4), p = ri(r, 2, 6), q = ri(r, 2, 6), k = a * n + p - q;
    return num(`What value of $n$ makes this equation true?\n$\\dfrac{(x^{n})^{${a}} \\times x^{${p}}}{x^{${q}}} = x^{${k}}$`, n, 0, null,
      steps(`Power of a power: $(x^{n})^{${a}} = x^{${a}n}$`, `Combine the exponents: $${a}n + ${p} - ${q} = ${k}$`, `$${a}n = ${a * n}$`, `$n = ${n}$`));
  }),
  T("nb_sci_light", "hard", (r) => {
    const t = pick(r, [2, 4, 5, 7, 8, 11]) * 100, [m, e] = toSci(3 * t * 1e5), min = rd(t / 60, 1);
    return num(`Light travels at about $3 \\times 10^{5}$ km/s. A spacecraft is $${sci(m, e)}$ km from Earth.\nHow many MINUTES does a signal travelling at the speed of light take to reach Earth? Round to one decimal place.`, min, 0.051, null,
      steps(`Time $= \\dfrac{\\text{distance}}{\\text{speed}} = \\dfrac{${sci(m, e)}}{3 \\times 10^{5}}$ s`, `$= ${rd(m / 3, 4)} \\times 10^{${e - 5}} = ${t}$ s`, `Convert to minutes: $${t} \\div 60 \\approx ${min}$ min`));
  }),
  T("nb_sci_times", "hard", (r) => {
    const k = pick(r, [20, 25, 40, 50, 200, 250, 400, 500]), b = pick(r, [1.2, 1.6, 2, 2.4, 3.2]), eb = -ri(r, 6, 8), [m, e] = toSci(b * k);
    return mc(r, `A grain of pollen is $${sci(m, e + eb)}$ m wide. A bacterium is $${sci(b, eb)}$ m wide. How many times as wide as the bacterium is the grain of pollen?`, k, [k / 10, k * 10, k * 2], null,
      steps(`Divide the widths: $\\dfrac{${sci(m, e + eb)}}{${sci(b, eb)}}$`, `Divide the decimals: $${m} \\div ${b} = ${rd(m / b, 4)}$`, `Subtract the exponents: $10^{${e + eb} - (${eb})} = 10^{${e}}$`, `$${rd(m / b, 4)} \\times 10^{${e}} = ${k}$ times as wide`));
  }),
  T("nb_density_true", "medium", (r) => {
    const n = pick(r, [40, 50, 60, 80]), k = pick(r, [4, 5, 8]);
    const ok = r() > 0.5 ? ["Between any two different rational numbers there is always another rational number.", `The integers between 0 and ${n} are more dense than the multiples of ${k}.`] : ["There are infinitely many rational numbers between 0 and 1.", `The multiples of ${k} are less dense than the integers between 0 and ${n}.`];
    return ms(r, `The dots show the multiples of ${k} between 0 and ${n}. Select the TWO statements that are true.`, ok, [`The perfect squares and the integers between 0 and ${n} are equally dense.`, "Between any two consecutive integers there is always another integer."],
      dots(0, n, Array.from({ length: Math.ceil(n / k) - 1 }, (_, i) => ({ at: (i + 1) * k })), 10),
      steps("Density describes how tightly packed the numbers of a set are in an interval.", `The integers include every multiple of ${k} and many other numbers, so they are more dense.`, "Rational numbers are infinitely dense: the average of any two rational numbers is another one between them.", "Integers are not: for example, no integer lies between 4 and 5."));
  }),
  T("nb_limit", "hard", (r) => {
    const d = pick(r, [2, 3, 4]), n = ri(r, 4, 5), rem = (d - 1) ** n, D = d ** n;
    return dropdown(r, `A pitcher is full. Each time, $\\dfrac{1}{${d}}$ of the juice that is LEFT in the pitcher is poured out. This is done ${n} times.`, "The fraction of the juice left is {0}. If the pouring continues forever, the amount left approaches {1}.", [[`$\\dfrac{${rem}}{${D}}$`, `$\\dfrac{${(d - 1) ** (n - 1)}}{${d ** (n - 1)}}$`, `$\\dfrac{1}{${d * n}}$`, d === 2 ? `$\\dfrac{1}{${D * 2}}$` : `$\\dfrac{${D - rem}}{${D}}$`], ["0", "1", `$\\dfrac{1}{${d}}$`]], null,
      steps(`Each pour leaves $\\dfrac{${d - 1}}{${d}}$ of what was there.`, `After ${n} pours: $\\left(\\dfrac{${d - 1}}{${d}}\\right)^{${n}} = \\dfrac{${rem}}{${D}}$`, "The amount keeps shrinking but is never negative, so its limit is 0."));
  }),
  T("nb_board", "hard", (r) => {
    const [a, b] = pick(r, [[3, 4], [2, 3], [5, 8], [3, 8], [5, 6]]), n = ri(r, 4, 7), rest = pick(r, [2, 4]), L = n * a * (24 / b) + rest;
    return dropdown(r, `A board is $${mixed(L, 24)}$ m long. A carpenter cuts as many shelves as possible from it, each $\\dfrac{${a}}{${b}}$ m long.`, "The carpenter can cut {0} shelves, and the piece left over is {1} m long.", [[n, n + 1, n - 1, n + 2], [`$${frac(rest, 24)}$`, `$${frac(rest + 1, 24)}$`, `$${frac(a, b)}$`, `$${frac(rest * b, 24 * a)}$`]], null,
      steps(`Divide: $${mixed(L, 24)} \\div \\dfrac{${a}}{${b}} = ${frac(L, 24)} \\times \\dfrac{${b}}{${a}} = ${mixed(L * b, 24 * a)}$`, `Only whole shelves count: ${n}`, `Length used: $${n} \\times \\dfrac{${a}}{${b}} = ${mixed(n * a, b)}$ m`, `Left over: $${mixed(L, 24)} - ${mixed(n * a, b)} = ${frac(rest, 24)}$ m`));
  }),
  T("nb_pct_chain", "hard", (r) => {
    const u = pick(r, [10, 20, 25, 30, 40, 50]), d = pick(r, [10, 20, 25, 30, 40].filter((x) => x !== u)), f = rd((1 + u / 100) * (1 - d / 100), 4), net = rd((f - 1) * 100, 2);
    const say = (n: number) => (n === 0 ? "no change" : `${Math.abs(rd(n, 2))}% ${n > 0 ? "increase" : "decrease"}`);
    return mc(r, `A store raises the price of a jacket by ${u}%. One month later it lowers the new price by ${d}%. What is the overall percent change from the original price?`, say(net), [say(u - d), say(u + d), say(net === 0 ? 5 : -net), say(net + 5)], null,
      steps("Let the original price be $P$.", `After the increase: $${1 + u / 100}P$`, `After the decrease: $${rd(1 - d / 100)} \\times ${1 + u / 100}P = ${f}P$`, `$${f} - 1 = ${rd(f - 1, 4)}$, so the overall result is: ${say(net)}.`, "The percents cannot simply be added, because the second one is taken of a different amount."));
  }),
  T("nb_pct_reverse", "hard", (r) => {
    const p = pick(r, [40, 60, 80, 120, 150, 160, 200, 240]), d = pick(r, [15, 20, 25, 30, 40]), tot = rd(p * (1 - d / 100) * 1.13);
    return num(`A pair of shoes is on sale for ${d}% off. With 13% HST added to the sale price, a customer pays ${money(tot)}. What was the original price, in dollars, before the discount and the tax? Round to the nearest dollar.`, p, 0.5, null,
      steps("Let $P$ be the original price.", `$P \\times ${rd(1 - d / 100)} \\times 1.13 = ${tot}$`, `$P = \\dfrac{${tot}}{${rd(1 - d / 100)} \\times 1.13}$`, `$P \\approx ${p}$, so the original price was ${money(p)}.`));
  }),
  T("nb_three_ratio", "hard", (r) => {
    const a = ri(r, 2, 4), b = a + ri(r, 1, 3), c = b + ri(r, 2, 4), k = ri(r, 6, 15);
    return num(`Red, blue and white paint are mixed in the ratio $${a} : ${b} : ${c}$. The mixture has ${(c - a) * k} mL more white paint than red paint. What is the total volume of the mixture, in millilitres?`, (a + b + c) * k, 0, null,
      steps(`White − red $= ${c} - ${a} = ${c - a}$ parts`, `One part $= ${(c - a) * k} \\div ${c - a} = ${k}$ mL`, `Total $= ${a} + ${b} + ${c} = ${a + b + c}$ parts`, `$${a + b + c} \\times ${k} = ${(a + b + c) * k}$ mL`));
  }),
  T("nb_fuel", "hard", (r) => {
    const c1 = ri(r, 80, 99) / 10, c2 = ri(r, 55, 72) / 10, p = pick(r, [1.4, 1.5, 1.6, 1.65]), km = pick(r, [12000, 15000, 18000, 20000]), L = rd(((c1 - c2) * km) / 100, 1), s = rd(L * p);
    return num(`A family drives ${km} km each year. Gasoline costs ${money(p)} per litre. How much less does the family spend on gasoline each year with the hybrid than with the SUV, in dollars?`, s, 0.5, table(["Vehicle", "Fuel use (L per 100 km)"], [["SUV", c1], ["Hybrid", c2]]),
      steps(`Difference in fuel use: $${c1} - ${c2} = ${rd(c1 - c2, 1)}$ L per 100 km`, `Number of hundreds of kilometres: $${km} \\div 100 = ${km / 100}$`, `Litres saved: $${rd(c1 - c2, 1)} \\times ${km / 100} = ${L}$ L`, `Money saved: $${L} \\times ${p} = ${s}$, so ${money(s)}`));
  }),
  T("nb_mix_change", "hard", (r) => {
    const b = ri(r, 3, 6), b2 = b - ri(r, 1, 2), k = ri(r, 2, 5), x = k * (b - b2);
    return num(`A jug holds a drink made from ${k * b2} cups of concentrate and ${k * b * b2} cups of water. How many cups of concentrate must be ADDED so that the ratio of concentrate to water becomes $1 : ${b2}$?`, x, 0, null,
      steps(`The water stays at ${k * b * b2} cups.`, `Concentrate needed: $${k * b * b2} \\div ${b2} = ${k * b}$ cups`, `Already there: ${k * b2} cups`, `Add $${k * b} - ${k * b2} = ${x}$ cups`));
  }),
  T("nb_signs", "hard", (r) => {
    const s = pick(r, [
      { g: "$a < 0$, $b > 0$ and $c < 0$", ok: ["$\\dfrac{ab}{c}$", "$ac + b$"], bad: ["$a + c$", "$bc - b$"], why: ["$\\dfrac{ab}{c} = \\dfrac{(-)(+)}{(-)} = (+)$", "$ac + b = (-)(-) + (+) = (+)$"] },
      { g: "$a < 0$, $b < 0$ and $c > 0$", ok: ["$c - a$", "$a^{2}c$"], bad: ["$\\dfrac{c}{b}$", "$a + b$"], why: ["$c - a = (+) - (-) = (+)$", "$a^{2}c = (+)(+) = (+)$"] },
      { g: "$a > 0$, $b < 0$ and $c < 0$", ok: ["$\\dfrac{bc}{a}$", "$a - b$"], bad: ["$ab^{2}c$", "$b^{3}$"], why: ["$\\dfrac{bc}{a} = \\dfrac{(-)(-)}{(+)} = (+)$", "$a - b = (+) - (-) = (+)$"] }]);
    return ms(r, `Suppose ${s.g}. Select the TWO expressions that are ALWAYS positive.`, s.ok, s.bad, null, steps("Replace each variable by its sign.", ...s.why, "The other two expressions are always negative."));
  }),
  T("nb_power_match", "hard", (r) => {
    const [a, n] = pick(r, [[2, 4], [3, 2], [5, 2], [3, 4]]), v = a ** n;
    return drag(r, "Drag the expression that is equal to each value.", [[`$${v}$`, `$(-${a})^{${n}}$`], [`$-${v}$`, `$-${a}^{${n}}$`], [`$\\dfrac{1}{${v}}$`, `$${a}^{-${n}}$`], ["$1$", `$(-${a})^{0}$`]], [`$-${a}^{-${n}}$`, `$${a} \\times (-${n})$`], null,
      steps(`$(-${a})^{${n}}$: the base is $-${a}$ and the exponent is even, so the value is $+${v}$.`, `$-${a}^{${n}}$: only the ${a} is raised to the power, so the value is $-${v}$.`, `$${a}^{-${n}} = \\dfrac{1}{${a}^{${n}}} = \\dfrac{1}{${v}}$`, "Any nonzero base to the exponent 0 is 1."));
  }),
  T("nb_area_exp", "hard", (r) => {
    const c = ri(r, 2, 5), p = ri(r, 2, 4), q = ri(r, 2, 3), k = pick(r, [2, 3, 4].filter((x) => (c * c) % x === 0).concat(1)), s = ri(r, 1, p), g = (c * c) / k, w = `${k === 1 ? "" : k}${pw("x", s)}`;
    return mc(r, `A square has a side length of $${c}${pw("x", p)}${pw("y", q)}$. A rectangle has the same area as the square and a width of $${w}$. Which expression gives the length of the rectangle?`, `$${g === 1 ? "" : g}${pw("x", 2 * p - s)}${pw("y", 2 * q)}$`, [`$${g === 1 ? "" : g}${pw("x", p * p - s + (p === 2 ? 1 : 0))}${pw("y", q * q + (q === 2 ? 1 : 0))}$`, `$${g === 1 ? "" : g}${pw("x", 2 * p + s)}${pw("y", 2 * q)}$`, `$${c * 2 + 1}${pw("x", 2 * p - s)}${pw("y", q)}$`], null,
      steps(`Area of the square: $(${c}${pw("x", p)}${pw("y", q)})^{2} = ${c * c}${pw("x", 2 * p)}${pw("y", 2 * q)}$`, `Length = area ÷ width: $\\dfrac{${c * c}${pw("x", 2 * p)}${pw("y", 2 * q)}}{${w}}$`, `$= ${g === 1 ? "" : g}${pw("x", 2 * p - s)}${pw("y", 2 * q)}$`));
  }),
];
