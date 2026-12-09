// All consulting-page copy lives here. Edit this file to change the words;
// the components only map over these arrays.

export const contact = {
  business: 'ADJR Consulting', // placeholder name, will change
  // Contact placeholders: fill these in and the form, links, and footer switch on.
  email: '', // e.g. hello@yourdomain.com
  phone: '', // e.g. (555) 555-5555
  phoneHref: '', // e.g. tel:5555555555
  linkedin: '', // e.g. https://www.linkedin.com/in/yourname
  booking: '', // add a Calendly / Cal.com link to turn on the "Book a call" button
  base: 'Remote friendly · projects of every size',
};

// Guide character lines on the home screen.
export const intro = [
  "Welcome to the field! I'm Coach PAM. Aaron asked me to walk you through the playbook.",
  'Aaron has 9+ seasons of experience connecting systems, automating busywork, and shipping software people actually use.',
  'Pick a play from the menu. Arrow keys, a click, or a tap all work.',
  "When you're ready, head to KICKOFF and tell us about your project.",
];

export const menu = [
  { id: 'playbook', label: 'PLAYBOOK', hint: 'Services', icon: 'clipboard', blurb: 'What I can take on for you.' },
  { id: 'highlights', label: 'HIGHLIGHT REEL', hint: 'Selected work', icon: 'film', blurb: 'Past wins, with results.' },
  { id: 'gameplan', label: 'GAME PLAN', hint: 'How we work', icon: 'flag', blurb: 'From first call to launch and beyond.' },
  { id: 'fanmail', label: 'FAN MAIL', hint: 'Testimonials', icon: 'bubble', blurb: 'What clients say.' },
  { id: 'stats', label: 'ROOKIE CARD', hint: 'About & stats', icon: 'card', blurb: 'Stats, trophies, and the full portfolio.' },
  { id: 'kickoff', label: 'KICKOFF', hint: 'Contact', icon: 'whistle', blurb: 'Start a conversation.' },
];

export const quests = [
  {
    id: 'pm',
    name: 'Project Rescue & Rollout',
    service: 'Project management & implementation',
    icon: 'flag',
    objective: 'A system rollout is stalled, over budget, or nobody clearly owns it.',
    loot: [
      'A real roadmap with owners and dates',
      'Requirements, vendor coordination, and weekly status',
      'Data migration and go-live plan',
      'Training so your team actually adopts it',
    ],
    proof: 'Led the replacement of a legacy platform with Salesforce: 20 staff and 500+ users moved to one system.',
    skills: ['Certified Scrum Master', 'Product Owner', 'Salesforce'],
  },
  {
    id: 'ai',
    name: 'Automation & AI Agents',
    service: 'Automation & AI solutions',
    icon: 'bolt',
    objective: 'Your team copies data between systems or answers the same questions every day.',
    loot: [
      'Workflow automations between the tools you already use',
      'AI assistants grounded in your own documents',
      'Human-in-the-loop review so nothing ships unchecked',
      'Clear docs so it keeps running after handoff',
    ],
    proof: 'Built an AI help assistant that cut help desk tickets, emails, and Teams messages by 40%.',
    skills: ['Copilot Studio', 'Python', 'Azure Data Factory', 'APIs'],
  },
  {
    id: 'web',
    name: 'Web Builds & Migrations',
    service: 'Web development',
    icon: 'window',
    objective: 'Your website is slow, dated, expensive to host, or hard to update.',
    loot: [
      'A fast, modern site that looks like you',
      'Simple editing for the parts your team changes',
      'A move off pricey hosting to AWS',
      'Domain and email moved without downtime',
    ],
    proof: 'Rebuilt client sites in React and moved them off Bluehost to AWS before a hosting deadline.',
    skills: ['React', 'AWS Amplify', 'Route 53', 'WordPress'],
  },
  {
    id: 'data',
    name: 'Data & Dashboards',
    service: 'Data engineering & analytics',
    icon: 'chart',
    objective: 'Reports take days to build, and leadership does not trust the numbers.',
    loot: [
      'Automated pipelines into one source of truth',
      'Executive dashboards people open every week',
      'SQL and data models your next hire can follow',
    ],
    proof: 'Built ETL pipelines and executive dashboards on Snowflake, Power BI, and Sigma.',
    skills: ['Snowflake', 'SQL', 'Power BI', 'Sigma'],
  },
  {
    id: 'support',
    name: 'Application Support',
    service: 'Application support',
    icon: 'shield',
    objective: 'Your apps need someone who keeps them healthy after launch.',
    loot: [
      'Fixes, updates, and admin for the systems you rely on',
      'Integrations kept working when vendors change things',
      'SOPs and escalation paths',
    ],
    proof: 'Wrote SOPs and escalation paths that cut new analyst onboarding time by over 80%.',
    skills: ['Salesforce admin', 'Microsoft 365', 'REST APIs'],
  },
  {
    id: 'other',
    name: 'Wild Card: Something Else',
    service: 'Something else',
    icon: 'trophy',
    objective: "Your project doesn't fit a box, or you're not sure what it needs yet. Bring it anyway.",
    loot: [
      'An honest read on whether and how it can be done',
      'A plan sized to your budget and timeline',
      'A straight answer, even if the answer is "start smaller"',
    ],
    proof: 'No project is too small or too large. A quick fix and a full platform build both start with the same conversation.',
    skills: ['Any size', 'Any industry', 'Remote friendly'],
  },
];

