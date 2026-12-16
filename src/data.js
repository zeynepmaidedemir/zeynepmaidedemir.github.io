// All portfolio content lives here so it's easy to edit without touching layout.

export const profile = {
  name: 'Zeynep Maide Demir',
  role: 'Mobile App Developer · Game Developer · Computer Engineer',
  tagline:
    'Computer Engineer (2026 graduate) building published mobile apps, games and web platforms with Flutter, Unity and Next.js. Currently an Erasmus+ graduate trainee in mobile product at WSTI in Katowice, Poland.',
  location: 'Türkiye · currently in Katowice, Poland',
  email: 'zeynepmaidedemir@gmail.com',
  github: 'https://github.com/zeynepmaidedemir',
  linkedin: 'https://www.linkedin.com/in/zeynep-maide-demir/',
  instagram: 'https://www.instagram.com/zeynepdofficial/',
  appStore: 'https://apps.apple.com/developer/id6773436207',
  googlePlay: 'https://play.google.com/store/apps/developer?id=Zeynep+Maide+Demir',
  cv: './Zeynep_Maide_Demir_CV.pdf',
}

export const stats = [
  { value: '3', label: 'Apps & games live on the App Store & Google Play' },
  { value: '9', label: 'Shipped products: mobile, games & web' },
  { value: '4', label: 'Erasmus+ mobilities in Poland' },
  { value: '4', label: 'Languages (TR · EN · PL · ES)' },
]

export const projects = [
  {
    name: 'MeetEra: Erasmus Buddy',
    tag: 'iOS · Android · Published',
    description:
      'A community app for Erasmus & international students: buddy matching, city-based event discovery, a second-hand marketplace, group chats and full push + in-app notifications. Started as my graduation project; selected for the Tech Istanbul Pre-Incubation Program 2026. "Your world. Your era."',
    tech: ['Flutter', 'Dart', 'Firebase', 'Cloud Functions', 'FCM', 'UI/UX'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/app/id6773436205' },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.meetera.app',
      },
      { label: 'Website', url: 'https://meetera-88814.web.app' },
    ],
    accent: '#a855f7',
  },
  {
    name: 'Erasmus Rotası',
    tag: 'Web · Live',
    description:
      'A Turkish Erasmus & budget-travel platform I built and run: first-hand Erasmus guides, city routes, planning tools and 1:1 consulting. Headless CMS content pipeline, SEO-driven growth and short-form video marketing.',
    tech: ['Next.js', 'Sanity CMS', 'Supabase', 'Vercel', 'SEO'],
    links: [{ label: 'Website', url: 'https://erasmusrotasi.com' }],
    accent: '#f97316',
  },
  {
    name: 'HabQuest',
    tag: 'iOS · Android · Published',
    description:
      'A gamified habit-tracking app where building routines feels like an RPG: quests, XP, level-ups, badges, leaderboards, a built-in Pomodoro timer, detailed stats and themes. Shipped end-to-end with a premium tier, AdMob ads and in-app purchases.',
    tech: ['Flutter', 'Dart', 'Firebase', 'AdMob', 'StoreKit', 'Play Billing'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/app/id6777351264' },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.zeynepdemir.habquest',
      },
    ],
    accent: '#6d5efc',
  },
  {
    name: 'Gümrük Muhafaza',
    tag: 'iOS · Android · Published',
    description:
      'A "Papers, Please"-style customs-inspection simulation: inspect luggage, question passengers and decide who passes. Features a transparent rule engine, a 7-day story campaign with four endings, a reputation economy and fully procedural pixel-art generated from code.',
    tech: ['Flutter', 'Flame', 'AdMob', 'Procedural Art'],
    links: [
      { label: 'App Store', url: 'https://apps.apple.com/app/id6781061063' },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.zeynep.borderPatrolGame',
      },
      { label: 'Website', url: 'https://gumruk-muhafaza.web.app' },
    ],
    accent: '#f59e0b',
  },
  {
    name: 'GreenMove AI',
    tag: 'Web · AI · Live demo',
    description:
      'A research and decision-support platform that combines climate, environmental and socio-economic data to analyse regional mobility pressure: interactive risk map, scenario lab, data catalogue and an invite-only institution dashboard backed by a Python simulation API.',
    tech: ['Next.js', 'FastAPI', 'Supabase', 'PostgreSQL', 'i18n'],
    links: [{ label: 'Live demo', url: 'https://greenmove-ai.vercel.app' }],
    accent: '#84cc16',
  },
  {
    name: 'CareerTrack',
    tag: 'AI · Team Project',
    description:
      'YZTA Bootcamp 2026 graduation project, built in a four-person team: a multi-agent platform that analyses internship listings and generates tailored LaTeX CVs and cover letters, plus an ATS compatibility check.',
    tech: ['Gemini API', 'FastAPI', 'Next.js', 'Supabase', 'LaTeX'],
    links: [{ label: 'Live demo', url: 'https://yzta-bootcamp-team-44.vercel.app' }],
    accent: '#ec4899',
  },
  {
    name: 'Ward 13',
    tag: 'Unity · Internship Project',
    description:
      'A first-person survival-horror game set in an abandoned hospital, built during my internship at WSTI (Katowice). Exploration, inventory, medkit, key-card and keypad puzzles, plus enemy AI with patrol, chase, search and attack logic over Unity navigation.',
    tech: ['Unity', 'C#', 'Enemy AI', 'NavMesh', '3D'],
    links: [
      { label: 'GitHub', url: 'https://github.com/zeynepmaidedemir/ward-13' },
    ],
    accent: '#ef4444',
  },
  {
    name: 'Swords of Vengeance',
    tag: 'Unity · Open Source',
    description:
      'A third-person action-RPG prototype with melee and ranged combat, enemy AI (patrol/chase) over NavMesh, scene portals with fades, cinematic triggers and a custom grid-based fire-propagation system.',
    tech: ['Unity', 'C#', 'OOP', '3D'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/zeynepmaidedemir/Swords-of-Vengeance',
      },
    ],
    accent: '#10b981',
  },
  {
    name: 'Naive Bayes SMS Spam Detection',
    tag: 'Python · Machine Learning',
    description:
      'A text-classification project using Multinomial Naive Bayes to flag SMS messages as spam or non-spam, covering preprocessing, model training, evaluation and presentation of data-mining results.',
    tech: ['Python', 'ML', 'Data Mining', 'NLP'],
    links: [],
    accent: '#0ea5e9',
  },
]

