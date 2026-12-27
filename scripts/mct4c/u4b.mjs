// MCT4C 4.5–4.7 (fields as in u1.mjs)
import { R, G, tab, duo, SH, RC, CI, box, cyl, con, pyr, sph, tpr, hemi, silo, scoop, house, boxPyr, pipe, holeBox, N, C, S, B, T, X } from "./figs.mjs";
import { cylinder, prism } from "../mth1w-ch5/figs5.mjs";
import { dome } from "./figs.mjs";
const D = Math.PI / 180, sn = (x) => Math.sin(x * D), cs = (x) => Math.cos(x * D), V3 = (x, y, z) => [x + z * 0.45, y + z * 0.32];
/** sector of angle a: labels [angle, radius, arc] */
const SE = (a, l) => { const f = a > 180 ? 90 - a / 2 : 90 - a / 2; return CI({ sec: [f, f + a], la: l[0], lr: l[1], larc: l[2] }); };
/** capsule: cylinder with a half sphere at each end */
const CAP = (r, h, o = {}, W = 170) => { const s = h + 2 * r; return G([...dome(r, 0, { up: false }), ...cylinder(r, h, { lr: "", lh: o.lh ?? `${h}` }).filter((i) => !i.dot && i.color !== "red"), ...dome(r, h), { seg: [[0, h], [r, h]], color: "red", width: 1.8 }, { text: o.lr ?? `r = ${r}`, at: [0, h + r * 0.42], bold: true, color: "red", size: 12.5 }, ...(o.all ? [{ dim: [[-r * 1.25, -r], [-r * 1.25, h + r]], label: o.all, color: "ink", off: 0.05 * s }] : [])], W); };
/** box with a half sphere on top */
const BD = (l, w, h, r, W = 230) => { const c = V3(l / 2, h, w / 2); return G([...prism(l, w, h), ...dome(r, 0).map((i) => ({ ...i, ...(i.poly ? { poly: i.poly.map(([x, y]) => [x + c[0], y + c[1]]) } : {}), ...(i.ellipse ? { ellipse: [i.ellipse[0] + c[0], i.ellipse[1] + c[1], i.ellipse[2], i.ellipse[3]] } : {}) })), { text: `r = ${r}`, at: [c[0], c[1] + r * 0.45], bold: true, color: "red", size: 12.5 }], W); };
/** two boxes with the same base, stacked */
const STK = (l, w, a, b, W = 220) => G([...prism(l, w, a + b, { lh: "" }), { seg: [[0, a], [l, a]], color: "blue" }, { seg: [[l, a], V3(l, a, w)], color: "blue" }, { text: `${a}`, at: [l / 2, a / 2], bold: true, color: "blue" }, { text: `${b}`, at: [l / 2, a + b / 2], bold: true, color: "blue" }], W);
export const U4b = {
"4.5": {
  see: [[1, duo(CI({ ins: [215, 325, 90, "θ", "2θ"], r: 70 }), CI({ ins: [180, 0, 60, "90°"], r: 70 })), "Same arc: the angle at the centre is twice the angle on the circle. On a diameter the centre angle is $180^\\circ$, so the angle on the circle is $90^\\circ$."], [2, SE(80, ["θ", "r", "arc"]), "A sector is the fraction $\\dfrac{\\theta}{360^\\circ}$ of the whole circle: the same fraction of the circumference and of the area."]],
  w: [["circleAngles", {}, "Move the points on the circle. Which angles change, and which stay equal?"]],
  ex: {
    1: [CI({ ins: [230, 310, 90, "?", "80°"] }), "Both angles stand on the same arc of $80^\\circ$."],
    2: [CI({ ins: [180, 0, 65, "?"], chords: [[180, 0, "diameter"]] }), "The centre lies on the side opposite the unknown angle."],
    3: [CI({ tan: 0, lr: "r", lt: "tangent", tl: 70 }), "The radius to the point of contact and the tangent form a right angle."],
    4: [CI({ chords: [[217, 323, "8"]], dist: "d", lr: "5" }), "Half the chord, the distance $d$ and the radius form a right triangle."],
    5: [SE(60, ["60°", "6", "arc"]), "$60^\\circ$ is one sixth of the circle."] },
  wx: { 1: SE(72, ["72°", "10", "?"]), 2: SE(72, ["72°", "10", ""]), 3: SE(120, ["120°", "6", "?"]), 4: SE(45, ["45°", "8", ""]), 5: CI({ rr: "7" }), 6: SE(90, ["90°", "12", "?"]), 7: SE(216, ["216°", "5", ""]), 8: CI({ ins: [230, 310, 90, "?", "80°"] }), 9: CI({ ins: [235, 305, 100, "35°", "?"] }) },
  hd: [[
    ["Two tangents and a sector", R`From a point $P$, $13$ cm from the centre of a circle of radius $5$ cm, two tangents touch the circle. Find the length of each tangent and the area between the tangents and the circle.`, [R`Each tangent is at right angles to the radius: $\sqrt{13^2-5^2}=\sqrt{144}=12$ cm.`, R`The two right triangles together have the area $2\cdot\tfrac12(5)(12)=60$ cm².`, R`Angle at the centre in one triangle: $\cos^{-1}\left(\dfrac{5}{13}\right)\approx67.4^\circ$, so the sector has $134.8^\circ$.`, R`Sector: $\dfrac{134.8}{360}\pi(5)^2\approx29.4$ cm².`, R`Area between: $60-29.4=30.6$ cm². Check: $\tan67.4^\circ\approx2.4$ and $\dfrac{12}{5}=2.4$.`], R`$12$ cm each; $30.6$ cm²`, SH([{ p: [[0, 0], [5 * cs(67.38), 5 * sn(67.38)], [13, 0], [5 * cs(67.38), -5 * sn(67.38)]], c: 2 }, { arc: [0, 0, 5, 0, 360], c: 0 }, { l: [0, 0, 5 * cs(67.38), 5 * sn(67.38), "5", -1], dash: 1 }, { l: [0, 0, 5 * cs(67.38), -5 * sn(67.38), "5", -1], dash: 1 }, { l: [0, 0, 13, 0, "13", -1], dash: 1 }, { t: [13.7, 0, "P"] }, { t: [8.4, 3.4, "?"] }], { w: 260 })],
    ["Water in a round pipe", R`Water lies in a horizontal pipe of radius $10$ cm. The surface of the water is $16$ cm wide, and the pipe is less than half full. Find the depth of the water and the area of the water in the cross-section.`, [R`Half the chord is $8$ cm. Distance from centre to surface: $\sqrt{10^2-8^2}=6$ cm.`, R`Depth: $10-6=4$ cm.`, R`Half the centre angle: $\sin^{-1}(0.8)\approx53.13^\circ$, so the sector has $106.26^\circ$.`, R`Sector: $\dfrac{106.26}{360}\pi(10)^2\approx92.7$ cm². Triangle: $\tfrac12(16)(6)=48$ cm².`, R`Water: $92.7-48=44.7$ cm². Check: a rectangle $16\times4=64$ cm² would be larger.`], R`$4$ cm; $44.7$ cm²`, CI({ chords: [[270 - 53.13, 270 + 53.13, "16"]], dist: "6", lr: "10" })],
  ], [
    ["distance to a chord", R`A chord of length $30$ is drawn in a circle of radius $17$. How far is it from the centre?`, 8, "Use half of the chord.", [R`$\sqrt{17^2-15^2}=\sqrt{64}=8$.`], R`$8$`],
    ["find the radius", R`An arc of $75^\circ$ is $5\pi$ cm long. What is the radius, in cm?`, 12, "Which fraction of the circle is it?", [R`$\dfrac{75}{360}(2\pi r)=5\pi$ gives $\dfrac{5r}{12}=5$.`, R`$r=12$.`], R`$12$ cm`],
    ["an arc and its angle", R`An arc is $\tfrac15$ of a circle. How large is an inscribed angle that stands on it?`, { choice: ["$72^\\circ$", "$36^\\circ$", "$18^\\circ$", "$144^\\circ$"], correct: 1 }, "Find the central angle first.", [R`Central angle: $\tfrac15(360^\circ)=72^\circ$.`, R`Inscribed angle: half of it, $36^\circ$.`], R`$36^\circ$`],
  ]],
  wh: [
    ["Belt and pulleys", R`A belt runs tightly round two pulleys, each with radius $8$ cm. Their centres are $50$ cm apart. How long is the belt? How fast does it move, in metres per minute, if the pulleys turn $120$ times per minute?`, [R`The two straight parts are each as long as the distance between the centres: $2(50)=100$ cm.`, R`At each pulley the belt covers half the circle, together one circumference: $2\pi(8)\approx50.3$ cm.`, R`Length: $100+50.3=150.3$ cm.`, R`One turn moves the belt $50.27$ cm, so per minute $120(50.27)\approx6032$ cm, about $60.3$ m.`, R`Check: $50.3$ cm is about half a metre, and $120$ half metres are $60$ m. $\checkmark$`], R`$150.3$ cm; $60.3$ m per minute`, SH([{ arc: [0, 0, 8, 0, 360], c: 0 }, { arc: [50, 0, 8, 0, 360], c: 0 }, { p: [[0, 8], [50, 8]], c: 4 }, { p: [[0, -8], [50, -8]], c: 4 }, { l: [0, 0, 50, 0, "50 cm", 1], dash: 1 }, { l: [0, 0, 0, 8, "8", 1], dash: 1 }], { w: 280 })],
    ["A windshield wiper", R`A wiper arm is $50$ cm long. The rubber blade covers the outer $40$ cm of it. The arm turns through $110^\circ$. Find the area it wipes.`, [R`The wiped area is a large sector minus a small one, with radii $50$ and $50-40=10$ cm.`, R`Large sector: $\dfrac{110}{360}\pi(50)^2\approx2399.8$ cm².`, R`Small sector: $\dfrac{110}{360}\pi(10)^2\approx96.0$ cm².`, R`Wiped area: $2399.8-96.0=2303.8$ cm².`, R`Check in one step: $\dfrac{110}{360}\pi(50^2-10^2)=\dfrac{110}{360}\pi(2400)\approx2303.8$. $\checkmark$`], R`about $2304$ cm²`, SH([{ arc: [0, 0, 50, 35, 145], wedge: 1, c: 0 }, { arc: [0, 0, 10, 35, 145], wedge: 1, hole: 1 }, { l: [10 * cs(35), 10 * sn(35), 50 * cs(35), 50 * sn(35), "40", 1] }, { t: [0, 16, "110°"] }, { t: [9, -1, "10"] }], { w: 240 })],
  ],
  wq: [
    [R`A sector of $108^\circ$ has the area $30\pi$ cm². Find its radius and its arc length.`, R`$10$ cm; $6\pi\approx18.8$ cm`, 3],
    [R`A chord belongs to a central angle of $80^\circ$ in a circle of radius $9$ cm. How long is the chord?`, R`$2(9)\sin40^\circ\approx11.6$ cm`, 2.8],
    [R`A point is $17$ cm from the centre of a circle of radius $8$ cm. How long is the tangent from the point to the circle?`, R`$15$ cm`, 2.6],
    [R`$AB$ is a diameter. Find the angle at $B$ and the length $BC$ if $AB=20$ cm.`, R`$42^\circ$; $20\sin48^\circ\approx14.9$ cm`, 3, SH([{ arc: [0, 0, 10, 0, 360], c: 0 }, { p: [[-10, 0], [10, 0], [10 * cs(96), 10 * sn(96)]], c: 2 }, { t: [-11.4, 0, "A"] }, { t: [11.4, 0, "B"] }, { t: [10 * cs(96), 11.3, "C"] }, { t: [-6.4, 1.6, "48°", "red"] }], { h: 150 })],
    [R`The minute hand of a clock is $9$ cm long. How far does its tip move in $25$ minutes, and what area does the hand sweep over?`, R`$150^\circ$: $7.5\pi\approx23.6$ cm; $33.75\pi\approx106.0$ cm²`, 3.4],
  ],
  as: [[R`A sprinkler stands in the corner of a lawn and reaches $12$ m. It turns through $90^\circ$. (a) What area does it water? (b) How long is the curved edge of the watered area? (c) The lawn is a square with side $12$ m. What percent stays dry? (d) A second sprinkler with the same reach is placed in the opposite corner. What area is watered by both sprinklers? (Hint: two circular segments.)`, SH([RC(0, 0, 12, 12, 1), { arc: [0, 0, 12, 0, 90], wedge: 1, c: 0 }, { l: [0, 0, 12, 0, "12 m"] }, { l: [0, 0, 0, 12, "12 m"] }]), "Sprinkler in a corner"], [R`A tunnel has the shape of a circle with a flat road at the bottom. The radius is $5$ m and the road is $8$ m wide. (a) How far is the road below the centre? (b) How high is the tunnel in the middle? (c) Find the angle at the centre that belongs to the road. (d) Find the area of the open cross-section above the road. (e) Can a truck $3$ m wide and $6.5$ m high drive through the middle?`, CI({ chords: [[270 - 53.13, 270 + 53.13, "8 m"]], dist: "?", lr: "5 m" }), "Cross-section of a tunnel"]],
  bk: [
    N("A central angle is $134^\\circ$. How large is an inscribed angle on the same arc, in degrees?", 67, "$\\tfrac12(134^\\circ)=67^\\circ$."),
    N("What is the size of the angle marked with a question mark, in degrees?", 125, "It stands on the long arc of $360^\\circ-110^\\circ=250^\\circ$, and half of that is $125^\\circ$.", CI({ ins: [215, 325, 270, "", "110°"], larc: "" }).replace("</svg>", '<text x="110" y="187" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#be123c">?</text></svg>')),
    N("A sector has radius $9$ and angle $40^\\circ$. What is its perimeter, to one decimal?", 24.3, "Arc $\\tfrac19(18\\pi)=2\\pi$, plus two radii: $2\\pi+18\\approx24.3$.", undefined, 0.06),
    N("In a sector the arc is exactly as long as the radius. What is the angle, in degrees, to one decimal?", 57.3, "$\\dfrac{\\theta}{360}(2\\pi r)=r$ gives $\\theta=\\dfrac{180}{\\pi}\\approx57.3$.", undefined, 0.06),
    N("How long is the chord?", 24, "$2\\sqrt{13^2-5^2}=2(12)=24$.", CI({ chords: [[202.6, 337.4, "?"]], dist: "5", lr: "13" })),
    N("How long is the tangent?", 24, "$\\sqrt{25^2-7^2}=\\sqrt{576}=24$.", SH([{ arc: [0, 0, 7, 0, 360], c: 0 }, { p: [[0, 0], [7 * cs(73.74), 7 * sn(73.74)], [25, 0]], c: 2 }, { l: [0, 0, 7 * cs(73.74), 7 * sn(73.74), "7", 1] }, { l: [0, 0, 25, 0, "25", -1] }, { t: [15, 4.6, "?"] }], { w: 250 })),
    N("A sector of $90^\\circ$ has the area $49\\pi$. What is its radius?", 14, "$\\tfrac14\\pi r^2=49\\pi$ gives $r^2=196$."),
    C("The radius of a sector is doubled and the angle stays the same. What happens to its area?", "It becomes $4$ times as large", ["It doubles", "It stays the same", "It becomes $8$ times as large"], "The area contains $r^2$, and $2^2=4$."),
    T("Two chords of the same length in one circle have the same distance from the centre.", true, "Both form the same right triangle with the radius."),
    N("What is the area between a chord and its arc in a circle of radius $4$, if the central angle is $90^\\circ$? Give one decimal.", 4.6, "$\\tfrac14\\pi(16)-\\tfrac12(4)(4)=4\\pi-8\\approx4.6$.", undefined, 0.06),
    N("A wheel has a diameter of $70$ cm. How many metres does it roll in $100$ turns, to one decimal?", 219.9, "$100\\pi(0.7)\\approx219.9$ m.", undefined, 0.06),
    N("A sector covers $\\tfrac38$ of a circle. What is its angle, in degrees?", 135, "$\\tfrac38(360^\\circ)=135^\\circ$."),
    N("$AB$ is a diameter of length $10$ and $AC=6$. How long is $BC$?", 8, "The angle at $C$ is $90^\\circ$: $\\sqrt{10^2-6^2}=8$.", SH([{ arc: [0, 0, 5, 0, 360], c: 0 }, { p: [[-5, 0], [5, 0], [-1.4, 4.8]], c: 2 }, { t: [-5.7, 0, "A"] }, { t: [5.7, 0, "B"] }, { t: [-1.5, 5.6, "C"] }, { l: [-5, 0, 5, 0, "10", -1] }, { t: [-2.4, 2.1, "6"] }], { h: 150 })),
    C("Two tangents touch a circle at $A$ and $B$. The central angle $AOB$ is $130^\\circ$. What is the angle between the tangents?", "$50^\\circ$", ["$65^\\circ$", "$130^\\circ$", "$90^\\circ$"], "In the quadrilateral: $360^\\circ-90^\\circ-90^\\circ-130^\\circ=50^\\circ$."),
    N("An arc of length $12\\pi$ belongs to a circle of radius $20$. What is its central angle, in degrees?", 108, "$\\dfrac{12\\pi}{40\\pi}(360^\\circ)=108^\\circ$."),
    S("Which statements are true?", ["A tangent meets its radius at $90^\\circ$", "Inscribed angles on the same arc are equal", "Every chord passes through the centre", "The perpendicular from the centre bisects a chord"], [0, 1, 3], "Only a diameter is a chord through the centre."),
    N("A dog is tied to the outside corner of a large shed with a $4$ m rope. It can reach an area of $k\\pi$ m². What is $k$?", 12, "Three quarters of a circle: $\\tfrac34\\pi(4)^2=12\\pi$."),
    N("For which radius does a circle have the same number for its area and its circumference?", 2, "$\\pi r^2=2\\pi r$ gives $r=2$."),
    N("A chord is as long as the radius. How large is an inscribed angle on the longer arc side, standing on this chord, in degrees?", 30, "The central angle is $60^\\circ$ (equilateral triangle), and half of it is $30^\\circ$."),
    N("The marked arc has the length $k\\pi$. What is $k$?", 8, "$\\dfrac{144}{360}(20\\pi)=8\\pi$.", SE(144, ["144°", "10", "?"])),
  ],
  ef: [["Arc of a $120^\\circ$ sector, radius 6", SE(120, ["120°", "6", "?"])], ["Arc of a $90^\\circ$ sector, radius 12", SE(90, ["90°", "12", "?"])], ["Sector area of a $45^\\circ$ sector, radius 8", SE(45, ["45°", "8", ""])], ["Inscribed angle if the central angle is", CI({ ins: [230, 310, 90, "?", "80°"] })], ["Sector area of a $72^\\circ$ sector, radius", SE(72, ["72°", "10", ""])]],
},
"4.6": {
  see: [[1, duo(cyl(3, 6, { lr: "r", lh: "h" }, 150), con(3, 6, { lr: "r", lh: "h", ls: "ℓ" }, 170)), "The cone has the same base and height as the cylinder but only one third of its volume. Its slant height $\\ell$ is the hypotenuse of the triangle with legs $r$ and $h$."]],
  w: [["solidVolume", { init: "cylinder" }, "Fill the solid and compare it with a cone or pyramid on the same base."], ["netExplorer", {}, "Unfold the solid. Every face of the net counts for the surface area."]],
  ex: {
    1: [cyl(4, 10), "Two circles and one side that unrolls to a rectangle."],
    2: [sph(6), "For a sphere only the radius is needed."],
    3: [box(5, 4, 3), "Three different faces, each of them twice."],
    4: [tpr(3, 4, 10, {}, 280), "The base is the right triangle, and the length is $10$."],
    5: [cyl(3, 7, { lr: "3 m", lh: "7 m" }), "Capacity is the volume that fits inside."] },
  wx: { 1: cyl(5, 10), 2: con(3, 4, { ls: "5" }), 3: sph(6), 4: box(4, 5, 6), 5: pyr(6, 4, { ls: "5" }), 6: cyl(4, 9), 7: con(6, 8, { ls: "10" }), 8: sph(3), 9: con(9, 12, { ls: "?" }) },
  hd: [[
    ["A tank that is not full", R`A tank has the shape of a cone standing on its tip. It is $6$ m deep and has radius $3$ m at the top. The water is $4$ m deep. How much water is in it, and what percent of the tank is filled?`, [R`The water is a smaller, similar cone: $\dfrac{r}{4}=\dfrac{3}{6}$, so $r=2$ m.`, R`Water: $\tfrac13\pi(2)^2(4)=\dfrac{16\pi}{3}\approx16.8$ m³.`, R`Full tank: $\tfrac13\pi(3)^2(6)=18\pi\approx56.5$ m³.`, R`Percent: $\dfrac{16.76}{56.55}\approx0.296$, about $29.6\%$.`, R`Check: the depth is $\tfrac23$ of the full depth, and $\left(\tfrac23\right)^3=\tfrac{8}{27}\approx0.296$.`], R`$16.8$ m³; about $30\%$`, SH([{ p: [[-3, 6], [0, 0], [3, 6]], c: 1 }, { p: [[-2, 4], [0, 0], [2, 4]], c: 0 }, { l: [0, 6, 3, 6, "3 m"] }, { l: [-3, 0, -3, 6, "6 m", -1], dash: 1 }, { l: [0, 0, 0, 4, "4 m", 1], dash: 1 }, { t: [1, 4.3, "r"] }])],
    ["Which can needs less metal?", R`A can must hold $500$ cm³. Compare the surface areas of a can with radius $4$ cm and a can with radius $3$ cm.`, [R`Height from $V=\pi r^2h$: $h=\dfrac{500}{\pi r^2}$.`, R`For $r=4$: $h=\dfrac{500}{16\pi}\approx9.95$ cm. For $r=3$: $h=\dfrac{500}{9\pi}\approx17.68$ cm.`, R`$r=4$: $2\pi(4)^2+2\pi(4)(9.95)\approx100.5+250.1=350.6$ cm².`, R`$r=3$: $2\pi(3)^2+2\pi(3)(17.68)\approx56.5+333.3=389.8$ cm².`, R`The wider can saves about $39$ cm², one tenth. Check: both volumes, $16\pi(9.95)$ and $9\pi(17.68)$, are about $500$.`], R`the can with $r=4$ cm: $350.6$ cm² against $389.8$ cm²`, duo(cyl(4, 9.95, { lr: "4", lh: "?" }, 170), cyl(3, 17.68, { lr: "3", lh: "?" }, 120))],
  ], [
    ["from volume to radius", R`A sphere has the volume $\dfrac{32\pi}{3}$ cm³. What is its radius, in cm?`, 2, "Solve for r cubed.", [R`$\tfrac43\pi r^3=\dfrac{32\pi}{3}$ gives $r^3=8$.`], R`$2$ cm`],
    ["from surface to volume", R`A cube has a surface area of $96$ cm². What is its volume, in cm³?`, 64, "One face first.", [R`One face: $96\div6=16$ cm², so the side is $4$ cm.`, R`$4^3=64$.`], R`$64$ cm³`],
    ["change the shape", R`The radius of a cylinder is doubled and its height is halved. What happens to its volume?`, { choice: ["It stays the same.", "It doubles.", "It becomes $4$ times as large.", "It is halved."], correct: 1 }, "Put 2r and h/2 into the formula.", [R`$\pi(2r)^2\cdot\dfrac h2=2\pi r^2h$.`], R`It doubles.`],
  ]],
  wh: [
    ["A pyramid roof", R`A square tower has a pyramid as its roof. The base side is $12$ m and the height $8$ m. Find the area to be shingled, the number of packs if one pack covers $3$ m², and the volume of the attic.`, [R`Slant height: $\ell=\sqrt{8^2+6^2}=10$ m, since the middle of a side is $6$ m from the centre.`, R`Four triangles: $4\cdot\tfrac12(12)(10)=240$ m².`, R`Packs: $240\div3=80$.`, R`Volume: $\tfrac13(12)^2(8)=384$ m³.`, R`Check: the roof area must be larger than the floor, $240>144$. $\checkmark$`], R`$240$ m²; $80$ packs; $384$ m³`, pyr(12, 8, { ls: "ℓ" })],
    ["Melt and pour", R`A solid metal ball of radius $6$ cm is melted and poured into cone-shaped moulds with radius $3$ cm and height $8$ cm. How many cones can be made, and does the total surface area grow?`, [R`Ball: $\tfrac43\pi(6)^3=288\pi$ cm³.`, R`One cone: $\tfrac13\pi(3)^2(8)=24\pi$ cm³.`, R`Number: $\dfrac{288\pi}{24\pi}=12$ cones.`, R`Ball surface: $4\pi(6)^2=144\pi\approx452$ cm². Slant height of a cone: $\sqrt{3^2+8^2}\approx8.54$ cm.`, R`Twelve cones: $12\left(\pi(3)^2+\pi(3)(8.54)\right)\approx1305$ cm². The surface grows almost three times, the volume stays the same. $\checkmark$`], R`$12$ cones; yes, from about $452$ to $1305$ cm²`, duo(sph(6, {}, 170), con(3, 8, {}, 140))],
  ],
  wq: [
    [R`A cone has the volume $100\pi$ cm³ and radius $5$ cm. Find its height, slant height and surface area.`, R`$12$ cm; $13$ cm; $90\pi\approx282.7$ cm²`, 3.4],
    [R`A prism is $20$ cm long. Its base is a right triangle with legs $5$ cm and $12$ cm. Find its volume and surface area.`, R`$600$ cm³; $60+30(20)=660$ cm²`, 3.2],
    [R`Find the total surface area of a solid hemisphere of radius $9$ cm.`, R`$2\pi(81)+\pi(81)=243\pi\approx763.4$ cm²`, 2.6],
    [R`The box has no lid. How much cardboard does it need, and how many litres does it hold?`, R`$4700$ cm²; $30$ L`, 3.2, box(40, 30, 25)],
    [R`A ball has the surface area $100\pi$ cm². Find its volume.`, R`$r=5$; $\dfrac{500\pi}{3}\approx523.6$ cm³`, 2.6],
  ],
  as: [[R`A farmer needs a closed tank for $20$ m³ of water. (a) A cylinder of radius $1.5$ m is offered. How high must it be? (b) How much sheet metal does it need? (c) A cube-shaped tank for the same volume is offered too. Find its side and its surface area. (d) Which tank needs less metal, and by how many percent? (e) Metal costs $38$ dollars per m². What is the difference in price?`, duo(cyl(1.5, 2.83, { lr: "1.5 m", lh: "?" }, 170), box(2.7, 2.7, 2.7, { ll: "?", lw: "?", lh: "?" }, 180)), "Two tanks for 20 m³"], [R`A cylinder, a hemisphere and a cone all have radius $6$ cm and height $6$ cm. (a) Calculate the three volumes in terms of $\pi$. (b) Write them as a ratio in lowest terms. (c) How are the three volumes related? (d) Calculate the total surface area of each solid. (e) Which solid has the largest surface area for each cm³ of volume?`, duo(cyl(6, 6, {}, 170), con(6, 6, {}, 180)), "Same radius, same height"]],
  bk: [
    N("A cylinder with height $3$ has the volume $75\\pi$. What is its radius?", 5, "$\\pi r^2(3)=75\\pi$ gives $r^2=25$."),
    N("What is the slant height of the cone?", 17, "$\\sqrt{8^2+15^2}=17$.", con(8, 15, { ls: "?" })),
    N("A cube has a volume of $343$ cm³. What is its surface area, in cm²?", 294, "The side is $7$, and $6(49)=294$."),
    N("A sphere has a surface area of $64\\pi$. What is its radius?", 4, "$4\\pi r^2=64\\pi$ gives $r^2=16$."),
    N("The pyramid has a square base. What is its height?", 12, "$\\sqrt{13^2-5^2}=12$, because the middle of a side is $5$ from the centre.", pyr(10, 12, { ls: "13", lh: "?" })),
    N("The base of the prism is a right triangle. What is its volume?", 360, "$\\tfrac12(6)(8)(15)=360$.", tpr(6, 8, 15, {}, 260)),
    N("A prism has a right triangle with legs $6$ and $8$ as its base and is $15$ long. What is its surface area?", 408, "$2(24)+(6+8+10)(15)=48+360=408$."),
    N("A pot without a lid has radius $5$ and height $8$. Its surface area is $k\\pi$. What is $k$?", 105, "$\\pi(5)^2+2\\pi(5)(8)=25\\pi+80\\pi=105\\pi$."),
    C("A sphere fits exactly into a cylinder. What fraction of the cylinder does it fill?", "$\\tfrac23$", ["$\\tfrac12$", "$\\tfrac34$", "$\\tfrac13$"], "$\\tfrac43\\pi r^3$ compared with $\\pi r^2(2r)=2\\pi r^3$."),
    N("A model has a volume of $4$ cm³. All its lengths are tripled. What is the new volume, in cm³?", 108, "$4\\cdot3^3=108$."),
    N("A cylindrical tank with radius $2$ m and height $5$ m is half full. How many cubic metres of water are in it, to one decimal?", 31.4, "$\\tfrac12\\pi(4)(5)=10\\pi\\approx31.4$.", undefined, 0.06),
    N("A cone has a volume of $48$ cm³. What is the volume of the cylinder with the same base and height, in cm³?", 144, "$3(48)=144$."),
    N("A stone is dropped into a tank with a base of $50$ cm by $40$ cm. The water rises by $3$ cm. What is the volume of the stone, in cm³?", 6000, "$50(40)(3)=6000$."),
    T("If the radius of a sphere is doubled, its surface area is doubled.", false, "It becomes $2^2=4$ times as large."),
    N("The curved side of the cone has the area $k\\pi$. What is $k$?", 65, "$\\ell=\\sqrt{5^2+12^2}=13$ and $\\pi(5)(13)=65\\pi$.", con(5, 12)),
    N("A solid hemisphere has radius $4$. Its total surface area is $k\\pi$. What is $k$?", 48, "$2\\pi(16)+\\pi(16)=48\\pi$."),
    N("A cylinder has the circumference $8\\pi$ and height $5$. Its volume is $k\\pi$. What is $k$?", 80, "$r=4$ and $\\pi(16)(5)=80\\pi$."),
    S("Which solids have a volume of $60$?", ["box $3\\times4\\times5$", "square pyramid, base side $6$, height $5$", "prism $10$ long, base a right triangle with legs $3$ and $4$", "cone with base area $60$ and height $2$"], [0, 1, 2], "The cone has $\\tfrac13(60)(2)=40$."),
    N("The label covers the whole curved side of the can. Its area is $k\\pi$. What is $k$?", 70, "$2\\pi(3.5)(10)=70\\pi$.", cyl(3.5, 10)),
    N("A pool of $6$ m by $4$ m by $2$ m is filled at $0.5$ m³ per minute. How many minutes does it take?", 96, "$48\\div0.5=96$."),
  ],
  ef: [["Volume of a cylinder $r=5,h=10$ (in", cyl(5, 10, {}, 160)], ["Volume of a cone $r=3,h=4$ (in", con(3, 4, {}, 170)], ["Volume of a square pyramid base 6", pyr(6, 4, {}, 180)], ["Volume of a $3\\times4\\times10$", box(3, 4, 10, {}, 120)], ["Volume of a sphere $r=6$", sph(6, {}, 150)]],
},
"4.7": {
  see: [[1, duo(silo(3, 7, 0, { lr: "r", lh: "h" }, 150), holeBox(8, 6, 5, 1.5, { ll: "l", lw: "w", lh: "h", lr: "r" }, 200)), "Left: add a cylinder and a half sphere. Right: subtract a cylinder from a box."]],
  w: [["compositeSolid", { init: "silo" }, "Take the solid apart. Which faces are hidden when the pieces are joined?"]],
  ex: {
    1: [silo(3, 8, 0), "A cylinder with half a sphere on it, both with radius $3$."],
    2: [silo(3, 8, 0), "Outside you see the side, the dome and the flat floor. The circle between cylinder and dome is hidden."],
    3: [holeBox(10, 10, 20, 2, {}, 190), "The hole is a cylinder as long as the block."],
    4: [CAP(2, 5), "The two half spheres together make one whole sphere."],
    5: [BD(6, 6, 10, 3), "The dome sits on the square top."] },
  wx: { 1: silo(3, 10, 0), 2: silo(3, 6, 4), 3: holeBox(10, 8, 6, 2), 4: silo(6, 10, 0), 5: CAP(2, 10), 6: STK(5, 4, 3, 2), 7: scoop(3, 8), 8: holeBox(12, 10, 8, 3), 9: silo(4, 15, 0) },
  hd: [[
    ["Paint the storage tower", R`A tower is a cylinder of radius $4$ m and height $10$ m with a cone roof $3$ m high. Find its volume. Then find the area to paint, without the floor.`, [R`Cylinder: $\pi(4)^2(10)=160\pi$ m³. Cone: $\tfrac13\pi(4)^2(3)=16\pi$ m³.`, R`Volume: $160\pi+16\pi=176\pi\approx552.9$ m³.`, R`Slant height of the roof: $\sqrt{4^2+3^2}=5$ m.`, R`Side: $2\pi(4)(10)=80\pi$. Roof: $\pi(4)(5)=20\pi$. Together: $100\pi\approx314.2$ m².`, R`Check: the circle under the roof is hidden, so it is not in the sum. The roof $20\pi$ is a little larger than the circle $16\pi$ below it, as it must be.`], R`$552.9$ m³; $314.2$ m²`, silo(4, 10, 3, { lh: "10 m", lt: "3 m", lr: "4 m" })],
    ["A greenhouse", R`A greenhouse is $20$ m long. Its front is a rectangle $6$ m wide and $2$ m high with a semicircle on top. Find its volume and the area of plastic for the walls, both ends and the roof.`, [R`Front: $6(2)+\tfrac12\pi(3)^2=12+4.5\pi\approx26.14$ m².`, R`Volume: $26.14(20)\approx522.7$ m³.`, R`Two ends: $2(26.14)\approx52.3$ m². Two side walls: $2(2)(20)=80$ m².`, R`Roof: half the curved side of a cylinder, $\pi(3)(20)=60\pi\approx188.5$ m².`, R`Total: $52.3+80+188.5=320.8$ m². Check: the front fits into a $6\times5$ rectangle, and $26.14<30$.`], R`$522.7$ m³; $320.8$ m²`, SH([RC(0, 0, 6, 2, 0), { arc: [3, 2, 3, 0, 180], c: 2 }, { l: [0, 0, 6, 0, "6 m"] }, { l: [6, 0, 6, 2, "2 m"] }, { l: [3, 2, 6, 2, "3 m", 1], dash: 1 }])],
  ], [
    ["a square hole", R`A square hole of $2$ cm by $2$ cm goes straight through a cube with side $6$ cm. What volume is left, in cm³?`, 192, "The hole is as long as the cube.", [R`$6^3-2(2)(6)=216-24=192$.`], R`$192$ cm³`],
    ["its surface", R`What is the total surface area of that cube with the hole, in cm²? Count the inside of the hole too.`, 256, "Two faces lose a square; four new walls appear.", [R`Outside: $6(36)-2(4)=208$.`, R`Inside: $4(2)(6)=48$. Total: $208+48=256$.`], R`$256$ cm²`],
    ["hidden faces", R`A cone stands on a cylinder with the same radius $r$. Which area must NOT be counted for the outside surface?`, { choice: [R`$2\pi rh$`, R`$\pi r\ell$`, R`the two circles $\pi r^2$ where they meet`, R`the bottom circle of the cylinder`], correct: 2 }, "Which faces can nobody see or touch?", [R`The base of the cone and the top of the cylinder lie on each other.`, R`Both circles are inside the solid.`], R`the two circles where they meet`],
  ]],
  wh: [
    ["How heavy is the pipe?", R`A concrete pipe is $2.5$ m long. Its outer radius is $50$ cm and its inner radius $40$ cm. One cubic metre of concrete has a mass of $2400$ kg. Find the mass of the pipe.`, [R`Use metres: $R=0.5$, $r=0.4$, length $2.5$.`, R`Volume: $\pi(0.5)^2(2.5)-\pi(0.4)^2(2.5)=\pi(0.25-0.16)(2.5)$.`, R`$=0.225\pi\approx0.707$ m³.`, R`Mass: $0.707(2400)\approx1697$ kg.`, R`Check: a solid pipe would have $0.625\pi\approx1.96$ m³; $36\%$ of that is $0.707$. $\checkmark$`], R`about $1700$ kg`, pipe(5, 4, 12, { lr: "40 cm", lR: "50 cm", lh: "2.5 m" })],
    ["Will it overflow?", R`A cone of radius $3$ cm and height $10$ cm carries a full ball of ice cream of radius $3$ cm. All the ice cream melts into the empty cone. Does it overflow, and by how much?`, [R`Ice cream: $\tfrac43\pi(3)^3=36\pi\approx113.1$ cm³.`, R`Cone: $\tfrac13\pi(3)^2(10)=30\pi\approx94.2$ cm³.`, R`$36\pi>30\pi$, so it overflows.`, R`Amount: $36\pi-30\pi=6\pi\approx18.8$ cm³.`, R`Check: a cone of height $12$ cm would hold $\tfrac13\pi(9)(12)=36\pi$, exactly enough. $\checkmark$`], R`yes, by $18.8$ cm³`, scoop(3, 10)],
  ],
  wq: [
    [R`A box with an $8\times8$ base and height $5$ carries a pyramid with the same base and height $3$. Find the volume and the total surface area, with the floor.`, R`$320+64=384$; $\ell=5$: $160+80+64=304$`, 3.8],
    [R`A gas tank is a cylinder with a hemisphere at each end. It is $20$ m long in total and has a diameter of $6$ m. Find its volume.`, R`$126\pi+36\pi=162\pi\approx508.9$ m³`, 3.2],
    [R`A ball of radius $5$ cm lies in a cube-shaped box with side $10$ cm. How much empty space is left?`, R`$1000-523.6=476.4$ cm³`, 2.8],
    [R`Find the volume of the pipe.`, R`$\pi(36-16)(15)=300\pi\approx942.5$`, 2.8, pipe(6, 4, 15)],
    [R`A washer has outer radius $2$ cm, inner radius $1$ cm and thickness $0.3$ cm. What volume of steel is needed for $1000$ washers?`, R`$0.9\pi(1000)\approx2827$ cm³`, 2.8],
  ],
  as: [[R`A propane tank is a cylinder with a hemisphere at each end. (a) Find the volume of the tank in m³ and in litres. (b) It may only be filled to $80\%$. How many litres are allowed? (c) Find the outside surface area. (d) Paint costs $4.50$ dollars per m². What do two coats cost? (e) Explain why the ends of such tanks are round and not flat.`, CAP(0.6, 2.4, { lr: "0.6 m", lh: "2.4 m" }), "Propane tank"], [R`A machine part is made from the block in the figure. (a) Find the volume of the finished part. (b) One cm³ of aluminum has a mass of $2.7$ g. Find the mass of the part. (c) What percent of the block is drilled away? (d) The whole part, with the wall of the hole, is painted. Find the area. (e) A second hole of the same size is drilled beside the first. Without a full calculation, say how the volume and the painted area change.`, holeBox(12, 8, 6, 2.5, { ll: "12 cm", lw: "8 cm", lh: "6 cm", lr: "r = 2.5" }), "Machine part"]],
  bk: [
    N("The volume of the solid is $k\\pi$. What is $k$?", 324, "$\\pi(36)(5)+\\tfrac23\\pi(216)=180\\pi+144\\pi=324\\pi$.", silo(6, 5, 0)),
    N("A square hole goes straight through the block. What volume is left?", 550, "$8(8)(10)-3(3)(10)=640-90=550$.", holeBox(8, 8, 10, 1.5, { sq: 1, lr: "3 × 3" }, 220)),
    N("A half sphere closes the top of a cone. The volume is $k\\pi$. What is $k$?", 252, "$\\tfrac13\\pi(36)(9)+\\tfrac23\\pi(216)=108\\pi+144\\pi=252\\pi$.", scoop(6, 9)),
    N("A pyramid with a $10\\times10$ base and height $6$ is cut out of a cube with side $10$. What volume is left?", 800, "$1000-\\tfrac13(100)(6)=800$."),
    N("A capsule is $14$ mm long in total and has radius $3$ mm. How long is its cylinder part, in mm?", 8, "$14-3-3=8$."),
    N("Three balls of radius $2$ fill a tube of radius $2$ and height $12$. The empty space is $k\\pi$. What is $k$?", 16, "$48\\pi-3\\left(\\tfrac{32}{3}\\pi\\right)=16\\pi$."),
    N("Two cubes with side $3$ are glued together at one face. What is the surface area of the new solid?", 90, "$2(54)-2(9)=90$."),
    T("The surface area of two glued solids is the sum of their surface areas.", false, "The two faces that touch are hidden and must be left out."),
    N("The volume of the pipe is $k\\pi$. What is $k$?", 160, "$\\pi(25-9)(10)=160\\pi$.", pipe(5, 3, 10)),
    N("A half sphere of radius $2$ sits on top of a cube with side $4$. What is the total surface area, to one decimal?", 108.6, "$96-4\\pi+8\\pi=96+4\\pi\\approx108.6$.", undefined, 0.06),
    N("What is the volume of the barn, in m³?", 440, "$8(10)(4)+\\tfrac12(8)(3)(10)=320+120=440$.", house(8, 10, 4, 3)),
    N("The top $6$ cm are cut from a cone with height $12$ cm and radius $6$ cm. The rest has the volume $k\\pi$. What is $k$?", 126, "The small cone has radius $3$: $144\\pi-18\\pi=126\\pi$."),
    C("A dome of radius $r$ closes a round tower. How much dome area can be seen from outside?", "$2\\pi r^2$", ["$4\\pi r^2$", "$3\\pi r^2$", "$\\pi r^2$"], "Half of a sphere's surface $4\\pi r^2$, without the flat circle."),
    N("A steel part has a volume of $200$ cm³. One cm³ has a mass of $7.9$ g. What is the mass, in grams?", 1580, "$200(7.9)=1580$."),
    N("A half sphere of radius $3$ is hollowed out of a cylinder with radius $3$ and height $6$. The rest has the volume $k\\pi$. What is $k$?", 36, "$54\\pi-18\\pi=36\\pi$."),
    N("Three concrete steps are each $0.2$ m high and $0.3$ m deep. The stairs are $2$ m wide and solid. What is the volume, in m³?", 0.72, "$2(0.2)(0.3)(1+2+3)=0.72$.", SH([{ p: [[0, 0], [0.9, 0], [0.9, 0.6], [0.6, 0.6], [0.6, 0.4], [0.3, 0.4], [0.3, 0.2], [0, 0.2]], c: 0 }, { l: [0, 0, 0, 0.2, "0.2"] }, { l: [0.6, 0.6, 0.9, 0.6, "0.3", 1] }], { h: 130 })),
    N("An aquarium of $60$ cm by $40$ cm by $30$ cm holds rocks of $12$ L in total. How many litres of water fill it?", 60, "$72\\,000$ cm³ $=72$ L, and $72-12=60$."),
    S("For which solids do you subtract a volume?", ["a pipe", "a block with a drilled hole", "a bowl cut from a half sphere", "a silo with a dome"], [0, 1, 2], "The silo is a sum of two pieces."),
    N("A cone stands inside a cylinder with the same radius $3$ and height $10$. The space around the cone is $k\\pi$. What is $k$?", 60, "$90\\pi-30\\pi=60\\pi$."),
    C("A solid is a cylinder with a cone on top, both with radius $r$. The cylinder is as high as the cone, $h$. What is the volume?", "$\\tfrac43\\pi r^2h$", ["$\\tfrac23\\pi r^2h$", "$2\\pi r^2h$", "$\\tfrac43\\pi r^3$"], "$\\pi r^2h+\\tfrac13\\pi r^2h=\\tfrac43\\pi r^2h$."),
  ],
  ef: [["A cone ($r=3,h=4$) on a cylinder ($r=3,h=6$): volume", silo(3, 6, 4, {}, 150)], ["A capsule (cylinder $r=2,h=10$", CAP(2, 10, {}, 130)], ["A cone ($r=3,h=8$) topped by", scoop(3, 8, {}, 150)], ["A $6\\times4\\times5$ box with a", holeBox(6, 4, 5, 1, {}, 190)], ["A cylinder ($r=5,h=12$) with a hemispherical", silo(5, 12, 0, {}, 150)]],
},
};
