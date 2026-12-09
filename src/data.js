// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  the site — no other file needs to change.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Barleen Kaur',
  role: 'React Native Developer',
  tagline:
    'I build cross-platform mobile apps for iOS and Android, from matchmaking and booking apps to subscriptions, payments and real-time features.',
  location: 'Chandigarh, India',
  available: true,
  email: 'barleenkaur65@gmail.com',
  resumeUrl: './Barleen-Kaur-Resume.pdf',
  about: [
    'I’m a React Native developer at One5 Lab, where I build cross-platform apps for iOS and Android. Before that I interned at ChicMic Studios, working on mobile UI, component-based architecture and state management with Redux Toolkit and Context API.',
    'I’ve worked on apps with subscriptions and in-app purchases, Google Pay and Apple Pay, social sign-in, video calling with Agora, maps with Mapbox, offline storage and real-time sync with Firebase. I hold an MCA from Panjab University and enjoy learning new technology and turning ideas into polished apps.',
  ],
  stats: [
    { value: '6+', label: 'Apps worked on' },
    { value: '5', label: 'Apps live on App Store & Play Store' },
    { value: '1st', label: 'Rank in BCA, Panjab University' },
  ],
  // Add more links here, e.g. { label: 'GitHub', url: 'https://github.com/...' }
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/barleen-kaur-85051a24b' },
  ],
  // Footer counters (free Abacus service): visitors (each browser once), Resume downloads
  // and App Store / Play Store link clicks. The namespace is a random ID so it doesn't reveal anything
  // about you. Set to null to hide them.
  siteCounter: { namespace: 'pf2bb6ceaaefbe' },
};

// Tech stack marquee under the hero. Logos are in public/tech/.
export const techStack = [
  { name: 'React Native', icon: './tech/react.svg' },
  { name: 'JavaScript', icon: './tech/javascript.svg' },
  { name: 'TypeScript', icon: './tech/typescript.svg' },
  { name: 'Firebase', icon: './tech/firebase.svg' },
  { name: 'Redux', icon: './tech/redux.svg' },
  { name: 'Supabase', icon: './tech/supabase.svg' },
  { name: 'Android', icon: './tech/android.svg' },
  { name: 'iOS', icon: './tech/apple.svg' },
  { name: 'REST APIs', icon: './tech/rest-api.svg' },
  { name: 'Socket.io', icon: './tech/socketio.svg' },
  { name: 'Agora', icon: './tech/agora.svg' },
  { name: 'Axios', icon: './tech/axios.svg' },
  { name: 'Google Maps', icon: './tech/googlemaps.svg' },
  { name: 'Mapbox', icon: './tech/mapbox.svg' },
  { name: 'Git', icon: './tech/git.svg' },
];

export const skills = [
  {
    group: 'Languages',
    icon: '💻',
    items: ['JavaScript', 'TypeScript'],
  },
  {
    group: 'Frameworks & State',
    icon: '⚛️',
    items: ['React Native', 'Redux Toolkit', 'Redux Persist', 'Context API', 'Async Storage'],
  },
  {
    group: 'Backend & Data',
    icon: '🗄️',
    items: ['Firebase', 'Firestore', 'Realm', 'Supabase', 'Axios', 'REST APIs', 'Socket'],
  },
  {
    group: 'Integrations',
    icon: '🔌',
    items: [
      'In-App Purchase',
      'Google Play Billing',
      'Apple Subscription',
      'Google Pay',
      'Apple Pay',
      'Google Login',
      'Apple Login',
      'Agora',
      'Mapbox',
      'Google Maps',
      'Notifications',
      'AI Integration'
    ],
  },
];

