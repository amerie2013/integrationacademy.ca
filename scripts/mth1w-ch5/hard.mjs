// MTH1W chapter 5 — Hard level for every lesson (5.9 already has its own): 2 worked challenges + 3 checked hard questions.
import { hard } from "../mhf4u-ch1/lib.mjs";
import { q, num, choice } from "./lib.mjs";
import { fig, polygon, rightTri, rect, cylinder, cone, sphere } from "./figs5.mjs";
import { plane } from "../mth1w-ch4/figs4.mjs";

const S = String.raw;
const D = Math.PI / 180;
const f2 = (v) => (Math.round(v * 100) / 100).toFixed(2);

// 5.2 regular octagon and tangent figures
const oct = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => [4 * Math.cos((112.5 + 45 * k) * D), 4 * Math.sin((112.5 + 45 * k) * D)]);
const OP = 3 / Math.sin(24 * D), TA = [3 * Math.cos(66 * D), 3 * Math.sin(66 * D)], TB = [TA[0], -TA[1]];
// 5.4 ladder
const foot1 = Math.sqrt(7.5 ** 2 - 49), foot2 = foot1 + 1.5, h2 = Math.sqrt(7.5 ** 2 - foot2 ** 2);
// 5.5 running track (lane width drawn larger so it shows)
const stadium = (L, r) => { const p = []; for (let a = -90; a <= 90; a += 10) p.push([L / 2 + r * Math.cos(a * D), r * Math.sin(a * D)]); for (let a = 90; a <= 270; a += 10) p.push([-L / 2 + r * Math.cos(a * D), r * Math.sin(a * D)]); return p; };
// 5.8 tank
const tankSA = 2 * Math.PI * 1.5 * 4 + Math.PI * 1.5 ** 2, tankL = (2 * tankSA) / 8;
// 5.10 silo
const siloV = Math.PI * 2.5 ** 2 * 9 + (2 / 3) * Math.PI * 2.5 ** 3, siloSA = 2 * Math.PI * 2.5 * 9 + 2 * Math.PI * 2.5 ** 2;

