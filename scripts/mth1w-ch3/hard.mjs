// MTH1W chapter 3 (coding) — Hard level for every lesson: 2 worked challenges + 3 checked hard questions.
// Every quoted output is COMPUTED by running the program with lib/miniPython (out()), as in the lessons.
import { hard } from "../mhf4u-ch1/lib.mjs";
import { q, num, py, ic, out, shell } from "./lib.mjs";

const S = String.raw;
const lines = (code) => out(code).split("\n");

const A1 = `def f(x):
    return 2 * x ** 2 - 7 * x + 3

for x in range(0, 5):
    print(x, f(x))`;
const A2 = `total = 7385
h = total // 3600
m = (total % 3600) // 60
s = total % 60
print(h, m, s)`;
const AQ1 = `x = 3
y = x ** 2 - 2 * x
x = y + x
print(x * y)`;
const AQ2 = `def area(b, h):
    return b * h / 2

print(area(7, 4) + area(3, 10))`;
const AQ3 = `count = 0
for x in range(-10, 11):
    if 5 - 2 * x >= -3:
        count = count + 1
print(count)`;

const B1 = `balance = 500
months = 0
while balance < 1000:
    balance = balance * 1.01 + 50
    months = months + 1
print(months, round(balance, 2))`;
const B2 = `for x in range(0, 21):
    if (60 - 3 * x) % 5 == 0:
        print(x, (60 - 3 * x) // 5)`;
const BQ1 = `total = 0
for k in range(5, 51, 5):
    total = total + k
print(total)`;
const BQ2 = `n = 100
steps = 0
while n > 1:
    n = n // 2
    steps = steps + 1
print(steps)`;
const BQ3 = `count = 0
for n in range(1, 61):
    if n % 4 == 0 or n % 6 == 0:
        count = count + 1
print(count)`;

const C1 = `a = 1
b = 0
for i in range(1, 6):
    b = b + a
    a = a * 2
print(a, b)`;
const C2 = `n = 1
while 6 * n - 2 < 200:
    n = n + 1
print(n - 1)`;
const C2FIX = `n = 1
while 6 * n - 2 <= 200:
    n = n + 1
print(n)`;
const CQ1 = `x = 5
for i in range(3):
    x = 2 * x - 3
print(x)`;
const CQ2 = `s = 0
for k in range(1, 10):
    if k % 3 != 0:
        s = s + k
print(s)`;
const CQ3 = `savings = 150
weeks = 0
while savings < 600:
    savings = savings + 60
    weeks = weeks + 1
print(weeks)`;

const D1 = `def a(n):
    return 20 + 1.5 * n

def b(n):
    return 2.75 * n

n = 0
while b(n) <= a(n):
    n = n + 1
print(n, a(n), b(n))`;
const D2 = `for x in range(-10, 11):
    if 3 * x - 2 > -11 and 5 - x >= 1:
        print(x, end=" ")`;
const DQ1 = `def g(x):
    return x ** 3 - 4 * x

print(g(3) - g(-2))`;
const DQ2 = `v = 5000
y = 0
while v > 2500:
    v = v * 0.85
    y = y + 1
print(y)`;
const DQ3 = `count = 0
for x in range(1, 50):
    if x % 7 == 3:
        count = count + 1
print(count)`;

// a few balances of B1, for the trace
const bal = []; { let b = 500; for (let k = 1; k <= 9; k++) { b = b * 1.01 + 50; bal.push(b); } }
const r2 = (v) => (Math.round(v * 100) / 100).toFixed(2);
// trace of C1
const tr = []; { let a = 1, b = 0; for (let i = 1; i <= 5; i++) { b += a; a *= 2; tr.push([i, b, a]); } }
const traceTable = `<table style="border-collapse:collapse;margin:8px auto;font-size:14px;">
<tr>${["i", "b", "a"].map((h) => `<th style="border:1px solid #cbd5e1;padding:4px 12px;background:#eef2ff;">${h}</th>`).join("")}</tr>
<tr><td style="border:1px solid #cbd5e1;padding:4px 12px;">start</td><td style="border:1px solid #cbd5e1;padding:4px 12px;">0</td><td style="border:1px solid #cbd5e1;padding:4px 12px;">1</td></tr>
${tr.map((r) => `<tr>${r.map((c) => `<td style="border:1px solid #cbd5e1;padding:4px 12px;text-align:center;">${c}</td>`).join("")}</tr>`).join("\n")}</table>`;

