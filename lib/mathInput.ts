// Bridge between the MathLive math-field and our own expression parser
// (lib/mathExpr). The math-field round-trips through ASCII-math, which is close
// to our syntax but uses |x| for absolute value and implicit multiplication
// (e.g. "2x", "ax"). This module normalises that back into the explicit form
// the parser expects: "2*x", "a*x", "abs(x)".

// Functions our parser understands (kept in sync with lib/mathExpr FUNCS).
// Kept in sync with lib/mathExpr FUNCS. All names are letters only and ≤6 chars
// so the greedy splitter below (which scans up to 6-letter runs) finds them.
const FUNCS = new Set([
  "sin", "cos", "tan", "sec", "csc", "cot",
  "asin", "acos", "atan", "asec", "acsc", "acot",
  "arcsin", "arccos", "arctan", "arcsec", "arccsc", "arccot",
  "sinh", "cosh", "tanh", "sech", "csch", "coth",
  "asinh", "acosh", "atanh", "asech", "acsch", "acoth",
  "exp", "ln", "log", "sqrt", "cbrt",
  "abs", "sign", "floor", "ceil", "round", "trunc",
]);
const CONSTS = new Set(["pi"]); // "e" is a single letter, handled as a variable

type Tk =
  | { type: "num" | "name" | "op" | "lp" | "rp" | "comma" | "eq" | "other"; v: string }
  | { type: "func" | "const"; v: string };

// Split a run of letters greedily into known functions/constants and otherwise
// single-letter variables, so "ax" -> a, x and "pisin" -> pi, sin.
function splitLetters(run: string): Tk[] {
  const out: Tk[] = [];
  let i = 0;
  while (i < run.length) {
    let matched = "";
    for (let len = Math.min(6, run.length - i); len >= 2; len--) {
      const w = run.slice(i, i + len);
      if (FUNCS.has(w) || CONSTS.has(w)) { matched = w; break; }
    }
    if (matched) {
      out.push({ type: FUNCS.has(matched) ? "func" : "const", v: matched });
      i += matched.length;
    } else {
      out.push({ type: "name", v: run[i] });
      i += 1;
    }
  }
  return out;
}

function tokenize(s: string): Tk[] {
  const out: Tk[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.]/.test(c)) {
      let j = i + 1;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      out.push({ type: "num", v: s.slice(i, j) }); i = j; continue;
    }
    if (/[a-zA-Z]/.test(c)) {
      let j = i + 1;
      while (j < s.length && /[a-zA-Z]/.test(s[j])) j++;
      out.push(...splitLetters(s.slice(i, j))); i = j; continue;
    }
    if (c === "(") out.push({ type: "lp", v: c });
    else if (c === ")") out.push({ type: "rp", v: c });
    else if (c === ",") out.push({ type: "comma", v: c });
    else if (c === "=") out.push({ type: "eq", v: c });
    else if ("+-*/^".includes(c)) out.push({ type: "op", v: c });
    else out.push({ type: "other", v: c });
    i++;
  }
  return out;
}

const isValueEnd = (t: Tk) => t.type === "num" || t.type === "name" || t.type === "const" || t.type === "rp";
const isValueStart = (t: Tk) => t.type === "num" || t.type === "name" || t.type === "const" || t.type === "func" || t.type === "lp";

/**
 * Our expression syntax → LaTeX, for loading a piecewise definition into the
 * math-field. MathLive's ASCII-math reader mangles (or even overflows the stack
 * on) a "{ cond: value }" group, but reads the equivalent LaTeX fine.
 */
export function exprToLatex(expr: string): string {
  return expr
    .replace(/<=/g, "\\le ").replace(/>=/g, "\\ge ")
    .replace(/\{/g, "\\lbrace ").replace(/\}/g, "\\rbrace ")
    .replace(/\*/g, "\\cdot ")
    .replace(/\blog_\(([^()]*)\)/g, "\\log_{$1}")
    .replace(/\^\(([^()]*)\)/g, "^{$1}").replace(/\^(-?[0-9.]+|[a-zA-Z])/g, "^{$1}")
    .replace(/\bsqrt\(([^()]*)\)/g, "\\sqrt{$1}")
    .replace(/\b(sin|cos|tan|sec|csc|cot|ln|log|exp)\b/g, "\\$1");
}

