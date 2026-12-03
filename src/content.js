// All the words on the site live here. Edit copy in this one file.

export const profile = {
  name: 'Ashley Kissinger',
  location: 'Phoenix, AZ',
  status: 'Open to AI implementation & ops roles',
  email: 'ashleykissinger45@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ashleykissinger',
  github: 'https://github.com/ashleykissinger45-dev',
};

export const hero = {
  hi: 'Hi, I’m Ashley Kissinger.',
  lead: 'I fix',
  accent: 'how work',
  tail: 'gets done.',
  sub: 'I use AI to clean up messy processes and build the tools that fix them. Now I’m looking for my next role in AI implementation or operations.',
};

// Logo strip. `tag` shows on hover so nobody gets the wrong idea.
// To use a real logo later, add `logo: '/logos/file.svg'`.
export const places = [
  { name: 'Freeway', short: 'Freeway', tag: 'Contract' },
  { name: 'Compass Digital Strategies', short: 'CDS', tag: 'Contract' },
  { name: 'ICT', short: 'ICT', tag: 'Web design' },
  { name: 'PMI Arizona', short: 'PMI AZ', tag: 'Volunteer' },
  { name: 'ASU PM Network', short: 'ASU PM', tag: 'Volunteer' },
  { name: 'Grand Canyon University', short: 'GCU', tag: 'Graduate' },
];

export const summit = {
  n: '01',
  kicker: 'AZ Project Management Summit',
  role: 'Volunteer tech lead',
  title: ['Fifteen mistakes', 'nobody saw.'],
  body: 'Two days, 25+ sessions, three tracks, and one person on the tech: me. So I built an audit in Claude that checked the live schedule against every planning doc.',
  after: 'It caught 15 errors before a single attendee did. Then I got one master schedule named, so they stop coming back.',
  // Real examples from the audit, shown as the counter runs
  finds: ['Two sessions booked into the same 125\u2011seat room', 'A third room that was never booked'],
  total: 15,
};


export const freeway = {
  n: '03',
  kicker: 'Freeway',
  role: 'Contract',
  title: ['Never message the same', 'CEO twice.'],
  body: 'I research companies and draft LinkedIn outreach for the CEO. With several people on outreach, double-messaging was a real risk.',
  after: 'So I built a tracker with Claude that checks every lead against the team’s master sheet and flags follow-ups on its own.',
  // Made-up sample data for the demo
  master: ['Northwind', 'Lumen Labs', 'Brightpath', 'Cobalt & Co'],
  followUp: ['Brightpath'],
  tries: ['Northwind', 'Brightpath', 'Atlas Health'],
};

export const church = {
  n: '04',
  kicker: 'Faith-based nonprofit',
  role: 'Volunteer',
  title: ['Nobody asked.', 'It needed doing.'],
  body: 'Families were looking for the group online, and the church page was rarely updated. The leader retyped a paper sign-up sheet by hand.',
  after: 'I built the site on my own. Now 12 people have joined through it, and it’s in the church bulletin.',
  before: ['Paper sign-up sheet', 'Retyped by hand', 'Dates updated manually', 'Page rarely current'],
  afterSteps: ['Online form', 'Straight into Mailchimp', 'Dates update themselves', 'The group’s main channel'],
};

export const workshop = {
  n: '05',
  kicker: 'AI Vibe Coding Workshop',
  role: 'Project coordinator',
  title: ['Zero coders.', 'Working apps.'],
  body: 'Students saw AI as a shortcut. Faculty saw a threat. I ran a hands-on workshop for students with no coding experience, and tested the platform beforehand to find where beginners would get stuck.',
  after: 'Students left with working prototypes, including a car management system for one student’s workplace.',
  stats: [
    { to: 70, suffix: '+', label: 'signed up' },
    { from: 50, to: 60, prefix: '50–', label: 'showed up' },
    { to: 0, label: 'coding experience needed' },
  ],
};


export const about = {
  title: ['A little', 'about me.'],
  body: [
    'I like helping people, and I care about doing it well. Thoughtful, careful, done right.',
    'I also love to learn. I picked up AI fast because I could see how much it could help me and the people around me, and I’m still learning every new tool that shows up.',
  ],
  creds: ['B.S. Business, GCU', 'CAPM', 'Anthropic AI Fluency', 'Claude 101'],
};

// The story, in order. One headline, one sentence, one visual each.
export const chapters = [
  {
    key: 'school',
    where: 'Grand Canyon University',
    title: ['It started', 'at school.'],
    text: 'I studied business at GCU and helped run a hands-on AI workshop where students with zero coding experience built working apps.',
  },
  {
    key: 'building',
    where: 'A church group · my mentor',
    title: ['So I started', 'building.'],
    text: 'I built a site for my church group that replaced a paper sign-up sheet, and taught my mentor, a CEO, to build her firm’s site with AI.',
  },
  {
    key: 'summit',
    where: 'AZ Project Management Summit',
    title: ['Then it', 'got real.'],
    text: 'As volunteer tech lead for a two-day summit, I built an audit in Claude that caught 15 schedule errors before anyone saw them.',
    aside: 'I also found attendee data public without consent, and shut it off the same day.',
  },
  {
    key: 'jobs',
    where: 'A side project',
    title: ['Then I built', 'my own tool.'],
    text: 'Job hunting felt scattered, so I built an app with Claude that pulls jobs, ranks them by how well they fit my resume, and tailors and critiques my resume for each one.',
  },
  {
    key: 'now',
    where: 'Freeway · Compass Digital Strategies · ICT',
    title: ['And', 'now.'],
    text: 'I build tools that save teams real time, like a tracker at Freeway that makes sure nobody messages the same lead twice.',
  },
];

export const contact = {
  title: ['The next chapter?', 'Let’s talk.'],
  sub: 'AI implementation, ops, or a messy process you want fixed. I reply within a day.',
  formspree: 'xgobaoqn',
};
