// js/premium.js — Premium upsell screen
import { state, rerender } from "./state.js";
import { premiumFeatures, renterPlans } from "./data.js";
import { seal, badge } from "./components.js";

export function premiumScreen() {
  const isPremium = state.renter.premium;
  return `
  <div class="screen" style="padding-bottom:96px">
    <div class="screen-header"><button class="icon-circle" data-action="renter-goto" data-screen="profile"><i data-lucide="chevron-left" style="width:18px;height:18px"></i></button><h2 style="font-size:15px;font-weight:700">Premium</h2><div style="width:36px"></div></div>
    <div style="padding:0 20px">
      <div class="card" style="padding:20px;text-align:center;margin-bottom:20px;background:linear-gradient(135deg,var(--plum),var(--violet-deep))">
        ${seal(44, -6, "#E8C77A")}
        <div style="color:white;font-size:16px;font-weight:700;margin-top:8px">${isPremium ? "You're Premium" : "Go Premium"}</div>
        <div style="color:rgba(255,255,255,.7);font-size:11.5px;margin-top:4px">${isPremium ? "Enjoying unlimited matches & priority everything." : "Unlock unlimited matches, priority messages & more."}</div>
      </div>

      <div style="display:flex;gap:12px;margin-bottom:20px">
        ${renterPlans.map((p) => `
          <div class="card" style="flex:1;padding:16px;${p.highlight ? "border:1.5px solid var(--violet)" : ""}">
            ${p.highlight ? badge("Best Value", "violet") : ""}
            <div style="font-size:13px;font-weight:700;margin-top:6px">${p.name}</div>
            <div class="mono" style="font-size:18px;font-weight:700;margin:4px 0 10px">${p.price}<span style="font-size:10px;font-weight:400;color:var(--ink-soft)">${p.period}</span></div>
            ${p.perks.map((x) => `<div style="display:flex;gap:6px;font-size:10.5px;margin-bottom:5px"><i data-lucide="check" style="width:12px;height:12px;color:var(--success);flex-shrink:0"></i>${x}</div>`).join("")}
          </div>`).join("")}
      </div>

      <h3 style="font-size:13px;font-weight:700;margin-bottom:10px">Everything included</h3>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:24px">
        ${premiumFeatures.map(([icon, title, desc]) => `
          <div class="card" style="padding:12px;display:flex;gap:12px;align-items:center">
            <div class="icon-circle" style="width:36px;height:36px;background:var(--gold-soft)"><i data-lucide="${icon}" style="width:16px;height:16px;color:#8A6425"></i></div>
            <div><div style="font-size:12px;font-weight:700">${title}</div><div style="font-size:10.5px;color:var(--ink-soft)">${desc}</div></div>
          </div>`).join("")}
      </div>
      <button class="btn-primary btn-block" data-action="premium-toggle">${isPremium ? "Manage Subscription" : "Upgrade to Premium — ₦4,500/mo"}</button>
    </div>
  </div>`;
}

export function handlePremiumAction(action) {
  if (action === "premium-toggle") { state.renter.premium = !state.renter.premium; rerender(); }
}
