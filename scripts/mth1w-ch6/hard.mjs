// MTH1W chapter 6 — Hard level for every lesson: 2 worked challenges + 3 checked hard questions.
// Every statistic quoted is computed here from the data.
import { hard } from "../mhf4u-ch1/lib.mjs";
import { q, num, choice } from "./lib.mjs";
import { boxPlot, barChart, scatter, fiveNum } from "./figs6.mjs";

const S = String.raw;
const r2 = (v) => String(Math.round(v * 100) / 100);
const mean = (xs) => xs.reduce((s, v) => s + v, 0) / xs.length;
const list = (xs) => xs.join(", ");

// 6.2
const D2 = [9, 12, 14, 17, 18, 21], F2 = fiveNum(D2);
const O2 = [12, 14, 15, 15, 16, 17, 18, 19, 31], FO = fiveNum(O2), IQO = FO[3] - FO[1], O2b = O2.slice(0, -1);
// 6.3
const P3 = [[1, 58], [2, 60], [3, 66], [4, 70], [5, 68], [6, 78], [7, 81]];
const T3 = [[-5, 152], [-2, 130], [0, 122], [3, 101], [6, 85], [9, 64], [12, 49]];
// 6.4
const fishA = (n) => 800 * 1.15 ** n, fishB = (n) => 800 + 120 * n;
// 6.5
const D5 = [41, 45, 47, 48, 50, 51, 53, 55, 57, 80], F5 = fiveNum(D5), IQ5 = F5[3] - F5[1];
const views = (d) => 1200 * 1.5 ** d;

