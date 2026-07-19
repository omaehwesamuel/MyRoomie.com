// js/admin.js — the admin-facing console
import { state, rerender } from "./state.js";
import { initialProperties, landlordsSeed, money, userGrowth, popularLocations } from "./data.js";
import { seal, badge, propertyThumb, avatarInitials, barChart } from "./components.js";

const NAV = [
  { k: "overview", icon: "layout-dashboard", label: "Overview" },
  { k: "users", icon: "users", label: "Users" },
  { k: "landlords", icon: "landmark", label: "Landlords" },
  { k: "properties", icon: "building-2", label: "Properties" },
  { k: "verify", icon: "shield-check", label: "Verifications" },
  { k: "reports", icon: "flag", label: "Reports" },
  { k: "analytics", icon: "bar-chart-3", label: "Analytics" },
  { k: "settings", icon: "settings", label: "Settings" },
];

function sidebar() {
  const pending = state.admin.queue.filter((v) => v.status === "pending").length;
  return `
  <div class="sidebar ${state.admin.menuOpen ? "open" : ""}">
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:32px;padding:0 4px">
      <div class="icon-circle" style="width:32px;height:32px;background:rgba(255,255,255,.08)"><i data-lucide="shield-check" style="width:16px;height:16px;color:var(--gold)"></i></div>
      <span style="color:white;font-weight:700;font-size:14px;font-family:var(--f-display)">Admin Console</span>
    </div>
    <div style="display:flex;flex-direction:column;gap:4px;flex:1;overflow-y:auto">
      ${NAV.map((n) => `
        <button class="side-item ${state.admin.tab === n.k ? "active" : ""}" data-action="admin-tab" data-tab="${n.k}">
          <i data-lucide="${n.icon}" style="width:16px;height:16px"></i><span style="flex:1">${n.label}</span>
          ${n.k === "verify" && pending ? `<span class="side-badge">${pending}</span>` : ""}
        </button>`).join("")}
    </div>
    <div style="padding-top:12px;margin-top:12px;border-top:1px solid rgba(255,255,255,.1)">
      <button class="side-item" data-action="admin-exit"><i data-lucide="log-out" style="width:16px;height:16px"></i>Exit Console</button>
    </div>
  </div>
  ${state.admin.menuOpen ? `<div class="sidebar-overlay" data-action="admin-close-menu"></div>` : ""}`;
}

function topbar() {
  return `
  <div style="display:flex;align-items:center;gap:12px;padding:20px 24px;position:sticky;top:0;background:var(--paper);border-bottom:1px solid var(--line);z-index:5">
    <button class="menu-toggle icon-circle" data-action="admin-open-menu"><i data-lucide="menu" style="width:20px;height:20px"></i></button>
    <h2 style="font-size:18px;font-weight:700">${NAV.find((n) => n.k === state.admin.tab)?.label}</h2>
  </div>`;
}

function overviewTab() {
  const pending = state.admin.queue.filter((v) => v.status === "pending").length;
  const rows = [["Total Users", "18,420"], ["Verified Landlords", landlordsSeed.length], ["Properties", initialProperties.length + 210], ["Revenue (mo)", money(24500000)], ["Pending Verification", pending], ["Reports Open", 4]];
  return `<div class="grid-2 lg-grid-3" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">
    ${rows.map(([l, v]) => `<div class="card" style="padding:20px"><div style="font-size:11px;color:var(--ink-soft);margin-bottom:4px">${l}</div><div class="mono" style="font-size:20px;font-weight:700">${v}</div></div>`).join("")}
  </div>`;
}

