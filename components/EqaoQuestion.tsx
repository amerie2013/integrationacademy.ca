"use client";

// Shared rendering for EQAO questions (practice and the simulated test): the
// prompt, one answer control per item type (single / multiple selection, key
// entry, drop-down menu, drag and drop, ordering), and answers for review.
import { Fragment, useEffect, useRef, useState } from "react";
import { Math as Tex } from "./Math";
import { MathField } from "./MathField";
import type { Generated } from "../lib/eqaoGen";
import { shuffle } from "../lib/quiz";

const GREEN = "#1b7a44";

/** Text with $LaTeX$, ```code``` blocks, line breaks, and ¤ for a literal dollar sign. */
export function EqaoPrompt({ prompt }: { prompt: string }) {
  if (!prompt) return null;
  return (
    <span style={{ whiteSpace: "pre-line" }}>
      {prompt.split(/(```[\s\S]*?```|\$[^$]+\$)/g).map((p, i) => {
        if (p.startsWith("```") && p.length > 5)
          return <code key={i} style={{ display: "block", whiteSpace: "pre", overflowX: "auto", background: "#f1f5f9", border: "1px solid #cbd5e1", borderRadius: 8, padding: "12px 14px", margin: "10px 0", fontSize: "0.88em", lineHeight: 1.6, fontFamily: "ui-monospace, Consolas, monospace" }}>{p.slice(3, -3)}</code>;
        if (p.length > 2 && p.startsWith("$") && p.endsWith("$")) return <Tex key={i} expr={p.slice(1, -1).replace(/¤/g, "\\$")} />;
        return <Fragment key={i}>{p.replace(/¤/g, "$")}</Fragment>;
      })}
    </span>
  );
}

function MathBit({ text }: { text: string }) {
  if (!text) return null;
  if (text.includes("$") || text.includes("¤")) return <EqaoPrompt prompt={text} />;
  if (/[\\^_]/.test(text)) return <Tex expr={text} />;
  return <span>{text}</span>;
}

/** Splits a drop-down stem on {0}, {1}, … (LaTeX braces are left alone because they sit inside $…$). */
function Stem({ stem, slot }: { stem: string; slot: (i: number) => React.ReactNode }) {
  return <>{stem.split(/(\{\d\})/g).map((p, i) => (/^\{\d\}$/.test(p) ? <Fragment key={i}>{slot(Number(p[1]))}</Fragment> : <EqaoPrompt key={i} prompt={p} />))}</>;
}

