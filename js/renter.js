// js/renter.js — the mobile renter-facing app (phone-frame screens)
import { state, rerender } from "./state.js";
import {
  initialProperties, roommatesSeed, landlordsSeed, money, initials,
  chatContacts, chatThreadsSeed, groupChatsSeed, groupThreadsSeed, messageRequestsSeed,
} from "./data.js";
import { seal, badge, propertyThumb, avatarInitials, iconStat } from "./components.js";
import { whyYouMatchBlock, smartMatchScreen } from "./matching.js";
import { servicesScreen, serviceDetailScreen, handleServicesAction } from "./services.js";
import { premiumScreen, handlePremiumAction } from "./premium.js";
import { professionalScreen, handleProfessionalAction } from "./professional.js";
import { notificationsScreen, handleNotificationsAction } from "./notifications.js";
import { referralScreen, handleReferralAction } from "./referral.js";

const goto = (screen) => { state.renter.screen = screen; rerender(); };
const toggleSave = (id) => {
  const s = state.renter.saved;
  state.renter.saved = s.includes(id) ? s.filter((x) => x !== id) : [...s, id];
  rerender();
};
function ensureChatData() {
  const R = state.renter;
  if (!R.threads) R.threads = Object.fromEntries(Object.entries(chatThreadsSeed).map(([k, v]) => [k, v.map((m) => ({ ...m }))]));
  if (!R.groupThreads) R.groupThreads = Object.fromEntries(Object.entries(groupThreadsSeed).map(([k, v]) => [k, v.map((m) => ({ ...m }))]));
  if (!R.messageRequests) R.messageRequests = messageRequestsSeed.map((m) => ({ ...m }));
}

function screenHeader(title, backScreen, right) {
  return `
  <div class="screen-header">
    <button class="icon-circle" data-action="renter-goto" data-screen="${backScreen}"><i data-lucide="chevron-left" style="width:18px;height:18px"></i></button>
    <h2 style="font-size:16px;font-weight:700">${title}</h2>
    <div style="width:36px">${right || ""}</div>
  </div>`;
}

/* ============================== ONBOARDING ============================== */
function splashScreen() {
  return `
  <div style="height:100%;display:flex;flex-direction:column;justify-content:space-between;padding:32px;background:radial-gradient(120% 100% at 20% 0%, var(--plum-soft), var(--plum))">
    <div></div>
    <div style="display:flex;flex-direction:column;align-items:center;text-align:center">
      <div style="position:relative;margin-bottom:24px">
        <div style="width:80px;height:80px;border-radius:24px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15)">
          <i data-lucide="home" style="width:34px;height:34px;color:var(--gold)"></i>
        </div>
        <div style="position:absolute;bottom:-8px;right:-8px">${seal(30)}</div>
      </div>
      <h1 style="font-size:36px;color:white;font-weight:600">MyRoomie</h1>
      <p style="font-size:13px;color:rgba(255,255,255,.65);padding:0 24px;margin-top:8px">Find your perfect room.<br/>Meet the right roommate.</p>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <button class="btn-primary btn-block" data-action="renter-goto" data-screen="welcome">Get Started</button>
      <button class="btn-block" style="background:rgba(255,255,255,.08);color:white;border:1px solid rgba(255,255,255,.15);border-radius:12px;padding:12px" data-action="renter-goto" data-screen="home">Login</button>
    </div>
  </div>`;
}

function welcomeScreen() {
  const items = [["users", "Roommate Matching"], ["building-2", "Apartment Rentals"], ["shield-check", "Verified Landlords"], ["key-round", "Safe Transactions"]];
  return `
  <div style="height:100%;display:flex;flex-direction:column;padding:28px;background:var(--paper)">
    <h2 style="font-size:24px;margin-top:24px;margin-bottom:4px;font-weight:600">Everything you need,<br/>under one roof.</h2>
    <p style="font-size:13px;color:var(--ink-soft);margin-bottom:24px">A trusted platform, backed by document-verified listings.</p>
    <div class="grid-2" style="margin-bottom:32px">
      ${items.map(([icon, label]) => `
        <div class="card" style="padding:16px;display:flex;flex-direction:column;gap:12px">
          <div class="icon-circle" style="background:var(--gold-soft);width:36px;height:36px"><i data-lucide="${icon}" style="width:17px;height:17px;color:#8A6425"></i></div>
          <span style="font-size:12px;font-weight:700;line-height:1.2">${label}</span>
        </div>`).join("")}
    </div>
    <div style="margin-top:auto;display:flex;flex-direction:column;gap:10px">
      <button class="btn-ghost btn-block" data-action="renter-goto" data-screen="accountType">Continue with Google</button>
      <button class="btn-ghost btn-block" data-action="renter-goto" data-screen="accountType">Continue with Apple</button>
      <button class="btn-primary btn-block" data-action="renter-goto" data-screen="accountType">Continue with Email</button>
    </div>
  </div>`;
}

function accountTypeScreen() {
  const cards = [
    ["home", "Looking for a Room", "Find a place to live"],
    ["users", "Looking for a Roommate", "Find someone to share with"],
    ["landmark", "Landlord", "List your property for rent"],
    ["building-2", "Property Agent", "Manage properties for clients"],
  ];
  return `
  <div style="height:100%;display:flex;flex-direction:column;padding:28px;background:var(--paper)">
    <h2 style="font-size:20px;margin-top:16px;margin-bottom:4px;font-weight:600">What best describes you?</h2>
    <p style="font-size:13px;color:var(--ink-soft);margin-bottom:24px">Choose an option to continue</p>
    <div style="display:flex;flex-direction:column;gap:12px">
      ${cards.map(([icon, title, sub]) => `
        <div class="card" style="padding:16px;display:flex;align-items:center;gap:16px">
          <div class="icon-circle" style="width:44px;height:44px;background:var(--line-soft)"><i data-lucide="${icon}" style="width:19px;height:19px;color:var(--ink-soft)"></i></div>
          <div style="flex:1">
            <div style="font-size:13px;font-weight:700">${title}</div>
            <div style="font-size:12px;color:var(--ink-soft)">${sub}</div>
          </div>
        </div>`).join("")}
    </div>
    <div style="margin-top:auto;padding-top:24px">
      <button class="btn-primary btn-block" data-action="renter-goto" data-screen="home">Continue</button>
    </div>
  </div>`;
}

