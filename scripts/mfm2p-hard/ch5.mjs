// MFM2P unit 5 (ratio, similar triangles, Pythagoras, trigonometry) — Hard level per lesson.
// Trig values are computed here (degrees).
import { S, q, num, r2, fig, rect, polygon, rightTri } from "./lib.mjs";

const D = Math.PI / 180;
const sin = (a) => Math.sin(a * D), cos = (a) => Math.cos(a * D), tan = (a) => Math.tan(a * D);
const r3 = (v) => (Math.round(v * 1000) / 1000).toFixed(3), r4 = (v) => (Math.round(v * 10000) / 10000).toFixed(4);
// 5.6
const kite = 60 * sin(38), bld = 40 * tan(32), top = 40 * tan(38);
const rampA = Math.atan(1.2 / 14) / D, ladder = 6.5 * sin(72), boat = 45 / tan(18);

export const H = {
  "5.1": [[
    ["Reading a floor plan", S`On a floor plan drawn at a scale of \(1:75\), a bedroom measures \(6.4\) cm by \(4.8\) cm. Find the real dimensions in metres and the real floor area.`,
      [S`\(1:75\) means every real length is \(75\) times the drawn length.`,
        S`Length: \(6.4\times75=480\) cm \(=4.8\) m. Width: \(4.8\times75=360\) cm \(=3.6\) m.`,
        S`Area: \(4.8\times3.6=17.28\ \text{m}^2\).`,
        S`Note: the area scales by \(75^2\), not \(75\) — the drawing's \(30.72\ \text{cm}^2\) becomes \(30.72\times5625=172\,800\ \text{cm}^2=17.28\ \text{m}^2\) ✓.`],
      S`\(4.8\) m by \(3.6\) m; \(17.28\ \text{m}^2\)`,
      fig({ w: 260, items: rect(6.4, 4.8, { lw: "6.4 cm", lh: "4.8 cm", fill: "amber" }) }, "Drawn at 1 : 75")],
    ["Sharing in a three-part ratio", S`Three friends share \(\$360\) in the ratio \(2:3:4\). How much does each get?`,
      [S`Total parts: \(2+3+4=9\).`,
        S`One part: \(360\div9=40\).`,
        S`Shares: \(2(40)=80\), \(3(40)=120\), \(4(40)=160\).`,
        S`Check: \(80+120+160=360\) ✓, and \(80:120:160\) simplifies to \(2:3:4\) ✓.`],
      S`\(\$80,\ \$120,\ \$160\)`,
      fig({ w: 300, items: [[0, 2, "80"], [1, 3, "120"], [2, 4, "160"]].flatMap(([i, n, t]) => [...Array.from({ length: n }, (_, k) => ({ poly: [[k, 2.2 * (2 - i)], [k + 1, 2.2 * (2 - i)], [k + 1, 2.2 * (2 - i) + 1.4], [k, 2.2 * (2 - i) + 1.4]], fill: ["blue", "green", "amber"][i], color: ["blue", "green", "amber"][i] })), { text: `$${t}`, at: [n + 0.4, 2.2 * (2 - i) + 0.7], anchor: "start", bold: true }]) }, "Each block is one part, worth $40")],
  ], [
    q("proportion", S`Solve \(\dfrac{x+2}{6}=\dfrac{5}{3}\).`, num(8),
      "Cross-multiply.", [S`\(3(x+2)=30\).`, S`\(x+2=10\Rightarrow x=8\).`], S`\(8\)`),
    q("map", S`A map has scale \(1:250\,000\). Two lakes are \(18.4\) km apart. How far apart are they on the map, in cm?`, num(7.36),
      "Change km to cm first.", [S`\(18.4\) km \(=1\,840\,000\) cm.`, S`\(1\,840\,000\div250\,000=7.36\).`], S`\(7.36\)`),
    q("rate", S`A car uses \(6.8\) L of fuel per \(100\) km. How many litres for \(425\) km?`, num(28.9),
      "Set up a proportion.", [S`\(\dfrac{6.8}{100}=\dfrac{x}{425}\).`, S`\(x=28.9\).`], S`\(28.9\)`),
  ]],

  "5.2": [[
    ["Similar, and by what factor?", S`\(\triangle PQR\) has sides \(10, 14, 18\) and \(\triangle STU\) has sides \(15, 21, 27\). Are they similar? Find the scale factor and the ratio of their perimeters.`,
      [S`Match shortest to shortest: \(\dfrac{15}{10}\), \(\dfrac{21}{14}\), \(\dfrac{27}{18}\) — each equals \(1.5\).`,
        S`All three ratios are equal, so the triangles are similar (SSS) with scale factor \(1.5\).`,
        S`Perimeters: \(10+14+18=42\) and \(15+21+27=63\).`,
        S`\(\dfrac{63}{42}=1.5\): perimeters grow by the same scale factor.`],
      S`similar; \(k=1.5\); perimeters \(42\) and \(63\)`,
      fig({ w: 320, items: [...polygon([[0, 0], [18, 0], [6.33, 7.74]], { sides: ["18", "14", "10"] }), ...polygon([[21, 0], [48, 0], [30.5, 11.61]], { sides: ["27", "21", "15"], fill: "green", color: "green" })] })],
    ["A line parallel to the base", S`In \(\triangle ABC\), \(DE\parallel BC\) with \(D\) on \(AB\) and \(E\) on \(AC\). \(AD=4\), \(DB=6\) and \(DE=5\). Find \(BC\).`,
      [S`\(DE\parallel BC\) makes \(\triangle ADE\sim\triangle ABC\) (they share \(\angle A\), and corresponding angles are equal).`,
        S`\(AB=AD+DB=4+6=10\).`,
        S`\(\dfrac{BC}{DE}=\dfrac{AB}{AD}\Rightarrow\dfrac{BC}{5}=\dfrac{10}{4}\).`,
        S`\(BC=5\times2.5=12.5\).`],
      S`\(BC=12.5\)`,
      fig({ w: 260, items: [...polygon([[0, 0], [12.5, 0], [4, 8]], { names: ["B", "C", "A"] }), { seg: [[1.6, 4.8], [6.6, 4.8]], color: "red" }, { text: "D", at: [1, 4.9], bold: true }, { text: "E", at: [7.3, 4.9], bold: true }, { text: "DE = 5", at: [4.1, 4.2], color: "red", bold: true }, { text: "AD = 4", at: [2.2, 6.6], anchor: "end" }, { text: "DB = 6", at: [0.3, 2.4], anchor: "end" }] })],
  ], [
    q("scale factor", S`Two triangles are similar with scale factor \(2.5\) (large to small). A side of the small triangle is \(3.2\) cm. Find the matching side of the large one.`, num(8),
      "Multiply by the scale factor.", [S`\(3.2\times2.5=8\).`], S`\(8\)`),
    q("angles", S`Two triangles are similar. One has angles \(52^\circ\) and \(63^\circ\). Find the third angle of the other triangle.`, num(65),
      "Similar triangles have equal angles.", [S`\(180-52-63=65\).`], S`\(65\)`),
    q("shadow", S`A \(1.8\) m tall person casts a \(2.4\) m shadow. At the same time a flagpole casts a \(10.4\) m shadow. How tall is the flagpole?`, num(7.8),
      "height : shadow is the same for both.", [S`\(\dfrac{h}{10.4}=\dfrac{1.8}{2.4}\).`, S`\(h=7.8\).`], S`\(7.8\)`),
  ]],

  "5.3": [[
    ["Across a river", S`To find the width \(w\) of a river, a surveyor sets up two similar right triangles. The small triangle has legs \(6\) m (along the bank) and \(8\) m. The matching bank side of the large triangle is \(30\) m. Find \(w\).`,
      [S`The triangles are similar, so matching sides are in the same ratio: \(\dfrac{w}{8}=\dfrac{30}{6}\).`,
        S`Scale factor: \(\dfrac{30}{6}=5\).`,
        S`\(w=8\times5=40\) m.`],
      S`\(w=40\) m`,
      fig({ w: 300, items: [...rightTri(12, 16, { la: "30 m", lb: "w", fill: "blue" }), ...polygon([[12, 0], [14.4, 0], [14.4, 3.2]], { sides: ["6", "8", ""], fill: "green", color: "green", rightAt: [1] })] }, "Not to scale")],
    ["The mirror trick", S`Lee's eyes are \(1.5\) m above the ground. She stands \(2.4\) m from a mirror on the ground and sees the top of a building in it. The mirror is \(18\) m from the building. How tall is the building?`,
      [S`Light reflects at equal angles, so the two right triangles are similar.`,
        S`\(\dfrac{H}{18}=\dfrac{1.5}{2.4}\).`,
        S`\(H=18\times\dfrac{1.5}{2.4}=18\times0.625=11.25\) m.`],
      S`\(11.25\) m`,
      fig({ w: 320, items: [{ seg: [[0, 0], [20.4, 0]], color: "gray" }, { poly: [[20.4, 0], [22, 0], [22, 11.25], [20.4, 11.25]], fill: "gray", color: "gray" }, { seg: [[0, 1.5], [2.4, 0]], color: "red" }, { seg: [[2.4, 0], [20.4, 11.25]], color: "red" }, { seg: [[0, 0], [0, 1.5]], color: "blue", width: 3 }, { dot: [2.4, 0] }, { text: "mirror", at: [3.2, 0.5], anchor: "start" }, { text: "1.5", at: [-0.8, 0.75] }, { text: "2.4", at: [1.2, -0.8] }, { text: "18", at: [11.4, -0.8] }, { text: "H", at: [23, 5.6], bold: true }] })],
  ], [
    q("tree", S`A \(1.2\) m stick casts a \(0.9\) m shadow. A tree casts a \(7.5\) m shadow. How tall is the tree?`, num(10),
      "Same ratio of height to shadow.", [S`\(\dfrac{h}{7.5}=\dfrac{1.2}{0.9}\).`, S`\(h=10\).`], S`\(10\)`),
    q("ramp", S`A ramp rises steadily. A \(2\) m support post stands \(5\) m (horizontally) from the start. How high is the ramp \(12.5\) m from the start?`, num(5),
      "Two similar right triangles.", [S`\(\dfrac{h}{12.5}=\dfrac{2}{5}\).`, S`\(h=5\).`], S`\(5\)`),
    q("photo", S`A \(10\) cm by \(15\) cm photo is enlarged so the short side is \(24\) cm. How long is the long side?`, num(36),
      "Scale factor 2.4.", [S`\(15\times2.4=36\).`], S`\(36\)`),
  ]],

  "5.4": [[
    ["A shortcut across a park", S`A rectangular park is \(120\) m by \(50\) m. How much shorter is walking along the diagonal than walking along two sides?`,
      [S`The diagonal is the hypotenuse of a right triangle with legs \(120\) and \(50\).`,
        S`\(d^2=120^2+50^2=14\,400+2500=16\,900\).`,
        S`\(d=\sqrt{16\,900}=130\) m.`,
        S`Around the edge: \(120+50=170\) m. The shortcut saves \(170-130=40\) m.`],
      S`\(40\) m shorter`,
      fig({ w: 300, items: [...rect(12, 5, { lw: "120 m", lh: "50 m", fill: "green" }), { seg: [[0, 0], [12, 5]], color: "red", width: 3 }, { text: "d", at: [5.6, 3], color: "red", bold: true }] })],
    ["Is it a right triangle?", S`Which of these triangles is right-angled: sides \(11, 60, 61\) or sides \(12, 17, 21\)?`,
      [S`Test \(a^2+b^2=c^2\) with \(c\) the longest side.`,
        S`\(11^2+60^2=121+3600=3721\) and \(61^2=3721\): equal — a right triangle.`,
        S`\(12^2+17^2=144+289=433\) and \(21^2=441\): not equal — not a right triangle.`,
        S`Since \(433<441\), the angle opposite \(21\) is a little more than \(90^\circ\) (obtuse).`],
      S`\(11, 60, 61\) is right; \(12, 17, 21\) is not`,
      fig({ w: 300, items: rightTri(6, 1.1, { la: "60", lb: "11", lc: "61" }) })],
  ], [
    q("ramp", S`A wheelchair ramp is \(6\) m long and rises \(0.5\) m. How far does it reach horizontally? Round to the nearest hundredth.`, num(5.98, 0.01),
      "The ramp is the hypotenuse.", [S`\(\sqrt{36-0.25}=\sqrt{35.75}\approx5.98\).`], S`\(5.98\)`),
    q("square", S`A square has a diagonal of \(10\) cm. How long is each side? Round to the nearest hundredth.`, num(7.07, 0.01),
      "s² + s² = 100.", [S`\(2s^2=100\Rightarrow s^2=50\).`, S`\(s\approx7.07\).`], S`\(7.07\)`),
    q("grid", S`Find the distance between \((1, 2)\) and \((7, 10)\).`, num(10),
      "Legs 6 and 8.", [S`\(\sqrt{36+64}=\sqrt{100}=10\).`], S`\(10\)`),
  ]],

  "5.5": [[
    ["Both acute angles", S`A right triangle has legs \(8\) and \(15\) and hypotenuse \(17\). Angle \(A\) is opposite the side \(8\); angle \(B\) is opposite the side \(15\). Write \(\sin\), \(\cos\) and \(\tan\) for both angles. What do you notice?`,
      [S`For \(A\): opposite \(8\), adjacent \(15\): \(\sin A=\tfrac{8}{17}\), \(\cos A=\tfrac{15}{17}\), \(\tan A=\tfrac{8}{15}\).`,
        S`For \(B\): opposite \(15\), adjacent \(8\): \(\sin B=\tfrac{15}{17}\), \(\cos B=\tfrac{8}{17}\), \(\tan B=\tfrac{15}{8}\).`,
        S`\(\sin A=\cos B\) and \(\cos A=\sin B\): the side opposite one angle is adjacent to the other.`,
        S`\(\tan A\) and \(\tan B\) are reciprocals.`],
      S`\(\sin A=\cos B=\tfrac{8}{17}\), \(\cos A=\sin B=\tfrac{15}{17}\)`,
      fig({ w: 280, items: [...polygon([[0, 0], [15, 0], [15, 8]], { sides: ["15", "8", "17"], rightAt: [1], names: ["B", "", "A"] })] })],
    ["Build the triangle from one ratio", S`In a right triangle, \(\sin\theta=0.6\) and the hypotenuse is \(20\). Find the other two sides and \(\tan\theta\).`,
      [S`\(\sin\theta=\dfrac{\text{opp}}{\text{hyp}}\Rightarrow\text{opp}=0.6\times20=12\).`,
        S`Adjacent (Pythagorean theorem): \(\sqrt{20^2-12^2}=\sqrt{400-144}=\sqrt{256}=16\).`,
        S`\(\tan\theta=\dfrac{12}{16}=0.75\).`],
      S`\(12\) and \(16\); \(\tan\theta=0.75\)`,
      fig({ w: 260, items: rightTri(16, 12, { la: "16", lb: "12", lc: "20" }) })],
  ], [
    q("cosine", S`A right triangle has legs \(7\) and \(24\) and hypotenuse \(25\). For the angle opposite the side \(7\), find \(\cos\theta\).`, num(0.96),
      "Adjacent ÷ hypotenuse.", [S`\(\cos\theta=\tfrac{24}{25}=0.96\).`], S`\(0.96\)`),
    q("calculator", S`Find \(\sin52^\circ\) to \(3\) decimal places.`, num(Number(r3(sin(52))), 0.0005),
      "Calculator in degree mode.", [S`\(\sin52^\circ\approx${r3(sin(52))}\).`], S`\(${r3(sin(52))}\)`),
    q("sine", S`A right triangle has legs \(9\) and \(40\). Find the sine of the angle opposite the side \(9\), to \(4\) decimal places.`, num(Number(r4(9 / 41)), 0.00005),
      "Find the hypotenuse first.", [S`Hypotenuse \(=\sqrt{81+1600}=41\).`, S`\(\sin\theta=\tfrac{9}{41}\approx${r4(9 / 41)}\).`], S`\(${r4(9 / 41)}\)`),
  ]],

  "5.6": [[
    ["How high is the kite?", S`A kite string is \(60\) m long and makes an angle of \(38^\circ\) with the horizontal. The string is held \(1.2\) m above the ground. How high is the kite?`,
      [S`The string is the hypotenuse; the height above the hand is opposite the \(38^\circ\) angle.`,
        S`\(\sin38^\circ=\dfrac{h}{60}\Rightarrow h=60\sin38^\circ\approx${r2(kite)}\) m.`,
        S`Add the hand height: \(${r2(kite)}+1.2\approx${r2(kite + 1.2)}\) m.`],
      S`about \(${r2(kite + 1.2)}\) m`,
      fig({ w: 280, items: [...polygon([[0, 1.2], [60 * cos(38) / 6, 1.2], [60 * cos(38) / 6, 1.2 + kite / 6]], { sides: ["", "h", "60 m"], rightAt: [1], angles: [[0, "38°"]] }), { seg: [[0, 0], [9, 0]], color: "gray" }, { seg: [[0, 0], [0, 1.2]], color: "gray", dash: true }, { text: "1.2 m", at: [-0.9, 0.6] }] }, "Not to scale")],
    ["A flagpole on a building", S`From a point \(40\) m from a building, the angle of elevation to the top of the building is \(32^\circ\) and to the top of a flagpole on its roof is \(38^\circ\). How tall is the flagpole?`,
      [S`Building: \(\tan32^\circ=\dfrac{b}{40}\Rightarrow b=40\tan32^\circ\approx${r2(bld)}\) m.`,
        S`To the flagpole top: \(t=40\tan38^\circ\approx${r2(top)}\) m.`,
        S`Flagpole: \(${r2(top)}-${r2(bld)}\approx${r2(top - bld)}\) m.`],
      S`about \(${r2(top - bld)}\) m`,
      fig({ w: 300, items: [{ poly: [[10, 0], [12, 0], [12, bld / 4], [10, bld / 4]], fill: "gray", color: "gray" }, { seg: [[10, bld / 4], [10, top / 4]], color: "red", width: 3 }, { seg: [[0, 0], [10, bld / 4]], color: "blue" }, { seg: [[0, 0], [10, top / 4]], color: "blue", dash: true }, { seg: [[0, 0], [10, 0]], color: "gray" }, { text: "40 m", at: [5, -0.7] }, { text: "32°, 38°", at: [2.6, 0.5], bold: true }, { text: "flagpole", at: [8.4, (bld + top) / 8], color: "red", anchor: "end" }] }, "Not to scale")],
  ], [
    q("ramp angle", S`A ramp rises \(1.2\) m over a horizontal run of \(14\) m. Find its angle with the ground, to the nearest hundredth of a degree.`, num(Number(r2(rampA)), 0.01),
      "tan θ = rise ÷ run.", [S`\(\theta=\tan^{-1}\left(\tfrac{1.2}{14}\right)\approx${r2(rampA)}^\circ\).`], S`\(${r2(rampA)}\)`),
    q("ladder", S`A \(6.5\) m ladder leans against a wall at \(72^\circ\) to the ground. How high up the wall does it reach? Round to the nearest hundredth.`, num(Number(r2(ladder)), 0.01),
      "The height is opposite the 72° angle.", [S`\(h=6.5\sin72^\circ\approx${r2(ladder)}\).`], S`\(${r2(ladder)}\)`),
    q("depression", S`From the top of a \(45\) m tower, the angle of depression to a boat is \(18^\circ\). How far is the boat from the base of the tower? Round to the nearest hundredth.`, num(Number(r2(boat)), 0.01),
      "The angle of depression equals the angle of elevation from the boat.", [S`\(\tan18^\circ=\dfrac{45}{d}\).`, S`\(d=\dfrac{45}{\tan18^\circ}\approx${r2(boat)}\).`], S`\(${r2(boat)}\)`),
  ]],
};
