// js/services.js — Roomie Services marketplace
import { state, rerender } from "./state.js";
import { servicesSeed } from "./data.js";
import { seal } from "./components.js";

const CATS = ["All", "Movers", "Cleaners", "Internet", "Furniture", "Appliances", "Laundry", "Repairs"];

export function servicesScreen() {
  const tab = state.renter.servicesTab;
  const list = tab === "All" ? servicesSeed : servicesSeed.filter((s) => s.category === tab);
  return `
  <div class="screen" style="padding-bottom:96px">
    <div style="padding:20px 20px 12px"><h2 style="font-size:18px;font-weight:700">Roomie Services</h2><p style="font-size:11px;color:var(--ink-soft);margin-top:2px">Everything you need to move in and settle down</p></div>
    <div class="scroll-x" style="padding:0 20px 12px">
      ${CATS.map((c) => `<button data-action="svc-tab" data-cat="${c}" style="padding:7px 14px;border-radius:999px;font-size:11.5px;font-weight:700;white-space:nowrap;background:${tab === c ? "var(--violet)" : "white"};color:${tab === c ? "white" : "var(--ink)"};border:1px solid ${tab === c ? "var(--violet)" : "var(--line)"}">${c}</button>`).join("")}
    </div>
    <div style="padding:0 20px;display:flex;flex-direction:column;gap:12px">
      ${list.map((s) => `
        <div class="card" style="padding:14px;display:flex;gap:12px;cursor:pointer" data-action="svc-open" data-id="${s.id}">
          <div class="icon-circle" style="width:44px;height:44px;background:var(--line-soft);flex-shrink:0"><i data-lucide="${s.icon}" style="width:19px;height:19px;color:var(--violet)"></i></div>
          <div style="flex:1">
            <div style="display:flex;justify-content:space-between"><span style="font-size:13px;font-weight:700">${s.name}</span><span style="font-size:11px;font-weight:700;color:#8A6425">★ ${s.rating}</span></div>
            <div style="font-size:11px;color:var(--ink-soft);margin:2px 0 6px">${s.desc}</div>
            <div class="mono" style="font-size:11.5px;font-weight:700;color:var(--violet)">${s.price}</div>
          </div>
        </div>`).join("")}
    </div>
  </div>`;
}

export function serviceDetailScreen() {
  const s = servicesSeed.find((x) => x.id === state.renter.activeServiceId);
  if (!s) return servicesScreen();
  if (state.renter.bookingDone) {
    return `
    <div class="screen" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:32px">
      ${seal(60, -4)}
      <h3 style="font-size:17px;font-weight:700;margin-top:16px">Request Sent</h3>
      <p style="font-size:12px;color:var(--ink-soft);margin:4px 0 24px">${s.name} will confirm your booking shortly.</p>
      <button class="btn-primary" data-action="renter-goto" data-screen="services">Back to Services</button>
    </div>`;
  }
  return `
  <div class="screen" style="padding-bottom:24px">
    <div class="screen-header">
      <button class="icon-circle" data-action="renter-goto" data-screen="services"><i data-lucide="chevron-left" style="width:18px;height:18px"></i></button>
      <h2 style="font-size:15px;font-weight:700">${s.category}</h2><div style="width:36px"></div>
    </div>
    <div style="padding:0 20px">
      <div class="card" style="padding:16px;display:flex;gap:12px;margin-bottom:16px">
        <div class="icon-circle" style="width:52px;height:52px;background:var(--line-soft)"><i data-lucide="${s.icon}" style="width:22px;height:22px;color:var(--violet)"></i></div>
        <div><div style="font-size:14px;font-weight:700">${s.name}</div><div style="font-size:11px;color:var(--ink-soft)">★ ${s.rating} · ${s.price}</div></div>
      </div>
      <p style="font-size:12px;color:var(--ink-soft);line-height:1.6;margin-bottom:16px">${s.desc}</p>
      <div class="field" style="margin-bottom:12px"><label>Preferred Date</label><input type="date"/></div>
      <div class="field" style="margin-bottom:20px"><label>Notes</label><textarea rows="3" placeholder="Anything the provider should know"></textarea></div>
      <button class="btn-primary btn-block" data-action="svc-book">Request Booking</button>
    </div>
  </div>`;
}

export function handleServicesAction(action, dataset) {
  const R = state.renter;
  if (action === "svc-tab") { R.servicesTab = dataset.cat; rerender(); }
  else if (action === "svc-open") { R.activeServiceId = Number(dataset.id); R.bookingDone = false; R.screen = "serviceDetail"; rerender(); }
  else if (action === "svc-book") { R.bookingDone = true; rerender(); }
}
