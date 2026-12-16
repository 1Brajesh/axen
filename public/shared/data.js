// AXEN prototype: handbook content plus one sample member.
// The handbook (AXEN_Member_Handbook.pdf) is the authority when it and the 2019 mockups disagree.
// Everything here is made up for the demo. There is no backend.

export const MISSION = 'Creating a space where, collectively, we empower one another to achieve our dreams.';

export const PRINCIPLES = [
  ['Fun', 'Have a good time.'],
  ['Self-reliant', 'To thine own self be true.'],
  ['Kind', 'Live the Golden Rule. Serve.'],
  ['Curious', 'Know that you know nothing.'],
  ['Proactive', 'Value process and outcome. Celebrate both.'],
  ['Integral', 'Be your word.'],
  ['Accountable', 'Your fault or not, it’s on you.'],
  ['Honest', 'A gift to give and receive.'],
  ['Flexible', 'Do what works.'],
  ['Visionary', 'Today’s dreamers build tomorrow.'],
];

export const MONTHS = [
  ['Jan', 'Health', 'Any health goal, one day to one year.'],
  ['Feb', 'Relationships', 'Friends, family, romance.'],
  ['Mar', 'Skill', '20 hours to basic proficiency.'],
  ['Apr', '30-Day Challenge', 'Do or abstain, 30 days straight.'],
  ['May', 'Creativity', 'Play. Make something.'],
  ['Jun', 'Dream', 'Act on your biggest dream.'],
  ['Jul', 'Financial', 'Start or finish a money goal.'],
  ['Aug', 'One Day', 'Pick it. Finish it in a day.'],
  ['Sep', '30-Day Challenge', 'A new habit, 30 days straight.'],
  ['Oct', 'Fear', 'Do what scares you.'],
  ['Nov', 'Wildcard', 'Anything goes.'],
  ['Dec', 'Unity', 'A goal together, as a club.'],
];

export const GOAL_TYPES = {
  dream:   { label: 'Dream',   what: 'Your life’s primary goal.',            rule: 'Write it. Share it. Break it into years.' },
  yearly:  { label: 'Yearly',  what: 'Your AXEN Goal for this year.',        rule: 'Done by Dec 31. Feeds the Dream.' },
  monthly: { label: 'Monthly', what: 'A themed goal from your Life List.',   rule: 'Builds momentum.' },
  item:    { label: 'Weekly',  what: 'Your AXEN Items: up to 5 actions you’ll take this week.', rule: 'Can’t fail. You flearn or foid.' },
  habit:   { label: 'Daily',   what: 'A habit. Meditate, read, journal, floss.', rule: '5 minutes. Every day.' },
};

export const OUTCOMES = {
  done:   { label: 'Done',    hint: 'You did it.' },
  flearn: { label: 'Flearned', hint: 'Failure + learning. It counts.' },
  foid:   { label: 'Foided',  hint: 'Failure by avoiding. Make the next one smaller.' },
};

export const CATEGORIES = {
  adventure: 'Adventure',
  business:  'Business',
  health:    'Health',
  skills:    'New skills',
  people:    'Relationships',
  creative:  'Creative',
  money:     'Financial',
  growth:    'Personal growth',
};

