// prints the strings still to translate: node sync-list.mjs from to
import fs from "fs";
const t = JSON.parse(fs.readFileSync("scripts/mcv4u-fr/i18n/todo.json", "utf8")), [a, b] = process.argv.slice(2).map(Number);
let f = "";
for (const [k, v] of Object.entries(t)) if (v.id >= a && v.id <= b) { if (v.file !== f) console.log("# " + (f = v.file)); console.log(v.id + "|" + k.replace(/⟦(\d+)⟧/g, "⟦$1⟧")); }
