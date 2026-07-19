// js/components.js — small HTML-string component builders reused everywhere
import { initials } from "./data.js";

// Signature element: the verification "seal" motif used across the whole product
export function seal(size = 22, rotate = -8, color = "#C4923B") {
  return `
  <svg class="seal" width="${size}" height="${size}" viewBox="0 0 100 100" style="transform:rotate(${rotate}deg)">
    <circle cx="50" cy="50" r="46" fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="4.2 4"/>
    <circle cx="50" cy="50" r="37" fill="${color}" opacity="0.14"/>
    <circle cx="50" cy="50" r="37" fill="none" stroke="${color}" stroke-width="1.6"/>
    <path d="M33 51 L45 63 L69 37" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

export function badge(text, tone = "gold") {
  return `<span class="badge badge-${tone}">${text}</span>`;
}

const thumbColors = {
  duplex: ["#6C3FC5", "#8A63DA"], flat: ["#C4923B", "#DAB570"], apartment: ["#2E9464", "#5CB98D"],
  "self-contain": ["#5530A6", "#7A57C9"], default: ["#382654", "#6C3FC5"],
};
export function propertyThumb(tag, verified, tall = false) {
  const [c1, c2] = thumbColors[tag] || thumbColors.default;
  return `
  <div class="thumb ${tall ? "tall" : "short"}" style="background:linear-gradient(135deg, ${c1}, ${c2})">
    <svg viewBox="0 0 200 100" style="position:absolute;inset:0;width:100%;height:100%;opacity:.25">
      <polygon points="0,100 30,55 60,100" fill="white"/>
      <polygon points="45,100 80,40 115,100" fill="white"/>
      <polygon points="100,100 140,60 180,100" fill="white"/>
      <rect x="0" y="90" width="200" height="10" fill="white" opacity="0.6"/>
    </svg>
    ${verified ? `<div class="thumb-verified">${seal(14, -6)}<span>Verified</span></div>` : ""}
  </div>`;
}

export function avatarInitials(name, size = 36) {
  return `<div style="width:${size}px;height:${size}px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:${size * 0.32}px;background:var(--line-soft);color:var(--ink)">${initials(name)}</div>`;
}

export function iconStat(iconName, label) {
  return `<span style="display:inline-flex;align-items:center;gap:4px;font-size:12px;color:var(--ink-soft)"><i data-lucide="${iconName}" style="width:13px;height:13px"></i>${label}</span>`;
}

export function barChart(pairs, color = "#6C3FC5") {
  const max = Math.max(...pairs.map(([, v]) => v));
  const w = 560, h = 200, pad = 28, bw = (w - pad * 2) / pairs.length;
  const bars = pairs.map(([label, v], i) => {
    const bh = (v / max) * (h - 50);
    const x = pad + i * bw + bw * 0.18;
    const y = h - 30 - bh;
    return `
      <rect x="${x}" y="${y}" width="${bw * 0.64}" height="${bh}" rx="6" fill="${color}" opacity="${0.55 + 0.45 * (v / max)}"/>
      <text x="${x + bw * 0.32}" y="${h - 12}" text-anchor="middle" font-size="10" fill="var(--ink-soft)" font-family="'Plus Jakarta Sans',sans-serif">${label}</text>
      <text x="${x + bw * 0.32}" y="${y - 6}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--ink)" font-family="'IBM Plex Mono',monospace">${v >= 1000 ? (v / 1000).toFixed(1) + "k" : v}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto">${bars}</svg>`;
}

export function statCard(iconName, label, value, delta) {
  return `
  <div class="card stat-card" style="padding:16px;flex:1;min-width:150px">
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
      <div class="icon-circle" style="width:32px;height:32px"><i data-lucide="${iconName}" style="width:15px;height:15px;color:var(--violet)"></i></div>
      <span style="font-size:11px;color:var(--ink-soft)">${label}</span>
    </div>
    <div class="stat-value">${value}</div>
    ${delta ? `<div style="font-size:10.5px;font-weight:700;color:var(--success);margin-top:4px">${delta} this month</div>` : ""}
  </div>`;
}
