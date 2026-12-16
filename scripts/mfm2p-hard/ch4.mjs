// MFM2P unit 4 (measurement) — Hard level: 2 worked challenges + 3 checked questions per lesson.
// Every rounded value is computed here.
import { S, q, num, r2, fig, rect, prism, cylinder, cone, pyramid, sphere } from "./lib.mjs";

const PI = Math.PI;
// 4.1
const kmh = 100, mph = kmh / 1.609344, ms = (kmh * 1000) / 3600;
const floorM2 = 14 * 0.3048 * 11 * 0.3048;
// 4.2
const lab = 2 * PI * 4 * 11, canSA = lab + 2 * PI * 16;
const openCyl = PI * 25 + 2 * PI * 5 * 12;
// 4.3
const cylV = PI * 16 * 10;
// 4.4
const coneV = (PI * 25 * 12) / 3, coneSA = PI * 5 * 13 + PI * 25;
const coneH = (3 * 500) / (PI * 36);
// 4.5
const ballV = (4 / 3) * PI * 12 ** 3, ballSA = 4 * PI * 144;
const sph5 = (4 / 3) * PI * 125, bowl = (2 / 3) * PI * 12 ** 3;
// 4.6
const silo = PI * 9 * 12 + (PI * 9 * 4) / 3, pipe = PI * (0.25 - 0.16) * 2;
const hole = 480 - PI * 4 * 6, capsule = PI * 4 + (4 / 3) * PI;

