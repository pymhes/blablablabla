#!/usr/bin/env node
// WCAG 2.2 contrast checker — no dependencies.
// Usage: node design-explorations/tools/contrast.mjs
// Reads pairs from pairs.json, writes CONTRAST_REPORT.md.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(dirname(fileURLToPath(import.meta.url))));
const groups = JSON.parse(
  readFileSync(join(root, "tools/pairs.json"), "utf8"),
);

function channels(hex) {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
function lum(hex) {
  const [r, g, b] = channels(hex).map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a, b) {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

const lines = [
  "# WCAG 2.2 Kontrast Raporu — design-explorations",
  "",
  "Eşikler (WCAG 2.2 AA): normal metin ≥ 4.5:1 · büyük metin/UI bileşeni ≥ 3:1.",
  "Bu rapor `node design-explorations/tools/contrast.mjs` ile üretildi.",
  "",
];
let allPass = true;
for (const group of groups) {
  lines.push(`## ${group.name}`, "");
  lines.push("| Çift | Oran | AA normal (4.5) | AA büyük/UI (3.0) | Not |");
  lines.push("| --- | --- | --- | --- | --- |");
  for (const p of group.pairs) {
    const r = ratio(p.fg, p.bg);
    const normal = r >= 4.5;
    const large = r >= 3.0;
    const ok = p.usage === "large" ? large : normal;
    if (!ok) allPass = false;
    lines.push(
      `| ${p.label} (${p.fg}/${p.bg}) | ${r.toFixed(2)}:1 | ${normal ? "✅" : "❌"} | ${large ? "✅" : "❌"} | ${p.note} |`,
    );
  }
  lines.push("");
}
lines.push(
  allPass
    ? "**Sonuç: Tüm çiftler kullanımlarının gerektirdiği AA eşiğini karşılıyor.**"
    : "**Sonuç: Başarısız çiftler var — token'lar düzeltilmeli.**",
  "",
);
writeFileSync(join(root, "CONTRAST_REPORT.md"), lines.join("\n"));
console.log(lines.join("\n"));
if (!allPass) process.exitCode = 1;