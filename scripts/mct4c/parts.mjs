// Splits a text into mechanical wrapping (Step n, Example n, icons, tags, final period) and a core that needs translating.
const PRE = [
  [/^((?:📌|🎛️|🔵|🟡|⚠️|❓|🔴|🧮|➕|⚖️) )/, (m) => m[1]],
  [/^<strong>Step (\d+)(?:: |:<\/strong> )/, null],
  [/^Example (\d+): /, (m) => `Exemple ${m[1]} : `], [/^Question (\d+) — Challenge$/, (m) => `Question ${m[1]} — Défi`, 1], [/^Question (\d+)$/, (m) => `Question ${m[1]}`, 1],
  [/^Challenge (\d+): /, (m) => `Défi ${m[1]} : `], [/^Q(\d+): /, (m) => `Q${m[1]} : `], [/^Assignment (\d\.\d) — /, (m) => `Devoir ${m[1]} — `], [/^(\d\.\d|[1-7]:) /, (m) => (m[1].endsWith(":") ? m[1][0] + " : " : m[1] + " ")],
];
export function split(t) {
  let pre = "", post = "", c = t.replace(/\\&/g, "&").replace(/\n\s*/g, "\n"); const amp = /\\&/.test(t);
  for (let go = true; go;) { go = false;
    let m = c.match(/^<strong>Step (\d+):<\/strong> /); if (m) { pre += `<strong>Étape ${m[1]} :</strong> `; c = c.slice(m[0].length); go = true; continue; }
    m = c.match(/^<em>Conclusion: ([\s\S]*)<\/em>$/); if (m) { pre += "<em>Conclusion : "; post = "</em>" + post; c = m[1]; go = true; continue; }
    m = c.match(/^<em>Check: ([\s\S]*)<\/em>$/); if (m) { pre += "<em>Vérification : "; post = "</em>" + post; c = m[1]; go = true; continue; }
    m = c.match(/^<em>Answer: ([\s\S]*)<\/em>$/); if (m) { pre += "<em>Réponse : "; post = "</em>" + post; c = m[1]; go = true; continue; }
    m = c.match(/^<(em|strong)>([^<]*)<\/\1>$/); if (m) { pre += `<${m[1]}>`; post = `</${m[1]}>` + post; c = m[2]; go = true; continue; }
    m = c.match(/^(Check|Conclusion|Answer): (?=[\s\S])/); if (m) { pre += { Check: "Vérification : ", Conclusion: "Conclusion : ", Answer: "Réponse : " }[m[1]]; c = c.slice(m[0].length); go = true; continue; }
    m = c.match(/^([\s\S]*?) ?✓$/); if (m && m[1]) { post = " ✓" + post; c = m[1]; go = true; continue; }
    m = c.match(/^([\s\S]*?\.) (⟦\d+⟧)$/); if (m && !/⟦/.test(m[1].slice(-1))) { post = " " + m[2] + post; c = m[1]; go = true; continue; }
    for (const [re, out, end] of PRE) { if (!out) continue; m = c.match(re); if (m) { pre += out(m); c = end ? "" : c.slice(m[0].length); go = !end; break; } }
  }
  const dot = /[^.…]\.$/.test(c) && !/\b(e\.g|a\.m|p\.m|etc)\.$/.test(c); if (dot) { c = c.slice(0, -1); post = "." + post; }
  // ⟦n⟧ renumbered from 1 so equal sentences meet
  const nums = [...c.matchAll(/⟦(\d+)⟧/g)].map((m) => m[1]), uniq = [...new Set(nums)], map = Object.fromEntries(uniq.map((n, i) => [n, i + 1]));
  const core = c.replace(/⟦(\d+)⟧/g, (_, n) => `⟦${map[n]}⟧`);
  const back = (s) => s.replace(/⟦(\d+)⟧/g, (_, i) => `⟦${uniq[i - 1] ?? "?"}⟧`);
  return { core, uniq, join: (fr) => (pre + back(fr) + post).replace(/&(?![a-z#0-9]+;)/g, amp ? "\\&" : "&") };
}
