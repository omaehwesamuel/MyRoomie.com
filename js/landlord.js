// js/landlord.js — the landlord-facing sidebar dashboard
import { state, rerender } from "./state.js";
import { money, initials, landlordReferralData } from "./data.js";
import { seal, badge, propertyThumb, avatarInitials, statCard } from "./components.js";
import { referralCard, handleReferralAction } from "./referral.js";

const NAV = [
  { k: "dashboard", icon: "layout-dashboard", label: "Dashboard" },
  { k: "properties", icon: "building-2", label: "My Properties" },
  { k: "requests", icon: "clipboard-list", label: "Tenant Requests" },
  { k: "messages", icon: "message-circle", label: "Messages" },
  { k: "add", icon: "plus", label: "Add Property" },
  { k: "analytics", icon: "bar-chart-3", label: "Analytics" },
  { k: "payments", icon: "credit-card", label: "Payments" },
  { k: "verify", icon: "shield-check", label: "Verification" },
  { k: "referral", icon: "gift", label: "Refer & Earn" },
];

function allProperties() { return [...state.landlord.properties, ...state.landlord.published]; }

function sidebar() {
  const pendingCount = state.landlord.requests.filter((r) => r.status === "pending").length;
  return `
  <div class="sidebar ${state.landlord.menuOpen ? "open" : ""}">
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:32px;padding:0 4px">
      <div class="icon-circle" style="width:32px;height:32px;background:rgba(255,255,255,.08)"><i data-lucide="home" style="width:16px;height:16px;color:var(--gold)"></i></div>
      <span style="color:white;font-weight:700;font-size:14px;font-family:var(--f-display)">MyRoomie</span>
    </div>
    <div style="display:flex;flex-direction:column;gap:4px;flex:1;overflow-y:auto">
      ${NAV.map((n) => `
        <button class="side-item ${state.landlord.tab === n.k ? "active" : ""}" data-action="landlord-tab" data-tab="${n.k}">
          <i data-lucide="${n.icon}" style="width:16px;height:16px"></i><span style="flex:1">${n.label}</span>
          ${n.k === "requests" && pendingCount ? `<span class="side-badge">${pendingCount}</span>` : ""}
        </button>`).join("")}
    </div>
    <div style="padding-top:12px;margin-top:12px;border-top:1px solid rgba(255,255,255,.1)">
      <button class="side-item" data-action="landlord-exit"><i data-lucide="log-out" style="width:16px;height:16px"></i>Exit Portal</button>
    </div>
  </div>
  ${state.landlord.menuOpen ? `<div class="sidebar-overlay" data-action="landlord-close-menu"></div>` : ""}`;
}

function topbar() {
  const label = NAV.find((n) => n.k === state.landlord.tab)?.label;
  return `
  <div style="display:flex;align-items:center;justify-content:space-between;padding:20px 24px;position:sticky;top:0;background:var(--paper);border-bottom:1px solid var(--line);z-index:5">
    <div style="display:flex;align-items:center;gap:12px">
      <button class="menu-toggle icon-circle" data-action="landlord-open-menu"><i data-lucide="menu" style="width:20px;height:20px"></i></button>
      <div>
        <h2 style="font-size:18px;font-weight:700">${label}</h2>
        <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:var(--ink-soft)">Welcome back, John Adeyemi ${seal(11)}</div>
      </div>
    </div>
    <div style="width:36px;height:36px;border-radius:999px;background:var(--violet);color:white;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11px">JA</div>
  </div>`;
}

function dashboardTab() {
  const props = state.landlord.properties;
  const stats = [
    statCard("building-2", "Total Properties", allProperties().length, "+12%"),
    statCard("trending-up", "Total Views", props.reduce((s, p) => s + p.views, 0).toLocaleString(), "+10%"),
    statCard("clipboard-list", "Tenant Requests", state.landlord.requests.filter((r) => r.status === "pending").length, "+25%"),
    statCard("wallet", "Total Earnings", money(8450000), "+20%"),
  ];
  return `
  <div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:24px">${stats.join("")}</div>
  <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px" class="landlord-grid">
    <div class="card" style="padding:20px">
      <div style="display:flex;justify-content:space-between;margin-bottom:16px"><h3 style="font-size:14px;font-weight:700">My Properties</h3><button data-action="landlord-tab" data-tab="properties" style="font-size:12px;font-weight:700;color:var(--violet)">View all</button></div>
      <div class="grid-2">
        ${allProperties().slice(0, 4).map((p) => `
          <div class="card" style="padding:12px">
            ${propertyThumb(p.tag, false)}
            ${badge(p.status, p.status === "Available" ? "success" : "warn")}
            <div style="font-size:12px;font-weight:700;margin-top:8px">${p.title}</div>
            <div style="font-size:10.5px;color:var(--ink-soft)">${p.location}</div>
            <div class="mono" style="font-size:12px;font-weight:700;color:var(--violet);margin-top:4px">${money(p.rent)}/yr</div>
          </div>`).join("")}
      </div>
    </div>
    <div class="card" style="padding:20px;display:flex;flex-direction:column;gap:16px">
      <h3 style="font-size:14px;font-weight:700">Verification Status</h3>
      ${["Your account is verified", "Your properties are verified", "All documents approved"].map((t) => `<div style="display:flex;align-items:center;gap:8px;font-size:12px"><i data-lucide="check" style="width:14px;height:14px;color:var(--success)"></i>${t}</div>`).join("")}
      <div style="padding-top:8px;margin-top:8px;border-top:1px solid var(--line)">
        <div style="font-size:12px;font-weight:700;margin-bottom:4px">Subscription Plan</div>
        ${badge("Premium Plan", "gold")}
        <div style="font-size:10.5px;color:var(--ink-soft);margin-top:8px">Expires 12 June, 2027</div>
        <button class="btn-primary btn-block" style="margin-top:12px" data-action="landlord-tab" data-tab="payments">Manage Subscription</button>
      </div>
    </div>
  </div>`;
}