/* ============================== HOME ============================== */
function homeScreen() {
  const categories = [["building-2", "Apartments"], ["users", "Roommates"], ["home", "Houses"], ["key-round", "Self Contain"], ["landmark", "Flats"], ["sparkles", "Student"]];
  const unread = (state.renter.notifications || []).filter((n) => n.unread).length
    || (state.renter.notifications === null ? 2 : 0);
  return `
  <div class="screen" style="padding-bottom:96px">
    <div style="padding:24px 20px 16px;background:var(--plum)">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
        <div>
          <div style="font-size:11px;display:flex;align-items:center;gap:4px;color:rgba(255,255,255,.55)"><i data-lucide="map-pin" style="width:11px;height:11px"></i>Lagos, Nigeria</div>
          <div style="color:white;font-size:14px;font-weight:700">Good morning, Ada 👋</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <button class="icon-circle" style="background:rgba(255,255,255,.1);position:relative" data-action="renter-goto" data-screen="notifications">
            <i data-lucide="bell" style="width:16px;height:16px;color:white"></i>
            ${unread ? `<span style="position:absolute;top:6px;right:7px;width:7px;height:7px;border-radius:999px;background:var(--gold)"></span>` : ""}
          </button>
          <button data-action="renter-goto" data-screen="profile" style="width:36px;height:36px;border-radius:999px;background:var(--gold);color:var(--plum);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11px">AC</button>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;background:white;border-radius:12px;padding:12px 16px">
        <i data-lucide="search" style="width:16px;height:16px;color:var(--ink-soft)"></i>
        <input placeholder="Search rooms, apartments or roommates…" style="flex:1;border:none;outline:none;font-size:13px"/>
      </div>
    </div>
    <div style="padding:20px">

      <button data-action="renter-goto" data-screen="match" style="display:block;width:100%;text-align:left;border-radius:16px;padding:16px;margin-bottom:16px;background:linear-gradient(135deg,var(--plum),var(--violet-deep));position:relative;overflow:hidden">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">${seal(15, -6, "#E8C77A")}<span style="font-size:11px;font-weight:800;color:#E8C77A;letter-spacing:.03em">SMART MATCHING</span></div>
        <div style="color:white;font-size:14px;font-weight:700">${roommatesSeed[0].name} is your Best Match of the Week</div>
        <div style="color:rgba(255,255,255,.65);font-size:11px;margin-top:2px">${roommatesSeed[0].compatibility}% compatibility · Tap to see why</div>
      </button>

      <div style="display:flex;gap:10px;margin-bottom:20px">
        <button data-action="renter-goto" data-screen="professional" class="card" style="flex:1;padding:12px;text-align:left;display:flex;align-items:center;gap:10px">
          <div class="icon-circle" style="width:32px;height:32px;background:var(--gold-soft)"><i data-lucide="briefcase" style="width:15px;height:15px;color:#8A6425"></i></div>
          <span style="font-size:11px;font-weight:700">Professional<br/>Mode</span>
        </button>
        <button data-action="renter-goto" data-screen="services" class="card" style="flex:1;padding:12px;text-align:left;display:flex;align-items:center;gap:10px">
          <div class="icon-circle" style="width:32px;height:32px;background:var(--line-soft)"><i data-lucide="wrench" style="width:15px;height:15px;color:var(--violet)"></i></div>
          <span style="font-size:11px;font-weight:700">Roomie<br/>Services</span>
        </button>
        <button data-action="renter-goto" data-screen="premium" class="card" style="flex:1;padding:12px;text-align:left;display:flex;align-items:center;gap:10px;${state.renter.premium ? "border-color:var(--gold)" : ""}">
          <div class="icon-circle" style="width:32px;height:32px;background:var(--gold-soft)"><i data-lucide="sparkles" style="width:15px;height:15px;color:#8A6425"></i></div>
          <span style="font-size:11px;font-weight:700">${state.renter.premium ? "Premium ✓" : "Go Premium"}</span>
        </button>
      </div>

      <div style="display:flex;justify-content:space-between;margin-bottom:12px"><h3 style="font-size:14px;font-weight:700">Categories</h3><span style="font-size:12px;font-weight:700;color:var(--violet)">See all</span></div>
      <div class="grid-3" style="margin-bottom:24px">
        ${categories.map(([icon, label]) => `
          <div class="card" style="padding:12px;display:flex;flex-direction:column;align-items:center;gap:6px">
            <i data-lucide="${icon}" style="width:17px;height:17px;color:var(--violet)"></i>
            <span style="font-size:10.5px;font-weight:700;text-align:center">${label}</span>
          </div>`).join("")}
      </div>

      <div style="display:flex;justify-content:space-between;margin-bottom:12px"><h3 style="font-size:14px;font-weight:700">Featured Properties</h3><span style="font-size:12px;font-weight:700;color:var(--violet)">See all</span></div>
      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:24px">
        ${initialProperties.slice(0, 3).map((p) => `
          <div class="card" style="padding:12px;cursor:pointer" data-action="renter-open-property" data-id="${p.id}">
            <div style="position:relative">
              ${propertyThumb(p.tag, p.verified, true)}
              <button class="icon-circle" style="position:absolute;top:8px;right:8px;width:28px;height:28px;background:rgba(255,255,255,.95)" data-action="renter-save" data-id="${p.id}">
                <i data-lucide="heart" style="width:14px;height:14px;color:${state.renter.saved.includes(p.id) ? "var(--danger)" : "var(--ink-soft)"};${state.renter.saved.includes(p.id) ? "fill:var(--danger)" : ""}"></i>
              </button>
            </div>
            <div style="padding-top:12px">
              <div style="font-size:13px;font-weight:700">${p.title}</div>
              <div style="font-size:11px;display:flex;align-items:center;gap:4px;color:var(--ink-soft);margin-top:2px"><i data-lucide="map-pin" style="width:11px;height:11px"></i>${p.location}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
                <span class="mono" style="font-size:14px;font-weight:700;color:var(--violet)">${money(p.rent)}<span style="font-size:10px;font-weight:400;color:var(--ink-soft)">/year</span></span>
                <div style="display:flex;gap:8px">${iconStat("bed", p.beds)}${iconStat("bath", p.baths)}</div>
              </div>
            </div>
          </div>`).join("")}
      </div>

      <div style="display:flex;justify-content:space-between;margin-bottom:12px"><h3 style="font-size:14px;font-weight:700">Suggested Roommates</h3><span style="font-size:12px;font-weight:700;color:var(--violet)" data-action="renter-goto" data-screen="match">See all</span></div>
      <div class="scroll-x" style="margin-bottom:24px">
        ${roommatesSeed.map((r) => `
          <div class="card" style="min-width:150px;padding:12px;cursor:pointer" data-action="renter-open-roommate" data-id="${r.id}">
            <div style="width:100%;height:80px;border-radius:12px;margin-bottom:8px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:white;background:linear-gradient(135deg,var(--violet),var(--gold));font-family:var(--f-display)">${initials(r.name)}</div>
            <div style="font-size:12px;font-weight:700">${r.name}</div>
            <div style="font-size:11px;color:var(--ink-soft);margin-bottom:6px">${r.occupation}</div>
            ${badge(r.compatibility + "% match", "success")}
          </div>`).join("")}
      </div>

      <div style="margin-bottom:12px"><h3 style="font-size:14px;font-weight:700">Verified Landlords</h3></div>
      <div class="scroll-x">
        ${landlordsSeed.map((l) => `
          <div class="card" style="min-width:170px;padding:12px;display:flex;align-items:center;gap:10px">
            ${avatarInitials(l.name, 44)}
            <div>
              <div style="display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700">${l.name}${seal(12)}</div>
              <div style="font-size:10.5px;color:var(--ink-soft)">${l.properties} properties · ★${l.rating}</div>
            </div>
          </div>`).join("")}
      </div>
    </div>
    ${bottomNav()}
  </div>`;
}

