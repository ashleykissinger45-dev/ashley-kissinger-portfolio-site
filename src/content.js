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
  lead: 'I fix',
  accent: 'how work',
  tail: 'gets done.',
  sub: 'I want my work to help people, and I want it to be excellent. AI lets me do more of both.',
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

export const consent = {
  n: '02',
  kicker: 'Same summit',
  role: 'The call nobody asked me to make',
  title: ['Visibility isn’t', 'permission.'],
  body: 'Registration was collecting attendee data with no consent language, and the attendee directory was public to anyone with the link. Search engines were indexing it.',
  after: 'I shut it off the same day, assigned a 9-item fix list, and reached out to all 80 registrants for consent.',
  people: ['J. Alvarez', 'M. Chen', 'R. Okafor', 'S. Patel', 'D. Brooks', 'K. Nguyen'],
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

export const think = {
  title: ['How I', 'think.'],
  items: [
    { line: 'Look past the request.', proof: 'The ask was “fix the schedule.” The real fix was one master schedule.' },
    { line: 'Do what’s right when nobody’s checking.', proof: 'Shut off a public directory the same day I found it.' },
    { line: 'Automate the busywork, not the judgment.', proof: 'AI runs the checks. People make the calls.' },
    { line: 'Build it to work after I leave.', proof: 'Every summit fix became a checklist for the 2027 team.' },
  ],
  quote: 'AI is only as powerful as the person using it.',
};

export const about = {
  title: ['Hi, I’m', 'Ashley.'],
  body: [
    'I do this work because I like helping people, and I care about getting it right. Thoughtful, careful, and done well.',
    'I love to learn. When AI tools came along, I picked them up fast because I could see how much they could help me and the people around me. Now I use them to do more than I could on my own, and I keep learning the new ones as they show up.',
    'I also like passing it on. I taught my mentor, a founder and CEO with 20+ years of experience, to build her firm’s new website with AI.',
  ],
  creds: [
    'B.S. Business Administration, GCU',
    'CAPM, Project Management Institute',
    'AI Fluency, Anthropic',
    'Claude 101, Anthropic',
    '1st place, Harvard Business Simulation',
  ],
};

export const contact = {
  title: ['Got a messy process?', 'Let’s talk.'],
  sub: 'AI implementation, ops, or just a good conversation. I reply within a day.',
  formspree: 'xgobaoqn',
};
