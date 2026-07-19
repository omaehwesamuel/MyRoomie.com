// js/notifications.js — notification center
import { state, rerender } from "./state.js";
import { notificationsSeed } from "./data.js";

export function notificationsScreen() {
  if (!state.renter.notifications) state.renter.notifications = notificationsSeed.map((n) => ({ ...n }));
  const list = state.renter.notifications;
  const unreadCount = list.filter((n) => n.unread).length;
  return `
  <div class="screen" style="padding-bottom:96px">
    <div class="screen-header"><button class="icon-circle" data-action="renter-goto" data-screen="profile"><i data-lucide="chevron-left" style="width:18px;height:18px"></i></button><h2 style="font-size:15px;font-weight:700">Notifications</h2>
      ${unreadCount ? `<button style="font-size:11px;font-weight:700;color:var(--violet)" data-action="notif-read-all">Mark all read</button>` : `<div style="width:36px"></div>`}
    </div>
    <div style="padding:0 20px;display:flex;flex-direction:column;gap:10px">
      ${list.map((n, i) => `
        <div class="card" style="padding:14px;display:flex;gap:12px;align-items:flex-start;${n.unread ? "border-color:var(--violet)" : ""}" data-action="notif-read" data-i="${i}">
          <div class="icon-circle" style="width:36px;height:36px;background:${n.unread ? "var(--gold-soft)" : "var(--line-soft)"};flex-shrink:0"><i data-lucide="${n.icon}" style="width:16px;height:16px;color:${n.unread ? "#8A6425" : "var(--ink-soft)"}"></i></div>
          <div style="flex:1">
            <div style="display:flex;justify-content:space-between;gap:8px"><span style="font-size:12px;font-weight:700">${n.title}</span>${n.unread ? '<span style="width:7px;height:7px;border-radius:999px;background:var(--violet);flex-shrink:0;margin-top:4px"></span>' : ""}</div>
            <div style="font-size:11px;color:var(--ink-soft);margin-top:2px">${n.body}</div>
            <div style="font-size:9.5px;color:var(--ink-soft);margin-top:4px">${n.time}</div>
          </div>
        </div>`).join("")}
    </div>
  </div>`;
}

export function handleNotificationsAction(action, dataset) {
  const list = state.renter.notifications;
  if (action === "notif-read") { list[Number(dataset.i)].unread = false; rerender(); }
  else if (action === "notif-read-all") { list.forEach((n) => (n.unread = false)); rerender(); }
}
