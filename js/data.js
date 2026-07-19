// js/data.js — mock data + formatters, shared across the app
export const money = (n) => "₦" + Number(n || 0).toLocaleString();

export const initialProperties = [
  { id: 1, title: "Luxury 3 Bedroom Duplex", location: "Lekki Phase 1, Lagos", rent: 2500000, beds: 3, baths: 3, kitchen: 1, parking: true, verified: true, status: "Available", views: 350, requests: 8, tag: "duplex" },
  { id: 2, title: "3 Bedroom Flat", location: "Yaba, Lagos", rent: 1800000, beds: 3, baths: 3, kitchen: 1, parking: false, verified: true, status: "Available", views: 250, requests: 5, tag: "flat" },
  { id: 3, title: "2 Bedroom Apartment", location: "Ikeja, Lagos", rent: 1200000, beds: 2, baths: 2, kitchen: 1, parking: true, verified: false, status: "Pending Verification", views: 120, requests: 2, tag: "apartment" },
  { id: 4, title: "5 Bedroom Duplex", location: "Victoria Island, Lagos", rent: 7500000, beds: 5, baths: 6, kitchen: 1, parking: true, verified: true, status: "Available", views: 540, requests: 13, tag: "duplex" },
  { id: 5, title: "Self Contain Studio", location: "Surulere, Lagos", rent: 650000, beds: 1, baths: 1, kitchen: 1, parking: false, verified: true, status: "Available", views: 190, requests: 4, tag: "self-contain" },
];

export const roommatesSeed = [
  { id: 1, name: "Amara Chukwu", age: 24, occupation: "UX Designer", budget: 350000, compatibility: 92, smoking: "No", pets: "Okay with pets", sleep: "Night owl", area: "Lekki / Ajah" },
  { id: 2, name: "Femi Adisa", age: 27, occupation: "Software Engineer", budget: 400000, compatibility: 87, smoking: "No", pets: "No pets", sleep: "Early riser", area: "Yaba / Ikeja" },
  { id: 3, name: "Zainab Bello", age: 23, occupation: "Grad Student", budget: 220000, compatibility: 81, smoking: "No", pets: "No pets", sleep: "Flexible", area: "Surulere" },
];

export const landlordsSeed = [
  { id: 1, name: "John Adeyemi", properties: 24, rating: 4.8, verified: true },
  { id: 2, name: "Grace Okonkwo", properties: 11, rating: 4.6, verified: true },
  { id: 3, name: "Tunde Bakare", properties: 6, rating: 4.3, verified: true },
];

export const tenantRequestsSeed = [
  { id: 1, name: "David Okafor", occupation: "Marketing Analyst", budget: 2500000, verified: true, property: "Luxury 3 Bedroom Duplex", status: "pending" },
  { id: 2, name: "Chiamaka Eze", occupation: "Product Manager", budget: 2200000, verified: true, property: "Luxury 3 Bedroom Duplex", status: "pending" },
  { id: 3, name: "Ibrahim Musa", occupation: "Pharmacist", budget: 1800000, verified: false, property: "3 Bedroom Flat", status: "pending" },
];

export const verificationQueueSeed = [
  { id: 1, title: "4 Bedroom Duplex", location: "Lekki Phase 1, Lagos", landlord: "John Adeyemi", landlordId: "LND-5587", submitted: "15 May 2026", rent: 3500000, beds: 4, baths: 5,
    docs: ["Certificate of Occupancy (C of O)", "Deed of Assignment", "Survey Plan", "Government ID", "Utility Bill", "Selfie Verification"], status: "pending" },
  { id: 2, title: "2 Bedroom Self Contain", location: "Ajah, Lagos", landlord: "Grace Okonkwo", landlordId: "LND-3312", submitted: "12 May 2026", rent: 950000, beds: 2, baths: 2,
    docs: ["Certificate of Occupancy (C of O)", "Government ID", "Utility Bill", "Selfie Verification"], status: "pending" },
  { id: 3, title: "Mini Flat", location: "Surulere, Lagos", landlord: "Tunde Bakare", landlordId: "LND-9021", submitted: "10 May 2026", rent: 700000, beds: 1, baths: 1,
    docs: ["Government ID", "Proof of Ownership", "Selfie Verification"], status: "pending" },
];

export const chatSeed = [
  { from: "me", kind: "text", text: "Hello, I'm interested in this property. Is it still available?", time: "10:31 AM" },
  { from: "them", kind: "text", text: "Yes, it's still available. When would you like to inspect?", time: "10:33 AM" },
  { from: "me", kind: "text", text: "I would like to inspect on Saturday morning.", time: "10:34 AM" },
  { from: "them", kind: "text", text: "That works. Please pick a time that suits you.", time: "10:35 AM" },
];