function bottomNav() {
  const items = [["home", "Home", "home"], ["sparkles", "Match", "match"], ["message-circle", "Chat", "chatList"], ["heart", "Saved", "saved"], ["user", "Profile", "profile"]];
  return `
  <div class="bottom-nav">
    ${items.map(([icon, label, screen]) => {
      const active = state.renter.screen === screen || (screen === "chatList" && ["chat", "groupChat", "requests"].includes(state.renter.screen));
      const color = active ? "var(--violet)" : "var(--ink-soft)";
      return `
      <button class="nav-item" data-action="renter-goto" data-screen="${screen}">
        <i data-lucide="${icon}" style="width:18px;height:18px;color:${color}"></i>
        <span class="nav-label" style="color:${color}">${label}</span>
      </button>`;
    }).join("")}
  </div>`;
}

/* ============================== PROPERTY / ROOMMATE DETAIL ============================== */
function propertyDetailScreen() {
  const p = initialProperties.find((x) => x.id === state.renter.activePropertyId);
  if (!p) return "";
  const isSaved = state.renter.saved.includes(p.id);
  return `
  <div class="screen" style="padding-bottom:24px">
    <div style="position:relative;height:224px;overflow:hidden;background:linear-gradient(135deg,var(--violet),var(--plum))">
      <svg viewBox="0 0 400 200" style="position:absolute;inset:0;width:100%;height:100%;opacity:.2"><polygon points="0,200 60,110 120,200" fill="white"/><polygon points="90,200 160,80 230,200" fill="white"/><polygon points="200,200 280,120 360,200" fill="white"/></svg>
      <button class="icon-circle" style="position:absolute;top:20px;left:20px;background:rgba(255,255,255,.9)" data-action="renter-goto" data-screen="home"><i data-lucide="chevron-left" style="width:18px;height:18px"></i></button>
      <button class="icon-circle" style="position:absolute;top:20px;right:20px;background:rgba(255,255,255,.9)" data-action="renter-save" data-id="${p.id}"><i data-lucide="heart" style="width:16px;height:16px;color:${isSaved ? "var(--danger)" : "var(--ink)"};${isSaved ? "fill:var(--danger)" : ""}"></i></button>
    </div>
    <div class="card" style="margin:-24px 20px 0;padding:16px;position:relative;box-shadow:0 10px 24px -14px rgba(36,23,53,.3)">
      <div style="display:flex;gap:8px;margin-bottom:8px">
        ${p.verified ? badge(seal(11, 0) + "Verified Property", "gold") : ""}
        ${badge('<i data-lucide="shield-check" style="width:12px;height:12px"></i>Verified Landlord', "violet")}
      </div>
      <div style="font-size:18px;font-weight:700;font-family:var(--f-display)">${p.title}</div>
      <div style="font-size:12px;display:flex;align-items:center;gap:4px;color:var(--ink-soft);margin-top:2px"><i data-lucide="map-pin" style="width:12px;height:12px"></i>${p.location}</div>
      <div class="mono" style="font-size:20px;font-weight:700;color:var(--violet);margin-top:8px">${money(p.rent)}<span style="font-size:12px;font-weight:400;color:var(--ink-soft)"> /year</span></div>
    </div>
    <div style="padding:40px 20px 0">
      <div class="grid-3" style="grid-template-columns:repeat(4,1fr);margin-bottom:24px">
        ${[["Deposit", money(500000)], ["Agency Fee", money(250000)], ["Legal Fee", money(250000)], ["Svc Charge", money(100000)]].map(([l, v]) => `
          <div class="card" style="padding:10px;text-align:center">
            <div style="font-size:9.5px;color:var(--ink-soft)">${l}</div>
            <div class="mono" style="font-size:11px;font-weight:700">${v}</div>
          </div>`).join("")}
      </div>
      <div class="card" style="display:flex;justify-content:space-around;padding:12px;margin-bottom:24px">
        ${iconStat("bed", p.beds + " Beds")}${iconStat("bath", p.baths + " Baths")}${iconStat("home", "1 Kitchen")}${iconStat("car", p.parking ? "Parking" : "No Parking")}
      </div>
      <h4 style="font-size:13px;font-weight:700;margin-bottom:8px">About Property</h4>
      <p style="font-size:12px;line-height:1.6;color:var(--ink-soft);margin-bottom:24px">Spacious and well-finished ${p.beds}-bedroom ${p.tag.replace("-", " ")} located in a serene, well-secured environment with 24/7 power supply and easy access to major roads.</p>
      <h4 style="font-size:13px;font-weight:700;margin-bottom:8px">Nearby</h4>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:24px">${["Schools", "Hospitals", "Bus Stop", "Market"].map((n) => badge(n, "violet")).join("")}</div>
      <div class="grid-2">
        <button class="btn-ghost btn-block" data-action="renter-goto" data-screen="chat"><i data-lucide="message-circle" style="width:16px;height:16px"></i>Chat Landlord</button>
        <button class="btn-primary btn-block" data-action="renter-goto" data-screen="booking"><i data-lucide="calendar" style="width:16px;height:16px"></i>Schedule Inspection</button>
      </div>
      <button style="width:100%;display:flex;align-items:center;justify-content:center;gap:6px;margin-top:16px;font-size:12px;font-weight:700;color:var(--danger)"><i data-lucide="flag" style="width:12px;height:12px"></i>Report Listing</button>
    </div>
  </div>`;
}

