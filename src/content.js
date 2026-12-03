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
  sub: 'With AI, a lot of curiosity, and a habit of doing the right thing when nobody’s checking.',
};

// Logo strip. `tag` shows on hover so nobody gets the wrong idea.
// To use a real logo later, add `logo: '/logos/file.svg'`.
export const places = [
  { name: 'Freeway', tag: 'Contract' },
  { name: 'Compass Digital Strategies', tag: 'Contract' },
  { name: 'ICT', tag: 'Web design' },
  { name: 'PMI Arizona', tag: 'Volunteer' },
  { name: 'ASU PM Network', tag: 'Volunteer' },
  { name: 'Grand Canyon University', tag: 'Graduate' },
];

export const summit = {
  n: '01',
  kicker: 'AZ Project Management Summit',
  role: 'Volunteer tech lead',
  title: ['Fifteen mistakes', 'nobody saw.'],
  body: 'Two days, 25+ sessions, three tracks, and one person on the tech: me. So I built an audit in Claude that checked the live schedule against every planning doc.',
  after: 'It caught 15 errors before a single attendee did. Then I got one master schedule named, so they stop coming back.',
  rooms: ['Room A · 125 seats', 'Room B', 'Room C'],
  times: ['9:00', '10:30', '1:00', '2:30'],
  // [room index, time index, title, error label?]
  sessions: [
    [0, 0, 'Opening keynote'],
    [1, 0, 'Agile in the real world'],
    [2, 0, 'Risk, plainly'],
    [0, 1, 'AI for PMs', 'Double-booked'],
    [0, 1, 'Leading teams', 'Double-booked'],
    [1, 1, 'Stakeholder mapping'],
    [2, 2, 'Career panel', 'Room never booked'],
    [0, 2, 'Hybrid teams'],
    [1, 3, 'Lessons learned'],
    [0, 3, 'Closing session'],
  ],
  total: 15,
};
