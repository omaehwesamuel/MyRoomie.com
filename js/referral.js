// js/referral.js — referral program, shared UI for renter profile & landlord payments
import { seal } from "./components.js";
import { referralData } from "./data.js";

export function referralScreen() {
  return `<div class="screen" style="padding-bottom:96px"><div style="padding:0 20px">${referralCard(referralData, "profile")}</div></div>`;
}

export function referralCard(data, backScreen) {
  return `
  <div class="screen-header" style="${backScreen ? "" : "display:none"}">
    <button class="icon-circle" data-action="renter-goto" data-screen="${backScreen}"><i data-lucide="chevron-left" style="width:18px;height:18px"></i></button>
    <h2 style="font-size:15px;font-weight:700">Refer & Earn</h2><div style="width:36px"></div>
  </div>
  <div class="card" style="padding:20px;text-align:center;margin-bottom:16px;background:linear-gradient(135deg,var(--violet),var(--violet-deep))">
    ${seal(44, -6, "#E8C77A")}
    <div style="color:white;font-size:15px;font-weight:700;margin-top:8px">Invite friends, earn ₦${data.perInvite.toLocaleString()}</div>
    <div style="color:rgba(255,255,255,.7);font-size:11px;margin-top:4px">For every friend who joins and verifies their account</div>
  </div>
  <div class="grid-2" style="margin-bottom:16px">
    <div class="card" style="padding:14px;text-align:center"><div class="mono" style="font-size:20px;font-weight:700">${data.invited}</div><div style="font-size:10.5px;color:var(--ink-soft)">Invited</div></div>
    <div class="card" style="padding:14px;text-align:center"><div class="mono" style="font-size:20px;font-weight:700">${data.joined}</div><div style="font-size:10.5px;color:var(--ink-soft)">Joined</div></div>
  </div>
  <div class="field" style="margin-bottom:12px">
    <label>Your referral code</label>
    <div style="display:flex;gap:8px">
      <input readonly value="${data.code}" style="flex:1;font-family:var(--f-mono);font-weight:700"/>
      <button class="btn-ghost" data-action="ref-copy" data-value="${data.code}">Copy</button>
    </div>
  </div>
  <div class="field" style="margin-bottom:20px">
    <label>Your referral link</label>
    <div style="display:flex;gap:8px">
      <input readonly value="${data.link}" style="flex:1;font-size:11px"/>
      <button class="btn-primary" data-action="ref-copy" data-value="${data.link}">Copy Link</button>
    </div>
  </div>
  <div id="ref-toast" style="display:none;text-align:center;font-size:11px;font-weight:700;color:var(--success);margin-bottom:8px">Copied to clipboard ✓</div>`;
}

export function handleReferralAction(action, dataset) {
  if (action === "ref-copy") {
    const value = dataset.value;
    const done = () => {
      const t = document.getElementById("ref-toast");
      if (t) { t.style.display = "block"; setTimeout(() => (t.style.display = "none"), 1800); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(done).catch(done);
    } else { done(); }
  }
}