const H = {
  "3.1": [[
    ["A table of values finds a zero", S`What does this program print? Which value of \(x\) makes \(2x^2-7x+3=0\)?${py(A1)}`,
      [S`The function returns \(2x^2-7x+3\) for each \(x\) from \(0\) to \(4\) (the range stops before \(5\)).`,
        S`\(f(0)=3\), \(f(1)=2-7+3=-2\), \(f(2)=8-14+3=-3\), \(f(3)=18-21+3=0\), \(f(4)=32-28+3=7\).`,
        S`The program prints the five pairs shown. The row \(3\ \ 0\) shows that \(x=3\) is a zero.`,
        S`The values change sign between \(x=0\) and \(x=1\), so there is a second zero between them (it is \(x=0.5\)).`],
      S`\(x=3\) (and another zero between \(0\) and \(1\))`,
      shell(out(A1))],
    ["Seconds into hours, minutes, seconds", S`What does this program print? Explain what each line does.${py(A2)}`,
      [S`${ic("//")} is whole-number division and ${ic("%")} is the remainder.`,
        S`${ic("h = 7385 // 3600")} \(=2\) (two full hours, \(7200\) s).`,
        S`${ic("7385 % 3600")} \(=185\) seconds are left; ${ic("185 // 60")} \(=3\) minutes.`,
        S`${ic("7385 % 60")} \(=5\) seconds (\(7385=123\times60+5\)).`,
        S`Check: \(2(3600)+3(60)+5=7385\) ✓.`],
      S`${ic(out(A2))}: \(2\) h \(3\) min \(5\) s`],
  ], [
    q("reassignment", S`What does this program print?${py(AQ1)}`, num(Number(out(AQ1))),
      "Work line by line; x changes on line 3.", [S`\(y=9-6=3\).`, S`\(x=3+3=6\).`, S`\(6\times3=18\).`], S`\(${out(AQ1)}\)`),
    q("functions", S`What does this program print?${py(AQ2)}`, num(Number(out(AQ2))),
      "Each call returns half of base × height.", [S`\(\tfrac{7\times4}{2}=14\) and \(\tfrac{3\times10}{2}=15\).`, S`\(14+15=29\); ${ic("/")} gives a decimal, so it prints ${ic(out(AQ2))}.`], S`\(${out(AQ2)}\)`),
    q("inequality", S`How many integers does this program count?${py(AQ3)}`, num(Number(out(AQ3))),
      "Solve 5 − 2x ≥ −3 first.", [S`\(-2x\ge-8\Rightarrow x\le4\) (dividing by \(-2\) flips the sign).`, S`From \(-10\) to \(4\): \(15\) integers.`], S`\(${out(AQ3)}\)`),
  ]],

  "3.2": [[
    ["Savings with interest", S`Every month a balance earns \(1\%\) interest and then \(50\) dollars is added. What does this program print, and what does it mean?${py(B1)}`,
      [S`Each pass of the loop is one month: multiply by \(1.01\) (interest), then add \(50\).`,
        S`Month 1: \(500(1.01)+50=${r2(bal[0])}\). Month 2: \(${r2(bal[0])}(1.01)+50=${r2(bal[1])}\). Month 3: \(${r2(bal[2])}\).`,
        S`The loop keeps going while the balance is below \(1000\). After month 8 it is \(${r2(bal[7])}\) (still below), after month 9 it is \(${r2(bal[8])}\).`,
        S`So it prints ${ic(out(B1))}: it takes \(9\) months to pass \(1000\) dollars.`],
      S`${ic(out(B1))}`,
      shell(out(B1))],
    ["Whole-number solutions by search", S`What does this program print? What equation is it solving?${py(B2)}`,
      [S`For each \(x\) from \(0\) to \(20\), it checks whether \(60-3x\) is a multiple of \(5\); if so, \(y=\tfrac{60-3x}{5}\) is a whole number.`,
        S`That means it finds the whole-number solutions of \(3x+5y=60\) with \(x, y\ge0\).`,
        S`\(60-3x\) is a multiple of \(5\) only when \(3x\) is, i.e. when \(x\) is a multiple of \(5\): \(x=0, 5, 10, 15, 20\).`,
        S`Then \(y=12, 9, 6, 3, 0\). Check one: \(3(10)+5(6)=60\) ✓.`],
      S`five solutions of \(3x+5y=60\)`,
      shell(out(B2))],
  ], [
    q("accumulator", S`What does this program print?${py(BQ1)}`, num(Number(out(BQ1))),
      "k takes the values 5, 10, …, 50.", [S`\(5+10+\dots+50=5(1+2+\dots+10)=5(55)\).`], S`\(${out(BQ1)}\)`),
    q("while", S`What does this program print?${py(BQ2)}`, num(Number(out(BQ2))),
      "Halve with // until n reaches 1.", [S`\(100\to50\to25\to12\to6\to3\to1\): \(6\) steps.`], S`\(${out(BQ2)}\)`),
    q("or", S`What does this program print?${py(BQ3)}`, num(Number(out(BQ3))),
      "Count multiples of 4 and of 6, but don't count multiples of 12 twice.", [S`Multiples of \(4\): \(15\); of \(6\): \(10\); of both (of \(12\)): \(5\).`, S`\(15+10-5=20\).`], S`\(${out(BQ3)}\)`),
  ]],

  "3.3": [[
    ["A trace table, then a pattern", S`Trace the program. Then predict the output if ${ic("range(1, 6)")} is changed to ${ic("range(1, 11)")}, without running it.${py(C1)}`,
      [S`Record \(b\) and \(a\) after each pass (see the trace table). \(b\) adds the current \(a\); then \(a\) doubles.`,
        S`After \(5\) passes: \(a=32\) and \(b=1+2+4+8+16=31\). Output: ${ic(out(C1))}.`,
        S`Pattern: \(b\) is always one less than \(a\), and \(a=2^{\text{passes}}\).`,
        S`With \(10\) passes: \(a=2^{10}=1024\) and \(b=1023\). Prediction: ${ic("1024 1023")}.`],
      S`${ic(out(C1))}; then ${ic("1024 1023")}`,
      traceTable],
    ["A logic error", S`Figure \(n\) of a pattern has \(6n-2\) tiles. This program should print the first figure with <em>more than</em> \(200\) tiles, but it prints the wrong figure. Find the error and fix it.${py(C2)}`,
      [S`The loop stops at the first \(n\) with \(6n-2\ge200\): \(n=34\) (\(6(34)-2=202\)). Then it prints \(n-1=${out(C2)}\).`,
        S`Figure \(33\) has \(6(33)-2=196\) tiles — not more than \(200\). The ${ic("n - 1")} is a logic error (the program runs, but the answer is wrong).`,
        S`Also, “more than 200” means the loop should continue while \(6n-2\le200\).`,
        S`Fixed program: ${ic("while 6 * n - 2 <= 200:")} … ${ic("print(n)")}, which prints ${ic(out(C2FIX))}.`],
      S`it prints \(${out(C2)}\); the answer is figure \(${out(C2FIX)}\)`,
      py(C2FIX)],
  ], [
    q("loop", S`What does this program print?${py(CQ1)}`, num(Number(out(CQ1))),
      "Apply x = 2x − 3 three times.", [S`\(5\to7\to11\to19\).`], S`\(${out(CQ1)}\)`),
    q("condition", S`What does this program print?${py(CQ2)}`, num(Number(out(CQ2))),
      "Add 1 to 9 except the multiples of 3.", [S`\(1+2+4+5+7+8=27\).`], S`\(${out(CQ2)}\)`),
    q("altering", S`This program counts the weeks needed to save \(600\) dollars, starting at \(150\). What does it print?${py(CQ3)}`, num(Number(out(CQ3))),
      "450 dollars are still needed, 60 per week.", [S`\(450\div60=7.5\), so \(8\) weeks are needed (after \(7\) weeks only \(570\) is saved).`], S`\(${out(CQ3)}\)`),
  ]],

  "3.4": [[
    ["When does one plan cost more?", S`Plan A costs \(20\) dollars plus \(1.50\) dollars per class; plan B costs \(2.75\) dollars per class. What does this program print, and what does it tell you?${py(D1)}`,
      [S`The loop keeps going while B costs no more than A, so it stops at the first \(n\) where B costs more.`,
        S`Algebra: \(2.75n>20+1.5n\Rightarrow1.25n>20\Rightarrow n>16\).`,
        S`So the first whole number is \(n=17\): \(a(17)=20+25.5=45.5\) and \(b(17)=46.75\).`,
        S`It prints ${ic(out(D1))}: from \(17\) classes on, plan A is cheaper (at \(16\) they are equal, \(44\) dollars).`],
      S`${ic(out(D1))}`,
      shell(out(D1))],
    ["Two inequalities at once", S`Which values are printed? Write them as a compound inequality.${py(D2)}`,
      [S`First condition: \(3x-2>-11\Rightarrow3x>-9\Rightarrow x>-3\).`,
        S`Second condition: \(5-x\ge1\Rightarrow-x\ge-4\Rightarrow x\le4\).`,
        S`${ic("and")} needs both: \(-3<x\le4\).`,
        S`The integers are \(-2, -1, 0, 1, 2, 3, 4\), printed on one line because of ${ic('end=" "')}.`],
      S`\(-3<x\le4\)`,
      shell(out(D2))],
  ], [
    q("function", S`What does this program print?${py(DQ1)}`, num(Number(out(DQ1))),
      "Find g(3) and g(−2) separately.", [S`\(g(3)=27-12=15\); \(g(-2)=-8+8=0\).`, S`\(15-0=15\).`], S`\(${out(DQ1)}\)`),
    q("depreciation", S`A machine worth \(5000\) dollars loses \(15\%\) of its value each year. What does this program print?${py(DQ2)}`, num(Number(out(DQ2))),
      "Multiply by 0.85 until the value is 2500 or less.", [S`After 4 years: \(5000(0.85)^4\approx2610\) (still above \(2500\)).`, S`After 5 years: \(\approx2219\), so it prints \(5\).`], S`\(${out(DQ2)}\)`),
    q("remainder", S`What does this program print?${py(DQ3)}`, num(Number(out(DQ3))),
      "x % 7 == 3 picks 3, 10, 17, …", [S`\(3, 10, 17, 24, 31, 38, 45\): \(7\) numbers (the next, \(52\), is too big).`], S`\(${out(DQ3)}\)`),
  ]],
};

export const hardFor = (code) => hard(...H[code]);