// The five Levels. "gate" is the milestone you must finish to advance.
export const LEVELS = [
  {
    n: 1, roman: 'I', name: 'Dreams', tag: 'navel gazing', desc: 'Map everything you want.', gate: '150 Life List',
    quote: ['The dreamers of the day are dangerous men, for they may act their dream with open eyes, to make it possible.', 'T.E. Lawrence'],
    milestones: [
      { name: 'Life List', gate: true, about: 'Your bucket list: what you’d do with unlimited time, money and ability.', do: 'Write 150 Life Goals. Pick your Monthly Goals from them.', source: 'John Goddard’s Life List' },
      { name: 'Three Questions', about: 'Five lifetimes: what is each one? You’re a billionaire who keeps working. At what? Your ideal day, five years out.', do: 'Answer all three. Share an excerpt in circle.' },
      { name: '10,000 Miles', about: 'No shortcuts. Just tools and process.', watch: '“Don’t Eat the Marshmallow” (Joachim de Posada) · “The Power of Belief” (Eduardo Briceño)', do: 'Discuss where you eat the marshmallow early, and where your mindset is fixed.' },
      { name: 'Show Up', about: '“80% of success is showing up.” (Woody Allen)', do: 'Attend 5 meetings. Serve as Time Keeper and Scribe.' },
      { name: 'Failure Club', about: 'To speed up success, speed up failure. Go in expecting to fail, and try anyway.', do: 'Fail at something bold: ask for a discount, ask a stranger for $1, or let your circle pick.', source: 'Rejection Therapy' },
    ],
  },
  {
    n: 2, roman: 'II', name: 'Tools', tag: 'what makes us better than most monkeys', desc: 'Build better goals and systems.', gate: 'SMART Goal',
    quote: ['Amateurs sit and wait for inspiration, the rest of us just get up and go to work.', 'Stephen King'],
    milestones: [
      { name: 'Start With Why', about: 'Skip the polite answer. Ask “why?” 5–10 times until you hit the real one.', watch: '“Start With Why” (Simon Sinek)', do: 'Define your Why, How, What. Share it.' },
      { name: 'Personality Type', about: 'Not gospel: a shared language. Lighten up and have fun.', do: 'Take a free Myers-Briggs-style test (about 15 minutes). Share your type.' },
      { name: 'SMART Goal', gate: true, about: 'Turn your dream into a goal you can discuss and track.', do: 'Complete the SMART worksheet. Refine it with your circle. Recite it at every meeting.' },
      { name: 'Be Proactive', about: 'Focus where you have control.', source: 'The 7 Habits of Highly Effective People (Stephen Covey)', do: 'Map your Circle of Influence vs. Circle of Concern.' },
      { name: 'The Obstacle Is the Way', about: '“What stands in the way becomes the way.” (Marcus Aurelius)', source: 'The Obstacle Is the Way (Ryan Holiday)', do: 'List 20+ obstacles to your goal. Keep it: each one is a springboard.' },
    ],
  },
  {
    n: 3, roman: 'III', name: 'Leverage', tag: 'how to be lazy and still do stuff', desc: 'People multiply effort.', gate: 'Mentor / Team',
    quote: ['Give me a place to stand, and a lever long enough, and I will move the world.', 'Archimedes'],
    milestones: [
      { name: 'Mentor / Team', gate: true, about: 'People are the ultimate lever.', do: 'Find a mentor or team. Form Accountability Buddies: you + 2 members who check in weekly.' },
      { name: 'Divergent Thinking', about: 'You’ll never have all the information, so explore every route.', do: 'Write 30+ ways to reach your outcome. Get creative.' },
      { name: 'First Things First', about: 'Set your own priorities before the world sets them for you.', watch: '“Big Rocks” and “First Things First” (Stephen Covey)', do: 'Sort your full to-do list into the Urgent / Important quadrants. Name your big rocks.' },
      { name: 'Pareto Principle', about: '80% of results come from 20% of causes. Less is more.', source: 'The ONE Thing (Gary Keller)', do: 'Share: what one thing makes everything else easier or unnecessary?' },
      { name: 'Compound Effect', about: 'Easy to do, easy not to do. Small choices compound, for better or worse.', source: 'The Slight Edge (Jeff Olson)', do: 'Share: what tiny daily choice pays off big later?' },
    ],
  },
  {
    n: 4, roman: 'IV', name: 'Identity', tag: 'incense, cacao, a little woo woo', desc: 'Face what keeps you stuck.', gate: 'AXEN Profile',
    quote: ['The unexamined life is not worth living.', 'Socrates'],
    milestones: [
      { name: 'AXEN Profile', gate: true, about: 'Surface the drives competing with your goals: biology, upbringing, beliefs, culture.', source: 'Immunity to Change (Robert Kegan & Lisa Laskow Lahey)', do: 'Complete the profile worksheet (ask a Facilitator). Do the book’s exercises.' },
      { name: 'Your Story', about: 'What’s your critical flaw: the outcome you keep choosing? How will you beat it?', do: 'Storyboard your hero’s journey with the Pixar story method. Share it.' },
      { name: 'Vision Board', about: 'Images and words of the life you’re building.', do: 'Make one. Present it. Hang it where you’ll see it daily.' },
    ],
  },
  {
    n: 5, roman: 'V', name: 'Purpose', tag: 'who are you, really?', desc: 'Name your legacy.', gate: 'Living Eulogy',
    quote: ['When I’m old and dying, I plan to look back on my life and say, ‘wow, that was an adventure,’ not, ‘wow, I sure felt safe.’', 'Tom Preston-Werner'],
    milestones: [
      { name: 'Living Eulogy', gate: true, about: 'You lived to 100+. What’s your legacy?', source: 'Tuesdays with Morrie (Mitch Albom) · The Last Lecture (Randy Pausch)', do: 'Write it. Share it.' },
      { name: 'Share Your Life List', do: 'Read all 150+ goals aloud, to AXEN or loved ones.' },
      { name: 'Lead an AXEN', do: 'Lead a meeting with your own exercise. Or start a new AXEN with fellow Level V members.' },
    ],
  },
];

// ---- Other made-up members (names and photos from the 2019 app mockups) ------

// Maya's circle (circles are 4–5 people, per the handbook).
export const CIRCLE = [
  { id: 'peter', name: 'Peter Avis', city: 'Miami, FL', vcity: 'Austin, TX', level: 1, dream: 'Start my own business.',
    items: ['Register my business name with the state.', 'Ask two friends to taste-test my menu.'], last: ['done', 'done'],
    bio: 'Recent college grad and barista, saving up to start my own business. Shoot me a message if you want to shoot some hoops.' },
  { id: 'marian', name: 'Marian Howell', city: 'Hollywood, FL', vcity: 'Denver, CO', level: 3, dream: 'Become a scuba diving pro.',
    items: ['Book my open-water certification dive.', 'Watch two dive-safety videos.'], last: ['flearn', 'done'],
    bio: 'Marine biology nerd. Happiest 30 feet under.' },
  { id: 'caleb', name: 'Caleb Gregory', city: 'Fort Lauderdale, FL', vcity: 'Portland, OR', level: 2, dream: 'Visit all 50 U.S. states.',
    items: ['Plan a road-trip route through the Carolinas.', 'Price a used camper van.', 'Ask my boss for a week off in May.'], last: ['done', 'foid'],
    bio: 'DJ on weekends, map collector always. 23 states down.' },
  { id: 'walter', name: 'Walter Burns', city: 'Boca Raton, FL', vcity: 'Chicago, IL', level: 1, dream: 'Become an extra on a TV show.',
    items: ['Sign up with two casting agencies.'], last: ['foid'],
    bio: 'Accountant by day. Community theater by night.' },
];

// Club founders (each club's Facilitator).
export const CLUB = [
  { id: 'barry', name: 'Barry Fisher', dream: 'Buy a house in Ibiza.' },
  { id: 'cameron', name: 'Cameron Watts', dream: 'Read “War and Peace.”' },
  { id: 'priya', name: 'Priya Shah', initials: true, dream: 'Fund my documentary.' },
];