function roommateDetailScreen() {
  const r = roommatesSeed.find((x) => x.id === state.renter.activeRoommateId);
  if (!r) return "";
  const rows = [["Occupation", r.occupation], ["Smoking", r.smoking], ["Pets", r.pets], ["Sleep Time", r.sleep], ["Budget", money(r.budget)], ["Preferred Area", r.area]];
  return `
  <div class="screen" style="padding-bottom:24px">
    ${screenHeader("Roommate Profile", "home")}
    <div style="padding:0 20px">
      <div style="display:flex;flex-direction:column;align-items:center;margin-bottom:20px">
        <div style="width:96px;height:96px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;color:white;background:linear-gradient(135deg,var(--violet),var(--gold));font-family:var(--f-display);margin-bottom:12px">${initials(r.name)}</div>
        <div style="font-size:18px;font-weight:700;font-family:var(--f-display)">${r.name}, ${r.age}</div>
        ${badge(r.compatibility + "% Compatibility", "success")}
      </div>
      ${whyYouMatchBlock(r.id)}
      <div class="grid-2" style="margin-bottom:24px">
        ${rows.map(([l, v]) => `<div class="card" style="padding:12px"><div style="font-size:10px;color:var(--ink-soft)">${l}</div><div style="font-size:12px;font-weight:700;margin-top:2px">${v}</div></div>`).join("")}
      </div>
      <div style="margin-bottom:24px">
        <div style="font-size:12px;font-weight:700;margin-bottom:8px">Mutual Interests</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${["Yoga", "Cooking", "Netflix", "Books"].map((t) => badge(t, "gold")).join("")}</div>
      </div>
      <div class="grid-2">
        <button class="btn-ghost btn-block" data-action="renter-goto" data-screen="chat"><i data-lucide="message-circle" style="width:16px;height:16px"></i>Chat</button>
        <button class="btn-primary btn-block"><i data-lucide="send" style="width:16px;height:16px"></i>Invite</button>
      </div>
    </div>
  </div>`;
}

/* ============================== CHAT: LIST, REQUESTS, 1:1, GROUP ============================== */
function chatListScreen() {
  ensureChatData();
  const R = state.renter;
  const view = R.chatView;
  return `
  <div class="screen" style="padding-bottom:96px">
    <div style="padding:24px 20px 12px"><h2 style="font-size:18px;font-weight:700">Messages</h2></div>
    <div style="padding:0 20px 12px;display:flex;gap:8px">
      <button data-action="chat-view-tab" data-view="chats" style="flex:1;padding:9px;border-radius:12px;font-size:12px;font-weight:700;background:${view === "chats" ? "var(--violet)" : "white"};color:${view === "chats" ? "white" : "var(--ink)"};border:1px solid ${view === "chats" ? "var(--violet)" : "var(--line)"}">Chats</button>
      <button data-action="chat-view-tab" data-view="requests" style="flex:1;padding:9px;border-radius:12px;font-size:12px;font-weight:700;position:relative;background:${view === "requests" ? "var(--violet)" : "white"};color:${view === "requests" ? "white" : "var(--ink)"};border:1px solid ${view === "requests" ? "var(--violet)" : "var(--line)"}">
        Message Requests ${R.messageRequests.length ? `<span style="background:${view === "requests" ? "white" : "var(--gold)"};color:${view === "requests" ? "var(--violet)" : "var(--plum)"};font-size:9px;font-weight:800;padding:1px 6px;border-radius:999px;margin-left:4px">${R.messageRequests.length}</span>` : ""}
      </button>
    </div>
    <div style="padding:0 20px">
      ${view === "chats" ? `
        <div style="font-size:11px;font-weight:800;color:var(--ink-soft);letter-spacing:.04em;margin:8px 0">DIRECT MESSAGES</div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:20px">
          ${chatContacts.map((c) => {
            const thread = R.threads[c.id] || [];
            const last = thread[thread.length - 1];
            const blocked = R.blockedThreads.has(c.id);
            return `
            <div class="card" style="padding:12px;display:flex;gap:12px;align-items:center;cursor:pointer" data-action="chat-open-thread" data-id="${c.id}">
              <div style="position:relative">${avatarInitials(c.name, 42)}${c.online ? '<span style="position:absolute;bottom:0;right:0;width:10px;height:10px;border-radius:999px;background:var(--success);border:2px solid white"></span>' : ""}</div>
              <div style="flex:1;min-width:0">
                <div style="display:flex;justify-content:space-between"><span style="font-size:12.5px;font-weight:700">${c.name}</span><span style="font-size:9.5px;color:var(--ink-soft)">${last ? last.time : ""}</span></div>
                <div style="font-size:10.5px;color:var(--ink-soft)">${c.role}</div>
                <div style="font-size:11px;color:${blocked ? "var(--danger)" : "var(--ink-soft)"};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px">${blocked ? "Blocked" : last ? (last.kind === "text" ? last.text : last.kind === "voice" ? "🎤 Voice note" : last.kind === "photo" ? "📷 Photo" : "🏠 Shared a listing") : "Say hello 👋"}</div>
              </div>
            </div>`;
          }).join("")}
        </div>
        <div style="font-size:11px;font-weight:800;color:var(--ink-soft);letter-spacing:.04em;margin:8px 0">GROUP CHATS</div>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${groupChatsSeed.map((g) => `
            <div class="card" style="padding:12px;display:flex;gap:12px;align-items:center;cursor:pointer" data-action="chat-open-group" data-id="${g.id}">
              <div class="icon-circle" style="width:42px;height:42px;background:var(--line-soft)"><i data-lucide="users-round" style="width:18px;height:18px;color:var(--violet)"></i></div>
              <div style="flex:1;min-width:0">
                <div style="font-size:12.5px;font-weight:700">${g.name}</div>
                <div style="font-size:10.5px;color:var(--ink-soft)">${g.members.length} members · ${g.tag}</div>
              </div>
            </div>`).join("")}
        </div>
      ` : `
        <div style="display:flex;flex-direction:column;gap:10px">
          ${R.messageRequests.length === 0 ? `<div style="text-align:center;padding:48px 0;font-size:12px;color:var(--ink-soft)">No pending message requests.</div>` : ""}
          ${R.messageRequests.map((m, i) => `
            <div class="card" style="padding:14px">
              <div style="display:flex;gap:10px;margin-bottom:10px">
                ${avatarInitials(m.name, 38)}
                <div style="flex:1"><div style="font-size:12.5px;font-weight:700">${m.name}</div><div style="font-size:11px;color:var(--ink-soft)">${m.preview}</div><div style="font-size:9.5px;color:var(--ink-soft);margin-top:2px">${m.time}</div></div>
              </div>
              <div style="display:flex;gap:8px">
                <button class="btn-ghost" style="flex:1;padding:8px;text-align:center;font-size:11.5px" data-action="chat-decline-request" data-i="${i}">Decline</button>
                <button class="btn-primary" style="flex:1;padding:8px;text-align:center;font-size:11.5px" data-action="chat-accept-request" data-i="${i}">Accept</button>
              </div>
            </div>`).join("")}
        </div>
      `}
    </div>
    ${bottomNav()}
  </div>`;
}