export function EqaoAnswerInput({ q, value, onChange }: { q: Generated; value: any; onChange: (v: any) => void }) {
  useEffect(() => {
    if (q.kind === "ordering" && value == null) onChange(shuffle((q.choices ?? []).map((_: any, i: number) => i)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (q.kind === "multiple_choice") {
    return (
      <div role="radiogroup" style={optWrap}>
        {(q.choices ?? []).map((c: any) => (
          <Opt key={c.id} letter={c.id} selected={value === c.id} type="radio" onClick={() => onChange(c.id)}><MathBit text={c.text} /></Opt>
        ))}
      </div>
    );
  }
  if (q.kind === "multiple_select") {
    const sel: string[] = value ?? [];
    return (
      <div style={optWrap}>
        {(q.choices ?? []).map((c: any) => (
          <Opt key={c.id} letter={c.id} selected={sel.includes(c.id)} type="checkbox" onClick={() => {
            const next = sel.includes(c.id) ? sel.filter((x) => x !== c.id) : [...sel, c.id];
            onChange(next.length ? next : null);
          }}><MathBit text={c.text} /></Opt>
        ))}
      </div>
    );
  }
  if (q.kind === "true_false") {
    return (
      <div role="radiogroup" style={optWrap}>
        {["true", "false"].map((v) => (
          <Opt key={v} selected={value === v} type="radio" onClick={() => onChange(v)}><span style={{ textTransform: "capitalize" }}>{v}</span></Opt>
        ))}
      </div>
    );
  }
  if (q.kind === "matching") {
    if (q.choices?.mode === "drag") return <DragDrop q={q} value={value} onChange={onChange} />;
    const stem: string | undefined = q.choices?.stem;
    const n = q.answer?.length ?? 0;
    const opts = (i: number): string[] => (stem ? q.choices.options[i] : q.choices?.right ?? []);
    const set = (i: number, v: number) => { const next = Array.from({ length: n }, (_, k) => value?.[k] ?? null); next[i] = v; onChange(next); };
    const menu = (i: number) => <Menu options={opts(i)} value={value?.[i] ?? null} onPick={(v) => set(i, v)} />;
    if (stem) return <div style={{ fontSize: 17, lineHeight: 2.5 }}><Stem stem={stem} slot={menu} /></div>;
    return (
      <div style={optWrap}>
        {(q.choices?.left ?? []).map((l: string, i: number) => <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}><MathBit text={l} />{menu(i)}</div>)}
      </div>
    );
  }
  if (q.kind === "ordering") {
    const order: number[] = value ?? [];
    const move = (i: number, d: number) => { const a = [...order]; [a[i], a[i + d]] = [a[i + d], a[i]]; onChange(a); };
    return (
      <div style={optWrap}>
        {order.map((k, i) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, border: "1px solid #cbd5e1", borderRadius: 10, padding: "8px 12px", background: "#fff" }}>
            <span style={{ flex: 1 }}><MathBit text={q.choices[k]} /></span>
            <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(i, -1)} style={arrowBtn}>↑</button>
            <button type="button" aria-label="Move down" disabled={i === order.length - 1} onClick={() => move(i, 1)} style={arrowBtn}>↓</button>
          </div>
        ))}
      </div>
    );
  }
  if (q.kind === "numeric")
    return <input inputMode="decimal" autoComplete="off" aria-label="Your answer" value={value ?? ""} onChange={(e) => onChange(e.target.value.replace(/−/g, "-").replace(/[^\d.-]/g, "") || null)} style={{ ...textInput, maxWidth: 240 }} placeholder="Type your answer" />;
  if (q.kind === "math_expr")
    return <MathField value={value ?? ""} onChange={onChange} format="expr" ariaLabel="your answer" placeholder="Type your answer" style={{ border: "1px solid #cbd5e1", borderRadius: 10, padding: "10px 12px", minHeight: 46, fontSize: 19 }} />;
  if (q.kind === "short_answer" || q.kind === "fill_blank") return <input aria-label="Your answer" value={value ?? ""} onChange={(e) => onChange(e.target.value)} style={textInput} placeholder="Type your answer" />;
  return null;
}

/** Drop-down menu whose options can contain math (a native select cannot). */
function Menu({ options, value, onPick }: { options: string[]; value: number | null; onPick: (i: number) => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", out); document.removeEventListener("keydown", key); };
  }, [open]);
  return (
    <span ref={box} style={{ position: "relative", display: "inline-block", margin: "0 6px", lineHeight: 1.4, verticalAlign: "middle" }}>
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={value == null ? "Choose an answer" : undefined} onClick={() => setOpen(!open)}
        style={{ display: "inline-flex", alignItems: "center", gap: 10, minWidth: 92, minHeight: 40, justifyContent: "space-between", border: `2px solid ${value == null ? "#94a3b8" : GREEN}`, background: value == null ? "#fff" : "#e7f6ec", borderRadius: 8, padding: "5px 12px", fontSize: 16, fontFamily: "inherit", color: "#0f172a", cursor: "pointer", textAlign: "left" }}>
        {value == null ? <span style={{ color: "#64748b" }}>Choose</span> : <MathBit text={options[value]} />}
        <span aria-hidden style={{ fontSize: 11 }}>▼</span>
      </button>
      {open && (
        <span role="listbox" style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, zIndex: 20, background: "#fff", border: "1px solid #94a3b8", borderRadius: 8, boxShadow: "0 10px 30px rgba(15,23,42,.2)", display: "flex", flexDirection: "column", minWidth: "100%", width: "max-content", maxWidth: "min(340px, 80vw)", overflow: "hidden" }}>
          {options.map((o, i) => (
            <button type="button" role="option" aria-selected={value === i} key={i} onClick={() => { onPick(i); setOpen(false); }}
              style={{ background: value === i ? "#e7f6ec" : "#fff", border: "none", borderBottom: "1px solid #e2e8f0", padding: "10px 14px", fontSize: 16, fontFamily: "inherit", color: "#0f172a", textAlign: "left", cursor: "pointer" }}><MathBit text={o} /></button>
          ))}
        </span>
      )}
    </span>
  );
}