/** Convert the math-field's ASCII-math output into our parser's syntax. */
export function asciiToExpr(input: string): string {
  if (!input) return "";
  let s = input;
  // Normalise unicode operators MathLive may emit.
  s = s.replace(/[·⋅×∗*]/g, "*").replace(/÷/g, "/").replace(/[−–—]/g, "-");
  // MathLive exports \operatorname{...} function names letter-spaced (e.g.
  // "\operatorname{asinh}" → "a s i n h"). Rejoin runs of space-separated single
  // letters so the name re-forms; genuine variable products (e.g. "x y") rejoin
  // to "xy" and are resplit correctly by splitLetters() below.
  // Only lone letters are joined, so "a sin(x)" doesn't turn into "asin(x)".
  s = s.replace(/(?<![a-zA-Z])[a-zA-Z](\s+[a-zA-Z](?![a-zA-Z]))+/g, (m) => m.replace(/\s+/g, ""));
  // Absolute-value bars |...| -> abs(...). Repeat for multiple pairs.
  let prev: string;
  do { prev = s; s = s.replace(/\|([^|]*)\|/, "abs($1)"); } while (s !== prev);
  // Braces are grouping — except a { … } holding a condition or a "cond: value"
  // branch, which is piecewise syntax (see compilePiecewise) and must survive.
  s = s.replace(/\{([^{}]*)\}/g, (m, body: string) => (/[:<>≤≥]/.test(body) ? `\u0001${body}\u0002` : m));
  s = s.replace(/[{[]/g, "(").replace(/[}\]]/g, ")");
  s = s.replace(/\u0001/g, "{").replace(/\u0002/g, "}");

  return emit(tokenize(liftLogBaseAscii(s)));
}

// The ")" matching the "(" at `open` in a string, or -1.
function closeParen(s: string, open: number): number {
  let d = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === "(") d++;
    else if (s[i] === ")" && --d === 0) return i;
  }
  return -1;
}