// accent: two colours for the project card's gradient (matched to each app's brand)
// icons:  the real app icon(s), in public/icons/. icon (emoji) is only a fallback
// links: any number of { label, url }; leave empty if the app isn't public
// screens: optional app screens in public/screens/, shown in the detail panel. A plain
//          screenshot path gets a drawn phone frame; use { src, framed: true } for an image
//          that already has its own phone. Leave out to show the drawn phone mockup instead
// logo / showcaseBg: optional logo image and background gradient colours for the screens panel
export const projects = [
  {
    title: 'ResuMate',
    subtitle: 'AI Matchmaking App',
    category: 'Matchmaking',
    highlights: [
      'Resume sharing with an accept/reject flow',
      'Chat and calls unlock only after a successful call',
      'Free, Premium and Premium Plus plans',
    ],
    tech: ['React Native', 'Firebase', 'Redux Toolkit', 'Agora', 'Google Play Billing', 'Apple Subscription'],
    accent: ['#e8435a', '#ff9aa8'],
    icons: ['./icons/resumate.png'],
    screens: ['./screens/resumate-match.webp', './screens/resumate-splash.webp', './screens/resumate-chat.webp'],
    logo: './screens/resumate-logo.webp',
    showcaseBg: ['#ffffff 0%', '#ffe3e8 35%', '#ff9aa8 70%', '#e8435a 100%'],
    icon: '💞',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/us/app/resumate-app/id6754164064' },
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.resumate' },
    ],
  },
  {
    title: 'CLPPER',
    subtitle: 'Barber App + Client App',
    category: 'Business',
    highlights: [
      'Appointment management and working-hours setup',
      'Deep linking from links and notifications',
      'Apple and Google Sign-In',
    ],
    tech: ['React Native', 'Redux Toolkit', 'Async Storage', 'Google Pay', 'Apple Pay'],
    accent: ['#1c1c1c', '#c9a227'],
    icons: ['./icons/clpper-client.png', './icons/clpper-barber.png'],
    screens: [
      { src: './screens/clpper-1.webp', framed: true },
      './screens/clpper-onboarding.webp',
      './screens/clpper-profile.webp',
    ],
    icon: '💈',
    links: [
      { label: 'Barber · iOS', url: 'https://apps.apple.com/us/app/clpper-command-center/id6761515475' },
      { label: 'Barber · Android', url: 'https://play.google.com/store/apps/details?id=com.clpper_barber' },
      { label: 'Client · iOS', url: 'https://apps.apple.com/us/app/clpper-for-customers/id6761515663' },
      { label: 'Client · Android', url: 'https://play.google.com/store/apps/details?id=com.clpper' },
    ],
  },
  {
    title: 'Stable Hand',
    subtitle: 'Horse Care Management',
    category: 'Management',
    highlights: [
      'Horse profiles with health and therapy tracking',
      'Automated WhatsApp reminders and PDF export',
      'Sub-users, Therapist Directory and Admin Dashboard',
    ],
    tech: ['React Native', 'iOS & Android', 'Tiered Subscriptions'],
    accent: ['#1e3a5f', '#5f9a55'],
    icons: ['./icons/stablehand.png'],
    screens: [
      { src: './screens/stablehand-splash.webp', framed: true },
      { src: './screens/stablehand-home.webp', framed: true },
      { src: './screens/stablehand-horse.webp', framed: true },
    ],
    showcaseBg: ['#ffffff 0%', '#f5f2ea 40%', '#c9d8c0 75%', '#5f9a55 100%'],
    icon: '🐴',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/app/stablehand/id6805330794' },
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.stablehand.app' },
    ],
  },
  {
    title: 'Nexda',
    subtitle: 'Civic Intelligence Platform',
    category: 'Civic Tech',
    highlights: [
      'Admin, Canvasser and Polling Agent roles',
      'Voter outreach and survey collection',
      'Polling station monitoring and analytics',
    ],
    tech: ['React Native', 'TypeScript', 'Redux Toolkit', 'Redux Persist', 'Axios'],
    accent: ['#2f7d32', '#c3d82e'],
    icons: ['./icons/nexda.png'],
    screens: [
      './screens/nexda-surveys.webp',
      './screens/nexda-survey.webp',
      './screens/nexda-voter.webp',
      './screens/nexda-success.webp',
    ],
    logo: './screens/nexda-logo.webp',
    showcaseBg: ['#ffffff 0%', '#eaf5d6 35%', '#a8cf6a 70%', '#2f7d32 100%'],
    icon: '🗳️',
    links: [],
  },
  {
    title: 'DELMONT International',
    subtitle: 'Premium Matchmaking App',
    category: 'Matchmaking',
    highlights: ['Profile discovery and matching', 'In-app chat', 'Trip-booking integration'],
    tech: ['React Native', "Apple Subscription", "Google Play Billing", 'Socket.io', 'Redux Toolkit', 'Redux Persist'],
    accent: ['#2b2b2b', '#9a9a9a'],
    icons: ['./icons/delmont.png'],
    screens: [
      './screens/delmont-match.webp',
      './screens/delmont-profile.webp',
      './screens/delmont-liked.webp',
      './screens/delmont-trips.webp',
    ],
    icon: '💍',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/app/delmont-international/id6795102763' },
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.delmont' },
    ],
  },
  {
    title: 'SnowPlan',
    subtitle: 'Ski Navigation & Community App',
    category: 'Navigation',
    highlights: [
      'Built the screens: onboarding, AI plan builder and plan details',
      'Piste maps with live ski navigation using Mapbox',
      'Community feed, leaderboards and weekly races'
    ],
    tech: ['React Native', 'Mapbox', 'CDN'],
    accent: ['#3f6fe8', '#a9c4ff'],
    screens: [
      './screens/snowplan-intro.webp',
      './screens/snowplan-map.webp',
      './screens/snowplan-home.webp',
      './screens/snowplan-leaderboard.webp',
    ],
    icons: ['./icons/snowplan.png'],
    logo: './screens/snowplan-logo.webp',
    showcaseBg: ['#ffffff 0%', '#e8f0ff 35%', '#a9c4ff 70%', '#3f6fe8 100%'],
    icon: '⛷️',
    links: [],
  },
];

export const experience = [
  {
    role: 'Junior React Native Developer',
    company: 'One5 Lab',
    period: 'Jul 2025 — Present',
    points: [
      'Developing cross-platform mobile applications using React Native.',
      'DELMONT International (ongoing): a premium matchmaking app with profile discovery, matching, chat and trip booking for real-world meetups.',
    ],
  },
  {
    role: 'React Native Developer Intern',
    company: 'ChicMic Studios',
    period: 'Jan 2025 — Jul 2025',
    points: [
      'Built cross-platform apps with React Native, covering mobile UI design, component-based architecture, and state management with Redux Toolkit and Context API.',
      'Used Firebase and Firestore for authentication and real-time sync, Realm for offline storage, and explored Supabase for cloud integration.',
    ],
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'Panjab University, Chandigarh',
    detail: 'Dept. of Computer Science and Applications',
    period: '2023 — 2025',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Post Graduate Government College, Sector 11, Chandigarh',
    detail: 'Panjab University',
    period: '2020 — 2023',
  },
];

export const achievements = [
  { title: 'Roll of Honour', detail: 'First in BCA-6, Panjab University', date: 'May 2023' },
  { title: 'Second in MCA', detail: 'Panjab University', date: 'May 2025' },
];