// Everyone else in Maya's club (AXEN Fort Lauderdale). Circles are made from whoever
// comes each week, so these people share circles with Maya some weeks and not others.
// Made up; no photos, so they show initials.
export const MEMBERS = [
  { id: 'barry', name: 'Barry Fisher', city: 'Fort Lauderdale, FL', vcity: 'Atlanta, GA', level: 5, dream: 'Buy a house in Ibiza.', items: ['Draft the spring kickoff talk.', 'Call two people who missed last month.'], last: ['done', 'done'],
    bio: 'Founded AXEN Fort Lauderdale. Ask him about the burrito rule.' },
  ...[
    ['nina', 'Nina Alvarez', 3, 'Run the Boston Marathon.', ['Run 30 miles this week.', 'Book a sports massage.'], ['done', 'done']],
    ['raj', 'Raj Mehta', 2, 'Launch my budgeting app.', ['Ship the sign-up screen.', 'Interview three beta users.'], ['flearn', 'done']],
    ['rosa', 'Rosa Diaz', 4, 'Open a dance studio.', ['Tour two studio spaces.'], ['done']],
    ['ben', 'Ben Carter', 1, 'Learn to sail.', ['Book a beginner sailing class.'], ['foid']],
    ['aisha', 'Aisha Grant', 2, 'Publish a poetry book.', ['Submit three poems to journals.', 'Write every morning for 20 minutes.'], ['done', 'flearn']],
    ['luis', 'Luis Ortega', 3, 'Become a firefighter.', ['Pass the practice fitness test.'], ['flearn']],
    ['tasha', 'Tasha Reid', 2, 'Pay off my student loans.', ['Ask for a raise.', 'Cancel two subscriptions.'], ['done', 'done']],
    ['omar', 'Omar Haddad', 1, 'Speak Spanish fluently.', ['Do 5 days of Spanish lessons.'], ['done']],
    ['bea', 'Bea Lindqvist', 2, 'Walk the Camino de Santiago.', ['Break in my hiking boots.', 'Walk 10 miles on Saturday.'], ['done', 'foid']],
    ['greg', 'Greg Shaw', 1, 'Build my own canoe.', ['Buy the plans.'], []],
    ['kofi', 'Kofi Mensah', 3, 'Record an album.', ['Finish the demo of track two.', 'Book studio time.'], ['flearn', 'done']],
    ['hana', 'Hana Mori', 1, 'Start a pottery business.', [], [], true],
  ].map(([id, name, level, dream, items, last, fresh]) => ({ id, name, initials: true, city: 'Fort Lauderdale, FL', vcity: 'Virtual', level, dream, items, last, fresh: !!fresh })),
];
// Circles at the last meeting (Maya's is CIRCLE above). Bea, Greg and Kofi missed it; Hana is new.
export const LAST_CIRCLES = [['maya', 'peter', 'marian', 'caleb', 'walter'], ['barry', 'nina', 'raj', 'rosa'], ['ben', 'aisha', 'luis', 'tasha', 'omar']];
// How often each person has served each role: [Time Keeper, Scribe, Accountability Caller].
// The app suggests whoever has served a role least.
export const ROLE_COUNTS = {
  peter: [2, 4, 0], marian: [2, 3, 3], caleb: [1, 2, 2], walter: [0, 1, 1], barry: [9, 8, 9],
  nina: [3, 2, 4], raj: [1, 0, 2], rosa: [5, 4, 4], ben: [0, 0, 1], aisha: [2, 1, 0], luis: [1, 3, 2],
  tasha: [2, 2, 1], omar: [0, 1, 0], bea: [2, 3, 2], greg: [0, 0, 0], kofi: [2, 1, 3],
};

// ---- Clubs --------------------------------------------------------------------
// You join a club. It meets every week; the founder is its Facilitator and runs the
// meeting, and circles of 4–5 are made on the night from whoever comes (the handbook).
// In-person clubs meet in a city. Virtual clubs meet on video (circles are breakout
// rooms), and anyone can join any of them. Virtual times are set in the Facilitator's
// time zone (tz, wd = weekday 0–6 from Sunday, h, m) and shown in each person's own.
// Places and clubs are made up.
export const CLUBS = [
  { id: 'c3', name: 'AXEN Fort Lauderdale', kind: 'person', city: 'Fort Lauderdale, FL', place: 'Riverside Library, community room', day: 'Tuesdays', time: '7:00 PM', facilitator: 'barry', members: 18 },
  { id: 'c8', name: 'AXEN Fort Lauderdale North', kind: 'person', city: 'Fort Lauderdale, FL', place: 'Flagler Village co-working loft', day: 'Thursdays', time: '7:30 PM', facilitator: 'cameron', members: 9 },
  { id: 'c7', name: 'AXEN Miami', kind: 'person', city: 'Miami, FL', place: 'Little Havana community center', day: 'Wednesdays', time: '6:30 PM', facilitator: 'priya', members: 14 },
  { id: 'v12', name: 'AXEN Virtual · Tuesday Evenings', kind: 'virtual', tz: 'America/New_York', wd: 2, h: 19, m: 0, facilitator: 'barry', members: 18 },
  { id: 'v4', name: 'AXEN Virtual · Saturday Mornings', kind: 'virtual', tz: 'America/Los_Angeles', wd: 6, h: 9, m: 0, facilitator: 'cameron', members: 11 },
  { id: 'v9', name: 'AXEN Virtual · Monday Evenings', kind: 'virtual', tz: 'America/Chicago', wd: 1, h: 18, m: 30, facilitator: 'priya', members: 8 },
];
// Maya's club: in person by default. The version sheet can switch the demo to virtual.
export const MY_CLUB = { person: 'c3', virtual: 'v12' };

