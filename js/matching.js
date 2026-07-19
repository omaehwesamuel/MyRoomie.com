// js/matching.js — Smart Matching hub
import { state, rerender } from "./state.js";
import { roommatesSeed, professionalsSeed, matchDetails, bestMatchOfWeekId, roomieCircles, money, initials } from "./data.js";
import { seal, badge, avatarInitials } from "./components.js";

function ring(pct, size = 56, stroke = 6, color = "var(--violet)") {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c - (pct / 100) * c;
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="${stroke}"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-dasharray="${c}" stroke-dashoffset="${off}" stroke-linecap="round"/>
  </svg>`;
}

function matchBar(label, pct) {
  return `
  <div style="margin-bottom:8px">
    <div style="display:flex;justify-content:space-between;font-size:10.5px;margin-bottom:3px"><span class="text-soft">${label}</span><span style="font-weight:700">${pct}%</span></div>
    <div style="height:5px;border-radius:999px;background:var(--line-soft)"><div style="height:100%;width:${pct}%;border-radius:999px;background:var(--violet)"></div></div>
  </div>`;
}

function roommateMatchCard(r, big = false) {
  const d = matchDetails[r.id] || { budget: 80, area: 80, lifestyle: 80, schedule: 80, reasons: [], dealbreakers: [] };
  return `
  <div class="card" style="padding:14px;cursor:pointer" data-action="renter-open-roommate" data-id="${r.id}">
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:10px">
      <div style="position:relative">${ring(r.compatibility, 52)}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;font-family:var(--f-mono)">${r.compatibility}%</div></div>
      <div style="flex:1">
        <div style="font-size:13px;font-weight:700">${r.name}${r.id === bestMatchOfWeekId ? ` ${seal(13, -6)}` : ""}</div>
        <div style="font-size:11px;color:var(--ink-soft)">${r.occupation} · ${money(r.budget)}/mo</div>
      </div>
    </div>
    ${d.reasons.slice(0, big ? 4 : 2).map((rs) => `<div style="display:flex;gap:6px;font-size:11px;margin-bottom:4px"><i data-lucide="check-circle-2" style="width:12px;height:12px;color:var(--success);flex-shrink:0;margin-top:1px"></i><span>${rs}</span></div>`).join("")}
    ${d.dealbreakers.length ? `<div style="display:flex;gap:6px;font-size:11px;margin-top:6px;color:var(--warn)"><i data-lucide="alert-triangle" style="width:12px;height:12px;flex-shrink:0;margin-top:1px"></i><span>${d.dealbreakers[0]}</span></div>` : ""}
  </div>`;
}

export function smartMatchScreen() {
  const best = roommatesSeed.find((r) => r.id === bestMatchOfWeekId);
  const daily = roommatesSeed;
  return `
  <div class="screen" style="padding-bottom:96px">
    <div style="padding:20px 20px 16px;background:var(--plum)">
      <h2 style="font-size:17px;font-weight:700;color:white">Smart Matching</h2>
      <p style="font-size:11px;color:rgba(255,255,255,.6);margin-top:2px">AI-ranked roommates based on budget, area & lifestyle</p>
    </div>
    <div style="padding:20px">

      <div class="card" style="padding:16px;margin-bottom:20px;border:1.5px solid var(--gold);background:linear-gradient(135deg,#fff,var(--gold-soft))">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:10px">${seal(16, -6)}<span style="font-size:12px;font-weight:800;color:#8A6425">BEST MATCH OF THE WEEK</span></div>
        <div style="display:flex;gap:14px;align-items:center">
          <div style="position:relative">${ring(best.compatibility, 64, 7, "var(--gold)")}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;font-family:var(--f-mono)">${best.compatibility}%</div></div>
          <div style="flex:1">
            <div style="font-size:14px;font-weight:700">${best.name}</div>
            <div style="font-size:11px;color:var(--ink-soft)">${best.occupation} · ${best.area}</div>
          </div>
          <button class="btn-primary" style="padding:8px 14px" data-action="renter-open-roommate" data-id="${best.id}">View</button>
        </div>
      </div>

      <h3 style="font-size:13px;font-weight:700;margin-bottom:10px">Daily Recommended Roommates</h3>
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px">${daily.map((r) => roommateMatchCard(r)).join("")}</div>

      <h3 style="font-size:13px;font-weight:700;margin-bottom:10px">Deal-Breaker Detector</h3>
      <div class="card" style="padding:14px;margin-bottom:20px">
        <p style="font-size:11px;color:var(--ink-soft);margin-bottom:10px">We flag mismatches before you match — like smoking, pets, or budget gaps over ₦40,000.</p>
        ${Object.entries(matchDetails).filter(([, d]) => d.dealbreakers.length).map(([id, d]) => {
          const rm = roommatesSeed.find((r) => String(r.id) === id);
          if (!rm) return "";
          return `<div style="display:flex;gap:8px;align-items:center;padding:8px 0;border-top:1px solid var(--line-soft)"><i data-lucide="alert-triangle" style="width:14px;height:14px;color:var(--warn);flex-shrink:0"></i><span style="font-size:11.5px"><b>${rm.name}:</b> ${d.dealbreakers[0]}</span></div>`;
        }).join("")}
      </div>

      <h3 style="font-size:13px;font-weight:700;margin-bottom:10px">Similar Lifestyle Suggestions</h3>
      <div class="scroll-x" style="margin-bottom:20px">
        ${roommatesSeed.map((r) => `
          <div class="card" style="min-width:130px;padding:12px;text-align:center;cursor:pointer" data-action="renter-open-roommate" data-id="${r.id}">
            ${avatarInitials(r.name, 44)}
            <div style="font-size:11px;font-weight:700;margin-top:8px">${r.name.split(" ")[0]}</div>
            <div style="font-size:10px;color:var(--ink-soft)">${r.sleep}</div>
          </div>`).join("")}
      </div>

      <h3 style="font-size:13px;font-weight:700;margin-bottom:4px">Budget & Area Compatibility</h3>
      <div class="card" style="padding:14px;margin-bottom:20px">
        ${matchBar("Budget Compatibility", matchDetails[1].budget)}
        ${matchBar("Area Compatibility", matchDetails[1].area)}
        ${matchBar("Lifestyle Compatibility", matchDetails[1].lifestyle)}
        ${matchBar("Schedule Compatibility", matchDetails[1].schedule)}
        <div style="font-size:10px;color:var(--ink-soft);margin-top:6px">Showing detail for ${roommatesSeed[0].name} — open any profile for its full breakdown.</div>
      </div>

      <h3 style="font-size:13px;font-weight:700;margin-bottom:10px">Roomie Circle Recommendations</h3>
      <div style="display:flex;flex-direction:column;gap:10px">
        ${roomieCircles.map((c) => `
          <div class="card" style="padding:14px;display:flex;align-items:center;gap:12px">
            <div class="icon-circle" style="width:40px;height:40px;background:var(--line-soft)"><i data-lucide="users-round" style="width:18px;height:18px;color:var(--violet)"></i></div>
            <div style="flex:1">
              <div style="font-size:12px;font-weight:700">${c.name}</div>
              <div style="font-size:10.5px;color:var(--ink-soft)">${c.tag} · ${c.members} members</div>
            </div>
            ${badge(c.avgCompat + "% avg", "success")}
          </div>`).join("")}
      </div>

      <h3 style="font-size:13px;font-weight:700;margin:20px 0 10px">Professional Mode Matches</h3>
      <div style="display:flex;flex-direction:column;gap:10px">${professionalsSeed.map((r) => roommateMatchCard(r)).join("")}</div>
      <button class="btn-ghost btn-block" style="margin-top:12px" data-action="renter-goto" data-screen="professional">Set Up Professional Mode</button>
    </div>
  </div>`;
}

export function whyYouMatchBlock(roommateId) {
  const d = matchDetails[roommateId];
  if (!d) return "";
  return `
  <div class="card" style="padding:14px;margin-bottom:20px">
    <div style="font-size:12px;font-weight:700;margin-bottom:10px;display:flex;align-items:center;gap:6px"><i data-lucide="sparkles" style="width:14px;height:14px;color:var(--gold)"></i>Why You Match</div>
    ${matchBar("Budget", d.budget)}${matchBar("Area", d.area)}${matchBar("Lifestyle", d.lifestyle)}${matchBar("Schedule", d.schedule)}
    <div style="margin-top:8px;display:flex;flex-direction:column;gap:6px">
      ${d.reasons.map((r) => `<div style="display:flex;gap:6px;font-size:11.5px"><i data-lucide="check-circle-2" style="width:13px;height:13px;color:var(--success);flex-shrink:0;margin-top:1px"></i>${r}</div>`).join("")}
      ${d.dealbreakers.map((r) => `<div style="display:flex;gap:6px;font-size:11.5px;color:var(--warn)"><i data-lucide="alert-triangle" style="width:13px;height:13px;flex-shrink:0;margin-top:1px"></i>${r}</div>`).join("")}
    </div>
  </div>`;
}

export function handleMatchAction() {}