function propertiesTab() {
  return `
  <div class="grid-2 lg-grid-3" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">
    ${allProperties().map((p) => `
      <div class="card" style="padding:16px">
        ${propertyThumb(p.tag, p.verified, true)}
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;margin-bottom:4px">
          <span style="font-size:13px;font-weight:700">${p.title}</span>${badge(p.status, p.status === "Available" ? "success" : "warn")}
        </div>
        <div style="font-size:11px;color:var(--ink-soft);margin-bottom:8px">${p.location}</div>
        <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink-soft);margin-bottom:12px"><span>Views ${p.views}</span><span>Requests ${p.requests}</span></div>
        <div style="display:flex;gap:8px">
          <button class="btn-ghost" style="flex:1;padding:8px;text-align:center">Edit</button>
          <button class="btn-ghost" style="flex:1;padding:8px;text-align:center" data-action="landlord-delete-property" data-id="${p.id}">Delete</button>
        </div>
      </div>`).join("")}
  </div>`;
}

function requestsTab() {
  return `
  <div style="display:flex;flex-direction:column;gap:12px">
    ${state.landlord.requests.map((r) => `
      <div class="card" style="padding:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
        <div style="display:flex;align-items:center;gap:12px">
          ${avatarInitials(r.name, 40)}
          <div>
            <div style="font-size:12px;font-weight:700;display:flex;align-items:center;gap:6px">${r.name}${r.verified ? seal(12) : ""}</div>
            <div style="font-size:10.5px;color:var(--ink-soft)">${r.occupation} · Budget ${money(r.budget)}</div>
            <div style="font-size:10.5px;color:var(--ink-soft)">Interested in: ${r.property}</div>
          </div>
        </div>
        ${r.status === "pending"
          ? `<div style="display:flex;gap:8px">
              <button class="btn-ghost" style="padding:8px 16px" data-action="landlord-decide-request" data-id="${r.id}" data-decision="rejected">Reject</button>
              <button class="btn-primary" style="padding:8px 16px" data-action="landlord-decide-request" data-id="${r.id}" data-decision="approved">Approve Inspection</button>
            </div>`
          : badge(r.status, r.status === "approved" ? "success" : "danger")}
      </div>`).join("")}
  </div>`;
}

function addTab() {
  return `
  <div class="card" style="max-width:640px;padding:24px">
    <div class="grid-2" style="margin-bottom:16px">
      <div class="field" style="grid-column:1/-1"><label>Property Title</label><input id="f-title" placeholder="e.g. 4 Bedroom Duplex"/></div>
      <div class="field"><label>Property Type</label>
        <select id="f-type">${["Apartment", "Duplex", "Flat", "Room", "Self Contain", "Office", "Warehouse"].map((t) => `<option>${t}</option>`).join("")}</select>
      </div>
      <div class="field"><label>Address</label><input id="f-address" placeholder="Lekki Phase 1, Lagos"/></div>
      <div class="field"><label>Bedrooms</label><input id="f-beds" type="number"/></div>
      <div class="field"><label>Bathrooms</label><input id="f-baths" type="number"/></div>
      <div class="field"><label>Annual Rent (₦)</label><input id="f-rent" type="number"/></div>
      <div class="field" style="grid-column:1/-1"><label>Description</label><textarea id="f-desc" rows="3"></textarea></div>
    </div>
    <div class="dashed" style="display:flex;align-items:center;gap:12px;padding:16px;margin-bottom:20px">
      <i data-lucide="upload-cloud" style="width:20px;height:20px;color:var(--ink-soft)"></i>
      <span style="font-size:12px;color:var(--ink-soft)">Upload photos & video of the property</span>
    </div>
    <button class="btn-primary btn-block" data-action="landlord-publish">Publish Listing</button>
  </div>`;
}