// ---- The sample member ------------------------------------------------------

const LIFE_LIST = [
  // [text, category, done]
  ['Open my own bakery-café', 'business', false],
  ['Swim with dolphins', 'adventure', false],
  ['Go skydiving', 'adventure', false],
  ['Run a 5K', 'health', true],
  ['Learn conversational Spanish', 'skills', false],
  ['Visit my grandmother’s town in Puerto Rico', 'people', true],
  ['Bake a three-tier wedding cake', 'creative', false],
  ['Sell bread at a farmers market', 'business', true],
  ['Take a pastry course in Paris', 'skills', false],
  ['Write a family cookbook', 'creative', false],
  ['Save six months of expenses', 'money', false],
  ['Learn to make croissants from scratch', 'skills', true],
  ['See the Northern Lights', 'adventure', false],
  ['Hike part of the Appalachian Trail', 'adventure', false],
  ['Sing at an open mic night', 'growth', true],
  ['Host a dinner for 20 people', 'people', true],
  ['Get my food handler certificate', 'business', true],
  ['Learn to surf', 'adventure', false],
  ['Read 25 books in a year', 'growth', false],
  ['Volunteer at a food bank every month for a year', 'people', false],
  ['Teach a kids’ baking class', 'people', false],
  ['Pay off my car', 'money', true],
  ['Do a 30-day no-sugar challenge', 'health', true],
  ['Learn to play the ukulele', 'skills', false],
  ['Go on a silent meditation retreat', 'growth', false],
  ['Travel to Japan', 'adventure', false],
  ['Build a website for my bakery', 'business', false],
  ['Run a half marathon', 'health', false],
  ['Grow my own herbs and tomatoes', 'creative', true],
  ['Take my parents on a cruise', 'people', false],
  ['Write a business plan', 'business', false],
  ['Learn basic bookkeeping', 'money', false],
  ['Take a pottery class', 'creative', false],
  ['Ride in a hot air balloon', 'adventure', false],
  ['Go one month without social media', 'growth', false],
  ['Make a vision board', 'growth', false],
  ['Bake 100 loaves in one weekend', 'business', false],
  ['Get a commercial kitchen rental', 'business', false],
  ['Learn to dance salsa', 'skills', false],
  ['Visit every Florida state park', 'adventure', false],
  ['Write letters to five people who changed my life', 'people', false],
  ['Hold a plank for 3 minutes', 'health', false],
  ['Open a business savings account', 'money', true],
  ['Photograph my bakes for a portfolio', 'creative', false],
  ['Win a baking competition', 'creative', false],
  ['Mentor someone starting a business', 'people', false],
  ['Kayak through the mangroves', 'adventure', true],
  ['Learn to make pan dulce like my abuela', 'skills', false],
  ['Give a 5-minute talk to a room of strangers', 'growth', false],
  ['Invest in an index fund', 'money', false],
  ['Sleep under the stars in the desert', 'adventure', false],
  ['Do a handstand', 'health', false],
  ['Start a supper club with friends', 'people', false],
  ['Make my own sourdough starter and keep it alive a year', 'creative', true],
  ['Learn to drive a stick shift', 'skills', false],
  ['Donate a month of bread to a shelter', 'people', false],
  ['Get a bakery logo designed', 'business', false],
  ['Meditate every day for 100 days', 'health', false],
  ['Go to a cooking school in Italy', 'skills', false],
  ['Take a solo trip', 'adventure', false],
  ['Read my Life List aloud to my family', 'growth', false],
  ['Hire my first employee', 'business', false],
];

const MONTHLY = [
  // [goal, outcome for past months]
  ['Walk 10,000 steps a day for a week', 'done'],
  ['Call my sister every Sunday', 'done'],
  ['20 hours of cake decorating practice', 'flearn'],
  ['No takeout for 30 days', 'done'],
  ['Design a first bakery logo', 'done'],
  ['Bake for a pop-up at a friend’s café', 'done'],
  ['Open a business savings account', 'done'],
  ['Repaint the kitchen in one day', 'foid'],
  ['Journal 5 minutes every day', 'done'],
  ['Sing at an open mic night', 'done'],
  ['Learn to make croissants from scratch', 'done'],
  ['Club bake sale for the toy drive', null],
];