const H = {
  "6.1": [[
    ["A fair sample from every grade", S`A school has \(480\) Grade 9, \(420\) Grade 10, \(390\) Grade 11 and \(360\) Grade 12 students. A stratified sample of \(55\) is chosen. How many students come from each grade? In the sample, \(12\) students want a later start time. Estimate how many in the whole school want it.`,
      [S`Total: \(480+420+390+360=1650\). Sampling fraction: \(\tfrac{55}{1650}=\tfrac{1}{30}\).`,
        S`Each grade gives \(\tfrac{1}{30}\) of its students: \(\tfrac{480}{30}=16\), \(\tfrac{420}{30}=14\), \(\tfrac{390}{30}=13\), \(\tfrac{360}{30}=12\). Check: \(16+14+13+12=55\) ✓.`,
        S`Estimate: \(\tfrac{12}{55}\) of the school, \(\tfrac{12}{55}\times1650=360\) students.`,
        S`Stratifying makes every grade's share of the sample match its share of the school.`],
      S`\(16, 14, 13, 12\); about \(360\) students`,
      barChart({ bars: [["Gr 9", 480], ["Gr 10", 420], ["Gr 11", 390], ["Gr 12", 360]], top: 500, step: 100, ylabel: "students" })],
    ["A graph that exaggerates", S`An app's ad shows two bars: last year's satisfaction was \(74\%\) and this year's is \(86\%\), but the vertical axis starts at \(70\). How many times taller does the new bar look? How many times larger is it really?`,
      [S`With the axis starting at \(70\), the bars are drawn \(74-70=4\) and \(86-70=16\) units tall.`,
        S`The new bar looks \(\tfrac{16}{4}=4\) times taller.`,
        S`Real ratio: \(\tfrac{86}{74}\approx1.16\) — only about \(16\%\) larger.`,
        S`A fair graph starts the axis at \(0\) (right), where the bars look nearly the same.`],
      S`looks \(4\times\); really about \(1.16\times\)`,
      barChart({ bars: [["last year", 74], ["this year", 86]], base: 70, top: 88, step: 2, ylabel: "% satisfied", color: "red" }, "Axis starts at 70") + barChart({ bars: [["last year", 74], ["this year", 86]], base: 0, top: 100, step: 20, ylabel: "% satisfied" }, "Axis starts at 0")],
  ], [
    q("estimate", S`In a random sample of \(80\) of a town's \(4200\) households, \(30\) own a dog. Estimate the number of households in the town that own a dog.`, num(1575),
      "Use the sample fraction.", [S`\(\tfrac{30}{80}\times4200=1575\).`], S`\(1575\)`),
    q("systematic", S`A systematic sample of \(40\) is taken from a list of \(600\) names by choosing every \(k\)th name. Find \(k\).`, num(15),
      "k = population ÷ sample.", [S`\(600\div40=15\).`], S`\(15\)`),
    q("stratified", S`A town of \(8000\) has \(3000\) people in its north end. A stratified sample of \(120\) is chosen. How many come from the north end?`, num(45),
      "The same fraction from each part.", [S`\(\tfrac{3000}{8000}\times120=45\).`], S`\(45\)`),
  ]],

  "6.2": [[
    ["Find the missing value", S`Six values in order are \(9, 12, 14, x, 18, 21\). Their median is \(15.5\). Find \(x\), the mean and the IQR.`,
      [S`With \(6\) values, the median is the mean of the 3rd and 4th: \(\tfrac{14+x}{2}=15.5\Rightarrow14+x=31\Rightarrow x=17\).`,
        S`Mean: \(\tfrac{9+12+14+17+18+21}{6}=\tfrac{91}{6}\approx${r2(mean(D2))}\).`,
        S`Lower half \(9, 12, 14\): \(Q_1=${F2[1]}\). Upper half \(17, 18, 21\): \(Q_3=${F2[3]}\).`,
        S`IQR \(=${F2[3]}-${F2[1]}=${F2[3] - F2[1]}\).`],
      S`\(x=17\); mean \(\approx${r2(mean(D2))}\); IQR \(${F2[3] - F2[1]}\)`,
      boxPlot({ data: D2, lo: 8, hi: 22, step: 1, showValues: true })],
    ["One value changes the story", S`Data: \(${list(O2)}\). Use the \(1.5\times\) IQR rule to test \(31\). Then compare the mean and median with and without it.`,
      [S`\(Q_1=${FO[1]}\), \(Q_3=${FO[3]}\), IQR \(=${IQO}\). Upper fence: \(${FO[3]}+1.5(${IQO})=${FO[3] + 1.5 * IQO}\).`,
        S`\(31>${FO[3] + 1.5 * IQO}\): \(31\) is an outlier.`,
        S`With it: mean \(=\tfrac{${O2.reduce((s, v) => s + v, 0)}}{9}\approx${r2(mean(O2))}\), median \(=${FO[2]}\).`,
        S`Without it: mean \(=\tfrac{${O2b.reduce((s, v) => s + v, 0)}}{8}=${r2(mean(O2b))}\), median \(=${fiveNum(O2b)[2]}\).`,
        S`The mean moves by about \(1.7\); the median by only \(0.5\). The median is the better centre here.`],
      S`\(31\) is an outlier; the median is more resistant`,
      boxPlot({ five: [FO[0], FO[1], FO[2], FO[3], 19], lo: 10, hi: 32, step: 2, outliers: [31] })],
  ], [
    q("removed value", S`The mean of \(7\) numbers is \(18\). One number is removed, and the mean of the remaining \(6\) is \(17.5\). What number was removed?`, num(21),
      "Compare the totals.", [S`\(7(18)=126\) and \(6(17.5)=105\).`, S`\(126-105=21\).`], S`\(21\)`),
    q("median", S`Find the median of \(25, 12, 30, 19, 14, 20\).`, num(19.5),
      "Order the values first.", [S`\(12, 14, 19, 20, 25, 30\).`, S`\(\tfrac{19+20}{2}=19.5\).`], S`\(19.5\)`),
    q("new value", S`The mean of four values is \(2.1\). A fifth value raises the mean to \(2.16\). Find the fifth value.`, num(2.4),
      "Compare the totals.", [S`\(4(2.1)=8.4\); \(5(2.16)=10.8\).`, S`\(10.8-8.4=2.4\).`], S`\(2.4\)`),
  ]],

  "6.3": [[
    ["Using a line of best fit", S`The scatter plot shows hours studied and test marks. A line of best fit is \(y=4x+53\). Predict the mark for \(8\) hours, find the residual for the student who studied \(5\) h and scored \(68\), and say what the slope means.`,
      [S`Prediction: \(y=4(8)+53=85\). (\(8\) h is just outside the data: a short extrapolation.)`,
        S`For \(x=5\): predicted \(4(5)+53=73\). Residual \(=\) actual \(-\) predicted \(=68-73=-5\): this student scored \(5\) marks below the line.`,
        S`Slope \(4\): each extra hour of study goes with about \(4\) more marks.`,
        S`Strong positive correlation — but correlation alone doesn't prove the studying caused the marks.`],
      S`\(85\); residual \(-5\); \(+4\) marks per hour`,
      scatter({ pts: P3, view: { xmin: 0, xmax: 9, ymin: 50, ymax: 90 }, step: { x: 1, y: 5 }, xlabel: "hours", ylabel: "mark", line: { m: 4, b: 53 } })],
    ["Hot chocolate sales", S`A café's daily hot chocolate sales \(S\) and the temperature \(T\) (°C) are plotted, with line of best fit \(S=-6T+120\). Interpret the slope and both intercepts. Is it reasonable to use the line at \(30\)°C?`,
      [S`Slope \(-6\): for each \(1\)°C warmer, about \(6\) fewer hot chocolates are sold (negative correlation).`,
        S`\(S\)-intercept \(120\): about \(120\) are sold at \(0\)°C.`,
        S`\(T\)-intercept: \(0=-6T+120\Rightarrow T=20\)°C, where the model predicts zero sales.`,
        S`At \(30\)°C the model gives \(-60\) sales — impossible. The line only works within (or near) the data, about \(-5\) to \(12\)°C.`],
      S`\(-6\) per °C; \(120\) at \(0\)°C; zero at \(20\)°C; not at \(30\)°C`,
      scatter({ pts: T3, view: { xmin: -6, xmax: 22, ymin: 0, ymax: 160 }, step: { x: 2, y: 20 }, xlabel: "T (°C)", ylabel: "S (cups)", line: { m: -6, b: 120 } })],
  ], [
    q("predict", S`A line of best fit is \(y=-2.5x+81\). Predict \(y\) when \(x=10\).`, num(56),
      "Substitute.", [S`\(-25+81=56\).`], S`\(56\)`),
    q("line through two points", S`A line of best fit passes through \((2, 10)\) and \((6, 22)\). Use it to find \(x\) when \(y=58\).`, num(18),
      "Find the equation first.", [S`Slope \(=\tfrac{12}{4}=3\); \(10=6+b\Rightarrow b=4\).`, S`\(3x+4=58\Rightarrow x=18\).`], S`\(18\)`),
    q("correlation", S`As the outdoor temperature rises, home heating bills fall. What type of correlation is this?`, choice(["negative", "positive", "none"], 0),
      "One goes up while the other goes down.", [S`Opposite directions: negative correlation.`], "negative"),
  ]],

  "6.4": [[
    ["Two models for a fish population", S`A lake had \(800\) fish. Model A: the population grows \(15\%\) per year, \(P=800(1.15)^n\). Model B: it grows by \(120\) fish per year, \(P=800+120n\). Compare the models for the first \(5\) years. Which grows faster in the long run?`,
      [S`Both give \(920\) after year 1: \(800(1.15)=920\) and \(800+120=920\).`,
        S`Year 3: A \(\approx${Math.round(fishA(3))}\), B \(=${fishB(3)}\). Year 5: A \(\approx${Math.round(fishA(5))}\), B \(=${fishB(5)}\).`,
        S`A adds more each year (\(15\%\) of a growing number); B always adds \(120\).`,
        S`So in the long run the percent model (A) grows much faster. Check the model against real counts before trusting either.`],
      S`same after year 1; A pulls ahead (\(\approx${Math.round(fishA(5))}\) vs \(${fishB(5)}\) at year 5)`,
      scatter({ pts: [0, 1, 2, 3, 4, 5].map((n) => [n, Math.round(fishA(n))]), view: { xmin: 0, xmax: 6, ymin: 700, ymax: 1800 }, step: { x: 1, y: 100 }, xlabel: "year", ylabel: "fish", line: { m: 120, b: 800, color: "red" }, curve: fishA })],
    ["When a model breaks down", S`A seedling's height for its first \(20\) days fits \(h=1.5d+4\) (cm). Use the model to find when it reaches \(40\) cm and what it predicts after one year. Is the model reasonable?`,
      [S`\(40=1.5d+4\Rightarrow1.5d=36\Rightarrow d=24\) days — just beyond the data, so a fair estimate.`,
        S`After \(365\) days: \(h=1.5(365)+4=551.5\) cm — over \(5\) m.`,
        S`Real plants slow down and stop; a linear model only describes the early, steady part.`,
        S`Modelling cycle: after checking predictions against reality, revise the model (e.g. one that levels off).`],
      S`\(24\) days; \(551.5\) cm after a year is unreasonable`,
      scatter({ pts: [[0, 4], [4, 10], [8, 16], [12, 22], [16, 28], [20, 34]], view: { xmin: 0, xmax: 30, ymin: 0, ymax: 50 }, step: { x: 2, y: 5 }, xlabel: "d (days)", ylabel: "h (cm)", line: { m: 1.5, b: 4 } })],
  ], [
    q("percent model", S`A pond has \(1500\) lilies, increasing by \(6\%\) per week. Use \(L=1500(1.06)^w\) to estimate the number after \(4\) weeks. Round to the nearest hundredth.`, num(Math.round(1500 * 1.06 ** 4 * 100) / 100, 0.01),
      "Substitute w = 4.", [S`\(1500(1.06)^4\approx1500(1.26248)\approx${r2(1500 * 1.06 ** 4)}\).`], S`\(${r2(1500 * 1.06 ** 4)}\)`),
    q("linear model", S`A candle's height is modelled by \(h=25-3t\) (cm, hours). When does the model say it burns out? Round to the nearest hundredth.`, num(8.33, 0.01),
      "Set h = 0.", [S`\(3t=25\Rightarrow t\approx8.33\).`], S`\(8.33\)`),
    q("doubling", S`Cells double every \(20\) minutes, starting with \(6\). How many cells are there after \(2\) hours?`, num(384),
      "2 hours = 6 doublings.", [S`\(6(2)^6=6(64)=384\).`], S`\(384\)`),
  ]],

  "6.5": [[
    ["An outlier on a box plot", S`Data: \(${list(D5)}\). Find the five-number summary, decide whether \(80\) is an outlier, and find how much it changes the mean.`,
      [S`Median \(=\tfrac{50+51}{2}=${F5[2]}\). Lower half \(41\dots50\): \(Q_1=${F5[1]}\). Upper half \(51\dots80\): \(Q_3=${F5[3]}\).`,
        S`IQR \(=${F5[3]}-${F5[1]}=${IQ5}\). Upper fence \(${F5[3]}+1.5(${IQ5})=${F5[3] + 1.5 * IQ5}\). \(80>${F5[3] + 1.5 * IQ5}\): an outlier.`,
        S`Mean with \(80\): \(\tfrac{${D5.reduce((s, v) => s + v, 0)}}{10}=${r2(mean(D5))}\). Without: \(\tfrac{${D5.slice(0, -1).reduce((s, v) => s + v, 0)}}{9}\approx${r2(mean(D5.slice(0, -1)))}\).`,
        S`The outlier raises the mean by about \(${r2(mean(D5) - mean(D5.slice(0, -1)))}\). On the box plot it is drawn as a separate point.`],
      S`\(${F5.slice(0, 4).join(", ")}, 80\); \(80\) is an outlier`,
      boxPlot({ five: [41, F5[1], F5[2], F5[3], 57], lo: 40, hi: 84, step: 4, outliers: [80], showValues: true })],
    ["Views on a video", S`A video had \(1200\) views on day \(0\) and \(1800\) on day \(1\). Model A multiplies by \(1.5\) each day; Model B adds \(600\) each day. Predict day \(6\) with both. Which would you trust, and why?`,
      [S`Model A: \(1200(1.5)^6\approx${Math.round(views(6)).toLocaleString("en-US").replace(/,/g, "\\,")}\) views.`,
        S`Model B: \(1200+600(6)=4800\) views.`,
        S`Both fit the first two days exactly, so two points cannot choose between them.`,
        S`Collect more days of data: if the daily increases keep growing, use A; if they stay near \(600\), use B.`],
      S`A \(\approx${Math.round(views(6))}\), B \(=4800\); more data decides`,
      scatter({ pts: [[0, 1200], [1, 1800]], view: { xmin: 0, xmax: 7, ymin: 0, ymax: 15000 }, step: { x: 1, y: 2000 }, xlabel: "day", ylabel: "views", line: { m: 600, b: 1200, color: "red" }, curve: views })],
  ], [
    q("fence", S`A data set has \(Q_1=14\) and \(Q_3=22\). Any value above what number is an outlier?`, num(34),
      "Q₃ + 1.5 × IQR.", [S`IQR \(=8\).`, S`\(22+12=34\).`], S`\(34\)`),
    q("doubling", S`\(9\) people share a post. Each round, the number of shares doubles. How many shares are in round \(6\) (round \(0\) is the first \(9\))?`, num(576),
      "9 × 2⁶.", [S`\(9(64)=576\).`], S`\(576\)`),
    q("mean without outlier", S`Data: \(62, 68, 70, 72, 78, 150\). Remove the outlier and find the mean.`, num(70),
      "150 is far from the others.", [S`\(62+68+70+72+78=350\).`, S`\(350\div5=70\).`], S`\(70\)`),
  ]],
};

export const hardFor = (code) => hard(...H[code]);
