// EQAO bank — D. Data (one- and two-variable data, box plots, scatter plots, mathematical modelling).
import { Built, Rng, Template, drag, dropdown, mc, ms, num, pick, rd, ri, shuffle, steps } from "./core";
import { K, P, boxes, plane, table } from "./figs";

const T = (id: string, difficulty: Template["difficulty"], build: (r: Rng) => Built): Template => ({ id, strand: "data", difficulty, build });
const jit = (r: Rng, s: number) => (r() - 0.5) * 2 * s;

export const DATA: Template[] = [
  // ── easier ─────────────────────────────────────────────────
  T("db_corr_word", "easy", (r) => {
    const [q, a, w] = pick(r, [
      ["the outdoor temperature and the amount of heating fuel used by a house", "negative", "As the temperature increases, less heating fuel is needed."],
      ["the number of hours worked and the pay earned at an hourly job", "positive", "As the hours increase, the pay increases."],
      ["a student's shoe size and the last digit of the student's phone number", "none", "The two quantities are unrelated."],
      ["the distance driven since the last fill-up and the fuel left in the tank", "negative", "As the distance increases, the fuel left decreases."]]);
    const L: Record<string, string> = { positive: "a positive correlation", negative: "a negative correlation", none: "no correlation" };
    return mc(r, `What type of correlation would be expected between ${q}?`, L[a], [...Object.values(L).filter((v) => v !== L[a]), "a correlation that changes every day"], null, w);
  }),
  T("db_privacy", "easy", (r) => mc(r, pick(r, ["A fitness app collects the location, heart rate and sleep times of millions of users.", "A store's loyalty program records everything that each customer buys."]) + " Which is a possible NEGATIVE consequence of collecting this much data?", "Personal information could be stolen or shared without permission.", ["Trends can be found more easily.", "The company can improve its services.", "Larger samples give more reliable averages."], null, steps("The other three options are benefits of having a lot of data.", "Storing personal data creates a risk to privacy."))),

  // ── medium ─────────────────────────────────────────────────
  T("db_iqr", "medium", (r) => {
    const s = Array.from({ length: 7 }, () => 0); s[0] = ri(r, 3, 12); for (let i = 1; i < 7; i++) s[i] = s[i - 1] + ri(r, 1, 6);
    return num(`The number of text messages sent by seven students in one day is shown.\n$${shuffle(r, s).join(",\\ ")}$\nWhat is the interquartile range of the data?`, s[5] - s[1], 0, null, steps(`In order: $${s.join(",\\ ")}$`, `Median $= ${s[3]}$`, `$Q_1$ is the median of the lower half: ${s[1]};  $Q_3$ is the median of the upper half: ${s[5]}`, `IQR $= Q_3 - Q_1 = ${s[5]} - ${s[1]} = ${s[5] - s[1]}$`));
  }),
  T("db_cause", "medium", (r) => {
    const [a, b, c] = pick(r, [["ice cream sales", "the number of sunburns", "hot, sunny weather"], ["the number of fire trucks at a fire", "the cost of the damage", "the size of the fire"], ["shoe size of children", "their reading level", "the age of the children"]]);
    return mc(r, `A study finds a strong positive correlation between ${a} and ${b}. Which conclusion is the most reasonable?`, `Another variable, such as ${c}, may explain both.`, [`An increase in ${a} causes an increase in ${b}.`, "There must be an error, because the two are not related.", `As one variable increases, the other decreases.`], null, steps("Correlation does not prove that one variable causes the other.", `Here a third variable, ${c}, affects both.`));
  }),
  T("db_sample", "medium", (r) => {
    const n = pick(r, [800, 1000, 1200]);
    return mc(r, `A school of ${n} students wants to know whether students would buy breakfast in the cafeteria. Which plan would give the most reliable information?`, "surveying 100 students chosen at random from a list of all the students", ["surveying 100 students who are already in the cafeteria in the morning", "surveying every student on the basketball team", "posting an online poll and using the answers of whoever responds"], null, steps("A good sample represents the whole population.", "A random sample gives every student the same chance of being chosen; the other three plans favour certain groups, so they are biased."));
  }),
  T("db_daylight", "medium", (r) => {
    const mx = pick(r, [15, 16, 17]), mn = 24 - mx, mid = 12, amp = mx - mid, y0 = pick(r, [2022, 2023, 2024]), pts = Array.from({ length: 109 }, (_, i): P => [i / 36, mid - amp * Math.cos((2 * Math.PI * i) / 36)]);
    return dropdown(r, `The graph shows three years of data about the number of hours of daylight each day in a town. Year 0 is January 1, ${y0}.`, `In ${y0 + 4}, the greatest number of daylight hours in a day is expected to be about {0}, and the least is expected to be about {1}.`, [[`${mx} hours`, `${mx + 5} hours`, `${mid} hours`], [`${mn} hours`, "0 hours", `${mid} hours`]], plane({ x: [0, 3, 1], y: [0, 20, 4], lines: [{ pts }], xlab: "Time (years)", ylab: "Daylight (hours)", w: 330 }),
      steps("The pattern repeats every year, so the same maximum and minimum are expected each year.", `Maximum ≈ ${mx} h, minimum ≈ ${mn} h`));
  }),
  T("db_misleading", "medium", (r) => {
    const a = ri(r, 480, 490), b = a + ri(r, 12, 18), lo = 470;
    return mc(r, `The table shows a company's sales. A poster shows these sales in a bar graph whose vertical axis starts at ${lo} instead of 0. How does this affect the graph?`, "It makes the increase in sales look much greater than it really is.", ["It makes the increase in sales look smaller than it really is.", "It changes the actual values of the sales.", "It has no effect on how the increase looks."], table(["Year", "Sales (thousands of $)"], [["2024", a], ["2025", b]]),
      steps(`The real increase is only about $${rd(((b - a) / a) * 100, 1)}\\%$.`, `With an axis starting at ${lo}, the bars have heights of ${a - lo} and ${b - lo} units, so the second bar looks about ${rd((b - lo) / (a - lo), 1)} times as tall.`));
  }),
  T("db_assumption", "medium", (r) => {
    const g = pick(r, [120, 150, 200]), s = pick(r, [4000, 5200, 6100]);
    return mc(r, `A town has ${s} people. A planner uses the model $P = ${s} + ${g}n$ to predict the population $n$ years from now. Which assumption does this model make?`, `The population will grow by the same number of people every year.`, ["The population will grow by the same percent every year.", "The population will stop growing after a few years.", "No one will ever move away from the town."], null, steps(`The model is linear: it adds ${g} people for each year.`, "A constant percent growth would need a non-linear model."));
  }),

  // ── hard ───────────────────────────────────────────────────
  T("db_box_match", "hard", (r) => {
    const mn = ri(r, 3, 6), q1 = mn + ri(r, 3, 4), md = q1 + ri(r, 3, 4), q3 = md + ri(r, 4, 6), mx = q3 + ri(r, 2, 5), s = (a: number[]) => a.join(", ");
    const A = [mn, q1, md - 1, md + 1, q3, mx], B = [mn, q1, md - 1, md, md + 2, q3, mx], C = [mn, q1, q1 + 1, md + 2, md + 3, q3, mx], D = [mn, mn + 1, q1, md, q3, mx - 1, mx];
    return ms(r, "The box plot represents the number of hours of community involvement completed by some students. Select the TWO data sets that could be represented by this box plot.", [s(A), s(B)], [s(C), s(D)], boxes([{ five: [mn, q1, md, q3, mx] }], [0, Math.ceil(mx / 4) * 4, 2], "Hours"),
      steps(`From the box plot: minimum ${mn}, $Q_1 = ${q1}$, median ${md}, $Q_3 = ${q3}$, maximum ${mx}.`, `${s(A)}: median $= \\dfrac{${md - 1} + ${md + 1}}{2} = ${md}$, $Q_1 = ${q1}$, $Q_3 = ${q3}$, so it matches.`, `${s(B)}: median ${md}, $Q_1 = ${q1}$, $Q_3 = ${q3}$, so it matches.`, `${s(C)}: the median is ${md + 2}, not ${md}.`, `${s(D)}: $Q_1 = ${mn + 1}$, not ${q1}.`));
  }),
  T("db_box_compare", "hard", (r) => {
    const a = [40 + ri(r, 0, 4) * 2, 56, 66 + ri(r, 0, 2) * 2, 78, 92], m2 = a[2] + 6, b = [50, 64, m2, 82, 88 + ri(r, 0, 2)];
    return ms(r, "The box plots show the test marks of two classes. Select the TWO statements that must be true.", ["The median mark of Class B is greater than that of Class A.", "The middle 50% of the marks are more spread out in Class A than in Class B."], ["Class B has more students than Class A.", `More than half of Class A scored above ${a[2] + 2}%.`], boxes([{ label: "Class A", five: a }, { label: "Class B", five: b }], [30, 100, 10], "Mark (%)"),
      steps(`Medians: Class A ${a[2]}, Class B ${m2}.`, `IQR of Class A $= 78 - 56 = 22$; IQR of Class B $= 82 - 64 = 18$`, "A box plot does not show how many students are in a class.", `Only half of Class A scored above the median, ${a[2]}%, so no more than half can be above ${a[2] + 2}%.`));
  }),
  T("db_box_count", "medium", (r) => {
    const n = pick(r, [80, 120, 160, 200]), five = [10, 25, 40, 60, 85].map((v) => v + pick(r, [0, 5])), v = pick(r, [0, 1, 2]);
    const [txt, f, w] = [[`more than ${five[1]} minutes`, 0.75, "above $Q_1$ is 75% of the data"], [`between ${five[1]} and ${five[3]} minutes`, 0.5, "between $Q_1$ and $Q_3$ is 50% of the data"], [`more than ${five[3]} minutes`, 0.25, "above $Q_3$ is 25% of the data"]][v] as [string, number, string];
    return num(`The box plot represents the daily screen time of ${n} students. About how many of the students have a screen time of ${txt}?`, n * f, 0, boxes([{ five }], [0, 100, 10], "Screen time (minutes)"), steps("Each section of a box plot represents about 25% of the data, even when the sections have different lengths.", `${w[0].toUpperCase() + w.slice(1)}.`, `$${f} \\times ${n} = ${n * f}$ students`));
  }),
  T("db_outlier_towns", "hard", (r) => {
    const line = (x: number) => 4 - (x - 42) * 1.1, base = [42, 45, 47, 50, 53].map((x): P => [x, rd(line(x) + jit(r, 0.7), 1)]), names = shuffle(r, ["Ashbury", "Brookdale", "Cedarville", "Dunmore", "Elmstead"]).slice(0, 4);
    const xs = shuffle(r, [43, 46, 49, 51]), o = ri(r, 0, 3), up = line(xs[o]) < -2, rows = xs.map((x, i) => [names[i], x, rd(line(x) + (i === o ? (up ? 6 : -6.5) : jit(r, 0.5)), 1)] as [string, number, number]);
    return mc(r, "The scatter plot shows the latitude and the average March temperature of five communities. The table gives the same information for four more communities.\nWhich community in the table would be an outlier if it were added to the graph?", names[o], names.filter((_, i) => i !== o), (() => {
      const g = plane({ x: [40, 54, 2], y: [-14, 6, 4], pts: base.map((at) => ({ at })), xlab: "Latitude (degrees)", ylab: "Temperature (°C)" }) as { svg: string }, t = table(["Community", "Latitude", "Temp. (°C)"], rows) as { svg: string };
      return { type: "svg" as const, svg: `<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:center">${g.svg.replace("width:400px", "width:340px")}${t.svg}</div>` };
    })(), steps("The points on the graph follow a decreasing linear trend: about 1 °C colder for each degree of latitude.", ...rows.map((x) => `${x[0]}: the trend predicts about ${rd(line(x[1]), 0)} °C and the table shows ${x[2]} °C.`), `${names[o]} is far from the trend.`));
  }),
  T("db_fit_predict", "hard", (r) => {
    const m = pick(r, [4, 5, 6]), b = pick(r, [30, 35, 40]), X = ri(r, 8, 9), pts = [1, 2, 3, 4, 5, 6].map((x): P => [x, rd(m * x + b + jit(r, 4), 0)]), top = 100;
    return dropdown(r, "The scatter plot shows the number of hours that students studied and their test marks. A line of best fit is drawn through the two labelled points.", `The slope of the line means that the predicted mark increases by {0}% for each extra hour. For a student who studies for ${X} hours, the line predicts a mark of {1}%.`, [[m, m + 2, b, m * 2], [m * X + b, m * X, m * X + b - m, m * X + b + 2 * m]],
      plane({ x: [0, 10, 1], y: [0, top, 10], lines: [{ pts: [[0, b], [10, m * 10 + b]] }], pts: [...pts.map((at) => ({ at })), { at: [0, b] as P, label: `(0, ${b})`, color: K.red }, { at: [5, 5 * m + b] as P, label: `(5, ${5 * m + b})`, color: K.red }], xlab: "Hours studied", ylab: "Mark (%)" }),
      steps(`Slope $= \\dfrac{${5 * m + b} - ${b}}{5 - 0} = ${m}$`, `Line of best fit: $y = ${m}x + ${b}$`, `When $x = ${X}$: $y = ${m}(${X}) + ${b} = ${m * X + b}$`));
  }),
  T("db_extrapolate", "medium", (r) => {
    const m = pick(r, [5, 6, 7]), b = pick(r, [75, 78, 80]), x = pick(r, [30, 35, 40]);
    return mc(r, `The heights, $h$, in centimetres, of children aged 2 to 12 are modelled by $h = ${m}a + ${b}$, where $a$ is the age in years. The model predicts a height of ${m * x + b} cm for a person aged ${x}. Which statement best explains this result?`, `The model is not reliable for age ${x}, because that age is far outside the data.`, ["The calculation is wrong, because a linear model can never give a large value.", "The correlation between age and height for these children must be negative.", `The model is reliable, so a person aged ${x} will be that tall.`], null, steps(`The calculation is correct: $${m}(${x}) + ${b} = ${m * x + b}$`, "But the data only covers ages 2 to 12. Predicting far beyond the data (extrapolating) assumes that growth never stops, which is false."));
  }),
  T("db_r_drag", "hard", (r) => {
    const p = pick(r, [0.94, 0.96, 0.98]), n = pick(r, [-0.91, -0.93, -0.95]), w = pick(r, [0.42, 0.45, 0.5]);
    return drag(r, "Drag the correlation coefficient, $r$, that best matches each description of a scatter plot.", [["points very close to a line that rises from left to right", `$r = ${p}$`], ["points very close to a line that falls from left to right", `$r = ${n}$`], ["points that rise from left to right but are widely scattered", `$r = ${w}$`], ["points with no visible pattern", `$r = 0.03$`]], [`$r = -${w}$`], null,
      steps("The sign of $r$ gives the direction: positive rises, negative falls.", "The closer $r$ is to $1$ or $-1$, the closer the points are to a line.", "A value near $0$ means there is no linear pattern."));
  }),
  T("db_mean_needed", "hard", (r) => {
    const n = ri(r, 4, 5), m = ri(r, 70, 76), up = ri(r, 2, 3), x = (n + 1) * (m + up) - n * m;
    return num(`After ${n} tests, Nadia's mean mark is ${m}%. What mark, in percent, must she get on the next test to raise her mean to exactly ${m + up}%?`, x, 0, null, steps(`Total of the first ${n} tests: $${n} \\times ${m} = ${n * m}$`, `Total needed for ${n + 1} tests: $${n + 1} \\times ${m + up} = ${(n + 1) * (m + up)}$`, `Next mark: $${(n + 1) * (m + up)} - ${n * m} = ${x}$`));
  }),
  T("db_outlier_effect", "hard", (r) => {
    const b = ri(r, 14, 18), v = [b, b + 1, b + 2, b + 2, b + 3, b + 4], big = pick(r, [60, 75, 80]), u = v.reduce((a, c) => a + c, 0), m1 = rd(u / 6, 1), m2 = rd((u + big) / 7, 1);
    return dropdown(r, `The hourly wages, in dollars, of six workers are ${v.join(", ")}. The manager, who earns ${big} dollars per hour, is then included in the data.`, "Including the manager's wage increases the {0} the most. The best measure of a typical wage is now the {1}.", [["mean", "median", "lower quartile"], ["median", "mean", "maximum"]], null,
      steps(`Mean: from ${m1} to ${m2} dollars`, `Median: $${b + 2}$ dollars before and $${b + 2}$ dollars after`, "An outlier pulls the mean toward it but hardly changes the median, so the median is the better description."));
  }),
  T("db_model_choice", "medium", (r) => {
    const s = pick(r, [40, 50, 80]), v = pick(r, [0, 1, 2]), f = [(x: number) => s + 12 * x, (x: number) => s * 2 ** x, (x: number) => s + 3 * x * x][v];
    const A = ["a linear model, because the first differences are constant", "an exponential model, because each value is the previous value multiplied by the same number", "a quadratic model, because the second differences are constant"], ys = [0, 1, 2, 3, 4].map(f), d = ys.slice(1).map((y, i) => y - ys[i]);
    return mc(r, "Which type of model best represents the data in the table?", A[v], [...A.filter((_, i) => i !== v), "no model, because the values increase"], table(["x", "y"], ys.map((y, i) => [i, y])), steps(`First differences: $${d.join(",\\ ")}$`, v === 0 ? "They are constant, so the relation is linear." : v === 1 ? `They are not constant. Each $y$-value is 2 times the one before it, so the relation is exponential.` : `They are not constant. Second differences: $${d.slice(1).map((y, i) => y - d[i]).join(",\\ ")}$, which are constant, so the relation is quadratic.`));
  }),
  T("db_two_classes", "hard", (r) => {
    const a = pick(r, [18, 20, 24]), b = pick(r, [30, 32, 36]), m1 = ri(r, 78, 84), m2 = ri(r, 66, 72), t = rd((a * m1 + b * m2) / (a + b), 1);
    return num(`Class A has ${a} students with a mean mark of ${m1}%. Class B has ${b} students with a mean mark of ${m2}%. What is the mean mark of all ${a + b} students, in percent? Round to one decimal place.`, t, 0.051, null, steps(`Total for Class A: $${a} \\times ${m1} = ${a * m1}$`, `Total for Class B: $${b} \\times ${m2} = ${b * m2}$`, `Combined mean: $\\dfrac{${a * m1} + ${b * m2}}{${a + b}} \\approx ${t}$`, "The answer is not halfway between the two means, because the classes have different sizes."));
  }),
  T("db_quartile_change", "medium", (r) => {
    const s = [0, 0, 0, 0, 0, 0, 0]; s[0] = ri(r, 10, 16); for (let i = 1; i < 7; i++) s[i] = s[i - 1] + ri(r, 2, 5);
    const k = ri(r, 10, 25);
    return ms(r, `A data set in order is $${s.join(",\\ ")}$. The greatest value, ${s[6]}, was recorded incorrectly and should be ${s[6] + k}. Select the TWO measures that change when the error is corrected.`, ["the mean", "the range"], ["the median", "the interquartile range"], null, steps(`The sum increases by ${k}, so the mean changes.`, `The maximum increases by ${k}, so the range changes.`, `The order of the other values is the same: the median is still ${s[3]}, $Q_1 = ${s[1]}$ and $Q_3 = ${s[5]}$.`));
  }),
  T("db_cool", "medium", (r) => {
    const a = pick(r, [80, 84, 88]), room = 20, y = [0, 10, 20, 30].map((t) => Math.round(room + (a - room) * 0.6 ** (t / 10)));
    return mc(r, `The table shows the temperature of a cup of tea in a room at ${room} °C. Which prediction for the temperature after 2 hours is the most reasonable?`, "about 20 °C", [`about ${y[3] - 45} °C`, `about ${y[3]} °C`, "about 0 °C"], table(["Time (min)", "Temperature (°C)"], y.map((v, i) => [i * 10, v])), steps(`The temperature drops by ${y[0] - y[1]}, then ${y[1] - y[2]}, then ${y[2] - y[3]} degrees: the drops get smaller, so the model is non-linear.`, "The tea cannot become colder than the room, so the temperature levels off at about 20 °C."));
  }),
];
