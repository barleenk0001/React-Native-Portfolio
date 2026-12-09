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
  // Visitor counter (free Abacus service). The namespace is a random ID so it doesn't
  // reveal anything about you. Each browser is counted once. Set to null to hide it.
  visitorCounter: { namespace: 'pf2bb6ceaaefbe', key: 'visits' },
};

export const skills = [
  {
    group: 'Languages',
    items: ['JavaScript', 'TypeScript'],
  },
  {
    group: 'Frameworks & State',
    items: ['React Native', 'Redux Toolkit', 'Redux Persist', 'Context API', 'Async Storage'],
  },
  {
    group: 'Backend & Data',
    items: ['Firebase', 'Firestore', 'Realm', 'Supabase', 'Axios', 'REST APIs', 'Socket'],
  },
  {
    group: 'Integrations',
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
    icon: '🗳️',
    links: [],
  },
  {
    title: 'DELMONT International',
    subtitle: 'Premium Matchmaking App',
    category: 'Matchmaking',
    highlights: ['Profile discovery and matching', 'In-app chat', 'Trip-booking integration'],
    tech: ['React Native'],
    accent: ['#2b2b2b', '#9a9a9a'],
    icons: ['./icons/delmont.png'],
    icon: '💍',
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/app/delmont-international/id6795102763' },
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.delmont' },
    ],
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
