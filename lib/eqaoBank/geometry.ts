// EQAO bank — E. Geometry and Measurement (angle and circle properties, unit conversion, changing dimensions, right triangles, prisms/pyramids/cylinders/cones).
import { Built, Rng, Template, drag, dropdown, mc, ms, num, pick, rd, ri, steps } from "./core";
import { K, cone, cyl, draw, prism, pyramid } from "./figs";

const T = (id: string, difficulty: Template["difficulty"], build: (r: Rng) => Built): Template => ({ id, strand: "geometry_measurement", difficulty, build });
const PI = Math.PI;
const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20], [20, 21, 29]] as const;
const root = (n: number) => `$\\sqrt{${n}}$`;
const isSq = (n: number) => Number.isInteger(Math.sqrt(n));

export const GEOMETRY: Template[] = [
  // ── easier ─────────────────────────────────────────────────
  T("gb_opposite", "easy", (r) => {
    const x = ri(r, 110, 150);
    return dropdown(r, "Two straight lines cross, as shown.", "Angle $p$ measures {0} and angle $q$ measures {1}.", [[`${x}°`, `${180 - x}°`, `${x - 90}°`], [`${180 - x}°`, `${x}°`, `${360 - x}°`]], draw(260, 150, [{ seg: [[20, 110], [240, 40]] }, { seg: [[20, 40], [240, 110]] }, { t: `${x}°`, at: [130, 52] }, { t: "p", at: [130, 112], color: K.a }, { t: "q", at: [178, 79], color: K.a }]),
      steps(`$p$ is opposite the ${x}° angle, and opposite angles are equal: $p = ${x}°$`, `$q$ and ${x}° form a straight line: $q = 180° - ${x}° = ${180 - x}°$`));
  }),
  T("gb_convert_easy", "easy", (r) => {
    const [a, b, f, vals] = pick(r, [["kilometres", "miles", 1.609, [5, 10, 12, 26]], ["kilograms", "pounds", 0.4536, [20, 50, 120, 150]], ["centimetres", "inches", 2.54, [8, 11, 24, 60]]] as [string, string, number, number[]][]), v = pick(r, vals), x = rd(v * f, 1);
    return num(`Convert ${v} ${b} to ${a}. Round to one decimal place.\nHint: 1 ${b === "inches" ? "inch" : b.slice(0, -1)} = ${f} ${a}`, x, 0.051, null, steps(`Multiply by the number of ${a} in one unit:`, `$${v} \\times ${f} \\approx ${x}$ ${a}`));
  }),

  // ── medium ─────────────────────────────────────────────────
  T("gb_third", "medium", (r) => {
    const rad = ri(r, 3, 9), h = ri(r, 6, 15), v = rd(PI * rad * rad * h, 0);
    return mc(r, `A cone and a cylinder have the same radius and the same height. The cylinder holds about ${v} cm³ of water. How many full cones of water are needed to fill the cylinder, and what is the volume of the cone?`, `3 cones fill the cylinder; the cone holds about ${rd(v / 3, 0)} cm³`, [`2 cones fill the cylinder; the cone holds about ${rd(v / 2, 0)} cm³`, `4 cones fill the cylinder; the cone holds about ${rd(v / 4, 0)} cm³`, `3 cones fill the cylinder; the cone holds about ${v * 3} cm³`], draw(260, 150, [cyl(70, 30, 38, 90), cone(185, 30, 38, 90)]), steps("$V_{\\text{cone}} = \\dfrac{1}{3}\\pi r^{2}h$ is one third of the volume of the cylinder $\\pi r^{2}h$.", `$${v} \\div 3 \\approx ${rd(v / 3, 0)}$ cm³`));
  }),
  T("gb_blocks", "medium", (r) => {
    const d = pick(r, [8, 10, 12, 16]), n = ri(r, 5, 11), x = rd((1609.3 / d) * n, 0);
    return mc(r, `In some cities, people describe walking distances in blocks. In one city, a block is $\\dfrac{1}{${d}}$ of a mile long. Which option is closest to the distance, in metres, of a walk of ${n} blocks?\nHint: 1 mile = 1609.3 m`, `${x} m`, [`${rd(1609.3 / d, 0)} m`, `${rd(1609.3 / n, 0)} m`, `${rd((1609.3 * d) / n, 0)} m`, `${rd((1000 / d) * n, 0)} m`], null, steps(`One block: $1609.3 \\div ${d} \\approx ${rd(1609.3 / d, 1)}$ m`, `${n} blocks: $${n} \\times ${rd(1609.3 / d, 1)} \\approx ${x}$ m`));
  }),
  T("gb_exterior", "medium", (r) => {
    const a = ri(r, 35, 75), b = ri(r, 40, 80);
    return num("What is the measure of angle $x$, in degrees?", a + b, 0, draw(290, 160, [{ poly: [[25, 130], [185, 130], [110, 25]] }, { seg: [[185, 130], [275, 130]] }, { t: `${a}°`, at: [55, 122] }, { t: `${b}°`, at: [110, 60] }, { t: "x", at: [205, 118], color: K.a }], 320), steps("An exterior angle of a triangle equals the sum of the two interior angles that are not beside it.", `$x = ${a}° + ${b}° = ${a + b}°$`));
  }),
  T("gb_semicircle_angle", "medium", (r) => {
    const a = ri(r, 25, 65);
    return num("AB is a diameter of the circle, and C is a point on the circle. What is the measure of angle $x$, in degrees?", 90 - a, 0, draw(220, 190, [{ raw: `<circle cx="110" cy="95" r="75" fill="none" stroke="${K.ink}" stroke-width="1.7"/><circle cx="110" cy="95" r="2.6" fill="${K.ink}"/>` }, { poly: [[35, 95], [185, 95], [147.5, 30]] }, { t: "A", at: [24, 100] }, { t: "B", at: [197, 100] }, { t: "C", at: [154, 22] }, { t: `${a}°`, at: [72, 90] }, { t: "x", at: [166, 89], color: K.a }], 250), steps("An angle drawn in a semicircle is a right angle, so $\\angle C = 90°$.", `$x = 180° - 90° - ${a}° = ${90 - a}°$`));
  }),
  T("gb_shortcut", "medium", (r) => {
    const [a, b, c] = pick(r, TRI), k = pick(r, [10, 20]);
    return num(`A rectangular park is ${a * k} m by ${b * k} m. Instead of walking along two sides from one corner to the opposite corner, Kai walks straight across. How much SHORTER is the walk, in metres?`, (a + b - c) * k, 0, draw(260, 150, [{ poly: [[30, 25], [220, 25], [220, 115], [30, 115]] }, { seg: [[30, 115], [220, 25]], dash: true, color: K.red }, { t: `${b * k} m`, at: [125, 136] }, { t: `${a * k} m`, at: [227, 74], anchor: "start" }], 300), steps(`Diagonal: $\\sqrt{${a * k}^{2} + ${b * k}^{2}} = ${c * k}$ m`, `Two sides: $${a * k} + ${b * k} = ${(a + b) * k}$ m`, `Difference: $${(a + b) * k} - ${c * k} = ${(a + b - c) * k}$ m`));
  }),

  // ── hard ───────────────────────────────────────────────────
  T("gb_two_roofs", "hard", (r) => {
    const H = ri(r, 7, 10), a = ri(r, 3, 6), L2 = H * H + a * a; let b = ri(r, 2, 5); while (b === a || isSq(L2 - b * b)) b++;
    const h2 = L2 - b * b;
    return mc(r, "A worker reaches the roofs of buildings A and B with the same ladder, without moving the foot of the ladder. What is the exact height, $h$, in metres, of building B?", root(h2), [root(L2), root(L2 + b * b), root(Math.abs(H * H - b * b)), root(H * H + b * b)], draw(330, 170, [{ raw: `<rect x="20" y="30" width="46" height="110" fill="${K.fill}" stroke="${K.ink}" stroke-width="1.6"/><rect x="262" y="22" width="46" height="118" fill="${K.fill2}" stroke="${K.ink}" stroke-width="1.6"/><path d="M8 140H322" stroke="${K.ink}" stroke-width="1.8"/>` }, { seg: [[66, 30], [180, 140]], color: K.red }, { seg: [[180, 140], [262, 22]], color: K.red }, { right: [66, 140] }, { right: [262, 140], dx: -1 }, { t: "A", at: [43, 92] }, { t: "B", at: [285, 92] }, { t: `${H} m`, at: [72, 96], anchor: "start" }, { t: "h", at: [254, 96], anchor: "end", color: K.a }, { t: `${a} m`, at: [122, 158] }, { t: `${b} m`, at: [222, 158] }], 380),
      steps(`Ladder length, from building A: $L^{2} = ${H}^{2} + ${a}^{2} = ${L2}$`, `Same ladder at building B: $h^{2} + ${b}^{2} = ${L2}$`, `$h^{2} = ${L2} - ${b * b} = ${h2}$`, `$h = \\sqrt{${h2}}$ m`));
  }),
  T("gb_silo", "hard", (r) => {
    const d = pick(r, [4, 6, 8]), R = d / 2, h = ri(r, 6, 12), c = ri(r, 2, 5), v = rd(PI * R * R * h + (PI * R * R * c) / 3, 1);
    return num(`A grain silo is a cylinder with a cone on top. The cylinder is ${h} m high, and the whole silo is ${h + c} m high. What is the volume of the silo, in cubic metres? Round to one decimal place.`, v, 0.35, draw(250, 205, [cone(110, 12, 48, 50), cyl(110, 62, 48, 112), { seg: [[62, 190], [158, 190]], color: K.a }, { t: `${d} m`, at: [110, 203] }, { t: `${h} m`, at: [166, 125], anchor: "start" }, { t: `${h + c} m`, at: [44, 105], anchor: "end" }, { seg: [[52, 12], [52, 174]], color: K.a }], 270),
      steps(`Radius $= ${d} \\div 2 = ${R}$ m; height of the cone $= ${h + c} - ${h} = ${c}$ m`, `Cylinder: $\\pi(${R})^{2}(${h}) \\approx ${rd(PI * R * R * h)}$ m³`, `Cone: $\\dfrac{1}{3}\\pi(${R})^{2}(${c}) \\approx ${rd((PI * R * R * c) / 3)}$ m³`, `Total $\\approx ${v}$ m³`));
  }),
  T("gb_scale_dims", "hard", (r) => {
    const k = pick(r, [2, 3, 4]), v = pick(r, [0, 1]);
    const f = draw(230, 160, [cyl(110, 32, 48, 95), { seg: [[110, 32], [158, 32]], dash: true, color: K.a }, { t: "r", at: [134, 28], color: K.a }, { t: "h", at: [170, 84], color: K.a }], 230);
    return v ? dropdown(r, `The radius of a cylinder is multiplied by ${k}, and its height stays the same.`, "The volume is multiplied by {0}, and the area of the curved surface is multiplied by {1}.", [[k * k, k, k ** 3, 2 * k + 1], [k, k * k, 2 * k + 1]], f, steps("Volume: $V = \\pi r^{2}h$. Replace $r$ by " + `$${k}r$: $\\pi(${k}r)^{2}h = ${k * k}\\pi r^{2}h$`, `Curved surface: $2\\pi rh$ becomes $2\\pi(${k}r)h = ${k} \\times 2\\pi rh$`))
      : dropdown(r, `The radius of a cylinder is multiplied by ${k}, and its height is divided by ${k}.`, "The volume is multiplied by {0}, and the area of the curved surface is multiplied by {1}.", [[k, 1, k * k, k ** 3], [1, k, k * k]], f, steps(`Volume: $\\pi(${k}r)^{2}\\left(\\dfrac{h}{${k}}\\right) = \\dfrac{${k * k}}{${k}}\\pi r^{2}h = ${k}\\pi r^{2}h$`, `Curved surface: $2\\pi(${k}r)\\left(\\dfrac{h}{${k}}\\right) = 2\\pi rh$, so it does not change (multiplied by 1).`));
  }),
  T("gb_pyramid_height", "medium", (r) => {
    const s = pick(r, [6, 9, 10, 12]), pr = ri(r, 4, 12), hp = 3 * pr;
    return num(`A square-based prism and a square-based pyramid have equal volumes and identical bases with sides of ${s} cm. The prism is ${pr} cm high. How high is the pyramid, in centimetres?`, hp, 0, draw(290, 150, [prism(25, 75, 75, 48, 30), pyramid(165, 15, 75, 108, 30)], 320), steps("$V_{\\text{prism}} = (\\text{area of base}) \\times h$ and $V_{\\text{pyramid}} = \\dfrac{1}{3}(\\text{area of base}) \\times h$", `Prism: $${s}^{2} \\times ${pr} = ${s * s * pr}$ cm³`, `Pyramid: $\\dfrac{1}{3}(${s * s})h = ${s * s * pr}$`, `$h = ${hp}$ cm, which is 3 times the height of the prism.`));
  }),
  T("gb_window", "hard", (r) => {
    const w = pick(r, [60, 80, 100, 120]), h = pick(r, [90, 110, 130]), R = w / 2, per = r() > 0.5, A = rd(w * h + (PI * R * R) / 2, 0), P = rd(w + 2 * h + PI * R, 0);
    return num(`A window is a rectangle with a semicircle on top. What is the ${per ? "PERIMETER of the window, in centimetres" : "AREA of the window, in square centimetres"}? Round to the nearest whole number.`, per ? P : A, per ? 1 : 5, draw(220, 200, [{ raw: `<path d="M60 170V80A45 45 0 0 1 150 80V170Z" fill="${K.fill}" stroke="${K.ink}" stroke-width="1.7"/>` }, { seg: [[60, 80], [150, 80]], dash: true }, { t: `${w} cm`, at: [105, 188] }, { t: `${h} cm`, at: [158, 130], anchor: "start" }], 240),
      per ? steps(`Radius of the semicircle: $${w} \\div 2 = ${R}$ cm`, `Half the circumference: $\\pi(${R}) \\approx ${rd(PI * R, 1)}$ cm`, `The dashed line is inside the window, so it is not part of the perimeter.`, `$P = ${w} + ${h} + ${h} + ${rd(PI * R, 1)} \\approx ${P}$ cm`) : steps(`Rectangle: $${w} \\times ${h} = ${w * h}$ cm²`, `Semicircle with radius ${R} cm: $\\dfrac{1}{2}\\pi(${R})^{2} \\approx ${rd((PI * R * R) / 2, 1)}$ cm²`, `Total $\\approx ${A}$ cm²`));
  }),
  T("gb_shaded", "medium", (r) => {
    const R = ri(r, 4, 10), s = 2 * R, a = rd(s * s - PI * R * R, 1);
    return num(`The circle touches all four sides of the square. The area of the square is ${s * s} cm². What is the area of the shaded region, in square centimetres? Round to one decimal place.`, a, 0.2, draw(200, 170, [{ poly: [[35, 15], [175, 15], [175, 155], [35, 155]], fill: K.a }, { raw: `<circle cx="105" cy="85" r="70" fill="#fff" stroke="${K.ink}" stroke-width="1.7"/>` }], 200), steps(`Side of the square: $\\sqrt{${s * s}} = ${s}$ cm`, `The diameter of the circle is ${s} cm, so its radius is ${R} cm.`, `Circle: $\\pi(${R})^{2} \\approx ${rd(PI * R * R)}$ cm²`, `Shaded: $${s * s} - ${rd(PI * R * R)} \\approx ${a}$ cm²`));
  }),
  T("gb_isosceles", "medium", (r) => {
    const [a, b, c] = pick(r, TRI);
    return num(`An isosceles triangle has two sides of ${c} cm and a base of ${2 * a} cm. What is its area, in square centimetres?`, a * b, 0, draw(240, 160, [{ poly: [[40, 130], [200, 130], [120, 20]] }, { seg: [[120, 20], [120, 130]], dash: true, color: K.a }, { right: [120, 130] }, { t: `${c} cm`, at: [68, 72], anchor: "end" }, { t: `${c} cm`, at: [172, 72], anchor: "start" }, { t: `${2 * a} cm`, at: [120, 150] }], 270), steps(`The height splits the base into two parts of ${a} cm.`, `$h = \\sqrt{${c}^{2} - ${a}^{2}} = ${b}$ cm`, `Area $= \\dfrac{${2 * a} \\times ${b}}{2} = ${a * b}$ cm²`));
  }),
  T("gb_water_rise", "hard", (r) => {
    const l = pick(r, [40, 50, 60]), w = pick(r, [20, 25, 30]), R = pick(r, [5, 6, 8]), h = pick(r, [10, 12, 15]), V = PI * R * R * h, up = rd(V / (l * w), 2);
    return num(`A rectangular fish tank has a base of ${l} cm by ${w} cm and is half full of water. A solid metal cylinder with a radius of ${R} cm and a height of ${h} cm is placed in the tank and is completely under water. By how many centimetres does the water level rise? Round to two decimal places.`, up, 0.02, null, steps(`Volume of the cylinder: $\\pi(${R})^{2}(${h}) \\approx ${rd(V, 1)}$ cm³`, "The water that is pushed up has the same volume, spread over the base of the tank.", `$${l} \\times ${w} \\times x = ${rd(V, 1)}$`, `$x = \\dfrac{${rd(V, 1)}}{${l * w}} \\approx ${up}$ cm`));
  }),
  T("gb_parallel_x", "hard", (r) => {
    const x = ri(r, 20, 30), a = ri(r, 2, 3), c = ri(r, 1, 2), p0 = ri(r, 105, 134), p = 180 - p0 === c * x ? p0 + 1 : p0, b = p - a * x, q = 180 - p, d = q - c * x, t = `${c === 1 ? "" : c}x ${d >= 0 ? "+" : "−"} ${Math.abs(d)}`;
    return num("The two horizontal lines are parallel. The expressions show the measures of the angles, in degrees. What is the value of $x$?", x, 0, draw(310, 170, [{ seg: [[20, 45], [290, 45]] }, { seg: [[20, 125], [290, 125]] }, { seg: [[105, 160], [205, 10]] }, { raw: `<path d="M250 40l8 5l-8 5M250 120l8 5l-8 5" fill="none" stroke="${K.ink}" stroke-width="1.5"/>` }, { t: `(${a}x + ${b})°`, at: [196, 64], anchor: "start" }, { t: `(${t})°`, at: [142, 116], anchor: "start" }], 340),
      steps("The two marked angles are between the parallel lines on the same side of the transversal (co-interior), so they add to $180°$.", `$(${a}x + ${b}) + (${t.replace("−", "-")}) = 180$`, `$${a + c}x + ${b + d} = 180$`.replace("+ -", "- "), `$x = ${x}$`));
  }),
  T("gb_volume_units", "hard", (r) => {
    const l = pick(r, [4, 5, 6, 8]), w = pick(r, [2.5, 3, 4]), d = pick(r, [0.5, 0.8, 1.2, 1.5]), rate = pick(r, [20, 25, 40, 50]), L = rd(l * w * d * 1000, 0), t = rd(L / rate / 60, 1);
    return num(`A pool in the shape of a rectangular prism is ${l} m long, ${w} m wide and ${d} m deep. A hose fills it at ${rate} L per minute. How many HOURS does it take to fill the pool? Round to one decimal place.\nHint: 1 m³ = 1000 L`, t, 0.051, null, steps(`Volume: $${l} \\times ${w} \\times ${d} = ${rd(l * w * d, 3)}$ m³`, `$= ${L}$ L`, `Minutes: $${L} \\div ${rate} = ${rd(L / rate, 2)}$`, `Hours: $${rd(L / rate, 2)} \\div 60 \\approx ${t}$`));
  }),
  T("gb_pct_area", "hard", (r) => {
    const a = pick(r, [10, 20, 30, 50]), b = pick(r, [10, 20, 25, 40].filter((v) => v !== a)), f = rd((1 + a / 100) * (1 - b / 100), 4), n = rd((f - 1) * 100, 2), say = (v: number) => (v === 0 ? "no change" : `${Math.abs(rd(v, 2))}% ${v > 0 ? "increase" : "decrease"}`);
    return mc(r, `The length of a rectangular garden is increased by ${a}%, and its width is decreased by ${b}%. What is the percent change in the area?`, say(n), [say(a - b), say(a + b), n === 0 ? "10% increase" : say(-n), say(n - 5)], null, steps("Let the original area be $lw$.", `New area: $${1 + a / 100}l \\times ${rd(1 - b / 100)}w = ${f}lw$`, `$${f} - 1 = ${rd(f - 1, 4)}$, so the result is: ${say(n)}.`));
  }),
  T("gb_room_diag", "hard", (r) => {
    const [a, b, c] = pick(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]), h = pick(r, [2, 3, 4, 6, 7]), d2 = c * c + h * h, d = rd(Math.sqrt(d2), 1);
    return num(`A box is ${b} cm long, ${a} cm wide and ${h} cm high. What is the length of the longest straight rod that fits inside, from a bottom corner to the opposite top corner? Round to one decimal place, in centimetres.`, d, 0.051, draw(300, 160, [prism(55, 60, 150, 75, 55), { seg: [[55, 135], [260, 27]], color: K.red, dash: true }, { t: `${b} cm`, at: [130, 152] }, { t: `${h} cm`, at: [47, 100], anchor: "end" }, { t: `${a} cm`, at: [240, 130], anchor: "start" }], 330), steps(`Diagonal of the bottom: $\\sqrt{${b}^{2} + ${a}^{2}} = ${c}$ cm`, `This diagonal and the height form another right triangle:`, `$\\sqrt{${c}^{2} + ${h}^{2}} = \\sqrt{${d2}} \\approx ${d}$ cm`));
  }),
  T("gb_same_volume", "hard", (r) => {
    const R = ri(r, 3, 6), h = pick(r, [6, 9, 12, 15]), k = pick(r, [2, 3]);
    return drag(r, `Cylinder X has radius ${R} cm and height ${h} cm. Let $V$ be its volume. Drag the correct volume beside each solid.`, [[`cone with radius ${R} cm and height ${h} cm`, "$\\dfrac{1}{3}V$"], [`cylinder with radius ${R * k} cm and height ${h} cm`, `$${k * k}V$`], [`cone with radius ${R} cm and height ${h * 3 * k} cm`, `$${k}V$`], [`cylinder with radius ${R} cm and height ${h / 3} cm, and a cone with radius ${R} cm and height ${h * 2} cm on top`, "$V$"]], [`$${k * 3}V$`, "$\\dfrac{2}{3}V$"], null,
      steps(`$V = \\pi(${R})^{2}(${h})$, and a cone has one third of the volume of a cylinder with the same radius and height.`, `Radius multiplied by ${k}: the volume is multiplied by $${k}^{2} = ${k * k}$.`, `Cone with ${3 * k} times the height: $\\dfrac{1}{3} \\times ${3 * k}V = ${k}V$`, `Last solid: $\\dfrac{1}{3}V + \\dfrac{1}{3}(2V) = V$`));
  }),
  T("gb_true_shapes", "medium", (r) => {
    const s = ri(r, 4, 9), k = pick(r, [2, 3]);
    return ms(r, `The side length of a cube is ${s} cm. Each side length is multiplied by ${k}. Select the TWO statements that are true.`, [`The surface area is multiplied by ${k * k}.`, `The volume is multiplied by ${k ** 3}.`], [`The surface area is multiplied by ${k * 6}.`, `The volume is multiplied by ${k * 3 === k ** 3 ? k * 4 : k * 3 === k * k ? k * k + 1 : k * 3}.`], draw(260, 130, [prism(25, 70, 34, 34, 16), prism(130, 45, 66, 66, 32)], 280), steps(`Surface area: $6(${s})^{2} = ${6 * s * s}$ cm² becomes $6(${s * k})^{2} = ${6 * s * s * k * k}$ cm²: multiplied by ${k * k}.`, `Volume: $${s}^{3} = ${s ** 3}$ cm³ becomes $${s * k}^{3} = ${(s * k) ** 3}$ cm³: multiplied by ${k ** 3}.`));
  }),
  T("gb_paint", "hard", (r) => {
    const l = ri(r, 5, 8), w = ri(r, 3, 4), h = 2.5, cov = pick(r, [8, 10, 12]), price = pick(r, [42, 45, 52]), win = pick(r, [3, 4, 5]), A = 2 * (l + w) * h - win, cans = Math.ceil((2 * A) / cov / 4);
    return num(`The four walls of a room that is ${l} m long, ${w} m wide and ${h} m high need two coats of paint. The door and windows, with a total area of ${win} m², are not painted. One litre of paint covers ${cov} m². Paint is sold only in 4 L cans, at ¤${price} each. What is the cost of the paint, in dollars, before tax?`, cans * price, 0, null, steps(`Area of the walls: $2(${l} + ${w})(${h}) = ${2 * (l + w) * h}$ m²`, `To paint: $${2 * (l + w) * h} - ${win} = ${A}$ m²; two coats: $${2 * A}$ m²`, `Litres: $${2 * A} \\div ${cov} \\approx ${rd((2 * A) / cov)}$ L`, `Cans: $${rd((2 * A) / cov)} \\div 4 \\approx ${rd((2 * A) / cov / 4)}$, so ${cans} can${cans > 1 ? "s are" : " is"} needed.`, `Cost: $${cans} \\times ${price} = ${cans * price}$, so ¤${cans * price}`));
  }),
];