/** Drag a tile to a box, or tap a tile and then a box (touch screens, keyboard). */
function DragDrop({ q, value, onChange }: { q: Generated; value: any; onChange: (v: any) => void }) {
  const left: string[] = q.choices.left, right: string[] = q.choices.right;
  const placed: (number | null)[] = left.map((_, i) => value?.[i] ?? null);
  const [held, setHeld] = useState<number | null>(null);
  const put = (slot: number | null, tile: number) => {
    const next = placed.map((t) => (t === tile ? null : t));
    if (slot != null) next[slot] = tile;
    onChange(next.some((t) => t != null) ? next : null);
    setHeld(null);
  };
  const drop = (slot: number | null) => ({
    onDragOver: (e: React.DragEvent) => e.preventDefault(),
    onDrop: (e: React.DragEvent) => { e.preventDefault(); const t = Number(e.dataTransfer.getData("text/plain") || NaN); if (right[t] != null) put(slot, t); },
  });
  const tile = (t: number) => (
    <button type="button" draggable onDragStart={(e) => { e.dataTransfer.setData("text/plain", String(t)); e.dataTransfer.effectAllowed = "move"; }}
      onClick={(e) => { e.stopPropagation(); if (held != null && held !== t && placed.includes(t)) put(placed.indexOf(t), held); else setHeld(held === t ? null : t); }}
      aria-pressed={held === t}
      style={{ background: held === t ? GREEN : "#fff", color: held === t ? "#fff" : "#0f172a", border: `2px solid ${GREEN}`, borderRadius: 8, padding: "8px 14px", minHeight: 42, fontSize: 16, fontFamily: "inherit", cursor: "grab", touchAction: "manipulation" }}><MathBit text={right[t]} /></button>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div {...drop(null)} onClick={() => { if (held != null && placed.includes(held)) put(null, held); }} style={{ display: "flex", flexWrap: "wrap", gap: 10, padding: 12, minHeight: 68, background: "#f1f5f9", borderRadius: 10, alignItems: "center" }}>
        {right.map((_, t) => (placed.includes(t) ? null : <Fragment key={t}>{tile(t)}</Fragment>))}
      </div>
      <div style={{ fontSize: 13, color: "#64748b" }}>Drag each tile to a box, or tap a tile and then tap a box.</div>
      {left.map((l, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <span style={{ flex: "1 1 180px", fontSize: 16 }}><MathBit text={l} /></span>
          <div role="button" tabIndex={0} aria-label={`Box ${i + 1}`} {...drop(i)} onClick={() => { if (held != null) put(i, held); }} onKeyDown={(e) => { if ((e.key === "Enter" || e.key === " ") && e.target === e.currentTarget && held != null) { e.preventDefault(); put(i, held); } }}
            style={{ flex: "1 1 170px", minHeight: 56, display: "flex", alignItems: "center", justifyContent: "center", border: `2px dashed ${held != null ? GREEN : "#94a3b8"}`, borderRadius: 10, background: "#fff", padding: 4, cursor: held != null ? "pointer" : "default" }}>
            {placed[i] != null ? tile(placed[i]!) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

/** True when every part of the question has an answer. */
export function isAnswered(q: Generated, v: any): boolean {
  if (v == null || v === "") return false;
  if (q.kind === "matching") return Array.isArray(v) && v.length === q.answer.length && v.every((x) => x != null);
  if (Array.isArray(v)) return v.length > 0;
  return true;
}

/** Shows an answer (the student's or the correct one) in words and math. */
function AnswerText({ q, v }: { q: Generated; v: any }) {
  const join = (parts: string[], sep = "; ") => <>{parts.map((t, i) => <Fragment key={i}>{i > 0 ? sep : ""}<MathBit text={t} /></Fragment>)}</>;
  if (q.kind === "multiple_choice") return join([(q.choices ?? []).find((c: any) => c.id === v)?.text ?? ""]);
  if (q.kind === "multiple_select") return join((q.choices ?? []).filter((c: any) => (v ?? []).includes(c.id)).map((c: any) => c.text.replace(/\.$/, "")));
  if (q.kind === "matching") {
    if (q.choices?.stem) return <Stem stem={q.choices.stem} slot={(i) => <strong>{v?.[i] == null ? "___" : <MathBit text={q.choices.options[i][v[i]]} />}</strong>} />;
    return <>{(q.choices?.left ?? []).map((l: string, i: number) => <span key={i} style={{ display: "block", margin: "4px 0" }}><MathBit text={l} /> → <strong>{v?.[i] == null ? "___" : <MathBit text={q.choices.right[v[i]]} />}</strong></span>)}</>;
  }
  if (q.kind === "ordering") return join((v ?? []).map((i: number) => q.choices[i]), "  →  ");
  return join((Array.isArray(v) ? v : [v]).filter((x) => x != null && x !== "").map(String), "  /  ");
}

/** Review block: the student's answer, the correct answer and the worked solution. */
export function EqaoReview({ q, value, correct }: { q: Generated; value: any; correct: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 15, lineHeight: 1.6 }}>
      <div style={{ color: correct ? "#047857" : "#b91c1c" }}><strong>Your answer: </strong>{value == null || value === "" ? "no answer" : <AnswerText q={q} v={value} />}</div>
      {!correct && <div style={{ color: "#047857" }}><strong>Correct answer: </strong><AnswerText q={q} v={q.answer} /></div>}
      {q.feedback && (
        <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: "12px 16px", color: "#1e293b" }}>
          <strong style={{ fontSize: 13, color: "#475569" }}>Solution</strong>
          {q.feedback.split("\n").map((l, i) => <div key={i} style={{ margin: "7px 0" }}><EqaoPrompt prompt={l} /></div>)}
        </div>
      )}
    </div>
  );
}

function Opt({ children, selected, onClick, type, letter }: { children: React.ReactNode; selected: boolean; onClick: () => void; type: "radio" | "checkbox"; letter?: string }) {
  return (
    <button type="button" role={type} aria-checked={selected} onClick={onClick} style={{ display: "flex", alignItems: "center", gap: 14, textAlign: "left", background: selected ? "#e7f6ec" : "#fff", border: `2px solid ${selected ? GREEN : "#dbe3ec"}`, borderRadius: 10, padding: "11px 14px", cursor: "pointer", fontSize: 16, fontFamily: "inherit", width: "100%", color: "#0f172a", overflowX: "auto" }}>
      <span aria-hidden style={{ flexShrink: 0, width: 28, height: 28, borderRadius: type === "radio" ? 999 : 6, display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, border: `2px solid ${selected ? GREEN : "#94a3b8"}`, background: selected ? GREEN : "#fff", color: selected ? "#fff" : "#475569" }}>{type === "checkbox" && selected ? "✓" : letter?.toUpperCase() ?? ""}</span>
      <span>{children}</span>
    </button>
  );
}
const optWrap: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 10 };
const textInput: React.CSSProperties = { width: "100%", padding: "12px 14px", borderRadius: 10, border: "2px solid #94a3b8", fontSize: 17, fontFamily: "inherit", boxSizing: "border-box" };
const arrowBtn: React.CSSProperties = { width: 36, height: 36, border: "1px solid #cbd5e1", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 15 };