function analyticsTab() {
  const props = state.landlord.properties;
  const rows = [["Total Views", props.reduce((s, p) => s + p.views, 0)], ["Total Favorites", 214], ["Messages", 86], ["Applications", state.landlord.requests.length], ["Conversion Rate", "18%"], ["Occupancy", "82%"]];
  return `<div class="grid-2 lg-grid-3" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">
    ${rows.map(([l, v]) => `<div class="card" style="padding:20px"><div style="font-size:11px;color:var(--ink-soft);margin-bottom:4px">${l}</div><div class="mono" style="font-size:22px;font-weight:700">${v}</div></div>`).join("")}
  </div>`;
}

function paymentsTab() {
  const tx = [["Premium Plan renewal", "-₦45,000", "12 Jun"], ["Featured listing boost", "-₦12,000", "3 Jun"], ["Deposit received — Lekki Duplex", "+₦2,500,000", "28 May"]];
  return `
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px" class="landlord-grid">
    <div class="card" style="padding:20px">
      <h3 style="font-size:14px;font-weight:700;margin-bottom:12px">Subscription</h3>
      ${badge("Premium Plan", "gold")}
      <p style="font-size:12px;color:var(--ink-soft);margin-top:12px">Unlimited listings, priority search, verified badge, advanced filters & analytics.</p>
      <button class="btn-primary" style="margin-top:16px">Upgrade to Business</button>
    </div>
    <div class="card" style="padding:20px">
      <h3 style="font-size:14px;font-weight:700;margin-bottom:12px">Transaction History</h3>
      ${tx.map(([a, b, d], i) => `
        <div style="display:flex;justify-content:space-between;padding:8px 0;font-size:12px;${i < tx.length - 1 ? "border-bottom:1px solid var(--line-soft)" : ""}">
          <span>${a}<div style="font-size:10px;color:var(--ink-soft)">${d}</div></span>
          <span class="mono" style="font-weight:700;color:${b.startsWith("+") ? "var(--success)" : "var(--ink)"}">${b}</span>
        </div>`).join("")}
    </div>
  </div>`;
}

function verifyTab() {
  return `
  <div class="card" style="max-width:480px;padding:24px;text-align:center">
    ${seal(56, -4)}
    <h3 style="font-size:16px;font-weight:700;margin-top:12px">Account Verified</h3>
    <p style="font-size:12px;color:var(--ink-soft);margin-top:4px">All required documents have been approved by the MyRoomie admin team.</p>
    <div style="text-align:left;margin-top:16px;display:flex;flex-direction:column;gap:8px">
      ${["Government ID", "Utility Bill", "Selfie Verification"].map((d) => `
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;background:var(--line-soft);border-radius:8px;padding:8px 12px">
          <span>${d}</span>${badge("Approved", "success")}
        </div>`).join("")}
    </div>
  </div>`;
}

export function renderLandlord() {
  const tabs = { dashboard: dashboardTab, properties: propertiesTab, requests: requestsTab, add: addTab, analytics: analyticsTab, payments: paymentsTab, verify: verifyTab,
    referral: () => `<div class="card" style="max-width:480px;padding:24px">${referralCard(landlordReferralData, null)}</div>`,
    messages: () => `<div class="card" style="padding:24px;text-align:center;color:var(--ink-soft);font-size:13px">Messages live in the renter app's Chat screen — switch to Renter App to view the live conversation.</div>` };
  const body = (tabs[state.landlord.tab] || dashboardTab)();
  return `
  <div style="display:flex;height:100%">
    ${sidebar()}
    <div style="flex:1;overflow-y:auto;min-width:0">
      ${topbar()}
      <div style="padding:24px">${body}</div>
    </div>
  </div>`;
}

export function handleLandlordAction(action, dataset) {
  if (action.startsWith("ref-")) return handleReferralAction(action, dataset);
  const L = state.landlord;
  if (action === "landlord-tab") { L.tab = dataset.tab; L.menuOpen = false; rerender(); }
  else if (action === "landlord-open-menu") { L.menuOpen = true; rerender(); }
  else if (action === "landlord-close-menu") { L.menuOpen = false; rerender(); }
  else if (action === "landlord-delete-property") { L.properties = L.properties.filter((p) => p.id !== Number(dataset.id)); L.published = L.published.filter((p) => p.id !== Number(dataset.id)); rerender(); }
  else if (action === "landlord-decide-request") { L.requests = L.requests.map((r) => r.id === Number(dataset.id) ? { ...r, status: dataset.decision } : r); rerender(); }
  else if (action === "landlord-publish") {
    const val = (id) => document.getElementById(id)?.value || "";
    const title = val("f-title"); const rent = Number(val("f-rent"));
    if (!title || !rent) return;
    L.published.push({
      id: Date.now(), title, location: val("f-address") || "Lagos", rent,
      beds: Number(val("f-beds")) || 1, baths: Number(val("f-baths")) || 1, kitchen: 1, parking: true,
      verified: false, status: "Pending Verification", views: 0, requests: 0, tag: val("f-type").toLowerCase().replace(" ", "-"),
    });
    L.tab = "properties";
    rerender();
  }
}