const H = {
  "5.1": [[
    ["Eratosthenes in reverse", S`Suppose Earth's circumference is \(40\,000\) km. At noon the Sun is \(9^\circ\) further from vertical in one town than in another town due south of it. How far apart are the towns? How far apart along a meridian are two places whose Sun angles differ by \(1^\circ\)?`,
      [S`The angle difference is the angle at Earth's centre between the two towns.`,
        S`It is \(\tfrac{9}{360}=\tfrac{1}{40}\) of a full turn, so the distance is \(\tfrac{1}{40}\) of the circumference.`,
        S`\(\tfrac{40\,000}{40}=1000\) km.`,
        S`For \(1^\circ\): \(\tfrac{40\,000}{360}\approx111.1\) km.`],
      S`\(1000\) km; about \(111.1\) km per degree`,
      fig({ w: 240, items: [{ circle: [0, 0, 4], fill: "blue" }, { seg: [[0, 0], [0, 4]], color: "red" }, { seg: [[0, 0], [4 * Math.sin(20 * D), 4 * Math.cos(20 * D)]], color: "red" }, { arc: [[0, 4], [0, 0], [4 * Math.sin(20 * D), 4 * Math.cos(20 * D)]], label: "9°", r: 1.3 }, { dot: [0, 4] }, { dot: [4 * Math.sin(20 * D), 4 * Math.cos(20 * D)] }, { text: "1000 km?", at: [1.2, 4.6], bold: true }] }, "angle drawn larger than 9° so it shows")],
    ["A Babylonian triple", S`Babylonian scribes built right triangles from two whole numbers \(m\gt n\): the sides are \(m^2-n^2\), \(2mn\) and \(m^2+n^2\). Use \(m=5\), \(n=2\). Check that the triangle is right-angled, and find how many equal spaces a knotted rope needs to make it.`,
      [S`Sides: \(5^2-2^2=21\), \(2(5)(2)=20\), \(5^2+2^2=29\).`,
        S`Converse of the Pythagorean theorem: \(21^2+20^2=441+400=841\) and \(29^2=841\) ✓ — a right angle.`,
        S`The rope goes around all three sides: \(21+20+29=70\) equal spaces.`],
      S`\(20, 21, 29\); \(70\) spaces`,
      fig({ w: 240, items: rightTri(5, 5.25, { la: "20", lb: "21", lc: "29" }) })],
  ], [
    q("base 60", S`Write the Babylonian number \(3;7,30\) (\(3\) units, \(7\) sixtieths and \(30\) three-thousand-six-hundredths) as a decimal.`, num(3.125),
      "Each place is 60 times smaller.", [S`\(3+\tfrac{7}{60}+\tfrac{30}{3600}=3+0.11\overline{6}+0.008\overline{3}=3.125\).`], S`\(3.125\)`),
    q("Egyptian area", S`Using the Egyptian rule (a square with side \(\tfrac89\) of the diameter), what area does the papyrus give for a circle with diameter \(27\)?`, num(576),
      "Side = 8/9 × 27.", [S`Side \(=24\).`, S`\(24^2=576\).`], S`\(576\)`),
    q("22/7", S`A wheel has diameter \(0.7\) m. Using \(\pi\approx\tfrac{22}{7}\), how far does it roll in \(50\) turns (m)?`, num(110),
      "One turn = circumference = πd.", [S`\(\tfrac{22}{7}\times0.7=2.2\) m per turn.`, S`\(2.2\times50=110\).`], S`\(110\)`),
  ]],

  "5.2": [[
    ["Angles in a stop sign", S`\(ABCDEFGH\) is a regular octagon. Find \(\angle ACB\) and \(\angle ACD\).`,
      [S`Each interior angle: \(\dfrac{(8-2)180^\circ}{8}=135^\circ\).`,
        S`\(\triangle ABC\) is isosceles (\(AB=BC\)) with \(\angle B=135^\circ\): \(\angle ACB=\dfrac{180^\circ-135^\circ}{2}=22.5^\circ\).`,
        S`\(\angle BCD=135^\circ\), so \(\angle ACD=135^\circ-22.5^\circ=112.5^\circ\).`],
      S`\(\angle ACB=22.5^\circ\), \(\angle ACD=112.5^\circ\)`,
      fig({ w: 240, items: [...polygon(oct, { names: ["A", "B", "C", "D", "E", "F", "G", "H"], fill: "red", color: "red" }), { seg: [oct[0], oct[2]], color: "blue" }, { arc: [oct[1], oct[2], oct[0]], label: "?" }] })],
    ["Two tangents", S`Tangents from a point \(P\) touch a circle with centre \(O\) at \(A\) and \(B\), and \(\angle APB=48^\circ\). Find \(\angle AOB\), and the inscribed angle \(\angle ACB\) where \(C\) is on the far side of the circle.`,
      [S`A tangent is perpendicular to the radius: \(\angle OAP=\angle OBP=90^\circ\).`,
        S`The angles of quadrilateral \(OAPB\) add to \(360^\circ\): \(\angle AOB=360^\circ-90^\circ-90^\circ-48^\circ=132^\circ\).`,
        S`An inscribed angle is half the central angle on the same arc: \(\angle ACB=\tfrac12(132^\circ)=66^\circ\).`],
      S`\(\angle AOB=132^\circ\), \(\angle ACB=66^\circ\)`,
      fig({ w: 300, items: [{ circle: [0, 0, 3], fill: "blue" }, { seg: [[OP, 0], TA], color: "red" }, { seg: [[OP, 0], TB], color: "red" }, { seg: [[0, 0], TA], color: "gray" }, { seg: [[0, 0], TB], color: "gray" }, { seg: [[-3, 0], TA], color: "green" }, { seg: [[-3, 0], TB], color: "green" }, { right: [[0, 0], TA, [OP, 0]] }, { right: [[0, 0], TB, [OP, 0]] }, { arc: [TA, [OP, 0], TB], label: "48°" }, { text: "O", at: [-0.4, 0.3], bold: true }, { text: "A", at: [TA[0], TA[1] + 0.45], bold: true }, { text: "B", at: [TB[0], TB[1] - 0.45], bold: true }, { text: "P", at: [OP + 0.4, 0], bold: true }, { text: "C", at: [-3.4, 0], bold: true }, { dot: [0, 0] }] })],
  ], [
    q("polygon", S`Each exterior angle of a regular polygon is \(24^\circ\). How many sides does it have?`, num(15),
      "The exterior angles add to 360°.", [S`\(360\div24=15\).`], S`\(15\)`),
    q("isosceles", S`In an isosceles triangle, each base angle is \(4\) times the vertex angle. Find a base angle.`, num(80),
      "v + 4v + 4v = 180.", [S`\(9v=180\Rightarrow v=20\).`, S`Base angle \(=80^\circ\).`], S`\(80\)`),
    q("semicircle", S`\(AB\) is a diameter and \(C\) is on the circle. \(\angle CAB=(2x+10)^\circ\) and \(\angle CBA=(3x-5)^\circ\). Find \(\angle CAB\).`, num(44),
      "∠ACB = 90°, so the other two add to 90°.", [S`\(5x+5=90\Rightarrow x=17\).`, S`\(2(17)+10=44\).`], S`\(44\)`),
  ]],

  "5.3": [[
    ["Paint in metric, wall in feet", S`A wall is \(12\) ft by \(8\) ft. One litre of paint covers \(10\ \text{m}^2\), and the wall needs two coats. Paint is sold in whole litres. How many litres should you buy?`,
      [S`\(1\) ft \(=0.3048\) m: \(12\) ft \(=3.6576\) m and \(8\) ft \(=2.4384\) m.`,
        S`Area \(=3.6576\times2.4384\approx8.92\ \text{m}^2\). Two coats: \(\approx17.84\ \text{m}^2\).`,
        S`Paint: \(17.84\div10\approx1.78\) L.`,
        S`Round <em>up</em> to whole litres: buy \(2\) L.`],
      S`\(2\) L`,
      fig({ w: 260, items: rect(12, 8, { lw: "12 ft", lh: "8 ft", fill: "amber" }) })],
    ["A dripping tap", S`A tap drips once per second, and \(20\) drops make \(1\) mL. How many litres are wasted in a year (\(365\) days)?`,
      [S`Drops per day: \(60\times60\times24=86\,400\).`,
        S`Drops per year: \(86\,400\times365=31\,536\,000\).`,
        S`Millilitres: \(31\,536\,000\div20=1\,576\,800\) mL.`,
        S`Divide by \(1000\) to change mL to L: \(1576.8\) L — about \(8\) bathtubs.`],
      S`about \(1577\) L`],
  ], [
    q("volume", S`Convert \(2.4\ \text{m}^3\) to litres.`, num(2400),
      "1 m³ = 1000 L.", [S`\(2.4\times1000=2400\).`], S`\(2400\)`),
    q("speed", S`Convert \(75\) mi/h to m/s (\(1\) mi \(=1.609344\) km). Round to the nearest hundredth.`, num(33.53, 0.01),
      "Miles to metres, hours to seconds.", [S`\(75\times1609.344=120\,700.8\) m per hour.`, S`\(\div3600\approx33.53\).`], S`\(33.53\)`),
    q("area", S`A field has area \(0.35\ \text{km}^2\). Write it in \(\text{m}^2\).`, num(350000),
      "1 km² = 1000 m × 1000 m.", [S`\(0.35\times1\,000\,000=350\,000\).`], S`\(350\,000\)`),
  ]],

  "5.4": [[
    ["The ladder slides", S`A \(7.5\) m ladder reaches \(7\) m up a wall. Its foot slides \(1.5\) m further from the wall. How far down the wall does the top slide?`,
      [S`Start: foot \(=\sqrt{7.5^2-7^2}=\sqrt{7.25}\approx${f2(foot1)}\) m from the wall.`,
        S`After sliding: foot \(\approx${f2(foot1)}+1.5=${f2(foot2)}\) m.`,
        S`New height \(=\sqrt{7.5^2-${f2(foot2)}^2}\approx\sqrt{${f2(56.25 - foot2 ** 2)}}\approx${f2(h2)}\) m.`,
        S`The top slides \(7-${f2(h2)}\approx${f2(7 - h2)}\) m — much less than the \(1.5\) m the foot moved.`],
      S`about \(${f2(7 - h2)}\) m`,
      fig({ w: 260, items: [{ seg: [[0, 0], [0, 8]], color: "gray", width: 4 }, { seg: [[0, 0], [6, 0]], color: "gray", width: 4 }, { seg: [[foot1, 0], [0, 7]], color: "blue", width: 3 }, { seg: [[foot2, 0], [0, h2]], color: "red", width: 3, dash: true }, { text: "7 m", at: [-0.6, 3.5], bold: true }, { text: "7.5 m", at: [1.9, 4], color: "blue", bold: true }, { dim: [[foot1, 0], [foot2, 0]], label: "1.5 m", off: -0.5 }] })],
    ["Classify a triangle on a grid", S`Triangle \(A(-3,-1)\), \(B(5, 3)\), \(C(1, 7)\). Find its side lengths and perimeter. Is it isosceles? Is it right-angled?`,
      [S`\(AB=\sqrt{8^2+4^2}=\sqrt{80}\approx8.94\); \(BC=\sqrt{(-4)^2+4^2}=\sqrt{32}\approx5.66\); \(CA=\sqrt{(-4)^2+(-8)^2}=\sqrt{80}\approx8.94\).`,
        S`\(AB=CA\): the triangle is isosceles.`,
        S`Right angle? The longest sides are equal, so test \(32+80=112\ne80\): not right-angled.`,
        S`Perimeter \(\approx8.94+5.66+8.94=23.55\).`],
      S`isosceles, not right; perimeter \(\approx23.55\)`,
      plane({ view: { xmin: -4, xmax: 7, ymin: -2, ymax: 8 }, segs: [{ pts: [[-3, -1], [5, 3], [1, 7], [-3, -1]], color: "blue" }], points: [{ x: -3, y: -1, label: "A(−3, −1)" }, { x: 5, y: 3, label: "B(5, 3)" }, { x: 1, y: 7, label: "C(1, 7)" }], step: { x: 1, y: 1 } })],
  ], [
    q("monitor", S`An old monitor has a \(40\)-inch diagonal and a width-to-height ratio of \(4:3\). Find its width in inches.`, num(32),
      "Width 4k, height 3k, diagonal 5k.", [S`\(\sqrt{(4k)^2+(3k)^2}=5k=40\Rightarrow k=8\).`, S`Width \(=4k=32\).`], S`\(32\)`),
    q("distance", S`Find the distance between \((-5, 6)\) and \((7, -3)\).`, num(15),
      "Δx = 12, Δy = −9.", [S`\(\sqrt{144+81}=\sqrt{225}=15\).`], S`\(15\)`),
    q("box", S`What is the longest straight rod that fits in a \(6\) by \(8\) by \(24\) box?`, num(26),
      "Use Pythagoras twice.", [S`Base diagonal \(\sqrt{36+64}=10\).`, S`\(\sqrt{100+576}=26\).`], S`\(26\)`),
  ]],

  "5.5": [[
    ["Inside lane, outside lane", S`A running track has two \(100\) m straights and semicircular ends. The inside lane's ends have radius \(30\) m; the next lane out is \(1.2\) m wider all around. How much longer is one lap in the outer lane? Does the answer depend on the length of the straights?`,
      [S`Inside lap: \(2(100)+2\pi(30)=200+60\pi\approx388.50\) m.`,
        S`Outer lap: \(200+2\pi(31.2)=200+62.4\pi\approx396.04\) m.`,
        S`Difference: \(2\pi(31.2)-2\pi(30)=2\pi(1.2)\approx7.54\) m.`,
        S`The straights cancel, so the difference is always \(2\pi\times\) (lane width), whatever their length.`],
      S`about \(7.54\) m, for any straights`,
      fig({ w: 320, items: [{ poly: stadium(100, 36), fill: "green", color: "green" }, { poly: stadium(100, 30), fill: "white", color: "blue" }, { dim: [[-50, -30], [50, -30]], label: "100 m", off: 4 }, { seg: [[50, 0], [80, 0]], color: "red" }, { text: "r = 30", at: [65, 3], color: "red", bold: true }] }, "lane width drawn larger than 1.2 m so it shows")],
    ["Least fence against a wall", S`A rectangular pen of area \(200\ \text{m}^2\) is built against a long wall, so only three sides need fence. Which dimensions use the least fence?`,
      [S`Let the two sides out from the wall be \(w\) and the side along the wall be \(l\): \(lw=200\), fence \(F=2w+l\).`,
        S`Try values: \(w=8,\ l=25\): \(F=41\). \(w=10,\ l=20\): \(F=40\). \(w=12.5,\ l=16\): \(F=41\).`,
        S`The least fence is when the side along the wall is twice the other sides: \(l=2w\Rightarrow2w^2=200\Rightarrow w=10\).`,
        S`So \(10\) m by \(20\) m, using \(40\) m of fence.`],
      S`\(10\) m out from the wall, \(20\) m along it; \(40\) m of fence`,
      fig({ w: 280, items: [{ seg: [[-2, 10], [22, 10]], color: "gray", width: 6 }, { text: "wall", at: [11, 10.9], bold: true }, { poly: [[0, 10], [0, 0], [20, 0], [20, 10]], fill: "green", color: "amber" }, { dim: [[0, 0], [20, 0]], label: "l = 20", off: -1 }, { dim: [[0, 0], [0, 10]], label: "w = 10", off: 1.6 }] })],
  ], [
    q("window", S`A window is a \(10\) by \(6\) rectangle with a semicircle on the \(10\)-unit top side. Find the perimeter of the window, to the nearest hundredth.`, num(37.71, 0.01),
      "Do not count the top side under the semicircle.", [S`\(10+6+6=22\) for the straight sides.`, S`Half of \(\pi(10)\): \(5\pi\approx15.71\).`, S`\(22+15.71=37.71\).`], S`\(37.71\)`),
    q("scale", S`After every length of a figure is multiplied by \(0.6\), its perimeter is \(45\) cm. What was the original perimeter (cm)?`, num(75),
      "Perimeter scales by the same factor.", [S`\(45\div0.6=75\).`], S`\(75\)`),
    q("against a wall", S`A rectangular pen of area \(72\ \text{m}^2\) is fenced on three sides against a wall. What is the least fence needed (m)?`, num(24),
      "The side along the wall is twice the others.", [S`\(2w^2=72\Rightarrow w=6\), \(l=12\).`, S`\(6+6+12=24\).`], S`\(24\)`),
  ]],

  "5.6": [[
    ["A path around a garden", S`A circular garden of radius \(4\) m has a \(1\) m-wide path around it. Find the area of the path. If the garden's radius is doubled (the path stays \(1\) m wide), does the path's area double?`,
      [S`Path = big circle (\(r=5\)) minus garden (\(r=4\)): \(\pi(25-16)=9\pi\approx28.27\ \text{m}^2\).`,
        S`New garden \(r=8\), outer \(r=9\): \(\pi(81-64)=17\pi\approx53.41\ \text{m}^2\).`,
        S`\(\tfrac{17\pi}{9\pi}\approx1.89\): the path's area does <em>not</em> double — it grows by a factor of about \(1.89\).`],
      S`\(9\pi\approx28.27\ \text{m}^2\); no (\(17\pi\approx53.41\))`,
      fig({ w: 240, items: [{ circle: [0, 0, 5], fill: "amber", color: "amber" }, { circle: [0, 0, 4], fill: "green", color: "green" }, { seg: [[0, 0], [4, 0]], color: "blue" }, { text: "4 m", at: [2, 0.5], bold: true }, { text: "1 m path", at: [0, 4.5], bold: true }] })],
    ["Enlarging a photo", S`A \(10\) cm by \(15\) cm photo is enlarged so that its area is \(600\ \text{cm}^2\). Find the scale factor, the new dimensions, and how the perimeter changes.`,
      [S`Original area \(=150\ \text{cm}^2\). Area scales by \(k^2\): \(k^2=\tfrac{600}{150}=4\), so \(k=2\).`,
        S`New dimensions: \(20\) cm by \(30\) cm. Check: \(20\times30=600\) ✓.`,
        S`Perimeter scales by \(k\): \(50\) cm becomes \(100\) cm (it doubles while the area quadruples).`],
      S`\(k=2\); \(20\) by \(30\) cm; perimeter doubles`,
      fig({ w: 300, items: [...rect(10, 15, { lw: "10", lh: "15" }), ...rect(20, 30, { lw: "20", lh: "30", fill: "green", at: [14, 0] })] })],
  ], [
    q("trapezoid", S`A trapezoid has area \(96\ \text{cm}^2\), height \(8\) cm and one parallel side \(10\) cm. Find the other parallel side.`, num(14),
      "A = (a + b)h ÷ 2.", [S`\(96=\tfrac{(10+b)8}{2}=4(10+b)\).`, S`\(10+b=24\Rightarrow b=14\).`], S`\(14\)`),
    q("wall", S`A farmer fences a rectangle against a barn wall with \(80\) m of fence (three sides). What is the greatest area (\(\text{m}^2\))?`, num(800),
      "The side along the wall is twice the others.", [S`\(w+w+2w=80\Rightarrow w=20\), \(l=40\).`, S`\(20\times40=800\).`], S`\(800\)`),
    q("scale from area", S`Every length of a shape is multiplied by \(k\), and its area changes from \(50\) to \(72\). Find \(k\).`, num(1.2),
      "Area scales by k².", [S`\(k^2=\tfrac{72}{50}=1.44\).`, S`\(k=1.2\).`], S`\(1.2\)`),
  ]],

  "5.7": [[
    ["A ball in a jar of water", S`A cylindrical jar with radius \(6\) cm holds water. A solid ball of radius \(3\) cm is dropped in and sinks. How much does the water level rise?`,
      [S`The water rises by the ball's volume: \(V=\tfrac43\pi(3)^3=36\pi\ \text{cm}^3\).`,
        S`That volume forms a cylinder of radius \(6\) and height \(h\): \(\pi(6)^2h=36\pi h\).`,
        S`\(36\pi h=36\pi\Rightarrow h=1\) cm.`],
      S`\(1\) cm`,
      fig({ w: 180, items: cylinder(6, 10, { lr: "r = 6", lh: "" }) }) + fig({ w: 110, items: sphere(3, { lr: "r = 3" }) })],
    ["Cupfuls in a jug", S`A conical paper cup has radius \(3.5\) cm and height \(10\) cm. How many cupfuls fill a cylindrical jug with radius \(7\) cm and height \(20\) cm?`,
      [S`Cup: \(\tfrac13\pi(3.5)^2(10)=\tfrac{122.5\pi}{3}\approx128.3\ \text{cm}^3\).`,
        S`Jug: \(\pi(7)^2(20)=980\pi\approx3078.8\ \text{cm}^3\).`,
        S`\(\dfrac{980\pi}{122.5\pi/3}=\dfrac{2940}{122.5}=24\).`,
        S`Why so many? The jug is \(2\times\) as wide (\(\times4\) area), \(2\times\) as tall, and a cone is \(\tfrac13\) of its cylinder: \(4\times2\times3=24\).`],
      S`\(24\) cupfuls`,
      fig({ w: 130, items: cone(3.5, 10, { lr: "3.5", lh: "10" }) }) + fig({ w: 200, items: cylinder(7, 20, { lr: "r = 7", lh: "20" }) })],
  ], [
    q("prism", S`A triangular prism has a right-triangle end with legs \(6\) cm and \(8\) cm and is \(15\) cm long. Find its volume.`, num(360),
      "End area × length.", [S`\(\tfrac12(6)(8)=24\).`, S`\(24\times15=360\).`], S`\(360\)`),
    q("pyramid", S`A square pyramid has volume \(588\ \text{cm}^3\) and base side \(7\) cm. Find its height.`, num(36),
      "V = ⅓ × base area × h.", [S`\(588=\tfrac13(49)h\).`, S`\(h=\tfrac{1764}{49}=36\).`], S`\(36\)`),
    q("bowl", S`A hemispherical bowl has inside radius \(9\) cm. How many litres does it hold? Round to the nearest hundredth.`, num(1.53, 0.01),
      "Half of a sphere; 1000 cm³ = 1 L.", [S`\(\tfrac23\pi(9)^3=486\pi\approx1526.8\ \text{cm}^3\).`, S`\(\approx1.53\) L.`], S`\(1.53\)`),
  ]],

  "5.8": [[
    ["Painting a water tank", S`A closed cylindrical tank (radius \(1.5\) m, height \(4\) m) sits on the ground. Its side and top get two coats of paint. One litre covers \(8\ \text{m}^2\), and paint comes in \(3.78\)-L cans at \(42\) dollars. What does the paint cost?`,
      [S`Side: \(2\pi(1.5)(4)=12\pi\). Top: \(\pi(1.5)^2=2.25\pi\). Total \(=14.25\pi\approx${f2(tankSA)}\ \text{m}^2\) (no bottom).`,
        S`Two coats: \(\approx${f2(2 * tankSA)}\ \text{m}^2\). Paint: \(${f2(2 * tankSA)}\div8\approx${f2(tankL)}\) L.`,
        S`Cans: \(${f2(tankL)}\div3.78\approx${f2(tankL / 3.78)}\), so buy \(3\) cans.`,
        S`Cost: \(3\times42=126\) dollars.`],
      S`\(126\) dollars`,
      fig({ w: 180, items: cylinder(1.5, 4, { lr: "r = 1.5 m", lh: "4 m" }) })],
    ["A silo roof", S`A silo is a cylinder (radius \(4\) m, height \(10\) m) with a cone roof \(3\) m tall. Find the area of metal for the walls and the roof (no floor).`,
      [S`Slant height of the roof: \(s=\sqrt{4^2+3^2}=5\) m.`,
        S`Walls: \(2\pi rh=2\pi(4)(10)=80\pi\).`,
        S`Roof (cone side): \(\pi rs=\pi(4)(5)=20\pi\).`,
        S`Total \(=100\pi\approx314.16\ \text{m}^2\).`],
      S`\(100\pi\approx314.16\ \text{m}^2\)`,
      fig({ w: 120, items: cone(4, 3, { lr: "4", lh: "3", ls: "s" }) }) + fig({ w: 170, items: cylinder(4, 10, { lr: "r = 4", lh: "10" }) })],
  ], [
    q("cube", S`A cube has surface area \(150\ \text{cm}^2\). Find its volume.`, num(125),
      "6 faces.", [S`Face \(=25\), edge \(=5\).`, S`\(5^3=125\).`], S`\(125\)`),
    q("pyramid", S`A square pyramid has base side \(14\) cm and height \(24\) cm. Find its surface area.`, num(896),
      "Slant height first: √(7² + 24²).", [S`\(s=\sqrt{49+576}=25\).`, S`\(196+4\left(\tfrac12\times14\times25\right)=196+700=896\).`], S`\(896\)`),
    q("sphere", S`A sphere has surface area \(400\pi\ \text{cm}^2\). Find its volume to the nearest \(\text{cm}^3\).`, num(4189, 1),
      "4πr² = 400π gives r.", [S`\(r^2=100\Rightarrow r=10\).`, S`\(\tfrac43\pi(1000)\approx4189\).`], S`\(4189\)`),
  ]],

  "5.10": [[
    ["A grain silo", S`A silo is a cylinder (radius \(2.5\) m, height \(9\) m) topped by a hemisphere. Find its volume, and the area to be painted (walls and dome, no floor).`,
      [S`Volume: \(\pi(2.5)^2(9)+\tfrac23\pi(2.5)^3=56.25\pi+10.42\pi\approx${f2(siloV)}\ \text{m}^3\).`,
        S`Walls: \(2\pi(2.5)(9)=45\pi\). Dome: half of \(4\pi r^2\): \(2\pi(2.5)^2=12.5\pi\).`,
        S`Paint area: \(57.5\pi\approx${f2(siloSA)}\ \text{m}^2\).`],
      S`\(\approx${f2(siloV)}\ \text{m}^3\); \(\approx${f2(siloSA)}\ \text{m}^2\)`,
      fig({ w: 120, items: sphere(2.5, { lr: "r = 2.5" }) }) + fig({ w: 160, items: cylinder(2.5, 9, { lr: "r = 2.5 m", lh: "9 m" }) })],
    ["A wheelchair ramp", S`A ramp must rise \(30\) inches with a slope no steeper than \(1:12\) (\(1\) unit up for every \(12\) across). Find the shortest horizontal run, and the length of the ramp surface in metres.`,
      [S`Run \(=12\times30=360\) in.`,
        S`Ramp: \(\sqrt{360^2+30^2}=\sqrt{130\,500}\approx361.25\) in.`,
        S`In metres: \(361.25\times2.54\div100\approx9.18\) m (the run is \(9.144\) m).`],
      S`run \(360\) in; ramp \(\approx9.18\) m`,
      fig({ w: 320, items: rightTri(12, 1.2, { la: "360 in", lb: "30 in", lc: "ramp", fill: "green" }) }, "vertical scale exaggerated")],
  ], [
    q("12-gon", S`Find each interior angle of a regular \(12\)-sided polygon.`, num(150),
      "(n − 2) × 180 ÷ n.", [S`\(\tfrac{10\times180}{12}=150\).`], S`\(150\)`),
    q("cone", S`Find the volume of a cone with radius \(6\) cm and height \(8\) cm, to the nearest hundredth.`, num(301.59, 0.01),
      "V = ⅓πr²h.", [S`\(\tfrac13\pi(36)(8)=96\pi\approx301.59\).`], S`\(301.59\)`),
    q("model", S`A model is built at scale \(1:25\). The real object has volume \(3.5\ \text{m}^3\). Find the model's volume in \(\text{cm}^3\).`, num(224),
      "Volume scales by (1/25)³.", [S`\(3.5\ \text{m}^3=3\,500\,000\ \text{cm}^3\).`, S`\(\div25^3=\div15\,625\Rightarrow224\).`], S`\(224\)`),
  ]],
};

export const hardFor = (code) => hard(...H[code]);