function safetyBanner() {
  if (state.renter.chatSafetyDismissed) return "";
  return `
  <div style="margin:10px 16px 0;padding:10px 12px;border-radius:12px;background:var(--gold-soft);display:flex;gap:8px;align-items:flex-start">
    <i data-lucide="shield-alert" style="width:14px;height:14px;color:#8A6425;flex-shrink:0;margin-top:1px"></i>
    <div style="flex:1;font-size:10.5px;color:#6B4E1D;line-height:1.4">Stay safe: never send money before verifying identity, and meet in public places for the first viewing.</div>
    <button data-action="chat-dismiss-safety" style="color:#8A6425"><i data-lucide="x" style="width:13px;height:13px"></i></button>
  </div>`;
}

function messageBubble(m, threadId, idx) {
  const liked = state.renter.chatLiked.has(`${threadId}-${idx}`);
  const senderLabel = m.from !== "me" && m.senderName ? `<div style="font-size:10px;font-weight:700;color:var(--violet);margin-bottom:2px">${m.senderName}</div>` : "";
  let body = "";
  if (m.kind === "voice") {
    body = `<div style="display:flex;align-items:center;gap:8px"><i data-lucide="play" style="width:14px;height:14px"></i><div style="display:flex;gap:2px;align-items:center">${Array.from({ length: 14 }).map((_, i) => `<div style="width:2px;height:${6 + (i % 5) * 3}px;background:currentColor;opacity:.6;border-radius:1px"></div>`).join("")}</div><span style="font-size:10px">${m.duration || "0:08"}</span></div>`;
  } else if (m.kind === "photo") {
    body = `<div style="width:150px;height:100px;border-radius:10px;background:linear-gradient(135deg,var(--violet),var(--gold));display:flex;align-items:center;justify-content:center"><i data-lucide="image" style="width:22px;height:22px;color:white;opacity:.8"></i></div>`;
  } else if (m.kind === "listing") {
    const p = initialProperties.find((x) => x.id === m.propertyId) || initialProperties[0];
    body = `<div style="width:180px"><div style="border-radius:10px;overflow:hidden;margin-bottom:6px">${propertyThumb(p.tag, p.verified)}</div><div style="font-size:11px;font-weight:700">${p.title}</div><div class="mono" style="font-size:10.5px;color:var(--violet);font-weight:700">${money(p.rent)}/yr</div></div>`;
  } else {
    body = m.text;
  }
  return `
  <div style="display:flex;flex-direction:column;${m.from === "me" ? "align-items:flex-end" : "align-items:flex-start"}">
    ${m.replyTo ? `<div style="font-size:9.5px;color:var(--ink-soft);border-left:2px solid var(--violet);padding-left:6px;margin-bottom:2px;max-width:70%">${m.replyTo}</div>` : ""}
    <div class="chat-bubble ${m.from === "me" ? "me" : "them"}" data-action="chat-reply" data-thread="${threadId}" data-i="${idx}" style="cursor:pointer">
      ${senderLabel}
      <div>${body}</div>
      <div style="display:flex;align-items:center;gap:4px;margin-top:4px;opacity:.75">
        <span style="font-size:9px">${m.time}</span>
        ${m.from === "me" ? `<i data-lucide="check-check" style="width:11px;height:11px"></i>` : ""}
      </div>
    </div>
    <button data-action="chat-like" data-thread="${threadId}" data-i="${idx}" style="display:flex;align-items:center;gap:3px;margin-top:2px;font-size:10px;color:${liked ? "var(--danger)" : "var(--ink-soft)"}">
      <i data-lucide="heart" style="width:11px;height:11px;${liked ? "fill:var(--danger)" : ""}"></i>${liked ? "Liked" : "Like"}
    </button>
  </div>`;
}

