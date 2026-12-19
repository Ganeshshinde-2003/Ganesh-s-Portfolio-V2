// Content for the W'supMate case study (app/case-studies/wsupmate).
// Facts were read from the project repos and docs (Expo app, Firebase backend,
// X bot, website, dashboard). Usage is stated as "200+ users" only, with no
// per-store split and no retention or match numbers, because none are public.

export const wsup = {
  name: "W'supMate",
  tagline:
    "Post one line about what you want to do. Get matched with people nearby who want the same thing.",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=com.lookafter.wsup.prod",
  appStoreUrl: "https://apps.apple.com/us/app/wsupmate/id6825712555",
  websiteUrl: "https://www.heywsup.life",
  screenshots: [
    { src: "/wsup-shot-1.jpg", alt: "W'supMate home screen asking what you feel like doing, with a plan typed in one line" },
    { src: "/wsup-shot-2.jpg", alt: "Peek screen showing a person who wants the same plan, with a tick to say you are in" },
    { src: "/wsup-shot-3.jpg", alt: "Plan screen where two people who both said yes sort out the time and place in chat" },
    { src: "/wsup-shot-4.jpg", alt: "Mates screen listing plans and what friends are up to" },
    { src: "/wsup-shot-5.jpg", alt: "Communities screen with groups such as AI Builders, Study Circle and Run Club" },
    { src: "/wsup-shot-6.jpg", alt: "Map screen with cafés and events to pick a place and get matched" },
  ] as { src: string; alt: string }[],
  role: "I built the mobile app, the backend, the X bot, the website and an event-finding agent. Product direction and the matcher design came from the founding team.",
  stack: [
    "Expo + React Native",
    "TypeScript",
    "Firebase Cloud Functions + Firestore",
    "Cloud Tasks",
    "Vertex AI",
    "Next.js website and dashboard",
    "Vitest",
  ],
  stats: [
    { value: "200+", label: "users", note: "on Google Play and the App Store" },
    { value: "2", label: "app stores", note: "iOS and Android" },
    { value: "5", label: "codebases", note: "app, backend, X bot, website, dashboard" },
    { value: "190+", label: "test files", note: "in the backend and the X bot" },
  ],
  problem:
    "Making plans with people you have not met yet is awkward. Feeds and swiping turn it into browsing, and group chats need friends you already have. W'supMate has no feed, no swiping and no public posting. You write one plan, and the app finds someone nearby who wants the same thing in the same window. It launched first for students and early-career people in one Indian city, 18 and over only.",
  flow: [
    {
      step: "Post a plan",
      text: "You type one line the way you would say it, like \"padel after work, anyone?\". There is nothing to fill in beyond that.",
    },
    {
      step: "Peek",
      text: "The app shows people who match your plan and your vibe, with their age, distance and what they wrote. You tap the tick if you are in.",
    },
    {
      step: "Both say yes",
      text: "When two people both say yes, a chat opens and you sort out the time and place together.",
    },
    {
      step: "Meet in person",
      text: "Pick a café or an event on the map, choose a time, and get matched with someone going too. Then you go.",
    },
    {
      step: "Keep them",
      text: "Mates shows your plans and your friends' plans, and Communities lets you join groups for what you love, from AI builders to run clubs.",
    },
  ],
  apps: [
    {
      title: "Mobile app",
      text: "Expo SDK 57 and React Native for iOS and Android, styled with NativeWind. Google and Apple sign-in, push notifications, location, camera and QR invites, with EAS builds and TestFlight scripts.",
    },
    {
      title: "Backend",
      text: "Firebase Cloud Functions in TypeScript with Firestore and Cloud Tasks. Plans, matching, chat, reports and update control, with 95 test files that run against fakes.",
    },
    {
      title: "X bot",
      text: "A production bot on X: DM onboarding, encrypted X Chat support, and posts and replies drafted by a model that go live only after a person approves them. 96 test files and about 450 unit tests.",
    },
    {
      title: "Website and dashboard",
      text: "Next.js 16 for the public site (waitlist, legal pages, invite links) and for a team dashboard that controls app updates and support tickets.",
    },
    {
      title: "Listing agent",
      text: "A Python and Streamlit tool that finds events and the people behind them, drafts outreach for a person to send, and syncs companies and deals to HubSpot. It never sends anything on its own.",
    },
  ],
  decisions: [
    {
      title: "Code decides, the model rewords",
      text: "Onboarding over X DM is a fixed state machine in code: a verified email code, then name, city, area and travel radius. The model only rewords the replies, and a reword that drops a code, email, number, place or name is swapped for fixed text.",
    },
    {
      title: "A model memory keeps the bill flat",
      text: "Each scripted line is reworded by the model 3 times, saved, and then reused at random. In a test with fakes, 1,000 people saying hi cost 3 model calls. Text with an email or a digit is never saved.",
    },
    {
      title: "Backpressure lives in one place",
      text: "The worker handles 4 messages at once and 3 a second on purpose, with 2 tries at most per message and one shared breaker for the model. After hitting Vertex AI quota limits during live testing, I moved the bot to its own Google project and wrote the rule that a 429 means stop, never push through.",
    },
    {
      title: "Encrypted X Chat support",
      text: "X's encrypted DMs cannot be read by the older API, so I built support on X's official WASM chat SDK inside a Node function. It uses OAuth 2.0 PKCE with rotating refresh tokens (one refresher at a time) and a PIN-guarded key unlock with a lock guard, so repeated guesses cannot lock the account.",
    },
    {
      title: "Safety is part of the flow",
      text: "An 18 and over gate, plans about self harm, harm to others, illegal activity, sexual content, minors, hate or scams are turned away, and each person can have 5 live plans at most with no duplicates. There are reports with tickets, blocking, read-only closed rooms, and Terms and Privacy agreement at sign-in.",
    },
    {
      title: "Releases without a store round trip",
      text: "A soft or hard update page is controlled from the dashboard, and a test-mode flag tags test plans and hides them from real people on the real server.",
    },
    {
      title: "Nothing posts twice",
      text: "The X webhook checks a CRC and an HMAC signature, retries 6 times at 5 minute gaps, dedupes every event, and claims a post before sending it, so a retry repeats the same reply instead of posting a second one.",
    },
  ],
  designRule: {
    quote: "Code decides. The model only rewords.",
    text: "Every step of the chat flow is fixed in code. The model makes the wording friendlier, and a validator swaps in static text if a reword loses a detail. Behavior stays predictable and the model bill stays small.",
  },
  launch: [
    "Shipped the Android app to Google Play and then the iOS app to the App Store, listed as W'supMate, with store images for both.",
    "Wrote a handbook for the bot, a cost model, run books and launch steps, including queue settings sized for 500 people.",
    "Set up test builds, update control and a test-mode flag so changes could be checked on the real server without real people seeing them.",
  ],
  built: [
    "iOS and Android app with plans, matching, chat, maps, communities, push notifications and safety tools",
    "TypeScript backend on Firebase with 95 test files",
    "Production X bot with email-code onboarding, encrypted X Chat support and human-approved posts",
    "Next.js website and team dashboard",
    "Event-finding listing agent with HubSpot sync",
  ],
  next: "W'supMate has 200+ users today. I will add retention and match numbers here once I can share them.",
};