export const initials = (name) => name.split(" ").map((n) => n[0]).join("");

/* ============================== SMART MATCHING ============================== */
// Per-roommate compatibility breakdown, reasons, and deal-breaker flags
export const matchDetails = {
  1: { budget: 94, area: 90, lifestyle: 95, schedule: 88,
    reasons: ["Budgets are within ₦20,000 of each other", "Both prefer a non-smoking, quiet home", "Overlapping preferred areas: Lekki & Ajah", "Similar weekend social habits"],
    dealbreakers: [] },
  2: { budget: 81, area: 76, lifestyle: 90, schedule: 85,
    reasons: ["Both early risers with structured routines", "No pets, no smoking — matched", "Shared interest in tech & fitness"],
    dealbreakers: ["Budget gap of ₦50,000/month"] },
  3: { budget: 70, area: 65, lifestyle: 78, schedule: 72,
    reasons: ["Both are full-time students", "Flexible schedules overlap well"],
    dealbreakers: ["Preferred areas don't overlap (Surulere vs Lekki)"] },
};
export const bestMatchOfWeekId = 1;
export const roomieCircles = [
  { id: 1, name: "Lekki Creatives Circle", members: 4, avgCompat: 89, tag: "Design & Media professionals" },
  { id: 2, name: "Yaba Tech Hub", members: 6, avgCompat: 84, tag: "Engineers & product folks" },
  { id: 3, name: "Campus Circle — UNILAG", members: 9, avgCompat: 80, tag: "Students, budget-conscious" },
];

/* ============================== CHAT / MESSAGE REQUESTS ============================== */
export const messageRequestsSeed = [
  { id: 1, name: "Tobi Adewale", preview: "Hey! Saw your profile, is the Lekki room still open to co-rent?", time: "1h ago" },
  { id: 2, name: "Ngozi Umeh", preview: "Hi, would love to connect — similar budget & area.", time: "3h ago" },
];

/* ============================== ROOMIE SERVICES ============================== */
export const servicesSeed = [
  { id: 1, category: "Movers", icon: "truck", name: "Swift Movers Lagos", desc: "Full-service home & office moving, same-day slots available.", price: "From ₦35,000", rating: 4.7 },
  { id: 2, category: "Cleaners", icon: "sparkles", name: "CleanPro Home Services", desc: "Deep cleaning, move-in/move-out cleaning, recurring plans.", price: "From ₦12,000", rating: 4.8 },
  { id: 3, category: "Internet", icon: "wifi", name: "FastNet Installers", desc: "Fibre & 5G router installation within 24 hours.", price: "From ₦8,000", rating: 4.5 },
  { id: 4, category: "Furniture", icon: "armchair", name: "Furniture Marketplace", desc: "New & fairly-used furniture from verified sellers near you.", price: "Various sellers", rating: 4.6 },
  { id: 5, category: "Appliances", icon: "plug", name: "Appliance Marketplace", desc: "Fridges, ACs, washing machines — inspected before listing.", price: "Various sellers", rating: 4.4 },
  { id: 6, category: "Laundry", icon: "shirt", name: "QuickWash Laundry", desc: "Pickup & delivery laundry and dry cleaning.", price: "From ₦3,000/load", rating: 4.6 },
  { id: 7, category: "Repairs", icon: "wrench", name: "FixIt Home Repairs", desc: "Plumbing, electrical, and general handyman services.", price: "From ₦5,000", rating: 4.5 },
];

/* ============================== PREMIUM ============================== */
export const premiumFeatures = [
  ["infinity", "Unlimited Matches", "Swipe and match without daily limits"],
  ["eye", "See Who Liked You", "View everyone who's already interested"],
  ["sliders-horizontal", "Advanced Search Filters", "Filter by lifestyle, schedule, and more"],
  ["zap", "Priority Messages", "Your messages are highlighted to landlords & roommates"],
  ["rocket", "Profile Boost", "Get shown to more people for 24 hours"],
  ["star", "Featured Room Listing", "Your listing appears at the top of search"],
  ["bell-ring", "Instant Room Alerts", "Be first to know about new matching rooms"],
  ["badge-check", "Premium Badge", "Stand out with a verified premium badge"],
  ["undo-2", "Undo Profile Skip", "Change your mind on a skipped profile"],
  ["map-pinned", "Travel Location Search", "Search rooms in a city before you arrive"],
  ["sparkles", "AI Roommate Recommendations", "Personalized daily matches powered by AI"],
];
export const renterPlans = [
  { name: "Free", price: "₦0", period: "/mo", perks: ["5 matches per day", "Basic roommate search", "Standard messaging"] },
  { name: "Premium", price: "₦4,500", period: "/mo", perks: ["Unlimited matches", "See who liked you", "Advanced filters", "Profile boost weekly", "Premium badge"], highlight: true },
];