function chatScreen() {
  ensureChatData();
  const R = state.renter;
  const id = R.activeThreadId;
  const contact = chatContacts.find((c) => c.id === id) || chatContacts[0];
  const thread = R.threads[id] || [];
  const blocked = R.blockedThreads.has(id);
  return `
  <div class="screen" style="display:flex;flex-direction:column;padding-bottom:0">
    <div style="display:flex;align-items:center;gap:10px;padding:20px 16px 12px;background:var(--plum)">
      <button class="icon-circle" style="width:32px;height:32px;background:rgba(255,255,255,.1)" data-action="renter-goto" data-screen="chatList"><i data-lucide="chevron-left" style="width:16px;height:16px;color:white"></i></button>
      <div style="position:relative">
        <div style="width:36px;height:36px;border-radius:999px;background:var(--gold);color:var(--plum);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11px">${initials(contact.name)}</div>
        ${contact.online ? '<span style="position:absolute;bottom:0;right:0;width:9px;height:9px;border-radius:999px;background:var(--success);border:2px solid var(--plum)"></span>' : ""}
      </div>
      <div style="flex:1;min-width:0">
        <div style="color:white;font-size:13px;font-weight:700">${contact.name}</div>
        <div style="font-size:10px;color:${contact.online ? "#8FE3B8" : "rgba(255,255,255,.5)"}">${R.typingThreadId === id ? "typing…" : contact.online ? "● Online" : "Offline"}</div>
      </div>
      <button class="icon-circle" style="width:32px;height:32px;background:rgba(255,255,255,.1)" data-action="chat-call" data-kind="voice"><i data-lucide="phone" style="width:14px;height:14px;color:white"></i></button>
      <button class="icon-circle" style="width:32px;height:32px;background:rgba(255,255,255,.1)" data-action="chat-call" data-kind="video"><i data-lucide="video" style="width:14px;height:14px;color:white"></i></button>
      <button class="icon-circle" style="width:32px;height:32px;background:rgba(255,255,255,.1)" data-action="chat-block-toggle" data-id="${id}"><i data-lucide="${blocked ? "shield-off" : "shield-ban"}" style="width:14px;height:14px;color:white"></i></button>
    </div>
    ${safetyBanner()}
    <div id="chat-log" style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:14px">
      ${thread.map((m, i) => messageBubble(m, id, i)).join("")}
      ${R.typingThreadId === id ? `<div class="chat-bubble them" style="width:44px"><div style="display:flex;gap:3px"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div></div>` : ""}
    </div>
    ${blocked ? `
      <div style="padding:16px;text-align:center;background:white;border-top:1px solid var(--line)">
        <div style="font-size:11.5px;color:var(--danger);font-weight:700;margin-bottom:8px">You've blocked this conversation.</div>
        <button class="btn-ghost" data-action="chat-block-toggle" data-id="${id}">Unblock</button>
      </div>` : `
      <div style="background:white;border-top:1px solid var(--line)">
        ${R.chatReplyTo ? `<div style="padding:8px 12px 0;display:flex;justify-content:space-between;align-items:center"><div style="font-size:10.5px;color:var(--ink-soft);border-left:2px solid var(--violet);padding-left:6px">Replying to: "${R.chatReplyTo.slice(0, 40)}${R.chatReplyTo.length > 40 ? "…" : ""}"</div><button data-action="chat-clear-reply"><i data-lucide="x" style="width:12px;height:12px;color:var(--ink-soft)"></i></button></div>` : ""}
        <div style="padding:12px;display:flex;align-items:center;gap:8px">
          <button data-action="chat-share-listing"><i data-lucide="home" style="width:17px;height:17px;color:var(--ink-soft)"></i></button>
          <button data-action="chat-send-photo"><i data-lucide="camera" style="width:17px;height:17px;color:var(--ink-soft)"></i></button>
          <input id="chat-input" placeholder="Type a message…" style="flex:1;border:none;outline:none;font-size:12px;padding:8px 12px;border-radius:999px;background:var(--line-soft)"/>
          <button data-action="chat-send-voice"><i data-lucide="mic" style="width:17px;height:17px;color:var(--ink-soft)"></i></button>
          <button class="icon-circle" style="width:36px;height:36px;background:var(--violet)" data-action="renter-send-chat"><i data-lucide="send" style="width:14px;height:14px;color:white"></i></button>
        </div>
      </div>`}
  </div>`;
}

function groupChatScreen() {
  ensureChatData();
  const R = state.renter;
  const g = groupChatsSeed.find((x) => x.id === R.activeGroupId) || groupChatsSeed[0];
  const thread = R.groupThreads[g.id] || [];
  return `
  <div class="screen" style="display:flex;flex-direction:column;padding-bottom:0">
    <div style="display:flex;align-items:center;gap:10px;padding:20px 16px 12px;background:var(--plum)">
      <button class="icon-circle" style="width:32px;height:32px;background:rgba(255,255,255,.1)" data-action="renter-goto" data-screen="chatList"><i data-lucide="chevron-left" style="width:16px;height:16px;color:white"></i></button>
      <div class="icon-circle" style="width:36px;height:36px;background:rgba(255,255,255,.1)"><i data-lucide="users-round" style="width:16px;height:16px;color:var(--gold)"></i></div>
      <div style="flex:1;min-width:0"><div style="color:white;font-size:13px;font-weight:700">${g.name}</div><div style="font-size:10px;color:rgba(255,255,255,.55)">${g.members.join(", ")}</div></div>
    </div>
    ${safetyBanner()}
    <div id="chat-log" style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:14px">
      ${thread.map((m, i) => messageBubble({ ...m, senderName: m.from !== "me" ? m.from : null }, `g${g.id}`, i)).join("")}
    </div>
    <div style="background:white;border-top:1px solid var(--line);padding:12px;display:flex;align-items:center;gap:8px">
      <input id="chat-input" placeholder="Message the group…" style="flex:1;border:none;outline:none;font-size:12px;padding:8px 12px;border-radius:999px;background:var(--line-soft)"/>
      <button class="icon-circle" style="width:36px;height:36px;background:var(--violet)" data-action="renter-send-group-chat"><i data-lucide="send" style="width:14px;height:14px;color:white"></i></button>
    </div>
  </div>`;
}

