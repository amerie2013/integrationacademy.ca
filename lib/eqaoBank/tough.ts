// EQAO bank — Level 4 questions for every strand: several linked steps, working
// backwards from a result, or combining two ideas in one question.
import type { Strand } from "../eqao";
import { Built, Rng, Template, dropdown, frac, lead, line, mc, money, ms, num, pick, plus, rd, ri, steps } from "./core";
import { K, boxes, draw, plane, table } from "./figs";

const of = (strand: Strand) => (id: string, build: (r: Rng) => Built): Template => ({ id, strand, difficulty: "hard", build });
const N = of("number"), A = of("algebra"), D = of("data"), G = of("geometry_measurement"), F = of("financial_literacy");
const PI = Math.PI;
const code = (...l: string[]) => "```" + l.join("\n") + "```";

export const TOUGH: Template[] = [
  // ── Number ─────────────────────────────────────────────────
  N("nt_same_base", (r) => {
    const p = ri(r, 2, 5), q = ri(r, 2, 5), s = ri(r, 2, 6), n = 3 * p + 2 * q - s;
    return num(`What value of $n$ makes this equation true?\n$\\dfrac{8^{${p}} \\times 4^{${q}}}{2^{${s}}} = 2^{n}$`, n, 0, null, steps("Write every power with base 2: $8 = 2^{3}$ and $4 = 2^{2}$", `$8^{${p}} = (2^{3})^{${p}} = 2^{${3 * p}}$ and $4^{${q}} = (2^{2})^{${q}} = 2^{${2 * q}}$`, `$\\dfrac{2^{${3 * p}} \\times 2^{${2 * q}}}{2^{${s}}} = 2^{${3 * p}+${2 * q}-${s}} = 2^{${n}}$`, `$n = ${n}$`));
  }),
  N("nt_part_of_part", (r) => {
    const S = pick(r, [400, 500, 600, 800, 1000]), p = pick(r, [40, 45, 60, 65]), q = pick(r, [20, 25, 40]), k = rd((S * p * q) / 10000);
    return Number.isInteger(k)
      ? num(`At a school, ${p}% of the students play a sport. Of the students who play a sport, ${q}% play soccer. If ${k} students play soccer, how many students do NOT play any sport?`, (S * (100 - p)) / 100, 0, null, steps(`Let $S$ be the number of students in the school.`, `Soccer players: $${q / 100} \\times ${p / 100} \\times S = ${k}$`, `$${rd((p * q) / 10000, 4)}S = ${k}$, so $S = ${S}$`, `No sport: $${100 - p}\\%$ of $${S} = ${(S * (100 - p)) / 100}$ students`))
      : num(`At a school, 60% of the students play a sport. Of the students who play a sport, 25% play soccer. If ${S * 0.15} students play soccer, how many students do NOT play any sport?`, S * 0.4, 0, null, steps("Let $S$ be the number of students in the school.", `Soccer players: $0.25 \\times 0.6 \\times S = ${S * 0.15}$`, `$0.15S = ${S * 0.15}$, so $S = ${S}$`, `No sport: $40\\%$ of $${S} = ${S * 0.4}$ students`));
  }),
  N("nt_two_taps", (r) => {
    const [a, b, T, t] = pick(r, [[6, 12, 4, 3], [10, 15, 6, 5], [12, 6, 4, 3], [20, 30, 12, 5], [4, 12, 3, 2], [15, 10, 6, 5]]), rest = rd((1 - t / a) * T);
    return num(`Tap A alone fills a tank in ${a} hours. Tap B alone fills the same tank in ${b} hours. Tap A is opened first. After ${t} hours, Tap B is opened as well, and both taps run until the tank is full. How many hours after Tap A was opened is the tank full?`, rd(t + rest), 0, null,
      steps(`In ${t} hours Tap A fills $\\dfrac{${t}}{${a}} = ${frac(t, a)}$ of the tank, so $${frac(a - t, a)}$ is left.`, `Together, in one hour: $\\dfrac{1}{${a}} + \\dfrac{1}{${b}} = ${frac(1, T)}$ of the tank`, `Time for the rest: $${frac(a - t, a)} \\div ${frac(1, T)} = ${rest}$ h`, `Total: $${t} + ${rest} = ${rd(t + rest)}$ h`));
  }),
  N("nt_per_person", (r) => {
    const k = pick(r, [20000, 25000, 30000, 40000]), m = pick(r, [2, 3, 4, 5, 6]), e = pick(r, [6, 7]), T = m * k * 10 ** e, x = Math.floor(Math.log10(T) + 1e-9);
    return num(`A country has a population of $${m} \\times 10^{${e}}$ people and a public debt of $${rd(T / 10 ** x, 4)} \\times 10^{${x}}$ dollars. The population grows by 25% and the debt stays the same. What is the new debt per person, in dollars?`, k / 1.25, 0, null,
      steps(`New population: $1.25 \\times ${m} \\times 10^{${e}} = ${rd(1.25 * m, 4)} \\times 10^{${e}}$`, `Debt per person: $\\dfrac{${rd(T / 10 ** x, 4)} \\times 10^{${x}}}{${rd(1.25 * m, 4)} \\times 10^{${e}}}$`, `$= ${rd(T / 10 ** x / (1.25 * m), 4)} \\times 10^{${x - e}} = ${k / 1.25}$ dollars per person`));
  }),
  N("nt_round_trip", (r) => {
    const [a, b, L] = pick(r, [[60, 40, 120], [90, 60, 180], [30, 60, 60], [80, 120, 240], [40, 60, 120], [20, 30, 60]]), d = L * pick(r, [1, 2]), t = d / a + d / b;
    return num(`A driver travels ${d} km at an average speed of ${a} km/h and returns by the same road at an average speed of ${b} km/h. What is the average speed for the WHOLE trip, in km/h?`, (2 * d) / t, 0, null, steps(`Time going: $${d} \\div ${a} = ${d / a}$ h`, `Time returning: $${d} \\div ${b} = ${d / b}$ h`, `Average speed $= \\dfrac{\\text{total distance}}{\\text{total time}} = \\dfrac{${2 * d}}{${t}} = ${(2 * d) / t}$ km/h`, `It is not $${(a + b) / 2}$ km/h, because more time is spent at the slower speed.`));
  }),
  N("nt_money_left", (r) => {
    const [a, b, c] = pick(r, [[4, 2, 5], [3, 1, 4], [5, 3, 8], [3, 2, 5], [4, 1, 3], [5, 1, 2]]), u = pick(r, [4, 6, 8, 12]), n = (a - 1) * (c - b), d = a * c, S = d * u, k = n * u;
    return num(`Priya spends $\\dfrac{1}{${a}}$ of her money on a book. She then spends $\\dfrac{${b}}{${c}}$ of the money she has LEFT on lunch. She has ${money(k)} remaining. How much money did she have at the start, in dollars?`, S, 0, null, steps(`After the book: $${frac(a - 1, a)}$ of the money is left.`, `After lunch: $${frac(c - b, c)} \\times ${frac(a - 1, a)} = ${frac(n, d)}$ is left.`, `$${frac(n, d)}M = ${k}$`, `$M = ${k} \\div ${frac(n, d)} = ${S}$, so she had ${money(S)}.`));
  }),
  N("nt_between", (r) => {
    const v = pick(r, [
      { c: "0 < x < 1", t: "0.5", ok: ["$x^{2} < x$", "$\\dfrac{1}{x} > 1$"], bad: ["$\\sqrt{x} < x$", "$x^{3} > x^{2}$"], w: ["$0.5^{2} = 0.25$, which is less than $0.5$", "$\\dfrac{1}{0.5} = 2$, which is greater than 1", "$\\sqrt{0.5} \\approx 0.71$ is greater than $0.5$, and $0.5^{3} = 0.125$ is less than $0.5^{2}$"] },
      { c: "-1 < x < 0", t: "-0.5", ok: ["$x^{3} > x$", "$\\dfrac{1}{x} < x$"], bad: ["$x^{2} < x$", "$x^{2} > 1$"], w: ["$(-0.5)^{3} = -0.125$, which is greater than $-0.5$", "$\\dfrac{1}{-0.5} = -2$, which is less than $-0.5$", "$(-0.5)^{2} = 0.25$, which is greater than $x$ but less than 1"] },
      { c: "x < -1", t: "-2", ok: ["$x^{3} < x$", "$\\dfrac{1}{x} > x$"], bad: ["$x^{2} < 1$", "$x^{3} > \\dfrac{1}{x}$"], w: ["$(-2)^{3} = -8$, which is less than $-2$", "$\\dfrac{1}{-2} = -0.5$, which is greater than $-2$", "$(-2)^{2} = 4$ is greater than 1, and $-8$ is less than $-0.5$"] }]);
    return ms(r, `Suppose $${v.c}$. Select the TWO statements that are ALWAYS true.`, v.ok, v.bad, null, steps(`Test a value in the interval, such as $x = ${v.t}$.`, ...v.w));
  }),

  // ── Algebra ────────────────────────────────────────────────
  A("at_tickets", (r) => {
    const s = ri(r, 6, 9), a = s + ri(r, 4, 8), n = ri(r, 35, 90), m = n + ri(r, 20, 80), T = n + m, M = a * n + s * m;
    return num(`Adult tickets for a play cost ${money(a)} and student tickets cost ${money(s)}. A total of ${T} tickets were sold for ${money(M)}. How many ADULT tickets were sold?`, n, 0, null, steps(`Let $a$ be the number of adult tickets. Then $${T} - a$ student tickets were sold.`, `$${a}a + ${s}(${T} - a) = ${M}$`, `$${a}a + ${s * T} - ${s}a = ${M}$`, `$${a - s}a = ${M - s * T}$`, `$a = ${n}$`));
  }),
  A("at_find_k", (r) => {
    const s = ri(r, 2, 6), k = ri(r, 3, 7), a = ri(r, 1, 5), c = ri(r, 2, k === 2 ? 3 : k - 1), d = k * (s + a) - c * s;
    return num(`The solution of the equation $k(x + ${a}) = ${c}x + ${d}$ is $x = ${s}$. What is the value of $k$?`, k, 0, null, steps(`Substitute $x = ${s}$: $k(${s} + ${a}) = ${c}(${s}) + ${d}$`, `$${s + a}k = ${c * s + d}$`, `$k = ${k}$`));
  }),
  A("at_area_lines", (r) => {
    const m1 = ri(r, 1, 2), m2 = -ri(r, 1, 2), x = ri(r, 2, 4), b1 = ri(r, 0, 2), b2 = b1 + (m1 - m2) * x, y = m1 * x + b1, top = Math.ceil((Math.max(b2, y) + 1) / 2) * 2;
    return num(`The lines $${line(m1, b1)}$ and $${line(m2, b2)}$ and the $y$-axis form a triangle, as shown. What is the area of the triangle, in square units?`, ((b2 - b1) * x) / 2, 0,
      plane({ x: [0, x + 2, 1], y: [0, top, 2], lines: [{ pts: [[0, b1], [x + 2, m1 * (x + 2) + b1]] }, { pts: [[0, b2], [x + 2, m2 * (x + 2) + b2]], color: K.b }], shade: [[0, b1], [x, y], [0, b2]], w: 260, h: 220 }),
      steps(`The lines meet where $${line(m1, b1).slice(4)} = ${line(m2, b2).slice(4)}$.`, `$${lead(m1 - m2, "x")} = ${b2 - b1}$, so $x = ${x}$`, `The base is along the $y$-axis, from ${b1} to ${b2}: $${b2} - ${b1} = ${b2 - b1}$`, `The height is the distance from the $y$-axis to the point where the lines meet: ${x}`, `Area $= \\dfrac{${b2 - b1} \\times ${x}}{2} = ${((b2 - b1) * x) / 2}$ square units`));
  }),
  A("at_parallel_int", (r) => {
    const [a, b] = pick(r, [[2, 3], [3, 2], [3, 4], [4, 3], [5, 2], [2, 5], [3, 5]]), k = pick(r, [1, 2, -1, -2]), p = b * k, q = ri(r, 1, 9), c = a * b * ri(r, 1, 3), y = q + a * k;
    return num(`A line is parallel to $${a}x + ${b}y = ${c}$ and passes through the point $(${p}, ${q})$. What is the $y$-intercept of the line?`, y, 0, null, steps(`Rearrange: $${b}y = -${a}x + ${c}$, so the slope is $${frac(-a, b)}$.`, "Parallel lines have equal slopes.", `Substitute the point: $${q} = ${frac(-a, b)}(${p}) + b$`, `$${q} = ${-a * k} + b$`, `$b = ${q} ${a * k >= 0 ? "+" : "-"} ${Math.abs(a * k)} = ${y}$`));
  }),
  A("at_quad_pattern", (r) => {
    const c = ri(r, 2, 9), n = ri(r, 11, 15);
    return num(`The table shows the number of tiles in the first four figures of a pattern. The pattern continues in the same way. How many tiles are in Figure ${n}?`, n * n + c, 0, table(["Figure", "Tiles"], [1, 2, 3, 4].map((i) => [i, i * i + c])), steps("First differences: 3, 5, 7. They are not constant, so the pattern is non-linear.", "Compare with the square numbers 1, 4, 9, 16.", `Each value is ${c} more than a square number, so Figure $n$ has $n^{2} + ${c}$ tiles.`, `Figure ${n}: $${n}^{2} + ${c} = ${n * n + c}$`));
  }),
  A("at_code_branch", (r) => {
    const n = ri(r, 7, 11), s = ri(r, 5, 14), k = ri(r, 2, 4); let t = s; const tr: string[] = [];
    for (let i = 1; i <= n; i++) { t += i % 2 === 0 ? i : -k; tr.push(String(t)); }
    return num("What is the output of this program?\n" + code(`total = ${s}`, `for i from 1 to ${n}`, "    if i is even", "        total = total + i", "    else", `        total = total - ${k}`, "output total"), t, 0, null, steps(`When i is even, i is added. When i is odd, ${k} is subtracted.`, `total after each repetition: $${tr.join(",\\ ")}$`, `Output: $${t}$`));
  }),
  A("at_code_nested", (r) => {
    const a = ri(r, 3, 5), b = ri(r, 3, 6), rows = Array.from({ length: a }, (_, i) => (i + 1) * b), t = rows.reduce((x, y) => x + y, 0);
    return num("What is the output of this program?\n" + code("total = 0", `for i from 1 to ${a}`, `    repeat ${b} times`, "        total = total + i", "output total"), t, 0, null, steps(`For each value of i, the inside loop adds i exactly ${b} times.`, ...rows.map((v, i) => `i = ${i + 1}: adds $${b} \\times ${i + 1} = ${v}$`), `$${rows.join(" + ")} = ${t}$`));
  }),
  A("at_least_students", (r) => {
    const bus = pick(r, [380, 420, 450, 520]), c = pick(r, [14, 16, 18]), p = c + pick(r, [11, 13, 15]), g = pick(r, [150, 200, 250]), n = Math.ceil((bus + g) / (p - c));
    return num(`A class trip costs ${money(bus)} for the bus plus ${money(c)} for each student. The school charges each student ${money(p)}. What is the least number of students that must go so that the school has at least ${money(g)} left after paying the costs?`, n, 0, null, steps(`Money left: $${p}n - (${bus} + ${c}n) \\ge ${g}$`, `$${p - c}n - ${bus} \\ge ${g}$`, `$${p - c}n \\ge ${bus + g}$`, `$n \\ge ${rd((bus + g) / (p - c))}$, so at least ${n} students must go.`));
  }),
  A("at_same_perimeter", (r) => {
    const x = ri(r, 3, 8), b = ri(r, 1, 6), d0 = ri(r, 1, 6), d = (x + b + d0) % 2 ? d0 + 1 : d0, f = (x + b + d) / 2, s = 2 * x + f;
    return num(`A rectangle has a length of $3x + ${b}$ and a width of $2x + ${d}$. A square with sides of $2x + ${f}$ has the same perimeter as the rectangle. All measures are in centimetres. What is the AREA of the square, in square centimetres?`, s * s, 0, null, steps(`Rectangle: $P = 2(3x + ${b}) + 2(2x + ${d}) = 10x + ${2 * (b + d)}$`, `Square: $P = 4(2x + ${f}) = 8x + ${4 * f}$`, `$10x + ${2 * (b + d)} = 8x + ${4 * f}$`, `$2x = ${2 * x}$, so $x = ${x}$`, `Side of the square: $2(${x}) + ${f} = ${s}$ cm`, `Area: $${s}^{2} = ${s * s}$ cm²`));
  }),
  A("at_catch_up", (r) => {
    const [v, h, w] = pick(r, [[12, 0.5, 18], [60, 1, 80], [16, 0.5, 20], [70, 1, 105], [12, 1, 16], [15, 1, 20], [60, 0.5, 90]]), t = (v * h) / (w - v);
    return num(`Ana leaves home at ${v} km/h. Ben leaves the same home ${h === 1 ? "1 hour" : "30 minutes"} later and follows her at ${w} km/h. How far from home are they, in kilometres, when Ben catches up?`, w * t, 0, null, steps(`Let $t$ be the time, in hours, after Ben leaves. Ana has then travelled for $t + ${h}$ hours.`, `The distances are equal: $${w}t = ${v}(t + ${h})$`, `$${w}t = ${v}t + ${v * h}$`, `$${w - v}t = ${v * h}$, so $t = ${t}$ h`, `Distance: $${w} \\times ${t} = ${w * t}$ km`));
  }),

  // ── Data ───────────────────────────────────────────────────
  D("dt_mean_median", (r) => {
    const x = ri(r, 18, 40), p = ri(r, 7, 11), q = ri(r, 2, 5), s = ri(r, 1, Math.floor((p + q - 1) / 2)), v = [x - p, x - q, x + s, x + p + q - s], t = v.reduce((a, b) => a + b, 0);
    return num(`Five numbers are written in order from least to greatest: $${v[0]},\\ ${v[1]},\\ x,\\ ${v[2]},\\ ${v[3]}$. The mean of the five numbers is equal to their median. What is the value of $x$?`, x, 0, null, steps("The median is the middle number, $x$.", `Mean $=$ median: $\\dfrac{${v[0]} + ${v[1]} + x + ${v[2]} + ${v[3]}}{5} = x$`, `$${t} + x = 5x$`, `$4x = ${t}$, so $x = ${x}$`));
  }),
  D("dt_missing_freq", (r) => {
    let a = 0, b = 0, c = 0, x = 0, n = 0, t = 0;
    do { a = ri(r, 2, 6); b = ri(r, 4, 9); c = ri(r, 3, 9); x = ri(r, 2, 8); n = a + b + c + x; t = b + 2 * c + 3 * x; } while ((t * 10) % n);
    const m = t / n;
    return num(`The table shows the number of pets owned by the students in a class. One frequency is missing. The mean number of pets is ${m}. How many students own 3 pets?`, x, 0, table(["Number of pets", "Number of students"], [[0, a], [1, b], [2, c], [3, "?"]]), steps("Let $x$ be the missing frequency.", `Total number of pets: $0(${a}) + 1(${b}) + 2(${c}) + 3x = ${b + 2 * c} + 3x$`, `Total number of students: $${a + b + c} + x$`, `$${b + 2 * c} + 3x = ${m}(${a + b + c} + x)$`, `$${b + 2 * c} + 3x = ${rd(m * (a + b + c))} + ${m === 1 ? "" : m}x$`, `$${rd(3 - m)}x = ${rd((3 - m) * x)}$`.replace("$1x", "$x"), `$x = ${x}$`));
  }),
  D("dt_removed", (r) => {
    const n = ri(r, 6, 10), m = ri(r, 32, 48), k = pick(r, [1, 2, 3]), up = r() > 0.5, m2 = up ? m + k : m - k, v = n * m - (n - 1) * m2;
    return num(`The mean of ${n} numbers is ${m}. When one of the numbers is removed, the mean of the remaining ${n - 1} numbers is ${m2}. Which number was removed?`, v, 0, null, steps(`Sum of the ${n} numbers: $${n} \\times ${m} = ${n * m}$`, `Sum of the remaining ${n - 1} numbers: $${n - 1} \\times ${m2} = ${(n - 1) * m2}$`, `Removed number: $${n * m} - ${(n - 1) * m2} = ${v}$`));
  }),
  D("dt_fit_backwards", (r) => {
    const m = pick(r, [3, 4, 5]), b = pick(r, [180, 200, 220]), x1 = pick(r, [4, 5, 6]), x2 = pick(r, [15, 18, 20]), x = ri(r, 24, 32), f = (v: number) => b - m * v;
    return num(`A café records the outdoor temperature, $x$, in °C, and the number of hot drinks sold, $y$, each day. The line of best fit passes through $(${x1}, ${f(x1)})$ and $(${x2}, ${f(x2)})$. For what temperature, in °C, does the line predict sales of ${f(x)} hot drinks?`, x, 0, null, steps(`Slope: $m = \\dfrac{${f(x2)} - ${f(x1)}}{${x2} - ${x1}} = \\dfrac{${f(x2) - f(x1)}}{${x2 - x1}} = -${m}$`, `Use $(${x1}, ${f(x1)})$: $${f(x1)} = -${m}(${x1}) + b$, so $b = ${b}$`, `$y = -${m}x + ${b}$`, `$${f(x)} = -${m}x + ${b}$`, `$-${m}x = ${f(x) - b}$, so $x = ${x}$`));
  }),
  D("dt_above_line", (r) => {
    const m = pick(r, [4, 5, 6]), b = pick(r, [40, 45, 48]), names = ["Aisha", "Ben", "Carlos", "Dina"], hs = [2, 4, 6, 8], best = ri(r, 0, 2), gap = hs.map((_, i) => (i === best ? ri(r, 8, 10) : ri(r, -6, 5))), y = hs.map((h, i) => m * h + b + gap[i]);
    return mc(r, `The line of best fit $y = ${m}x + ${b}$ predicts a student's test mark, $y$, from the number of hours studied, $x$. The table shows four students. Which student's mark is the furthest ABOVE the mark that the line predicts?`, names[best], names.filter((_, i) => i !== best), table(["Student", "Hours studied", "Mark (%)"], names.map((n, i) => [n, hs[i], y[i]])), steps("Find the predicted mark for each student and compare it with the real mark.", ...names.map((n, i) => `${n}: predicted $${m}(${hs[i]}) + ${b} = ${m * hs[i] + b}$, actual $${y[i]}$, difference $${gap[i]}$`), `${names[best]} is the furthest above the line.`));
  }),
  D("dt_box_difference", (r) => {
    const n = pick(r, [80, 120, 160, 200]), m = pick(r, [80, 120, 160, 200]), v = pick(r, [60, 65, 70]), a = [v - 20, v, v + 10, v + 18, v + 26], b = [v - 32, v - 20, v - 10, v, v + 15], d = 0.75 * n - 0.25 * m;
    return d > 0
      ? num(`The box plots show the test marks at two schools. ${n} students wrote the test at School A and ${m} students wrote it at School B. About how many MORE students scored above ${v}% at School A than at School B?`, d, 0, boxes([{ label: "School A", five: a }, { label: "School B", five: b }], [20, 100, 10], "Mark (%)"), steps(`At School A, ${v}% is $Q_1$, so about 75% of the students scored above it: $0.75 \\times ${n} = ${0.75 * n}$`, `At School B, ${v}% is $Q_3$, so about 25% of the students scored above it: $0.25 \\times ${m} = ${0.25 * m}$`, `$${0.75 * n} - ${0.25 * m} = ${d}$ students`))
      : num(`The box plots show the test marks at two schools. ${n} students wrote the test at each school. About how many MORE students scored above ${v}% at School A than at School B?`, 0.5 * n, 0, boxes([{ label: "School A", five: a }, { label: "School B", five: b }], [20, 100, 10], "Mark (%)"), steps(`At School A, ${v}% is $Q_1$: about $0.75 \\times ${n} = ${0.75 * n}$ students scored above it.`, `At School B, ${v}% is $Q_3$: about $0.25 \\times ${n} = ${0.25 * n}$ students scored above it.`, `$${0.75 * n} - ${0.25 * n} = ${0.5 * n}$ students`));
  }),
  D("dt_two_models", (r) => {
    const s = pick(r, [40, 50, 60, 80]), n = ri(r, 5, 7), e = s * 2 ** n, l = s + s * n;
    return num(`The table shows the number of bacteria in a sample. Kai says the pattern is linear. Maya says the number doubles every hour. Both models match the table. How much greater is Maya's prediction than Kai's prediction for hour ${n}?`, e - l, 0, table(["Hour", "Bacteria"], [[0, s], [1, 2 * s]]), steps(`Kai (linear): add ${s} each hour. $${s} + ${s}(${n}) = ${l}$`, `Maya (doubling): $${s} \\times 2^{${n}} = ${s} \\times ${2 ** n} = ${e}$`, `Difference: $${e} - ${l} = ${e - l}$`));
  }),
  D("dt_two_way", (r) => {
    const [b, w] = pick(r, [[30, 20], [45, 15], [36, 44], [24, 36], [63, 27]]), a = ri(r, 21, 58), c = ri(r, 21, 58), p = (100 * b) / (b + w);
    return num("The table shows how students get to school. Some values are missing. What percent of the GRADE 10 students take the bus?", p, 0, table(["", "Bus", "Walk"], [["Grade 9", a, c], ["Grade 10", "?", "?"], ["Total", a + b, c + w]]), steps(`Grade 10, bus: $${a + b} - ${a} = ${b}$`, `Grade 10, walk: $${c + w} - ${c} = ${w}$`, `Total in Grade 10: $${b} + ${w} = ${b + w}$`, `$\\dfrac{${b}}{${b + w}} \\times 100 = ${p}\\%$`));
  }),
  D("dt_weighted", (r) => {
    const a = pick(r, [65, 70, 75, 80]), x = a + pick(r, [5, 10, 15]), T = rd(0.8 * a + 0.2 * x);
    return num(`A final mark is made up of 80% term work and 20% final test. Omar has ${a}% in term work and wants a final mark of ${T}%. What mark does he need on the final test, in percent?`, x, 0, null, steps(`$0.80(${a}) + 0.20x = ${T}$`, `$${0.8 * a} + 0.20x = ${T}$`, `$0.20x = ${rd(T - 0.8 * a)}$`, `$x = ${x}$, so he needs ${x}%.`));
  }),

  // ── Geometry and Measurement ───────────────────────────────
  G("gt_two_triangles", (r) => {
    const k = pick(r, [1, 2, 3]), per = r() > 0.5, [a, b, c, d, e] = [3 * k, 4 * k, 5 * k, 12 * k, 13 * k], ar = (a * b + c * d) / 2;
    return num(`In the figure, angle B and angle ACD are right angles. AB = ${a} cm, BC = ${b} cm and CD = ${d} cm. What is the ${per ? "PERIMETER of quadrilateral ABCD, in centimetres" : "AREA of quadrilateral ABCD, in square centimetres"}?`, per ? a + b + d + e : ar, 0,
      draw(260, 195, [{ poly: [[40, 118], [40, 160], [96, 160], [197, 26]] }, { seg: [[40, 118], [96, 160]], dash: true }, { right: [40, 160] }, { raw: `<path d="M88 154L94 146L102 152" fill="none" stroke="${K.ink}" stroke-width="1.2"/>` }, { t: "A", at: [36, 112], anchor: "end" }, { t: "B", at: [32, 172], anchor: "end" }, { t: "C", at: [100, 176] }, { t: "D", at: [204, 24], anchor: "start" }, { t: `${a} cm`, at: [32, 143], anchor: "end" }, { t: `${b} cm`, at: [66, 180] }, { t: `${d} cm`, at: [156, 104], anchor: "start" }], 300),
      steps(`Triangle ABC: $AC = \\sqrt{${a}^{2} + ${b}^{2}} = ${c}$ cm`, ...(per ? [`Triangle ACD: $AD = \\sqrt{${c}^{2} + ${d}^{2}} = ${e}$ cm`, `AC is inside the figure, so it is not part of the perimeter.`, `$P = ${a} + ${b} + ${d} + ${e} = ${a + b + d + e}$ cm`] : [`Area of ABC: $\\dfrac{${a} \\times ${b}}{2} = ${(a * b) / 2}$ cm²`, `Area of ACD: $\\dfrac{${c} \\times ${d}}{2} = ${(c * d) / 2}$ cm²`, `Total: $${(a * b) / 2} + ${(c * d) / 2} = ${ar}$ cm²`])));
  }),
  G("gt_cone_slant", (r) => {
    const [R, h, s] = pick(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [4, 3, 5], [8, 6, 10]]), V = rd((PI * R * R * h) / 3, 1);
    return num(`A cone has a diameter of ${2 * R} cm. The distance from its tip to the edge of its base, measured along the side, is ${s} cm. What is the volume of the cone, in cubic centimetres? Round to one decimal place.`, V, Math.max(0.1, rd(V * 0.001, 2)), draw(240, 185, [{ raw: `<path d="M50 140L120 20L190 140A70 19 0 0 1 50 140" fill="${K.fill}" stroke="${K.ink}" stroke-width="1.7"/><path d="M50 140A70 19 0 0 1 190 140" fill="none" stroke="${K.ink}" stroke-width="1.7" stroke-dasharray="4 4"/>` }, { t: `${s} cm`, at: [164, 76], anchor: "start" }, { t: `${2 * R} cm`, at: [120, 180] }], 260), steps(`Radius: $${2 * R} \\div 2 = ${R}$ cm`, `The radius, the height and the slanted side form a right triangle: $h = \\sqrt{${s}^{2} - ${R}^{2}} = ${h}$ cm`, `$V = \\dfrac{1}{3}\\pi(${R})^{2}(${h})$`, `$V \\approx ${V}$ cm³`));
  }),
  G("gt_melt", (r) => {
    const [R, H, q, h] = pick(r, [[6, 10, 2, 5], [6, 8, 3, 4], [8, 9, 2, 6], [10, 6, 5, 4], [4, 15, 2, 9], [6, 12, 2, 9]]), n = (3 * R * R * H) / (q * q * h);
    return num(`A solid metal cylinder with a radius of ${R} cm and a height of ${H} cm is melted. All the metal is used to make small cones, each with a radius of ${q} cm and a height of ${h} cm. How many cones can be made?`, n, 0, null, steps(`Cylinder: $V = \\pi(${R})^{2}(${H}) = ${R * R * H}\\pi$ cm³`, `One cone: $V = \\dfrac{1}{3}\\pi(${q})^{2}(${h}) = ${frac(q * q * h, 3)}\\pi$ cm³`, `$${R * R * H}\\pi \\div ${frac(q * q * h, 3)}\\pi = ${n}$ cones`));
  }),
  G("gt_isosceles_x", (r) => {
    const e = ri(r, 115, 140), x = ri(r, 14, 28), b = e - 3 * x, d = 2 * e - 180 - 2 * x, t = `2x${plus(d)}`;
    return num("In triangle ABC, AB = AC. Side BC is extended to D. The expressions show the measures of two angles, in degrees. What is the value of $x$?", x, 0,
      draw(320, 180, [{ poly: [[40, 145], [120, 20], [200, 145]] }, { seg: [[200, 145], [300, 145]] }, { raw: `<path d="M75 79l10 7M155 86l10 -7" stroke="${K.ink}" stroke-width="1.8"/>` }, { t: "A", at: [120, 14] }, { t: "B", at: [32, 160] }, { t: "C", at: [200, 163] }, { t: "D", at: [300, 163] }, { t: `(${t})°`, at: [134, 30], anchor: "start" }, { t: `(3x + ${b})°`, at: [212, 136], anchor: "start" }], 360),
      steps(`Angle ACB and the exterior angle form a straight line: $\\angle ACB = 180 - (3x + ${b}) = ${180 - b} - 3x$`, "Equal sides are opposite equal angles, so angle ABC has the same measure.", "The exterior angle equals the sum of the two interior angles that are not beside it:", `$3x + ${b} = (${t}) + (${180 - b} - 3x)$`, `$3x + ${b} = ${180 - b + d} - x$`, `$4x = ${180 - 2 * b + d}$, so $x = ${x}$`));
  }),
  G("gt_square_in_circle", (r) => {
    const R = ri(r, 4, 12), v = rd(PI * R * R - 2 * R * R, 1);
    return num(`The four corners of a square are on a circle with a radius of ${R} cm. What is the area of the shaded region, in square centimetres? Round to one decimal place.`, v, Math.max(0.1, rd(R * R * 0.002, 2)), draw(200, 180, [{ raw: `<circle cx="100" cy="90" r="75" fill="${K.a}" stroke="${K.ink}" stroke-width="1.7"/>` }, { poly: [[47, 37], [153, 37], [153, 143], [47, 143]], fill: "#fff" }, { seg: [[100, 90], [153, 37]], dash: true }, { t: `${R} cm`, at: [104, 60] }], 210), steps(`Circle: $\\pi(${R})^{2} \\approx ${rd(PI * R * R)}$ cm²`, `The diagonal of the square is a diameter: $2 \\times ${R} = ${2 * R}$ cm`, `If the side is $s$: $s^{2} + s^{2} = ${2 * R}^{2}$, so $2s^{2} = ${4 * R * R}$ and $s^{2} = ${2 * R * R}$ cm², which is the area of the square.`, `Shaded: $${rd(PI * R * R)} - ${2 * R * R} \\approx ${v}$ cm²`));
  }),
  G("gt_scale_back", (r) => {
    const [l, w, h] = pick(r, [[2, 3, 4], [2, 3, 5], [3, 4, 5], [2, 4, 5], [2, 5, 6]]), k = pick(r, [2, 3, 4]), V = l * w * h, S = 2 * (l * w + l * h + w * h);
    return num(`A box in the shape of a rectangular prism has a volume of ${V} cm³ and a surface area of ${S} cm². Every dimension is multiplied by the same number, and the new volume is ${V * k ** 3} cm³. What is the new surface area, in square centimetres?`, S * k * k, 0, null, steps(`The volume is multiplied by $${V * k ** 3} \\div ${V} = ${k ** 3}$.`, `If each dimension is multiplied by $k$, the volume is multiplied by $k^{3}$: $k^{3} = ${k ** 3}$, so $k = ${k}$.`, `The surface area is multiplied by $k^{2} = ${k * k}$.`, `New surface area: $${S} \\times ${k * k} = ${S * k * k}$ cm²`));
  }),
  G("gt_pipe", (r) => {
    const R = ri(r, 4, 9), t = pick(r, [0.5, 1]), L = pick(r, [1.5, 2, 3]), q = R - t, V = rd(PI * (R * R - q * q) * L * 100, 0);
    return num(`A hollow metal pipe is ${L} m long. Its outside diameter is ${2 * R} cm, and the metal is ${t} cm thick. What volume of metal is in the pipe, in cubic centimetres? Round to the nearest whole number.`, V, Math.ceil(V * 0.001) + 1, draw(200, 170, [{ raw: `<circle cx="100" cy="78" r="62" fill="${K.fill}" stroke="${K.ink}" stroke-width="1.7"/><circle cx="100" cy="78" r="48" fill="#fff" stroke="${K.ink}" stroke-width="1.7"/>` }, { seg: [[38, 78], [162, 78]], dash: true, color: K.a }, { t: `${2 * R} cm`, at: [100, 72] }, { t: "End view", at: [100, 162] }], 210), steps(`Length: $${L} \\text{ m} = ${L * 100}$ cm`, `Outside radius: $${R}$ cm; inside radius: $${R} - ${t} = ${q}$ cm`, `$V = \\pi(${R})^{2}(${L * 100}) - \\pi(${q})^{2}(${L * 100})$`, `$V = \\pi(${rd(R * R - q * q)})(${L * 100}) \\approx ${V}$ cm³`));
  }),

  // ── Financial Literacy ─────────────────────────────────────
  F("ft_monthly", (r) => {
    const p = pick(r, [12000, 15000, 18000, 24000]), d = pick(r, [10, 15, 20]), i = pick(r, [5, 6, 7]), n = pick(r, [3, 4, 5]), b = p * (1 - d / 100), t = rd(b * (1 + (i * n) / 100)), m = rd(t / (12 * n));
    return num(`A car costs ${money(p)}. The buyer makes a ${d}% down payment and borrows the rest at ${i}% simple interest per year for ${n} years. The loan and the interest are paid back in equal monthly payments. What is each monthly payment, in dollars? Round to the nearest cent.`, m, 0.02, null, steps(`Amount borrowed: $${rd(1 - d / 100)} \\times ${p} = ${b}$`, `Interest: $I = Prt = ${b} \\times ${i / 100} \\times ${n} = ${rd(t - b)}$`, `Total to pay back: $${b} + ${rd(t - b)} = ${t}$`, `Number of payments: $12 \\times ${n} = ${12 * n}$`, `Each payment: $${t} \\div ${12 * n} \\approx ${m.toFixed(2)}$`));
  }),
  F("ft_years_to_goal", (r) => {
    const p = pick(r, [1000, 2000, 4000, 5000]), i = pick(r, [5, 6, 7, 8]), g = p * pick(r, [1.3, 1.4, 1.5]), v = [p]; while (v[v.length - 1] < g) v.push(rd(v[v.length - 1] * (1 + i / 100)));
    const n = v.length - 1;
    return num(`${money(p)} is invested at ${i}% per year, compounded annually. After how many whole years is the investment worth at least ${money(rd(g))} for the first time?`, n, 0, null, steps(`Multiply by $${1 + i / 100}$ for each year: $A = ${p}(${1 + i / 100})^{n}$`, `After ${n - 1} years: $${p}(${1 + i / 100})^{${n - 1}} \\approx ${rd(p * (1 + i / 100) ** (n - 1))}$, which is not enough.`, `After ${n} years: $${p}(${1 + i / 100})^{${n}} \\approx ${rd(p * (1 + i / 100) ** n)}$, which is enough.`, `The answer is ${n} years.`));
  }),
  F("ft_phone_plans", (r) => {
    const c = pick(r, [600, 700, 800, 900]), a = pick(r, [35, 40, 45]), b = a + pick(r, [28, 30, 45, 48]), A1 = c * 1.13 + 24 * a, B1 = 24 * b, d = rd(Math.abs(A1 - B1)), lo = A1 < B1 ? "A" : "B";
    return dropdown(r, `Leah compares two ways to get a phone for 2 years.\nPlan A: buy the phone for ${money(c)} plus 13% tax, and pay ${money(a)} per month for service\nPlan B: get the phone for no extra cost, and pay ${money(b)} per month for service`, "Over 2 years, Plan {0} costs less, and it saves {1}.", [[lo, lo === "A" ? "B" : "A"], [money(d), money(rd(Math.abs(c + 24 * a - B1)) || d + 50), money((b - a) * 24), money(rd(d + 24))]], null, steps(`Plan A: $1.13 \\times ${c} + 24 \\times ${a} = ${rd(c * 1.13)} + ${24 * a} = ${rd(A1)}$`, `Plan B: $24 \\times ${b} = ${B1}$`, `Plan ${lo} costs less by $${rd(Math.max(A1, B1))} - ${rd(Math.min(A1, B1))} = ${d}$.`));
  }),
  F("ft_overtime", (r) => {
    const w = pick(r, [18, 20, 22, 24]), h = ri(r, 46, 52), d = pick(r, [18, 20, 22, 25]), x = h - 44, g = 44 * w + x * 1.5 * w, n = rd(g * (1 - d / 100));
    return num(`An employee earns ${money(w)} per hour for the first 44 hours in a week and 1.5 times that rate for each hour after that. This week the employee worked ${h} hours. Deductions are ${d}% of the total pay. How much money does the employee take home, in dollars? Round to the nearest cent.`, n, 0.02, null, steps(`Regular pay: $44 \\times ${w} = ${44 * w}$`, `Overtime: $${x} \\times 1.5 \\times ${w} = ${x * 1.5 * w}$`, `Total pay: $${44 * w} + ${x * 1.5 * w} = ${g}$`, `Take-home pay: $${rd(1 - d / 100)} \\times ${g} = ${n}$`));
  }),
  F("ft_split", (r) => {
    const T = pick(r, [5000, 6000, 8000, 10000]), a = pick(r, [6, 7, 8]), b = pick(r, [3, 4]), x = T * pick(r, [0.2, 0.3, 0.4, 0.6, 0.7]), I = rd((a * x + b * (T - x)) / 100);
    return num(`${money(T)} is split between two investments that pay simple interest. Investment A pays ${a}% per year and Investment B pays ${b}% per year. After 1 year, the total interest is ${money(I)}. How much money was put in Investment A, in dollars?`, x, 0.5, null, steps(`Let $x$ be the amount in Investment A. Then $${T} - x$ is in Investment B.`, `$${a / 100}x + ${b / 100}(${T} - x) = ${I}$`, `$${a / 100}x + ${rd((b * T) / 100)} - ${b / 100}x = ${I}$`, `$${rd((a - b) / 100)}x = ${rd(I - (b * T) / 100)}$`, `$x = ${x}$, so ${money(x)} was put in Investment A.`));
  }),
  F("ft_equal_value", (r) => {
    const n = ri(r, 4, 7), la = pick(r, [2400, 2600, 2800]), lb = la - pick(r, [600, 800, 1000]), end = pick(r, [6000, 8000, 9000]), a = end + la * n, b = end + lb * n;
    return num(`Car A is worth ${money(a)} and loses ${money(la)} of its value each year. Car B is worth ${money(b)} and loses ${money(lb)} of its value each year. What is the value of each car, in dollars, when the two cars are worth the same amount?`, end, 0, null, steps(`Car A: $V = ${a} - ${la}t$; Car B: $V = ${b} - ${lb}t$`, `$${a} - ${la}t = ${b} - ${lb}t$`, `$${a - b} = ${la - lb}t$, so $t = ${n}$ years`, `$V = ${a} - ${la}(${n}) = ${end}$, so each car is worth ${money(end)}.`));
  }),
  F("ft_bake_sale", (r) => {
    const n = pick(r, [80, 120, 160, 200]), c = pick(r, [0.5, 0.6, 0.75]), s = pick(r, [2, 2.5, 3]), f = pick(r, [15, 20, 25]), q = n * 0.75, e = n * 0.25, R = q * s + (e * s) / 2, C = n * c + f;
    return num(`A club buys ${n} cookies for ${money(c)} each and pays ${money(f)} to rent a table. It sells 75% of the cookies for ${money(s)} each. It sells the rest at half of that price. What is the club's profit, in dollars?`, rd(R - C), 0, null, steps(`Costs: $${n} \\times ${c} + ${f} = ${C}$`, `Full price: $${q} \\times ${s} = ${q * s}$`, `Half price: $${e} \\times ${s / 2} = ${(e * s) / 2}$`, `Profit: $${q * s} + ${(e * s) / 2} - ${C} = ${rd(R - C)}$, so ${money(rd(R - C))}`));
  }),
];