// Typing "log_2(x)" in the math-field leaves "(x)" inside the subscript, which
// exports as "log_(2(x))". A base that is a number (or e) followed by a bracket
// is really base + argument: "log_(2)(x)".
function liftLogBaseAscii(s: string): string {
  const re = /log\s*_\s*\(/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    const open = m.index + m[0].length - 1, close = closeParen(s, open);
    if (close < 0) continue;
    const parts = /^\s*([0-9.]+|e)\s*(\(.*)$/s.exec(s.slice(open + 1, close));
    if (!parts) continue;
    const fixed = `log_(${parts[1]})${parts[2]}`;
    s = s.slice(0, m.index) + fixed + s.slice(close + 1);
    re.lastIndex = m.index + fixed.length;
  }
  return s;
}

/**
 * The same repair on the field's LaTeX, so the field shows log₂(x) instead of
 * a subscript "2(x)". Returns the input unchanged when there is nothing to fix.
 */
export function liftLogBaseLatex(latex: string): string {
  const re = /log_\{/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(latex))) {
    const open = m.index + m[0].length - 1;
    let d = 0, close = -1;
    for (let i = open; i < latex.length; i++) {
      if (latex[i] === "{") d++;
      else if (latex[i] === "}" && --d === 0) { close = i; break; }
    }
    if (close < 0) continue;
    const parts = /^([0-9.]+|e)((?:\\left)?\(.*)$/s.exec(latex.slice(open + 1, close));
    if (!parts) continue;
    const fixed = `log_{${parts[1]}}${parts[2]}`;
    latex = latex.slice(0, m.index) + fixed + latex.slice(close + 1);
    re.lastIndex = m.index + fixed.length;
  }
  return latex;
}

// Functions whose "^-1" means the inverse function, not the reciprocal.
const INVERTIBLE = new Set(["sin", "cos", "tan", "sec", "csc", "cot", "sinh", "cosh", "tanh", "sech", "csch", "coth"]);

type Piece = { text: string; next: number };

// Index just past the ")" matching the "(" at i (tks.length if still unclosed).
function groupEnd(tks: Tk[], i: number): { end: number; closed: boolean } {
  let d = 0;
  for (let j = i; j < tks.length; j++) {
    if (tks[j].type === "lp") d++;
    else if (tks[j].type === "rp" && --d === 0) return { end: j + 1, closed: true };
  }
  return { end: tks.length, closed: false };
}

// One operand: a (group), a number/variable/constant, or one of those negated.
// `bare` is the text without the group's own parentheses.
function readAtom(tks: Tk[], i: number): (Piece & { bare: string }) | null {
  const t = tks[i];
  if (!t) return null;
  if (t.type === "lp") {
    const { end, closed } = groupEnd(tks, i);
    const bare = emit(tks.slice(i + 1, closed ? end - 1 : end));
    return { text: `(${bare}${closed ? ")" : ""}`, bare, next: end };
  }
  if (t.type === "num" || t.type === "name" || t.type === "const") return { text: t.v, bare: t.v, next: i + 1 };
  if (t.type === "op" && t.v === "-") {
    const a = readAtom(tks, i + 1);
    return a && { text: `-${a.text}`, bare: `-${a.text}`, next: a.next };
  }
  return null;
}

// A function with whatever follows it. The math-field sends "log x", "sin 2x",
// "log _2(x)" or "sin ^2x"; the parser needs the argument in parentheses.
function readFunc(tks: Tk[], i: number): Piece {
  const name = tks[i].v;
  let j = i + 1;
  let base: string | null = null, power: string | null = null;
  for (;;) {
    const t = tks[j];
    const isBase: boolean = !!t && t.v === "_" && base === null && name === "log";
    const isPower: boolean = !!t && t.type === "op" && t.v === "^" && power === null;
    if (!isBase && !isPower) break;
    const a = readAtom(tks, j + 1);
    if (!a) break;
    if (isBase) base = a.bare; else power = a.bare;
    j = a.next;
  }

  let arg: string | null = null;
  if (tks[j]?.type === "lp") {
    const a = readAtom(tks, j)!;
    arg = a.bare; j = a.next;
  } else {
    // No parentheses: the argument is the run of factors that follows, so
    // "sin 2x" is sin(2x) and "log x + 1" is log(x) + 1.
    const factors: string[] = [];
    let sign = "";
    if (tks[j]?.v === "-" && tks[j + 1] && isValueStart(tks[j + 1])) { sign = "-"; j++; }
    while (tks[j] && (tks[j].type === "num" || tks[j].type === "name" || tks[j].type === "const")) {
      let f = tks[j].v; j++;
      if (tks[j]?.v === "^") {
        const e = readAtom(tks, j + 1);
        if (e) { f += `^${e.text}`; j = e.next; }
      }
      factors.push(f);
    }
    if (!factors.length && tks[j]?.type === "func") {
      const inner = readFunc(tks, j);
      factors.push(inner.text); j = inner.next;
    }
    if (factors.length) arg = sign + factors.join("*");
  }
  // Still being typed (no argument yet).
  if (arg === null) return { text: name, next: i + 1 };

  const inverse = power === "-1" && INVERTIBLE.has(name);
  const head = base !== null ? `log_(${base})` : inverse ? `a${name}` : name;
  const call = `${head}(${arg})`;
  return { text: power !== null && !inverse ? `(${call})^(${power})` : call, next: j };
}

/** Re-join tokens, adding the implicit "*" and function-argument parentheses. */
function emit(tks: Tk[]): string {
  let out = "";
  let valueEnded = false;
  let i = 0;
  while (i < tks.length) {
    const t = tks[i];
    if (valueEnded && isValueStart(t)) out += "*";
    if (t.type === "func") {
      const p = readFunc(tks, i);
      out += p.text; valueEnded = p.text !== t.v; i = p.next;
    } else {
      out += t.v; valueEnded = isValueEnd(t); i++;
    }
  }
  return out;
}
