// Content for the PickSipGo case study (app/case-studies/picksipgo).
// Every fact here was read from the project repo (code, PRDs, security rules,
// store guides). No user, café or order counts are listed on purpose: the UK
// launch is new, so only add numbers once they are real.

export const picksipgo = {
  name: "PickSipGo",
  tagline: "Order ahead from local cafés, skip the queue and collect with your own pickup code.",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.picksipgo.userapp",
  appStoreUrl: "https://apps.apple.com/gb/app/picsipgo/id6826096589",
  screenshots: [
    { src: "/picksipgo-shot-1.jpg", alt: "PickSipGo home screen with a search bar, an Order Again row and favourite cafés" },
    { src: "/picksipgo-shot-2.jpg", alt: "PickSipGo Explore screen listing nearby cafés with ratings and distance" },
    { src: "/picksipgo-shot-3.jpg", alt: "A café menu with coffee and pastries and a View basket bar showing the total" },
    { src: "/picksipgo-shot-4.jpg", alt: "Product screen with size, milk and add-on options for a caramel macchiato" },
    { src: "/picksipgo-shot-5.jpg", alt: "Order details with a live status timeline and the customer's pickup code" },
    { src: "/picksipgo-shot-6.jpg", alt: "Rewards screen with a points card, offers, a referral banner and a Surprise Box" },
  ] as { src: string; alt: string }[],
  role: "Built end to end: customer app, café dashboard, admin dashboard and backend",
  stack: [
    "Expo + React Native",
    "TypeScript",
    "Next.js dashboards",
    "Firebase Auth + Firestore",
    "Cloud Functions + FCM push",
    "NativeWind + Zustand",
  ],
  stats: [
    { value: "2", label: "app stores", note: "App Store and Google Play, UK first" },
    { value: "4", label: "codebases", note: "customer app, café dashboard, admin dashboard, Cloud Functions" },
    { value: "~37K", label: "lines of TypeScript", note: "all on one Firebase project" },
    { value: "6 mo", label: "idea to store launch", note: "first commit May 2026, live Nov 2026" },
  ],
  problem:
    "At rush hour a good café loses customers to its own queue, and at closing time it throws away food it already made. Small cafés rarely have tools for either problem. I wanted one app where a customer orders ahead and collects with a short code, and where a café can sell leftover food as a Surprise Box, all managed from a dashboard the café runs itself.",
  flow: [
    {
      step: "Find a café",
      text: "Cafés near you are sorted by distance and show whether they are open now. You can search cafés and menu items together and filter by category. Signed-out visitors can browse, and sign-in is only asked for when you order.",
    },
    {
      step: "Build the order",
      text: "Pick size, milk and add-ons, add items to a basket that survives closing the app, and choose a pickup time. The basket holds one café at a time so each order has one place to collect from.",
    },
    {
      step: "Pay at the café",
      text: "The order goes straight to the café's dashboard and into preparation, and you pay at the counter. Online card payment is the next feature.",
    },
    {
      step: "Follow it live",
      text: "A status timeline moves from placed to preparing to ready, with a push notification when it is ready and a copy in the in-app feed.",
    },
    {
      step: "Collect and earn",
      text: "You show your personal pickup code (three letters and three digits, like FOX482) at the counter. Each completed order earns points toward free drinks, offers and a membership tier.",
    },
  ],
  apps: [
    {
      title: "Customer app",
      text: "Expo and React Native for iOS and Android. Email, phone, Google and Sign in with Apple, location-based discovery, ordering, Surprise Boxes, bulk orders, rewards and notifications.",
    },
    {
      title: "Café dashboard",
      text: "Next.js. Each café logs in with a passwordless email link and manages its own menu, photos, opening hours, Surprise Boxes and live orders.",
    },
    {
      title: "Admin dashboard",
      text: "Next.js, for the PickSipGo team only. Creates cafés and café accounts, manages users, shows platform totals and an audit log of every change.",
    },
    {
      title: "Cloud Functions",
      text: "Firestore triggers that send order notifications and award loyalty points when an order is completed.",
    },
  ],
  decisions: [
    {
      title: "The last Surprise Box can only be sold once",
      text: "Reserving a box is one Firestore transaction that creates the order and lowers the remaining quantity together. If two people tap at the same moment, one of them gets \"only 0 left\" instead of a second order for the same box.",
    },
    {
      title: "The database decides who can change what",
      text: "The security rules (306 lines) use role and café claims from the sign-in token. A café can update an order's status, but the rules reject any change to its price, owner or café. A product cannot be moved to another café, and anything not listed is denied by default.",
    },
    {
      title: "One café can never see another's data",
      text: "In the dashboards the café id always comes from the session and never from a form, and ownership is checked again before every edit or delete. Disabling an account takes effect on its next request.",
    },
    {
      title: "Every change leaves a trail",
      text: "Each action that changes data writes who did it, what changed and the before and after values to an audit log that only admins can read.",
    },
    {
      title: "Points are awarded once",
      text: "A Cloud Function gives one point per £1 when an order first becomes completed and sets a flag on the order, so a later edit such as adding a rating cannot award the points a second time.",
    },
    {
      title: "Notifications reach people who turned push off",
      text: "The function saves an in-app notification first and then sends the push as a best effort, so a missing token or a disabled permission never means a missing update.",
    },
  ],
  designRule: {
    quote: "Never trust the app on the phone. The database rules decide.",
    text: "Even a modified client cannot change a price, claim another café's order or hand itself points. The app is built to be convenient, and the rules are built to be strict.",
  },
  launch: [
    "Prepared the App Store and Google Play listings, privacy policy, in-app account deletion and a reviewer test account.",
    "Seeded demo cafés around Borough Market in London so reviewers and first users never open an empty app.",
    "Built push notifications on Firebase Cloud Messaging so people hear the moment an order is ready.",
    "Answered Apple's review feedback on guest browsing and the location permission screen (guideline 5.1.1), so visitors can see menus before signing in and always reach the real iOS permission prompt.",
  ],
  built: [
    "Customer app with 45 screens, built from a 38-screen design in coral and Mulish",
    "Passwordless café dashboard with menu, Surprise Box and order management",
    "Admin dashboard with café provisioning, user management and an audit log",
    "Cloud Functions for order notifications and one-time loyalty points",
    "Seed and backfill scripts, launch guides and store listing material",
  ],
  next: "Online card payment is next, followed by multi-café pickup routes and an AI chat helper. The UK launch is new, so I will add usage numbers here once they are real.",
};