// Members take several actions a week (up to MAX_ITEMS), all equal and not tied to a goal.
export const MAX_ITEMS = 5;
const HISTORY = [
  // newest week first; each week: [text, outcome, note], or 'away' for a week the member was away.
  [['Bake 40 loaves for Saturday’s market', 'done', 'Sold out by 11am.'],
    ['Ask the market manager for a corner booth', 'flearn', 'She said no, but the booth list opens in March. I’m on it.'],
    ['Drop off tasting boxes at three cafés', 'done', 'Two asked for prices!'],
    ['Post market photos on Instagram', 'done', ''],
    ['Draft the menu section of my business plan', 'foid', 'Avoided it all week.']],
  [['Price out three commercial kitchen rentals', 'done', 'Cheapest is $22/hour, nights only.'],
    ['Ask a stranger for $1 (Failure Club)', 'flearn', 'Got a no, then a yes on the second try!'],
    ['Order business cards', 'done', ''],
    ['Draft the menu section of my business plan', 'foid', 'Wrote one line.']],
  [['Test two new recipes and get feedback from 5 people', 'done', 'Guava rolls won.'],
    ['Serve as Scribe for my circle', 'done', ''],
    ['Draft the menu section of my business plan', 'foid', 'Didn’t start.']],
  [['Write my Why, How, What', 'done', ''],
    ['Write 20 more Life List goals', 'done', 'Up to 62.'],
    ['Get price quotes for a stand mixer', 'done', ''],
    ['Bake for Mrs. Lee’s retirement party', 'done', 'She cried. Good tears.'],
    ['Visit two bakeries and talk shop', 'done', '']],
  [['Finish the pricing section of my business plan', 'done', '5 of 8 sections now.'],
    ['Bake 30 loaves for the market', 'done', ''],
    ['Ask the bank about a small-business loan', 'flearn', 'Too early for them. I need two years of numbers.'],
    ['Sell a loaf to a stranger online', 'flearn', 'Nobody bit. Photos were too dark.'],
    ['Sign up for a food handler course', 'done', '']],
  [['Run my first bread pop-up at church', 'done', ''],
    ['Call the county about a cottage food permit', 'foid', ''],
    ['Write the marketing section', 'foid', 'Life got busy. Back at it.'],
    ['Bake 20 loaves for the market', 'done', '']],
  [['Bake 30 loaves for the market', 'done', ''],
    ['Make a price list', 'done', ''],
    ['Set up a payment app for the stall', 'done', ''],
    ['Ask Nina to taste-test the sourdough', 'done', ''],
    ['Pitch the bakery idea to my aunt', 'flearn', 'She hated the name. Fair point.']],
  [['Bake 20 loaves for the market', 'done', ''],
    ['Design a logo sketch', 'done', ''],
    ['Bake a gluten-free loaf', 'flearn', 'Brick. Learned to rest the dough longer.'],
    ['Find three suppliers for flour', 'done', ''],
    ['Write the competition section', 'foid', '']],
  [['Sell at the farmers market for the first time', 'done', 'Sold 12 loaves!'],
    ['Make a sign for the stall', 'done', ''],
    ['Ask a friend to share my flyer', 'flearn', 'She forgot. Next time I’ll send it ready to post.'],
    ['Read one book on small business', 'done', '']],
  [['Bake a test batch for the market', 'done', ''],
    ['Apply for a market stall', 'flearn', 'Waitlisted. I learned to apply a month ahead.'],
    ['Write the summary section', 'foid', ''],
    ['Open a separate bank account', 'foid', '']],
  'away',
  [['Write 20 Life List goals', 'done', ''],
    ['Bake for my circle', 'done', 'Everyone wants the guava rolls.'],
    ['Ask Barry how he started his business', 'flearn', 'Missed him. Learned to book a time.']],
];

// Levels progress: done milestones as "level-index" (0-based index within the level).
const MILESTONES_DONE = ['1-0', '1-1', '1-2', '1-3', '1-4', '2-0', '2-1'];

// Local calendar day as YYYY-MM-DD (toISOString would shift evening times to the next UTC day).
// Bump when the saved shape changes: older saved demos then restart from the sample.
export const STATE_VERSION = 5;

const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function seed(now = new Date()) {
  const year = now.getFullYear();
  const yesterday = new Date(now); yesterday.setDate(now.getDate() - 1);
  // History dates: one per past weekly meeting.
  const lastMeeting = previousMeeting(now);
  const weekOf = (i) => { const d = new Date(lastMeeting); d.setDate(d.getDate() - 7 * (i + 1)); return isoDay(d); };
  const history = HISTORY.flatMap((week, i) => week === 'away' ? [] : week.map(([text, outcome, note]) => ({ text, outcome, note, week: weekOf(i) })));
  const away = HISTORY.map((week, i) => week === 'away' ? weekOf(i) : null).filter(Boolean);
  return {
    version: STATE_VERSION,
    member: {
      name: 'Maya Torres',
      photo: 'maya',
      city: 'Fort Lauderdale, FL',
      since: `${year}-08-04`,
      bio: 'Pastry nerd, big sister, early riser. I bake for everyone I love and I want to do it for a living.',
      why: 'I want a place where my neighbors feel at home, the way I felt in my grandmother’s kitchen.',
      how: 'By baking honest food and opening my doors to the community.',
      what: 'A bakery-café that doubles as a neighborhood gathering place.',
      type: 'ENFP',
      typeName: 'Campaigner',
      circle: 'AXEN Fort Lauderdale',
      meetingsAttended: 18,
      roles: { 'Time Keeper': 3, 'Scribe': 2, 'Accountability Caller': 1 },
      nextRole: 'Scribe',
    },
    dream: {
      text: 'I own a bakery-café that feeds my neighborhood and brings people together.',
      years: [
        [year, 'Sell at the farmers market and write my business plan.'],
        [year + 1, 'Rent a commercial kitchen and take catering orders.'],
        [year + 2, 'Run a weekend pop-up with a loyal customer list.'],
        [year + 3, 'Sign a lease and open the doors.'],
      ],
    },
    yearly: {
      text: 'I sell my bread at the Saturday farmers market 24 times and finish my bakery business plan by Dec 31.',
      metric: { label: 'Market days', done: 17, target: 24 },
      smart: {
        S: 'Sell bread at the Saturday farmers market and write a full business plan.',
        M: '24 market days. 8 business plan sections.',
        A: 'I bake Friday nights. I write the plan Sunday mornings, one section at a time.',
        R: 'Proof that people will pay for my bread, and a plan a bank would read.',
        T: `Done by December 31, ${year}.`,
      },
      woop: {
        W: 'Make my bakery real, not just a someday dream.',
        O1: 'Regular customers who ask for me by name, and a plan I’m proud of.',
        O2: 'I put off the paperwork parts because they scare me.',
        P: 'When I want to avoid the plan, I set a 25-minute timer and write one paragraph.',
      },
      log: [
        { date: isoDay(daysAgo(now, 2)), text: 'Market day 17: sold 38 loaves.' },
        { date: isoDay(daysAgo(now, 9)), text: 'Market day 16: rain, sold 20.' },
        { date: isoDay(daysAgo(now, 16)), text: 'Business plan: finished the pricing section (5 of 8).' },
      ],
    },
    // This week's AXEN Items. Last week's foided one was carried over.
    items: {
      set: isoDay(lastMeeting),
      list: [
        { text: 'Email three café owners and ask each for a 20-minute coffee chat.', outcome: null, note: '' },
        { text: 'Draft the menu section of my business plan', outcome: null, note: '', carried: true },
        { text: 'Bake 40 loaves for Saturday’s market', outcome: null, note: '' },
      ],
    },
    history,
    away, // weeks the member told the club they'd be away
    habit: { text: 'Journal for 5 minutes', streak: 12, lastDone: isoDay(yesterday) },
    monthly: MONTHLY.map(([goal, outcome]) => ({ goal, outcome })),
    lifelist: LIFE_LIST.map(([text, cat, done], i) => ({ id: i + 1, text, cat, done })),
    levels: { current: 2, done: MILESTONES_DONE.slice() },
  };
}