function verifyTab() {
  const q = state.admin.queue;
  const pending = q.filter((v) => v.status === "pending");
  const approved = q.filter((v) => v.status === "approved");
  const rejected = q.filter((v) => v.status === "rejected");
  const selected = q.find((v) => v.id === state.admin.selectedId) || pending[0];

  return `
  <div style="display:grid;grid-template-columns:1fr 1.1fr;gap:20px" class="admin-verify-grid">
    <div class="card" style="padding:16px">
      <div style="display:flex;gap:16px;margin-bottom:16px;font-size:12px;font-weight:700">
        <span style="color:var(--violet);border-bottom:2px solid var(--violet);padding-bottom:6px">Pending (${pending.length})</span>
        <span class="text-soft">Approved (${approved.length})</span>
        <span class="text-soft">Rejected (${rejected.length})</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;max-height:560px;overflow-y:auto">
        ${pending.length === 0 ? `<div style="text-align:center;padding:40px 0;font-size:12px;color:var(--ink-soft)">Queue clear — nothing pending.</div>` : ""}
        ${pending.map((v) => `
          <button data-action="admin-select" data-id="${v.id}" style="text-align:left;display:flex;gap:12px;padding:12px;border-radius:12px;background:${selected?.id === v.id ? "var(--line-soft)" : "transparent"};border:1px solid ${selected?.id === v.id ? "var(--violet)" : "var(--line)"}">
            <div style="width:64px;flex-shrink:0">${propertyThumb("duplex", false)}</div>
            <div style="min-width:0">
              <div style="font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${v.title}</div>
              <div style="font-size:10.5px;color:var(--ink-soft)">${v.location}</div>
              <div style="font-size:10px;color:var(--ink-soft)">Submitted by: ${v.landlord}</div>
              <div style="font-size:10px;color:var(--ink-soft)">Landlord ID: ${v.landlordId}</div>
            </div>
          </button>`).join("")}
      </div>
    </div>

    ${selected ? `
    <div class="card" style="padding:20px">
      ${propertyThumb("duplex", false, true)}
      <div class="grid-2" style="margin-top:16px">
        <div>
          <h4 style="font-size:13px;font-weight:700;margin-bottom:8px">Property Details</h4>
          ${[["Property Type", "Duplex"], ["Bedrooms", selected.beds], ["Bathrooms", selected.baths], ["Rent", money(selected.rent)], ["Address", selected.location], ["Status", selected.status]].map(([l, v]) => `
            <div style="display:flex;justify-content:space-between;font-size:12px;padding:6px 0;border-bottom:1px solid var(--line-soft)"><span class="text-soft">${l}</span><span style="font-weight:700">${v}</span></div>`).join("")}
          <h4 style="font-size:13px;font-weight:700;margin:16px 0 8px">Landlord Details</h4>
          <div style="display:flex;align-items:center;gap:8px">
            ${avatarInitials(selected.landlord, 36)}
            <div><div style="font-size:12px;font-weight:700">${selected.landlord}</div><div style="font-size:10px;color:var(--ink-soft)">${selected.landlordId}</div></div>
          </div>
        </div>
        <div>
          <h4 style="font-size:13px;font-weight:700;margin-bottom:8px">Verification Documents</h4>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${selected.docs.map((d) => `
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;background:var(--line-soft);border-radius:8px;padding:8px 12px">
                <span style="display:flex;align-items:center;gap:6px"><i data-lucide="file-text" style="width:12px;height:12px"></i>${d}</span>
                <i data-lucide="check" style="width:13px;height:13px;color:var(--success)"></i>
              </div>`).join("")}
          </div>
        </div>
      </div>
      <div style="display:flex;gap:12px;margin-top:20px">
        <button class="btn-primary" style="flex:1" data-action="admin-decide" data-id="${selected.id}" data-decision="approved">Approve</button>
        <button class="btn-danger-soft" style="flex:1" data-action="admin-decide" data-id="${selected.id}" data-decision="rejected">Reject</button>
        <button class="btn-ghost" style="flex:1">Request Info</button>
      </div>
    </div>` : `<div class="card" style="padding:24px;text-align:center;color:var(--ink-soft);font-size:12px">Select a submission to review.</div>`}
  </div>`;
}

function usersTab() {
  const rows = [["Ada Chukwu", "Renter", "Active"], ["David Okafor", "Renter", "Active"], ["John Adeyemi", "Landlord", "Verified"], ["Grace Okonkwo", "Landlord", "Verified"]];
  return `
  <div class="card" style="overflow:hidden">
    <table><thead><tr>${["Name", "Role", "Status", "Actions"].map((h) => `<th>${h}</th>`).join("")}</tr></thead>
    <tbody>${rows.map((r) => `<tr><td style="font-weight:700">${r[0]}</td><td class="text-soft">${r[1]}</td><td>${badge(r[2], "success")}</td><td><button style="font-size:11px;font-weight:700;color:var(--danger)">Suspend</button></td></tr>`).join("")}</tbody></table>
  </div>`;
}

function landlordsTab() {
  return `<div class="grid-2 lg-grid-3" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">
    ${landlordsSeed.map((l) => `
      <div class="card" style="padding:16px;display:flex;align-items:center;gap:12px">
        ${avatarInitials(l.name, 44)}
        <div><div style="font-size:12px;font-weight:700;display:flex;align-items:center;gap:4px">${l.name}${seal(12)}</div><div style="font-size:10.5px;color:var(--ink-soft)">${l.properties} properties · ★${l.rating}</div></div>
      </div>`).join("")}
  </div>`;
}

