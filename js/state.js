// js/state.js — single source of truth for the whole app, plus a tiny render loop
import { initialProperties, tenantRequestsSeed, verificationQueueSeed, professionalDefaults } from "./data.js";

export const state = {
  mode: "renter", // renter | landlord | admin

  renter: {
    screen: "splash",
    saved: [1, 4],
    activePropertyId: 1,
    activeRoommateId: 1,
    chatView: "chats", // chats | requests
    activeThreadId: 1,
    threads: null, // lazily filled from data.chatThreadsSeed
    activeGroupId: null,
    groupThreads: null, // lazily filled from data.groupThreadsSeed
    messageRequests: null, // lazily filled from data.messageRequestsSeed
    chatLiked: new Set(), // keys like "1-2" (threadId-msgIndex)
    chatReplyTo: null,
    blockedThreads: new Set(),
    chatSafetyDismissed: false,
    typingThreadId: null,
    premium: false,
    notifications: null, // lazily filled from data.notificationsSeed
    professional: { ...professionalDefaults },
    servicesTab: "All",
    activeServiceId: null,
    bookingDone: false,
  },

  landlord: {
    tab: "dashboard",
    properties: initialProperties.slice(0, 4),
    published: [],
    requests: [...tenantRequestsSeed],
    menuOpen: false,
  },

  admin: {
    tab: "overview",
    queue: [...verificationQueueSeed],
    selectedId: verificationQueueSeed[0].id,
    menuOpen: false,
  },
};

let renderFn = null;
export function registerRenderer(fn) { renderFn = fn; }
export function rerender() { if (renderFn) renderFn(); if (window.lucide) window.lucide.createIcons(); }