/* ============================== BOOKING ============================== */
function bookingScreen() {
  if (!state.renter.booking) state.renter.booking = { date: "Sat, 18 Jul", time: "10:00 AM", done: false };
  const b = state.renter.booking;
  if (b.done) {
    return `
    <div class="screen" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:32px">
      ${seal(64, -4)}
      <h3 style="font-size:18px;font-weight:700;margin-top:16px">Inspection Booked</h3>
      <p style="font-size:12px;color:var(--ink-soft);margin:4px 0 24px">${b.date} at ${b.time} — the landlord has been notified.</p>
      <button class="btn-primary" data-action="renter-goto" data-screen="home">Back to Home</button>
    </div>`;
  }
  const dates = ["Sat, 18 Jul", "Sun, 19 Jul", "Mon, 20 Jul", "Tue, 21 Jul"];
  const times = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"];
  return `
  <div class="screen" style="display:flex;flex-direction:column">
    ${screenHeader("Schedule Inspection", "propertyDetail")}
    <div style="padding:0 20px;flex:1">
      <div style="font-size:12px;font-weight:700;margin-bottom:8px">Select Date</div>
      <div class="scroll-x" style="margin-bottom:20px">
        ${dates.map((d) => `<button data-action="renter-set-date" data-value="${d}" style="padding:8px 14px;border-radius:12px;font-size:12px;font-weight:700;white-space:nowrap;background:${b.date === d ? "var(--violet)" : "white"};color:${b.date === d ? "white" : "var(--ink)"};border:1px solid ${b.date === d ? "var(--violet)" : "var(--line)"}">${d}</button>`).join("")}
      </div>
      <div style="font-size:12px;font-weight:700;margin-bottom:8px">Select Time</div>
      <div class="grid-3" style="grid-template-columns:repeat(4,1fr);margin-bottom:20px">
        ${times.map((t) => `<button data-action="renter-set-time" data-value="${t}" style="padding:8px 0;border-radius:12px;font-size:10.5px;font-weight:700;background:${b.time === t ? "var(--violet)" : "white"};color:${b.time === t ? "white" : "var(--ink)"};border:1px solid ${b.time === t ? "var(--violet)" : "var(--line)"}">${t}</button>`).join("")}
      </div>
      <div style="font-size:12px;font-weight:700;margin-bottom:8px">Message to Landlord</div>
      <textarea placeholder="Optional note…" rows="3" style="width:100%;border-radius:12px;padding:12px;font-size:12px;border:1px solid var(--line);outline:none;margin-bottom:24px"></textarea>
    </div>
    <div style="padding:20px"><button class="btn-primary btn-block" data-action="renter-confirm-booking">Confirm Booking</button></div>
  </div>`;
}

/* ============================== SAVED ============================== */
function savedScreen() {
  const items = initialProperties.filter((p) => state.renter.saved.includes(p.id));
  return `
  <div class="screen" style="padding-bottom:96px">
    <div style="padding:24px 20px 12px"><h2 style="font-size:18px;font-weight:700">Saved</h2></div>
    <div style="padding:0 20px">
      ${items.length === 0 ? `<div style="text-align:center;padding:64px 0;font-size:12px;color:var(--ink-soft)">Nothing saved yet — tap the heart on any listing.</div>` : ""}
      <div style="display:flex;flex-direction:column;gap:12px">
        ${items.map((p) => `
          <div class="card" style="display:flex;gap:12px;padding:12px;cursor:pointer" data-action="renter-open-property" data-id="${p.id}">
            <div style="width:80px">${propertyThumb(p.tag, false)}</div>
            <div style="flex:1">
              <div style="font-size:12px;font-weight:700">${p.title}</div>
              <div style="font-size:10px;color:var(--ink-soft)">${p.location}</div>
              <div class="mono" style="font-size:12px;font-weight:700;color:var(--violet);margin-top:4px">${money(p.rent)}</div>
            </div>
          </div>`).join("")}
      </div>
    </div>
    ${bottomNav()}
  </div>`;
}

/* ============================== PROFILE HUB ============================== */
function profileScreen() {
  const items = [
    ["user", "Edit Profile", null], ["file-text", "Documents", null],
    ["briefcase", "Professional Mode", "professional"], ["wrench", "Roomie Services", "services"],
    ["sparkles", "Go Premium", "premium"], ["gift", "Refer & Earn", "referral"], ["bell", "Notifications", "notifications"],
    ["settings", "Settings", null], ["lock", "Privacy", null], ["circle-help", "Help", null],
  ];
  return `
  <div class="screen" style="padding-bottom:96px">
    <div style="padding:24px 20px 16px;background:var(--plum);display:flex;align-items:center;gap:14px">
      <div style="width:56px;height:56px;border-radius:999px;background:var(--gold);color:var(--plum);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px">AC</div>
      <div>
        <div style="color:white;font-size:15px;font-weight:700;display:flex;align-items:center;gap:6px">Ada Chukwu ${seal(13)}</div>
        <div style="font-size:11px;color:rgba(255,255,255,.6)">${state.renter.premium ? badge("Premium Member", "gold") : "Free plan"}</div>
      </div>
    </div>
    <div style="padding:16px 20px">
      <div style="display:flex;flex-direction:column;gap:6px">
        ${items.map(([icon, label, screen]) => `
          <button ${screen ? `data-action="renter-goto" data-screen="${screen}"` : ""} style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;text-align:left;${screen ? "" : "opacity:.55"}">
            <div class="icon-circle" style="width:34px;height:34px;background:var(--line-soft)"><i data-lucide="${icon}" style="width:16px;height:16px;color:var(--violet)"></i></div>
            <span style="flex:1;font-size:12.5px;font-weight:700">${label}</span>
            <i data-lucide="chevron-right" style="width:15px;height:15px;color:var(--ink-soft)"></i>
          </button>`).join("")}
        <button data-action="renter-goto" data-screen="splash" style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;text-align:left;margin-top:8px">
          <div class="icon-circle" style="width:34px;height:34px;background:#F7DEDE"><i data-lucide="log-out" style="width:16px;height:16px;color:var(--danger)"></i></div>
          <span style="flex:1;font-size:12.5px;font-weight:700;color:var(--danger)">Logout</span>
        </button>
      </div>
    </div>
    ${bottomNav()}
  </div>`;
}