function propertiesTab() {
  return `<div class="grid-2 lg-grid-3" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">
    ${initialProperties.map((p) => `
      <div class="card" style="padding:16px">
        ${propertyThumb(p.tag, p.verified, true)}
        <div style="font-size:12px;font-weight:700;margin-top:8px">${p.title}</div>
        <div style="display:flex;justify-content:space-between;margin-top:4px">${badge(p.status, p.status === "Available" ? "success" : "warn")}<span class="mono" style="font-size:11px;font-weight:700;color:var(--violet)">${money(p.rent)}</span></div>
      </div>`).join("")}
  </div>`;
}

function reportsTab() {
  const rows = [["Suspicious listing pricing", "3 Bedroom Flat, Yaba", "warn"], ["Duplicate images reported", "Self Contain, Surulere", "danger"]];
  return `<div style="display:flex;flex-direction:column;gap:12px">
    ${rows.map(([t, s, tone]) => `
      <div class="card" style="padding:16px;display:flex;justify-content:space-between;align-items:center">
        <div><div style="font-size:12px;font-weight:700">${t}</div><div style="font-size:10.5px;color:var(--ink-soft)">${s}</div></div>
        ${badge(tone === "danger" ? "Under Review" : "Flagged", tone)}
      </div>`).join("")}
  </div>`;
}

function analyticsTab() {
  const rows = [["New Signups (mo)", "1,240"], ["Listings Published", "312"], ["Verification Rate", "94%"], ["Avg. Response Time", "3.2h"], ["Churn", "2.1%"], ["GMV (mo)", money(154000000)]];
  return `
  <div class="grid-2 lg-grid-3" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));margin-bottom:20px">
    ${rows.map(([l, v]) => `<div class="card" style="padding:20px"><div style="font-size:11px;color:var(--ink-soft);margin-bottom:4px">${l}</div><div class="mono" style="font-size:20px;font-weight:700">${v}</div></div>`).join("")}
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px" class="landlord-grid">
    <div class="card" style="padding:20px">
      <h3 style="font-size:14px;font-weight:700;margin-bottom:4px">User Growth Analysis</h3>
      <p style="font-size:11px;color:var(--ink-soft);margin-bottom:12px">Total registered users, last 6 months</p>
      ${barChart(userGrowth, "#6C3FC5")}
    </div>
    <div class="card" style="padding:20px">
      <h3 style="font-size:14px;font-weight:700;margin-bottom:4px">Popular Location Analysis</h3>
      <p style="font-size:11px;color:var(--ink-soft);margin-bottom:12px">Active listings by area</p>
      ${barChart(popularLocations, "#C4923B")}
    </div>
  </div>`;
}

function settingsTab() {
  const rows = ["Dark Mode", "Notifications", "Two-Factor Auth", "Audit Log Access"];
  return `<div class="card" style="max-width:420px;padding:20px;display:flex;flex-direction:column;gap:16px">
    ${rows.map((s, i) => `
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700">
        ${s}<div style="width:36px;height:20px;border-radius:999px;position:relative;background:${i % 2 === 0 ? "var(--violet)" : "var(--line)"}"><div style="width:16px;height:16px;border-radius:999px;background:white;position:absolute;top:2px;left:${i % 2 === 0 ? "18px" : "2px"}"></div></div>
      </div>`).join("")}
  </div>`;
}

export function renderAdmin() {
  const tabs = { overview: overviewTab, verify: verifyTab, users: usersTab, landlords: landlordsTab, properties: propertiesTab, reports: reportsTab, analytics: analyticsTab, settings: settingsTab };
  const body = (tabs[state.admin.tab] || overviewTab)();
  return `
  <div style="display:flex;height:100%">
    ${sidebar()}
    <div style="flex:1;overflow-y:auto;min-width:0">
      ${topbar()}
      <div style="padding:24px">${body}</div>
    </div>
  </div>`;
}

export function handleAdminAction(action, dataset) {
  const A = state.admin;
  if (action === "admin-tab") { A.tab = dataset.tab; A.menuOpen = false; rerender(); }
  else if (action === "admin-open-menu") { A.menuOpen = true; rerender(); }
  else if (action === "admin-close-menu") { A.menuOpen = false; rerender(); }
  else if (action === "admin-select") { A.selectedId = Number(dataset.id); rerender(); }
  else if (action === "admin-decide") {
    const id = Number(dataset.id);
    A.queue = A.queue.map((v) => (v.id === id ? { ...v, status: dataset.decision } : v));
    const next = A.queue.find((v) => v.status === "pending" && v.id !== id);
    if (next) A.selectedId = next.id;
    rerender();
  }
}