export const skills = [
  {
    group: 'Mobile Development',
    items: ['Flutter', 'Dart', 'Firebase', 'Cloud Functions', 'Push Notifications', 'In-App Purchase', 'App Store / Play release'],
  },
  {
    group: 'Game Development',
    items: ['Unity', 'C#', '2D / 3D Design', 'FPS Mechanics', 'Enemy AI', 'NavMesh', 'Level Design'],
  },
  {
    group: 'Web & Backend',
    items: ['Next.js', 'React', 'FastAPI', 'Supabase', 'PostgreSQL', 'Sanity CMS', 'Vercel', 'SEO'],
  },
  {
    group: 'Programming & Data',
    items: ['C#', 'Dart', 'Python', 'TypeScript', 'C / C++', 'SQL', 'LLM APIs', 'ML basics'],
  },
  {
    group: 'Tools',
    items: ['Git & GitHub', 'GitHub Actions', 'Xcode', 'Android Studio', 'VS Code', 'BigQuery', 'Premiere Pro', 'Photoshop'],
  },
]

export const experience = [
  {
    when: 'Dec 2026 – Present',
    title: 'Erasmus+ Graduate Trainee: Mobile Product',
    place: 'Katowice Institute of Information Technologies · Poland',
    detail:
      'Supporting mobile product planning and launch preparation, with a focus on product communication and UX. My third traineeship at WSTI, after two game-development internships.',
  },
  {
    when: '2026 – Present',
    title: 'Founder & Content Creator',
    place: 'Erasmus Rotası (erasmusrotasi.com)',
    detail:
      'Built and run a Turkish Erasmus & travel platform: web development, editorial content, SEO, short-form video and 1:1 Erasmus consulting.',
  },
  {
    when: 'Jan 2026 – Present',
    title: 'Instructor / Mentor',
    place: 'Deneyap Türkiye · Erzincan',
    detail:
      'Mentor students in hands-on technology education, support student projects, workshops and technical assessments. Contributed to outreach across 26 schools (approx. 5,200 students).',
  },
  {
    when: 'Aug – Nov 2026',
    title: 'Video Editing & Design Specialist',
    place: 'Inova Interactive',
    detail:
      'Produced and edited digital campaign videos and visual assets with Premiere Pro, Photoshop and Canva.',
  },
  {
    when: 'Jul – Sep 2025',
    title: 'Game Development Intern',
    place: 'Katowice Institute of Information Technologies · Poland',
    detail:
      '3D FPS development: level design, AI integration, multiplayer systems and advanced gameplay mechanics in an international team.',
  },
  {
    when: 'Apr – Jul 2025',
    title: 'Instructor',
    place: 'Deneyap Türkiye · Erzincan',
    detail:
      'Taught middle-school students Electronic Programming and IoT using Deneyap Card, sensors and circuit-based projects.',
  },
  {
    when: 'Jul – Sep 2024',
    title: 'Game Development Intern',
    place: 'Katowice Institute of Information Technologies · Poland',
    detail:
      'Erasmus internship mobility: Unity programming, 2D/3D graphics, animation, game testing and project management.',
  },
]

export const education = [
  {
    when: 'Oct 2022 – Jun 2026',
    title: 'B.Sc. Computer Engineering (Graduated · GPA 3.37/4.00)',
    place: 'Erzincan Binali Yıldırım University · Türkiye',
  },
  {
    when: 'Feb – Jul 2024',
    title: 'Erasmus Exchange: Computer Engineering',
    place: 'Lublin University of Technology (Politechnika Lubelska) · Poland',
  },
]

export const leadership = [
  {
    title: 'Founder · MeetEra, selected for Tech Istanbul Pre-Incubation Program',
    place: 'Tech Istanbul · 2026',
  },
  {
    title: 'President · Erasmus Student Club',
    place: 'Erzincan Binali Yıldırım University · Mar 2025 – Jul 2026',
  },
  {
    title: 'Social Media Content Creator · Google Developer Student Clubs (GDSC)',
    place: 'Erzincan Binali Yıldırım University · 2024 – 2025',
  },
]

export const certifications = [
  'Google AI and Technology Academy (YZTA) Bootcamp 2026, graduation project: CareerTrack',
  'White Hat Hacker Training: Siber Vatan Program (KUDAKA), 2026',
  'Google Cloud Data Analyst Boostcamp: Istanbul Data Science Academy & Google Cloud',
  'BÜSİBER Cybersecurity Summer Camp 2023: Forensics, Web Security, Network Pentesting',
  'Google Developers / Google Cloud training & developer events',
]

export const languages = [
  { name: 'Turkish', level: 'Native' },
  { name: 'English', level: 'Intermediate (B1)' },
  { name: 'Polish', level: 'Elementary' },
  { name: 'Spanish', level: 'Elementary' },
]