export const adventures = [
  {
    title: 'Research Help Assistant',
    where: 'Research organization',
    play: 'Automation & AI',
    score: '40% fewer help desk tickets, emails, and Teams messages',
    text: 'A chatbot grounded in a secure SharePoint knowledge base answers policy and how-to questions for the research community.',
  },
  {
    title: 'Document Triage Agent',
    where: 'Research intake team',
    play: 'Automation & AI',
    score: 'High-confidence submissions clear automatically; edge cases go to a reviewer',
    text: 'An AI agent scores research documents against trained benchmarks to speed up intake.',
  },
  {
    title: 'Salesforce Platform Build-Out',
    where: 'Higher-education department',
    play: 'Project Rescue & Rollout',
    score: '20 staff and 500+ users moved to one platform',
    text: 'Replaced a legacy technology-transfer system end to end: requirements, migration, integrations, and adoption.',
  },
  {
    title: 'Client Websites, Rebuilt & Moved',
    where: 'Small business clients',
    play: 'Web Builds & Migrations',
    score: 'Off Bluehost and onto AWS before the hosting deadline',
    text: 'Modern React rebuilds for a travel agency and a family-law practice, each with a no-code admin the owner can use.',
  },
  {
    title: 'Executive Analytics Platform',
    where: 'Finance and leadership reporting',
    play: 'Data & Dashboards',
    score: 'Manual data handling removed from financial reporting',
    text: 'Automated HCM-to-finance integrations with Azure Data Factory, Snowflake, and Python, feeding leadership dashboards.',
  },
];

export const route = [
  { name: 'Scouting call', icon: 'bubble', text: 'A free 30-minute call. You describe the problem; I ask a lot of questions.' },
  { name: 'Game plan', icon: 'clipboard', text: 'A written scope, timeline, and quote, so you know exactly what you are getting.' },
  { name: 'Game day', icon: 'ball', text: 'Short cycles with demos, so you see progress early and can steer.' },
  { name: 'Season support', icon: 'trophy', text: 'Launch, training, and docs, plus optional ongoing support.' },
];

// Placeholder slots: replace with real client quotes. Never invent these.
export const testimonials = [
  { who: 'Client name, business', note: 'Waiting on a quote from a website client.' },
  { who: 'Client name, business', note: 'Waiting on a quote from a website client.' },
  { who: 'Colleague or stakeholder', note: 'Waiting on a quote from a past project.' },
];

export const player = {
  name: 'Aaron Daniels Jr.',
  cls: 'Systems Architect & Consultant',
  level: 9,
  stats: [
    { name: 'SQL & databases', pct: 97 },
    { name: 'ETL & pipelines', pct: 93 },
    { name: 'Python & data engineering', pct: 90 },
    { name: 'Cloud (Azure & AWS)', pct: 88 },
    { name: 'Agentic AI', pct: 85 },
    { name: 'Front-end & React', pct: 85 },
  ],
  badges: [
    { name: 'Certified Scrum Master', from: 'Scrum Alliance', color: 'r' },
    { name: 'Certified Scrum Product Owner', from: 'Scrum Alliance', color: 'g' },
    { name: 'Epic Cosmos Data Architect', from: 'Epic Systems', color: 's' },
    { name: 'Microsoft Certified Solutions Associate', from: 'Microsoft', color: 'b' },
  ],
  bio: 'I am a senior application systems analyst and full-stack engineer with 9+ years of industry experience making systems talk to each other, automating busywork, and building tools people actually use, at work and in my own projects. I take on a small number of consulting clients at a time, so each one gets my full attention.',
  education: ['M.S. Management Information Systems', 'B.B.A. Computer Information Systems'],
};