/* ============================== RENDER + ACTIONS ============================== */
export function renderRenter() {
  const screens = {
    splash: splashScreen, welcome: welcomeScreen, accountType: accountTypeScreen, home: homeScreen,
    propertyDetail: propertyDetailScreen, roommateDetail: roommateDetailScreen,
    chatList: chatListScreen, chat: chatScreen, groupChat: groupChatScreen,
    booking: bookingScreen, saved: savedScreen, profile: profileScreen,
    match: smartMatchScreen, services: servicesScreen, serviceDetail: serviceDetailScreen,
    premium: premiumScreen, professional: professionalScreen, notifications: notificationsScreen, referral: referralScreen,
  };
  const fn = screens[state.renter.screen] || homeScreen;
  return fn();
}

function simulateReply(threadId) {
  state.renter.typingThreadId = threadId;
  rerender();
  setTimeout(() => {
    if (state.renter.typingThreadId !== threadId) return;
    state.renter.typingThreadId = null;
    state.renter.threads[threadId].push({ from: "them", kind: "text", text: "Got it, thanks for letting me know!", time: "Now" });
    rerender();
    const log = document.getElementById("chat-log");
    if (log) log.scrollTop = log.scrollHeight;
  }, 1400);
}

export function handleRenterAction(action, dataset) {
  const R = state.renter;
  if (action === "renter-goto") goto(dataset.screen);
  else if (action === "renter-save") toggleSave(Number(dataset.id));
  else if (action === "renter-open-property") { R.activePropertyId = Number(dataset.id); goto("propertyDetail"); }
  else if (action === "renter-open-roommate") { R.activeRoommateId = Number(dataset.id); goto("roommateDetail"); }
  else if (action === "renter-set-date") { R.booking.date = dataset.value; rerender(); }
  else if (action === "renter-set-time") { R.booking.time = dataset.value; rerender(); }
  else if (action === "renter-confirm-booking") { R.booking.done = true; rerender(); }

  else if (action === "chat-view-tab") { R.chatView = dataset.view; rerender(); }
  else if (action === "chat-open-thread") { ensureChatData(); R.activeThreadId = Number(dataset.id); R.chatReplyTo = null; goto("chat"); }
  else if (action === "chat-open-group") { ensureChatData(); R.activeGroupId = Number(dataset.id); goto("groupChat"); }
  else if (action === "chat-accept-request") {
    ensureChatData();
    const req = R.messageRequests[Number(dataset.i)];
    R.messageRequests = R.messageRequests.filter((_, i) => i !== Number(dataset.i));
    const newId = 900 + Math.round(Math.random() * 90);
    chatContacts.push({ id: newId, name: req.name, role: "New connection", online: false });
    R.threads[newId] = [{ from: "them", kind: "text", text: req.preview, time: req.time }];
    R.chatView = "chats";
    rerender();
  }
  else if (action === "chat-decline-request") { ensureChatData(); R.messageRequests = R.messageRequests.filter((_, i) => i !== Number(dataset.i)); rerender(); }
  else if (action === "chat-dismiss-safety") { R.chatSafetyDismissed = true; rerender(); }
  else if (action === "chat-block-toggle") {
    const id = Number(dataset.id);
    if (R.blockedThreads.has(id)) R.blockedThreads.delete(id); else R.blockedThreads.add(id);
    rerender();
  }
  else if (action === "chat-like") {
    const key = `${dataset.thread}-${dataset.i}`;
    if (R.chatLiked.has(key)) R.chatLiked.delete(key); else R.chatLiked.add(key);
    rerender();
  }
  else if (action === "chat-reply") {
    const thread = String(dataset.thread).startsWith("g") ? R.groupThreads[Number(String(dataset.thread).slice(1))] : R.threads[dataset.thread];
    const m = thread[Number(dataset.i)];
    R.chatReplyTo = m.kind === "text" ? m.text : "Attachment";
    rerender();
  }
  else if (action === "chat-clear-reply") { R.chatReplyTo = null; rerender(); }
  else if (action === "chat-call") {
    const contact = chatContacts.find((c) => c.id === R.activeThreadId);
    alert(`Starting a ${dataset.kind} call with ${contact ? contact.name : "contact"}… (simulated)`);
  }
  else if (action === "chat-share-listing") {
    ensureChatData();
    const id = R.activeThreadId;
    R.threads[id].push({ from: "me", kind: "listing", propertyId: R.activePropertyId, time: "Now" });
    rerender();
    simulateReply(id);
  }
  else if (action === "chat-send-photo") {
    ensureChatData();
    const id = R.activeThreadId;
    R.threads[id].push({ from: "me", kind: "photo", time: "Now" });
    rerender();
    simulateReply(id);
  }
  else if (action === "chat-send-voice") {
    ensureChatData();
    const id = R.activeThreadId;
    R.threads[id].push({ from: "me", kind: "voice", duration: "0:0" + (3 + Math.floor(Math.random() * 6)), time: "Now" });
    rerender();
    simulateReply(id);
  }
  else if (action === "renter-send-chat") {
    ensureChatData();
    const input = document.getElementById("chat-input");
    const id = R.activeThreadId;
    if (input && input.value.trim()) {
      const msg = { from: "me", kind: "text", text: input.value.trim(), time: "Now" };
      if (R.chatReplyTo) { msg.replyTo = R.chatReplyTo; R.chatReplyTo = null; }
      R.threads[id].push(msg);
      rerender();
      const log = document.getElementById("chat-log");
      if (log) log.scrollTop = log.scrollHeight;
      simulateReply(id);
    }
  }
  else if (action === "renter-send-group-chat") {
    ensureChatData();
    const input = document.getElementById("chat-input");
    const id = R.activeGroupId;
    if (input && input.value.trim()) {
      R.groupThreads[id].push({ from: "me", kind: "text", text: input.value.trim(), time: "Now" });
      rerender();
      const log = document.getElementById("chat-log");
      if (log) log.scrollTop = log.scrollHeight;
    }
  }

  else if (action.startsWith("svc-")) handleServicesAction(action, dataset);
  else if (action.startsWith("premium-")) handlePremiumAction(action);
  else if (action.startsWith("prof-")) handleProfessionalAction(action);
  else if (action.startsWith("notif-")) handleNotificationsAction(action, dataset);
  else if (action.startsWith("ref-")) handleReferralAction(action, dataset);
}