export const H = {
  "4.1": [[
    ["The speed limit in three units", S`A highway speed limit is \(100\) km/h. Write it in miles per hour (\(1\) mi \(=1.609344\) km) and in metres per second.`,
      [S`Miles per hour: \(100\div1.609344\approx${r2(mph)}\) mi/h.`,
        S`Metres per second: \(100\) km/h \(=100\,000\) m per \(3600\) s.`,
        S`\(100\,000\div3600\approx${r2(ms)}\) m/s.`,
        S`So in one second a car at the limit travels about \(28\) m — about the length of six cars.`],
      S`\(\approx${r2(mph)}\) mi/h; \(\approx${r2(ms)}\) m/s`],
    ["Flooring sold in square metres", S`A room is \(14\) ft by \(11\) ft. Flooring comes in boxes that cover \(2.2\ \text{m}^2\). How many boxes are needed (\(1\) ft \(=0.3048\) m)?`,
      [S`Convert the lengths: \(14\) ft \(=4.2672\) m and \(11\) ft \(=3.3528\) m.`,
        S`Area \(=4.2672\times3.3528\approx${r2(floorM2)}\ \text{m}^2\).`,
        S`Boxes: \(${r2(floorM2)}\div2.2\approx${r2(floorM2 / 2.2)}\).`,
        S`You can't buy part of a box, so round <em>up</em>: \(7\) boxes.`],
      S`\(7\) boxes`,
      fig({ w: 260, items: rect(14, 11, { lw: "14 ft", lh: "11 ft", fill: "amber" }) })],
  ], [
    q("height", S`Convert a height of \(5\) ft \(9\) in to centimetres (\(1\) in \(=2.54\) cm).`, num(175.26, 0.01),
      "Change it all to inches first.", [S`\(5(12)+9=69\) in.`, S`\(69\times2.54=175.26\).`], S`\(175.26\)`),
    q("feet", S`Convert \(0.75\) km to feet (\(1\) ft \(=0.3048\) m). Round to the nearest hundredth.`, num(2460.63, 0.01),
      "0.75 km = 750 m.", [S`\(750\div0.3048\approx2460.63\).`], S`\(2460.63\)`),
    q("fuel", S`A car uses \(7.5\) L per \(100\) km. How many litres does it use for a \(340\) km trip?`, num(25.5),
      "Litres per km × km.", [S`\(\dfrac{7.5}{100}\times340=25.5\).`], S`\(25.5\)`),
  ]],

  "4.2": [[
    ["Wrapping a gift", S`A gift box is \(30\) cm by \(20\) cm by \(12\) cm. You need the box's surface area plus \(10\%\) extra for overlap. How much paper is that?`,
      [S`\(SA=2(lw+lh+wh)=2(30\times20+30\times12+20\times12)\).`,
        S`\(=2(600+360+240)=2(1200)=2400\ \text{cm}^2\).`,
        S`Add \(10\%\): \(2400\times1.1=2640\ \text{cm}^2\).`],
      S`\(2640\ \text{cm}^2\)`,
      fig({ w: 260, items: prism(30, 20, 12, { ll: "30 cm", lw: "20 cm", lh: "12 cm" }) })],
    ["A can and its label", S`A soup can has radius \(4\) cm and height \(11\) cm. Find the area of its paper label (the curved side only) and the total surface area of the can.`,
      [S`Label = curved side \(=2\pi rh=2\pi(4)(11)=88\pi\approx${r2(lab)}\ \text{cm}^2\).`,
        S`Top and bottom: \(2\pi r^2=2\pi(16)=32\pi\approx${r2(2 * PI * 16)}\ \text{cm}^2\).`,
        S`Total: \(120\pi\approx${r2(canSA)}\ \text{cm}^2\).`],
      S`label \(\approx${r2(lab)}\ \text{cm}^2\); total \(\approx${r2(canSA)}\ \text{cm}^2\)`,
      fig({ w: 170, items: cylinder(4, 11, { lr: "r = 4", lh: "11" }) })],
  ], [
    q("triangular prism", S`A triangular prism has a right-triangle end with legs \(9\) cm and \(12\) cm (hypotenuse \(15\) cm) and is \(20\) cm long. Find its surface area.`, num(828),
      "Two triangles + three rectangles.", [S`Triangles: \(2\times\tfrac12(9)(12)=108\).`, S`Rectangles: \((9+12+15)(20)=720\).`, S`\(108+720=828\).`], S`\(828\)`),
    q("cube", S`A cube has surface area \(486\ \text{cm}^2\). How long is each edge?`, num(9),
      "6 equal square faces.", [S`One face: \(486\div6=81\).`, S`Edge \(=\sqrt{81}=9\).`], S`\(9\)`),
    q("open cylinder", S`A cylindrical planter has no top. Its radius is \(5\) cm and height \(12\) cm. Find its outside surface area, to the nearest hundredth.`, num(Number(r2(openCyl)), 0.01),
      "One circle + the curved side.", [S`\(\pi(25)+2\pi(5)(12)=145\pi\approx${r2(openCyl)}\).`], S`\(${r2(openCyl)}\)`),
  ]],

  "4.3": [[
    ["Filling a pool", S`A pool is \(12\) m long, \(5\) m wide and \(1.5\) m deep. A hose fills it at \(300\) L per minute. How long does it take (\(1\ \text{m}^3=1000\) L)?`,
      [S`\(V=12\times5\times1.5=90\ \text{m}^3\).`,
        S`In litres: \(90\times1000=90\,000\) L.`,
        S`Time: \(90\,000\div300=300\) min.`,
        S`\(300\) min \(=5\) hours.`],
      S`\(5\) hours`,
      fig({ w: 280, items: prism(12, 5, 1.5, { ll: "12 m", lw: "5 m", lh: "1.5 m" }) })],
    ["Can or box?", S`A cylinder (radius \(4\) cm, height \(10\) cm) and a box (\(7\) cm by \(7\) cm by \(10\) cm) are the same height. Which holds more, and by how much?`,
      [S`Cylinder: \(V=\pi r^2h=\pi(16)(10)=160\pi\approx${r2(cylV)}\ \text{cm}^3\).`,
        S`Box: \(V=7\times7\times10=490\ \text{cm}^3\).`,
        S`Same height, so compare the bases: \(16\pi\approx50.27\) vs \(49\ \text{cm}^2\).`,
        S`The cylinder holds about \(${r2(cylV - 490)}\ \text{cm}^3\) more.`],
      S`the cylinder, by \(\approx${r2(cylV - 490)}\ \text{cm}^3\)`,
      fig({ w: 150, items: cylinder(4, 10, { lr: "r = 4", lh: "10" }) }) + fig({ w: 170, items: prism(7, 7, 10, { ll: "7", lw: "7", lh: "10" }) })],
  ], [
    q("height", S`A cylinder holds \(1000\ \text{cm}^3\) and has radius \(5\) cm. Find its height, to the nearest hundredth.`, num(12.73, 0.01),
      "h = V ÷ (πr²).", [S`\(h=\dfrac{1000}{25\pi}\approx12.73\).`], S`\(12.73\)`),
    q("prism", S`A triangular prism's end is a triangle with base \(10\) cm and height \(7\) cm. The prism is \(12\) cm long. Find its volume.`, num(420),
      "Area of the end × length.", [S`\(\tfrac12(10)(7)=35\).`, S`\(35\times12=420\).`], S`\(420\)`),
    q("doubling", S`Every edge of a cube is doubled. By what factor does its volume increase?`, num(8),
      "Try a side of 1, then 2.", [S`\((2s)^3=8s^3\).`], S`\(8\)`),
  ]],

  "4.4": [[
    ["A cone from its slant height", S`A cone has radius \(5\) cm and slant height \(13\) cm. Find its height, volume and surface area.`,
      [S`Height (Pythagorean theorem): \(h=\sqrt{13^2-5^2}=\sqrt{169-25}=\sqrt{144}=12\) cm.`,
        S`Volume: \(V=\tfrac13\pi r^2h=\tfrac13\pi(25)(12)=100\pi\approx${r2(coneV)}\ \text{cm}^3\).`,
        S`Surface area: \(SA=\pi rs+\pi r^2=65\pi+25\pi=90\pi\approx${r2(coneSA)}\ \text{cm}^2\).`],
      S`\(h=12\); \(V\approx${r2(coneV)}\); \(SA\approx${r2(coneSA)}\)`,
      fig({ w: 160, items: cone(5, 12, { lr: "r = 5", lh: "h", ls: "s = 13" }) })],
    ["A square pyramid", S`A square pyramid has base side \(10\) m and height \(12\) m. Find its slant height, surface area and volume.`,
      [S`Slant height: a right triangle with legs \(12\) (height) and \(5\) (half the base): \(s=\sqrt{144+25}=13\) m.`,
        S`Surface area: base \(100\) + four triangles \(4\times\tfrac12(10)(13)=260\): \(SA=360\ \text{m}^2\).`,
        S`Volume: \(\tfrac13(100)(12)=400\ \text{m}^3\).`],
      S`\(s=13\) m; \(SA=360\ \text{m}^2\); \(V=400\ \text{m}^3\)`,
      fig({ w: 200, items: pyramid(10, 12, { lb: "10 m", lh: "12 m" }) })],
  ], [
    q("cone height", S`A cone holds \(500\ \text{cm}^3\) and has radius \(6\) cm. Find its height, to the nearest hundredth.`, num(Number(r2(coneH)), 0.01),
      "h = 3V ÷ (πr²).", [S`\(h=\dfrac{1500}{36\pi}\approx${r2(coneH)}\).`], S`\(${r2(coneH)}\)`),
    q("pyramid height", S`A square pyramid has base side \(9\) cm and volume \(405\ \text{cm}^3\). Find its height.`, num(15),
      "V = ⅓ × base area × h.", [S`\(405=\tfrac13(81)h=27h\).`, S`\(h=15\).`], S`\(15\)`),
    q("slant height", S`Find the slant height of a cone with radius \(9\) cm and height \(12\) cm.`, num(15),
      "Pythagorean theorem.", [S`\(\sqrt{81+144}=\sqrt{225}=15\).`], S`\(15\)`),
  ]],

  "4.5": [[
    ["A ball in a box", S`A basketball has diameter \(24\) cm. Find its volume and surface area. It is packed in a cube-shaped box \(24\) cm on each side: how much empty space is left?`,
      [S`Radius \(=12\) cm. Volume: \(\tfrac43\pi(12)^3=2304\pi\approx${r2(ballV)}\ \text{cm}^3\).`,
        S`Surface area: \(4\pi(12)^2=576\pi\approx${r2(ballSA)}\ \text{cm}^2\).`,
        S`Box: \(24^3=13\,824\ \text{cm}^3\).`,
        S`Empty space: \(13\,824-${r2(ballV)}\approx${r2(13824 - ballV)}\ \text{cm}^3\) — almost half the box.`],
      S`\(V\approx${r2(ballV)}\), \(SA\approx${r2(ballSA)}\); empty \(\approx${r2(13824 - ballV)}\ \text{cm}^3\)`,
      fig({ w: 150, items: sphere(12, { lr: "r = 12" }) })],
    ["From surface area to volume", S`A sphere has surface area \(100\pi\ \text{cm}^2\) (about \(314.16\)). Find its radius and its volume.`,
      [S`\(4\pi r^2=100\pi\Rightarrow r^2=25\Rightarrow r=5\) cm.`,
        S`\(V=\tfrac43\pi(5)^3=\tfrac{500}{3}\pi\approx${r2(sph5)}\ \text{cm}^3\).`],
      S`\(r=5\) cm; \(V\approx${r2(sph5)}\ \text{cm}^3\)`],
  ], [
    q("bowl", S`A hemispherical bowl has radius \(12\) cm. Find its volume, to the nearest hundredth.`, num(Number(r2(bowl)), 0.01),
      "Half of ⁴⁄₃πr³.", [S`\(\tfrac23\pi(12)^3=1152\pi\approx${r2(bowl)}\).`], S`\(${r2(bowl)}\)`),
    q("radius", S`A sphere has volume \(36\pi\ \text{cm}^3\). Find its radius.`, num(3),
      "⁴⁄₃πr³ = 36π.", [S`\(r^3=27\).`, S`\(r=3\).`], S`\(3\)`),
    q("tripled", S`A sphere's radius is tripled. By what factor does its volume increase?`, num(27),
      "Volume depends on r³.", [S`\(3^3=27\).`], S`\(27\)`),
  ]],

  "4.6": [[
    ["A silo with a cone roof", S`A silo is a cylinder (radius \(3\) m, height \(12\) m) with a cone roof \(4\) m tall. Find the total volume.`,
      [S`Cylinder: \(\pi(3)^2(12)=108\pi\).`,
        S`Cone: \(\tfrac13\pi(3)^2(4)=12\pi\).`,
        S`Total: \(120\pi\approx${r2(silo)}\ \text{m}^3\).`],
      S`\(120\pi\approx${r2(silo)}\ \text{m}^3\)`,
      fig({ w: 110, items: cone(3, 4, { lr: "r = 3", lh: "4" }) }) + fig({ w: 150, items: cylinder(3, 12, { lr: "r = 3", lh: "12" }) })],
    ["A concrete pipe", S`A concrete pipe is \(2\) m long, with outer radius \(0.5\) m and inner radius \(0.4\) m. Find the volume of concrete, and its cost at \(\$150\) per \(\text{m}^3\).`,
      [S`Outer cylinder minus the hole: \(V=\pi(0.5)^2(2)-\pi(0.4)^2(2)\).`,
        S`\(=\pi(0.25-0.16)(2)=0.18\pi\approx${r2(pipe)}\ \text{m}^3\).`,
        S`Cost: \(${r2(pipe)}\times150\approx\$${(Math.round(pipe * 150 * 100) / 100).toFixed(2)}\) (using the unrounded volume).`],
      S`\(\approx${r2(pipe)}\ \text{m}^3\); about \(\$${(Math.round(pipe * 150 * 100) / 100).toFixed(2)}\)`,
      fig({ w: 200, items: [{ circle: [0, 0, 5], fill: "gray", color: "gray" }, { circle: [0, 0, 4], fill: "white", color: "gray" }, { seg: [[0, 0], [5, 0]], color: "red" }, { text: "0.5 m", at: [3.5, 0.6], color: "red", bold: true }, { seg: [[0, 0], [0, 4]], color: "blue" }, { text: "0.4 m", at: [0.9, 2], color: "blue", bold: true }] }, "End view of the pipe")],
  ], [
    q("hole", S`A wooden block \(10\) cm by \(8\) cm by \(6\) cm has a cylindrical hole of radius \(2\) cm drilled through its \(6\) cm height. Find the remaining volume, to the nearest hundredth.`, num(Number(r2(hole)), 0.01),
      "Block minus cylinder.", [S`\(480-\pi(4)(6)=480-24\pi\approx${r2(hole)}\).`], S`\(${r2(hole)}\)`),
    q("capsule", S`A capsule is a cylinder (radius \(1\) cm, length \(4\) cm) with a hemisphere on each end. Find its volume, to the nearest hundredth.`, num(Number(r2(capsule)), 0.01),
      "Two hemispheres make one sphere.", [S`\(\pi(1)^2(4)+\tfrac43\pi(1)^3=\tfrac{16}{3}\pi\approx${r2(capsule)}\).`], S`\(${r2(capsule)}\)`),
    q("painting", S`A cube with \(6\) cm edges sits on a table, and a cube with \(2\) cm edges sits in the middle of its top. All visible faces are painted. Find the painted area.`, num(196),
      "Bottom faces don't show; the small cube covers part of the big top.", [S`Big cube: \(5\) faces \(=180\), minus the \(4\ \text{cm}^2\) covered: \(176\).`, S`Small cube: \(5\) faces \(=20\).`, S`\(176+20=196\).`], S`\(196\)`),
  ]],
};
