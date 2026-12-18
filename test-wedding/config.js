// ============================================================
//  COUPLE SETTINGS — this is the only file you edit per couple
// ============================================================
window.RSVP_CONFIG = {
  // Names shown in the chat header and messages
  couple: "Miguel & Andrea",
  monogram: "M&A",

  // Photo shown in the chat header (put the file next to index.html).
  // Leave "" to show the monogram instead.
  photo: "",

  // Wedding details used in the messages
  dateText: "Monday, June 14, 2027",
  shortDate: "14.06.27",
  place: "Tagaytay City",
  rsvpBy: "April 30, 2027",

  // Google Calendar button (YYYYMMDD start / day after)
  calendar: {
    title: "Miguel & Andrea's Wedding",
    start: "20270614",
    end: "20270615",
    location: "Tagaytay City"
  },

  // Song choices shown as quick replies
  songChoices: ["90s throwbacks", "OPM classics", "K-pop", "Surprise me"],

  // Colours
  theme: {
    accent: "#3F6FE8",   // your bubbles and buttons
    monogram: "#C76B6B"
  },

  // Paste the Apps Script web app URL here (ends in /exec).
  // Leave "" to run in DEMO MODE with the sample guests below.
  apiUrl: "",

  // Only used in demo mode
  demoGuests: [
    { id: "G001", name: "Juan Dela Cruz", party: "Dela Cruz Family", seats: 3 },
    { id: "G002", name: "Andrea Reyes", party: "Andrea Reyes", seats: 2 },
    { id: "G003", name: "Paolo Santos", party: "Paolo Santos", seats: 1 }
  ]
};
