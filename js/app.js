// js/app.js — entry point. Wires state, views and the DOM together.
import { state, registerRenderer, rerender } from "./state.js";
import { seal } from "./components.js";
import { renderRenter, handleRenterAction } from "./renter.js";
import { renderLandlord, handleLandlordAction } from "./landlord.js";
import { renderAdmin, handleAdminAction } from "./admin.js";

const MODES = [
  { k: "renter", icon: "home", label: "Renter App" },
  { k: "landlord", icon: "landmark", label: "Landlord Portal" },
  { k: "admin", icon: "shield-check", label: "Admin Console" },
];

function modeSwitcher() {
  return `
  <div class="shell-header">
    <div class="shell-eyebrow">${seal(20, -6)}<span>MYROOMIE PLATFORM PREVIEW</span></div>
    <div class="mode-switch">
      ${MODES.map((m) => `
        <button class="mode-btn ${state.mode === m.k ? "active" : ""}" data-action="set-mode" data-mode="${m.k}">
          <i data-lucide="${m.icon}" style="width:14px;height:14px"></i>${m.label}
        </button>`).join("")}
    </div>
  </div>`;
}

function root() {
  let body = "";
  if (state.mode === "renter") body = `<div class="phone-frame">${renderRenter()}</div>`;
  if (state.mode === "landlord") body = `<div class="dash-frame">${renderLandlord()}</div>`;
  if (state.mode === "admin") body = `<div class="dash-frame">${renderAdmin()}</div>`;
  return `${modeSwitcher()}${body}`;
}

function render() {
  document.getElementById("app").innerHTML = root();
}
registerRenderer(render);

// Single delegated click handler for the entire app — every interactive
// element carries a data-action attribute instead of its own listener.
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  const dataset = el.dataset;

  if (action === "set-mode") { state.mode = dataset.mode; rerender(); return; }
  if (action === "landlord-exit" || action === "admin-exit") { state.mode = "renter"; rerender(); return; }

  const RENTER_PREFIXES = ["renter-", "chat-", "svc-", "premium-", "prof-", "notif-", "ref-"];
  if (RENTER_PREFIXES.some((p) => action.startsWith(p))) return handleRenterAction(action, dataset);
  if (action.startsWith("landlord-")) return handleLandlordAction(action, dataset);
  if (action.startsWith("admin-")) return handleAdminAction(action, dataset);
});

// Enter key sends chat messages (1:1 or group, whichever is open)
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.id === "chat-input") {
    if (state.renter.screen === "groupChat") handleRenterAction("renter-send-group-chat", {});
    else handleRenterAction("renter-send-chat", {});
  }
});

document.addEventListener("DOMContentLoaded", () => rerender());