/* ============================== NOTIFICATIONS ============================== */
export const notificationsSeed = [
  { type: "match", icon: "heart", title: "New Match!", body: "You and Amara Chukwu are a 92% match.", time: "2h ago", unread: true },
  { type: "request", icon: "user-plus", title: "New Match Request", body: "Femi Adisa wants to connect with you.", time: "4h ago", unread: true },
  { type: "message", icon: "message-circle", title: "New Message", body: "John Adeyemi sent you a message.", time: "5h ago", unread: false },
  { type: "room", icon: "home", title: "New Matching Room", body: "A 2-bedroom flat in Yaba matches your search.", time: "1d ago", unread: false },
  { type: "price", icon: "trending-down", title: "Price Change", body: "Rent dropped ₦150,000 on a saved listing.", time: "1d ago", unread: false },
  { type: "viewing", icon: "calendar-clock", title: "Viewing Reminder", body: "Inspection at Lekki Duplex tomorrow, 10:00 AM.", time: "2d ago", unread: false },
];

/* ============================== CHAT THREADS / CONTACTS / GROUPS ============================== */
export const chatContacts = [
  { id: 1, name: "John Adeyemi", role: "Landlord", online: true },
  { id: 2, name: "Amara Chukwu", role: "Roommate match · 92%", online: false },
  { id: 3, name: "Femi Adisa", role: "Roommate match · 87%", online: true },
];
export const chatThreadsSeed = {
  1: [...chatSeed],
  2: [
    { from: "them", kind: "text", text: "Hi Ada! Loved your profile — we both prefer non-smoking, quiet homes.", time: "9:10 AM" },
    { from: "me", kind: "text", text: "Hey Amara! Yes, and our budgets line up really well too.", time: "9:14 AM" },
  ],
  3: [
    { from: "them", kind: "text", text: "Hey, are you still looking around Yaba/Ikeja?", time: "Yesterday" },
  ],
};
export const groupChatsSeed = [
  { id: 101, name: "Lekki Creatives Circle", members: ["Amara", "Tobi", "Ngozi", "You"], tag: "Design & Media professionals" },
  { id: 102, name: "Yaba Tech Hub", members: ["Femi", "Kelechi", "Bisola", "You", "+2"], tag: "Engineers & product folks" },
];
export const groupThreadsSeed = {
  101: [
    { from: "Amara", kind: "text", text: "Anyone found a good 2-bedroom in Lekki Phase 1 yet?", time: "8:02 AM" },
    { from: "Tobi", kind: "text", text: "There's one on MyRoomie right now, verified landlord too.", time: "8:05 AM" },
  ],
  102: [
    { from: "Femi", kind: "text", text: "Welcome to the circle! Drop your budget & preferred area 👇", time: "Mon" },
  ],
};

export const referralData = { code: "ADA-7F3K", link: "https://myroomie.app/r/ADA-7F3K", invited: 6, joined: 4, perInvite: 5000 };
export const landlordReferralData = { code: "LND-J0HN", link: "https://myroomie.app/r/LND-J0HN", invited: 9, joined: 6, perInvite: 15000 };

/* ============================== PROFESSIONAL MODE ============================== */
export const professionalDefaults = { enabled: false, workplaceArea: "Victoria Island", commute: "Under 30 mins", wfh: "Hybrid (3 days office)", schedule: "9–5, Weekdays", quietHome: true };
export const professionalsSeed = [
  { id: 4, name: "Kelechi Nwosu", age: 29, occupation: "Investment Banker", company: "Access Bank", workplaceArea: "Victoria Island", commute: "15 mins", wfh: "Office-based", schedule: "8–6, Weekdays", quietHome: true, budget: 550000, compatibility: 88 },
  { id: 5, name: "Bisola Fashola", age: 26, occupation: "Corporate Lawyer", company: "Templars", workplaceArea: "Ikoyi", commute: "20 mins", wfh: "Hybrid", schedule: "9–7, Weekdays", quietHome: true, budget: 600000, compatibility: 83 },
];

/* ============================== ADMIN ANALYTICS ============================== */
export const userGrowth = [["Feb", 8200], ["Mar", 9600], ["Apr", 11400], ["May", 13950], ["Jun", 16100], ["Jul", 18420]];
export const popularLocations = [["Lekki", 420], ["Yaba", 350], ["Ikeja", 300], ["Ajah", 260], ["Surulere", 190], ["V/Island", 175]];
