// js/professional.js — Professional Mode: match working professionals by commute, WFH, schedule
import { state, rerender } from "./state.js";
import { professionalsSeed, money } from "./data.js";
import { seal, avatarInitials, badge } from "./components.js";

function toggleSwitch(on, action) {
  return `
  <button data-action="${action}" style="width:44px;height:26px;border-radius:999px;position:relative;background:${on ? "var(--violet)" : "var(--line)"};flex-shrink:0">
    <div style="width:20px;height:20px;border-radius:999px;background:white;position:absolute;top:3px;left:${on ? "21px" : "3px"};transition:.15s"></div>
  </button>`;
}

export function professionalScreen() {
  const p = state.renter.professional;
  return `
  <div class="screen" style="padding-bottom:96px">
    <div class="screen-header"><button class="icon-circle" data-action="renter-goto" data-screen="profile"><i data-lucide="chevron-left" style="width:18px;height:18px"></i></button><h2 style="font-size:15px;font-weight:700">Professional Mode</h2><div style="width:36px"></div></div>
    <div style="padding:0 20px">
      <div class="card" style="padding:16px;display:flex;align-items:center;gap:12px;margin-bottom:20px;${p.enabled ? "border-color:var(--violet)" : ""}">
        <div class="icon-circle" style="width:40px;height:40px;background:var(--gold-soft)"><i data-lucide="briefcase" style="width:18px;height:18px;color:#8A6425"></i></div>
        <div style="flex:1">
          <div style="font-size:13px;font-weight:700">Match Working Professionals</div>
          <div style="font-size:11px;color:var(--ink-soft)">Prioritize roommates who work full-time, like you</div>
        </div>
        ${toggleSwitch(p.enabled, "prof-toggle")}
      </div>

      ${p.enabled ? `
      <h3 style="font-size:13px;font-weight:700;margin-bottom:10px">Your Work Profile</h3>
      <div class="card" style="padding:16px;margin-bottom:20px;display:flex;flex-direction:column;gap:14px">
        <div class="field"><label>Workplace Area</label><input id="pf-workplace" value="${p.workplaceArea}"/></div>
        <div class="field"><label>Commute Preference</label>
          <select id="pf-commute">${["Under 15 mins", "Under 30 mins", "Under 45 mins", "Any"].map((o) => `<option ${p.commute === o ? "selected" : ""}>${o}</option>`).join("")}</select>
        </div>
        <div class="field"><label>Work-From-Home Preference</label>
          <select id="pf-wfh">${["Office-based", "Hybrid (3 days office)", "Hybrid (2 days office)", "Fully remote"].map((o) => `<option ${p.wfh === o ? "selected" : ""}>${o}</option>`).join("")}</select>
        </div>
        <div class="field"><label>Work Schedule</label>
          <select id="pf-schedule">${["9–5, Weekdays", "8–6, Weekdays", "9–7, Weekdays", "Shift-based"].map((o) => `<option ${p.schedule === o ? "selected" : ""}>${o}</option>`).join("")}</select>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between">
          <div><div style="font-size:12px;font-weight:700">Quiet-Home Preference</div><div style="font-size:10.5px;color:var(--ink-soft)">Minimal noise during work hours</div></div>
          ${toggleSwitch(p.quietHome, "prof-quiet")}
        </div>
        <button class="btn-primary btn-block" data-action="prof-save">Save Work Profile</button>
      </div>

      <h3 style="font-size:13px;font-weight:700;margin-bottom:10px">Corporate Relocation Profiles</h3>
      <div class="card" style="padding:14px;margin-bottom:20px;display:flex;gap:12px;align-items:center">
        <div class="icon-circle" style="width:36px;height:36px;background:var(--line-soft)"><i data-lucide="plane" style="width:16px;height:16px;color:var(--violet)"></i></div>
        <div style="font-size:11.5px;color:var(--ink-soft)">Relocating for work? Create a corporate profile so HR-verified employers and landlords can fast-track your move.</div>
      </div>
      <button class="btn-ghost btn-block" style="margin-bottom:24px">Create Corporate Relocation Profile</button>

      <h3 style="font-size:13px;font-weight:700;margin-bottom:10px">Matched Professionals</h3>
      <div style="display:flex;flex-direction:column;gap:10px">
        ${professionalsSeed.map((r) => `
          <div class="card" style="padding:14px;cursor:pointer" data-action="renter-open-roommate" data-id="${r.id}">
            <div style="display:flex;gap:12px;align-items:center;margin-bottom:8px">
              ${avatarInitials(r.name, 44)}
              <div style="flex:1">
                <div style="font-size:13px;font-weight:700">${r.name}</div>
                <div style="font-size:11px;color:var(--ink-soft)">${r.occupation} · ${r.company}</div>
              </div>
              ${badge(r.compatibility + "% match", "success")}
            </div>
            <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:10.5px;color:var(--ink-soft)">
              <span><i data-lucide="map-pin" style="width:11px;height:11px;vertical-align:-2px"></i> ${r.workplaceArea}</span>
              <span><i data-lucide="clock" style="width:11px;height:11px;vertical-align:-2px"></i> ${r.commute} commute</span>
              <span><i data-lucide="laptop" style="width:11px;height:11px;vertical-align:-2px"></i> ${r.wfh}</span>
            </div>
          </div>`).join("")}
      </div>
      ` : `
      <div style="text-align:center;padding:40px 20px;color:var(--ink-soft);font-size:12px">Turn on Professional Mode to set your work profile and see commute-matched roommates.</div>
      `}
    </div>
  </div>`;
}

export function handleProfessionalAction(action) {
  const p = state.renter.professional;
  if (action === "prof-toggle") { p.enabled = !p.enabled; rerender(); }
  else if (action === "prof-quiet") { p.quietHome = !p.quietHome; rerender(); }
  else if (action === "prof-save") {
    p.workplaceArea = document.getElementById("pf-workplace")?.value || p.workplaceArea;
    p.commute = document.getElementById("pf-commute")?.value || p.commute;
    p.wfh = document.getElementById("pf-wfh")?.value || p.wfh;
    p.schedule = document.getElementById("pf-schedule")?.value || p.schedule;
    rerender();
  }
}