function daysAgo(now, n) { const d = new Date(now); d.setDate(d.getDate() - n); return d; }

// Weekly meetings are on Tuesdays at 7pm in this demo.
export const MEETING_DAY = 2;
export const MEETING_HOUR = 19;

export function nextMeeting(now = new Date()) {
  const d = new Date(now);
  d.setHours(MEETING_HOUR, 0, 0, 0);
  let add = (MEETING_DAY - d.getDay() + 7) % 7;
  // A meeting lasts 90 minutes: after that it's next week's.
  if (add === 0 && now.getTime() > d.getTime() + 90 * 60 * 1000) add = 7;
  d.setDate(d.getDate() + add);
  return d;
}

export function previousMeeting(now = new Date()) {
  const d = nextMeeting(now);
  d.setDate(d.getDate() - 7);
  return d;
}

// ---- Facilitator tools (demo) --------------------------------------------------
// When the demo is switched to "View as: Facilitator", Maya facilitates her own circle.
export const ROLES = ['Time Keeper', 'Scribe', 'Accountability Caller'];
export const ROLE_HINTS = {
  'Time Keeper': 'Keeps each person to their time.',
  Scribe: 'Records every AXEN Item and its outcome.',
  'Accountability Caller': 'Checks in mid-week with anyone who’s stuck.',
};
export function seedLead(now = new Date()) {
  const ago = (n) => { const d = new Date(now); d.setDate(d.getDate() - n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  return {
    requests: [
      { rid: 'sam', name: 'Sam Rivera', city: 'Miami, FL', vcity: 'Atlanta, GA', dream: 'Open a food truck.', asked: ago(2), note: 'Met Peter at a pickup game. He said you’re the best club in town.' },
      { rid: 'jo', name: 'Jo Park', city: 'Fort Lauderdale, FL', vcity: 'Seattle, WA', dream: 'Write and publish a children’s book.', asked: ago(0), note: '' },
    ],
    approved: [],
    // Last six meetings, oldest first: 1 = there, 0 = missed.
    attendance: {
      maya: [1, 1, 1, 1, 1, 1], peter: [1, 1, 1, 1, 1, 1], marian: [1, 0, 1, 1, 1, 1], caleb: [1, 1, 1, 1, 1, 1], walter: [1, 1, 0, 1, 1, 1],
      barry: [1, 1, 1, 1, 1, 1], nina: [1, 1, 1, 0, 1, 1], raj: [0, 1, 1, 1, 1, 1], rosa: [1, 1, 1, 1, 1, 1], ben: [1, 0, 1, 0, 1, 1],
      aisha: [1, 1, 1, 1, 1, 1], luis: [1, 1, 0, 1, 1, 1], tasha: [1, 1, 1, 1, 1, 1], omar: [1, 1, 1, 1, 1, 1], bea: [1, 1, 1, 1, 1, 0],
      greg: [1, 0, 1, 1, 0, 0], kofi: [0, 1, 1, 1, 1, 0], hana: [],
    },
    // Co-Facilitators the founder has added, and who's asked to step in for a night.
    cofacs: [], stepIn: null,
    gates: [{ id: 'caleb', level: 2 }], // finished a Level gate, waiting for sign-off
    signed: [],
    nudged: [],
    code: { person: 'FTL-AXEN', virtual: 'VIRTUAL-TUE' },
    venue: '', link: 'meet.example.com/axen-vc12',
    meetings: [],
  };
}

// ---- Coming this week? (demo) --------------------------------------------------
// Members come when they can: weekly is the hope, but life happens. So the app asks
// each week and assumes nothing. a: 'yes' | 'no' | null (hasn't said yet).
export function seedRsvp(week) {
  return {
    week, me: null, why: '', ahead: false, coverAsked: false, cover: null, reminded: false,
    others: {
      peter: { a: 'yes' },
      caleb: { a: 'yes' },
      marian: { a: 'no', why: 'Work trip to Orlando.', out: ['done', 'done'], next: ['Buy a dive log and plan my first two dives.', 'Swim 1,000 yards twice.'] },
      walter: { a: null },
      barry: { a: 'yes' }, nina: { a: 'yes' }, raj: { a: 'yes' }, rosa: { a: 'yes' }, ben: { a: 'yes' }, aisha: { a: 'yes' },
      luis: { a: 'yes' }, omar: { a: 'yes' }, bea: { a: 'yes' }, kofi: { a: 'yes' }, hana: { a: 'yes' },
      tasha: { a: 'no', why: 'My son is sick.' },
      greg: { a: null },
    },
  };
}
// Tonight's circles. Until the Facilitator confirms them, the app keeps proposing
// circles from whoever is coming. extra: people who turned up without saying.
export function seedNight(week) {
  return { week, confirmed: false, circles: null, roles: null, extra: [], opening: [], goalcall: [], done: false };
}
// The Scribe sheet for one meeting. Peter's row is filled in as an example.
export function seedScribe(week) {
  return { week, posted: false, rows: { peter: { out: ['done', 'flearn'], notes: 'Name approved! Friends liked the tacos, not the soup.', next: ['Open a business bank account.', 'Rework the soup recipe.'] } } };
}

// ---- Circle thread and Ask the club (demo) -----------------------------------
// A thread only the circle sees, built around AXEN Items rather than open chat,
// and a club-wide board for asking for help. People outside the circle are made up.
export const POST_KINDS = {
  done: { label: 'Done early', emoji: '✅' },
  stuck: { label: 'Needs a push', emoji: '🆘' },
  checkin: { label: 'Check-in', emoji: '📣' },
  note: { label: 'From the Facilitator', emoji: '📌' },
  away: { label: 'Can’t make it', emoji: '🗓️' },
  items: { label: 'This week’s AXEN Items', emoji: '📝' },
  msg: { label: '', emoji: '' },
};
// "Near me" on Ask the club: places count as near when they're in the same area.
export const AREAS = {
  'South Florida': ['fort lauderdale', 'miami', 'boca raton', 'hollywood', 'plantation', 'wilton manors', 'pompano', 'west palm', 'coral springs'],
};
export const ASK_TAGS = ['Business', 'Food', 'Careers', 'Money', 'Creative', 'Health', 'Tech', 'Languages', 'Other'];
export function seedSocial(now = Date.now()) {
  const h = (n) => now - n * 3600e3;
  return {
    seen: h(20),
    posts: [
      { pid: 'p1', who: 'walter', kind: 'stuck', at: h(3), text: 'Stuck on the casting agencies. The second one wants a demo reel and I don’t have one.', fives: 0, replies: [{ who: 'marian', at: h(2), text: 'My cousin shoots reels on her phone. Want me to ask her?' }] },
      { pid: 'p2', who: 'caleb', kind: 'done', at: h(9), text: 'Route planned! Six stops through the Carolinas, ending at the Outer Banks.', fives: 3, replies: [] },
      { pid: 'p3', who: 'marian', kind: 'checkin', at: h(26), text: 'Mid-week check-in! How’s everyone’s AXEN Item going? Post a ✅ if it’s done or an 🆘 if you’re stuck.', fives: 2, replies: [] },
      { pid: 'p4', who: 'peter', kind: 'msg', at: h(30), text: 'Found a free business-plan template from SCORE. Sharing in case it helps anyone (looking at you, Maya).', fives: 1, replies: [{ who: 'maya', at: h(29), text: 'Thank you!! Downloading it tonight.' }] },
      { pid: 'p5', who: 'barry', kind: 'note', at: h(50), text: 'Great meeting, everyone. Next week is report-back: come ready to share your Done, Flearned or Foided.', fives: 4, replies: [] },
    ],
    fived: [],
    skills: ['Baking', 'Food permits', 'Farmers markets', 'Instagram'],
    asks: [
      { aid: 'mine', mine: true, at: h(30), tag: 'Food', text: 'Has anyone rented a commercial kitchen? What should I watch out for in the contract?',
        offers: [{ name: 'Dana Brooks', where: 'AXEN Fort Lauderdale North', text: 'I rent a shared kitchen in Wilton Manors. Happy to walk you through my contract.' }], accepted: [] },
      // club: true = someone in Maya's own club.
      { aid: 'k1', club: true, name: 'Raj Mehta', where: '', at: h(3), tag: 'Money', skills: ['Bookkeeping'], text: 'Anyone know a good accountant for a tiny startup? Bring me a name on Tuesday?', offers: 1 },
      { aid: 'k2', club: true, name: 'Nina Alvarez', where: '', at: h(20), tag: 'Food', skills: ['Baking'], text: 'Hosting a bake sale for the toy drive. Could someone help me price things and bake a batch?', offers: 0 },
      { aid: 'a1', name: 'Ana Ruiz', where: 'AXEN Fort Lauderdale North', at: h(5), tag: 'Food', skills: ['Food permits', 'Farmers markets'], text: 'Starting a tamale side business. Who knows how Florida’s cottage food and market permits work?', offers: 1 },
      { aid: 'a2', name: 'Priya Shah', where: 'AXEN Miami', at: h(14), tag: 'Money', skills: ['Crowdfunding'], text: 'Looking for someone who has run a Kickstarter. Would you do a 20-minute call?', offers: 2 },
      { aid: 'a3', name: 'Marcus Lee', where: 'AXEN Virtual · Denver, CO', at: h(28), tag: 'Careers', skills: ['Resumes', 'Nursing'], text: 'Switching into nursing. Could someone look over my resume?', offers: 0 },
      { aid: 'a4', name: 'Tom Becker', where: 'AXEN Virtual · Omaha, NE', at: h(52), tag: 'Creative', skills: ['Instagram', 'Photography'], text: 'My pottery shop’s Instagram gets no reach. Anyone good with social media?', offers: 1 },
      { aid: 'a6', name: 'Dev Patel', where: 'AXEN Fort Lauderdale North', at: h(9), tag: 'Health', skills: ['Running'], text: 'Training for my first half marathon. Anyone want to do Saturday morning runs on the beach?', offers: 0 },
      { aid: 'a5', name: 'Leah Kim', where: 'AXEN Fort Lauderdale · alumni', at: h(75), tag: 'Languages', skills: ['Spanish'], text: 'Anyone want to practice Spanish together once a week? I’m a beginner.', offers: 3 },
    ],
    helped: [],
  };
}

// ---- Messages (demo) -----------------------------------------------------------
// A deliberately simple chat: text only, no notifications, deleted after 90 days.
// You can message people in your circle, and anyone whose help offer you accepted
// (or who accepted yours). "Switch to WhatsApp" shares numbers only when both agree.
// Numbers are fictional 555-01xx numbers.
export const CHAT_DAYS = 90;
export function seedChats(now = Date.now()) {
  const h = (n) => now - n * 3600e3;
  return {
    myNumber: '',
    convos: [
      { cid: 'peter', who: 'peter', origin: 'circle', read: h(4), wa: { me: false, them: true }, theirNumber: '+1 954 555 0142', blocked: false,
        auto: 'Deal. Bring it Tuesday and I’ll bring mine.',
        msgs: [
          { from: 'them', at: h(28), text: 'Did you end up using that SCORE template?' },
          { from: 'me', at: h(27), text: 'Yes! Halfway through the market section. It’s really helping.' },
          { from: 'them', at: h(3), text: 'Nice. Want to swap business plans before Tuesday? I’ll read yours if you read mine.' },
          { from: 'sys', at: h(2.9), text: 'Peter wants to switch to WhatsApp.' },
        ] },
      { cid: 'marian', who: 'marian', origin: 'circle', read: h(40), wa: { me: true, them: true }, theirNumber: '+1 954 555 0178', blocked: false,
        msgs: [
          { from: 'them', at: h(60), text: 'Saw your post about the market. Which Saturday market are you at?' },
          { from: 'me', at: h(59), text: 'Las Olas, by the fountain. Come say hi!' },
          { from: 'sys', at: h(58), text: 'You both shared your WhatsApp numbers.' },
          { from: 'them', at: h(57), text: 'Perfect, I’ll message you there.' },
        ] },
    ],
  };
}

// ---- The club: monthly club goal and club wins (demo) -------------------------
// Each month the whole club works toward one shared goal that fits the month's theme.
// Totals and people are made up. [goal, unit, target, club total so far, how to help]
export const CLUB_GOALS = [
  ['Walk 10,000 miles together', 'miles', 10000, 6420, 'Log the miles you walk, run or ride.'],
  ['Write 1,000 thank-you notes', 'notes', 1000, 640, 'Write one to someone who helped you.'],
  ['Practice 2,000 hours of new skills', 'hours', 2000, 1310, 'Log the hours you practice.'],
  ['300 members finish a 30-day challenge', 'finishers', 300, 182, 'Log it when you finish yours.'],
  ['Make 500 things', 'things made', 500, 318, 'Anything counts: a song, a shelf, a cake.'],
  ['Take 1,000 steps toward our dreams', 'dream steps', 1000, 655, 'Log each real step toward your Dream.'],
  ['Save $50,000 together', 'dollars saved', 50000, 31800, 'Log what you put aside this month.'],
  ['Finish 400 one-day goals', 'one-day goals', 400, 251, 'Log it the day you finish.'],
  ['Log 9,000 habit days', 'habit days', 9000, 5720, 'Each day you keep a habit counts.'],
  ['Do 500 brave things', 'brave things', 500, 297, 'Log each thing that scared you.'],
  ['Finish 1,000 goals of any kind', 'goals', 1000, 604, 'Any goal you finish counts.'],
  ['Collect 600 toys for the holiday toy drive', 'toys', 600, 412, 'Bring toys to your club meeting; Facilitators drop them off.'],
];
export const WIN_KINDS = { level: 'Level up', yearly: 'Yearly AXEN Goal', life: 'Life List', monthly: 'Monthly goal', dream: 'Dream step', other: 'Win' };
export function seedClub(now = Date.now()) {
  const h = (n) => now - n * 3600e3;
  return {
    joined: false, mine: 0,
    log: [
      { name: 'Ana Ruiz', where: 'AXEN Fort Lauderdale North', n: 6, note: 'Our tamale customers chipped in!', at: h(5) },
      { name: 'Marcus Lee', where: 'AXEN Virtual', n: 3, note: '', at: h(20) },
      { name: 'Priya Shah', where: 'AXEN Miami', n: 10, note: 'Office collection box worked.', at: h(44) },
    ],
    people: 186,
    wins: [
      { wid: 'w1', who: 'caleb', kind: 'level', at: h(6), text: 'Reached Level III · Leverage. Found a mentor who has driven every scenic byway in the South.', fives: 24 },
      { wid: 'w2', name: 'Priya Shah', where: 'AXEN Miami', kind: 'yearly', at: h(19), text: 'Launched my Kickstarter and hit 120% of the target. Yearly AXEN Goal: done!', fives: 61 },
      { wid: 'w3', name: 'Leah Kim', where: 'AXEN Fort Lauderdale · alumni', kind: 'life', at: h(30), text: 'Crossed off my Life List: ordered a whole dinner in Spanish.', fives: 37 },
      { wid: 'w4', name: 'Tom Becker', where: 'AXEN Virtual · Omaha, NE', kind: 'monthly', at: h(54), text: 'Sold pottery at my first craft fair. That was my Fear month goal, a few weeks late.', fives: 29 },
      { wid: 'w5', name: 'Ana Ruiz', where: 'AXEN Fort Lauderdale North', kind: 'dream', at: h(80), text: 'Got my cottage food license. The tamale business is official.', fives: 48 },
      { wid: 'w6', name: 'Marcus Lee', where: 'AXEN Virtual · Denver, CO', kind: 'level', at: h(120), text: 'Reached Level IV · Identity. Took the AXEN Profile and finally understood why I procrastinate.', fives: 33 },
    ],
    fived: [],
  };
}
