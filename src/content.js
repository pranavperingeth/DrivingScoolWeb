// All public copy, business data, destinations and editorial timings live here.
// Replace tokens including both pairs of braces. Prices and durations are display strings.
export const school = {
  name: '{{SCHOOL_NAME}}',
  address: '{{ADDRESS}}',
  city: '{{CITY}}',
  region: '{{STATE}}',
  postcode: '{{PIN_CODE}}',
  country: 'IN',
  phone: '{{PHONE}}',
  whatsapp: '{{WHATSAPP_NUMBER}}',
  email: '{{EMAIL}}',
  hours: '{{WORKING_HOURS}}',
  url: '{{SITE_URL}}',
  map: '{{MAP_EMBED_URL}}',
  socials: { Instagram: '{{INSTAGRAM_URL}}', YouTube: '{{YOUTUBE_URL}}', Facebook: '{{FACEBOOK_URL}}' },
  story: '{{SCHOOL_STORY}}',
  mission: '{{SCHOOL_MISSION}}',
  reasons: '{{WHY_CHOOSE_US}}',
  team: [
    {
      name: '{{INSTRUCTOR_NAME}}',
      bio: '{{INSTRUCTOR_BIO_AND_CREDENTIALS}}',
      photo: '{{INSTRUCTOR_PHOTO}}',
    },
  ],
  gallery: [
    { src: '{{STUDENT_PHOTO_1}}', alt: '{{STUDENT_CAPTION_1}}' },
    { src: '{{STUDENT_PHOTO_2}}', alt: '{{STUDENT_CAPTION_2}}' },
  ],
  quotes: [{ quote: '{{STUDENT_TESTIMONIAL}}', name: '{{STUDENT_NAME}}' }],
}
export const filled = (v) => !!v && !String(v).includes('{{')
export const brand = filled(school.name) ? school.name : 'Driving School'
export const settings = {
  pinScreens: 4.2,
  changeAt: 0.43,
  carSeconds: 19,
  scooterSeconds: 14,
  minimumMs: 1450,
  dpr: 1.65,
  mobileDpr: 1.15,
  smoke: 26,
  mobileSmoke: 12,
  breakpoint: 760,
}
export const acts = [
  {
    side: 'left',
    label: 'Car training',
    title: ['Own the', 'road.'],
    intro:
      'From your first gear change to the H test. Learn to drive with a steady hand and a little less stress.',
    alt: 'A yellow learner car on a cone-lined H practice track.',
    poster: './drive.png',
    steps: [
      'Start with the seat, mirrors and pedals. Find the clutch bite point and ease into first gear.',
      'Practise smooth stops, turns and reversing. Link them together on the H track.',
      'Take a mock test and review the tricky bits before test day.',
    ],
    facts: [
      ['Lessons', '{{CAR_LESSONS}}'],
      ['Practice time', '{{CAR_PRACTICE_TIME}}'],
    ],
    extras: [
      ['Instructor qualifications', '{{CAR_INSTRUCTOR_CERTIFICATION}}'],
      ['Dual controls', '{{DUAL_CONTROL_CARS}}'],
      ['Flexible slots', '{{CAR_SLOTS}}'],
      ['Licence test support', '{{CAR_TEST_SUPPORT}}'],
    ],
  },
  {
    side: 'right',
    label: 'Two-wheeler training',
    title: ['Find your', 'balance.'],
    intro:
      'Two wheels, one smooth figure eight. Get comfortable with low-speed turns, braking and reading the road.',
    alt: 'A helmeted scooter rider on a figure-eight practice track.',
    poster: './rider.png',
    steps: [
      'Check helmet fit and riding gear. Get to know the brakes, throttle and clutch on geared bikes.',
      'Work on balance at walking pace. Keep both feet up through the figure eight.',
      'Practise mirror checks, signalling and spotting hazards in traffic.',
    ],
    facts: [
      ['Lessons', '{{RIDER_LESSONS}}'],
      ['Practice time', '{{RIDER_PRACTICE_TIME}}'],
    ],
    extras: [
      ['Training vehicles', '{{TWO_WHEELERS}}'],
      ['Gear provided', '{{SAFETY_GEAR}}'],
      ['Flexible slots', '{{RIDER_SLOTS}}'],
      ['Licence test support', '{{RIDER_TEST_SUPPORT}}'],
    ],
  },
]
export const courses = [
  {
    name: 'Car driving',
    copy: 'From pedal basics to reversing into a bay.',
    price: '{{CAR_PRICE}}',
    duration: '{{CAR_DURATION}}',
  },
  {
    name: 'Two-wheeler',
    copy: 'Balance, braking and tight turns on two wheels.',
    price: '{{RIDER_PRICE}}',
    duration: '{{RIDER_DURATION}}',
  },
  {
    name: 'Refresher',
    copy: 'Get back behind the wheel. Revisit parking, junctions and busy roads.',
    price: '{{REFRESHER_PRICE}}',
    duration: '{{REFRESHER_DURATION}}',
  },
  {
    name: 'Licence assistance',
    copy: 'Plan your paperwork, appointments and test day.',
    price: '{{LICENCE_FEE}}',
    duration: '{{LICENCE_TIMELINE}}',
  },
]
export const page = {
  title: brand + ' | Ready, set, drive.',
  description:
    'Explore car and two-wheeler training, refresher lessons and licence assistance with ' +
    brand +
    '. Compare courses and enquire about a slot.',
  nav: [
    ['About us', 'about'],
    ['Courses', 'courses'],
    ['How it works', 'roadmap'],
    ['FAQs', 'faq'],
  ],
  loading: 'Warming up',
  skip: 'Skip to courses',
  home: 'Back to the start',
  sound: 'Horn sound',
  menu: 'Menu',
  contact: 'Get in touch',
  view: 'View course',
  next: 'Next course',
  prev: 'Previous course',
  scroll: 'Scroll to explore',
  pause: 'Pause driving',
  play: 'Resume driving',
  pass: 'PASSED ✔',
  egg: 'Beep beep! Secret horn unlocked.',
  close: 'Close',
  enquire: 'Enquire now',
  odometer: 'Page progress',
  about: 'Meet your co-drivers.',
  aboutLabels: ['Our story', 'Our mission', 'Why choose us'],
  courses: 'Pick your ride.',
  route: 'How it works',
  steps: ['Enquire', 'Learner’s', 'Practice', 'Test', 'Licence'],
  people: 'In the passenger seat',
  gallery: 'Out on the road',
  feedback: 'Student stories',
  faq: 'Before you start',
  questions: [
    [
      'Which course should I choose?',
      'New to driving? Start with the car or two-wheeler course. If you already have a licence and want more practice, choose refresher.',
    ],
    ['What do I bring to my first lesson?', '{{FIRST_LESSON_REQUIREMENTS}}'],
    ['Can I fit lessons around work or college?', '{{SCHEDULING_POLICY}}'],
    ['What’s included in the course fee?', '{{FEE_INCLUSIONS}}'],
    [
      'Will my test look like the animation?',
      'These practice tracks illustrate the H and figure eight. The layout and test sequence can vary by RTO.',
    ],
  ],
  location: 'Find the school',
  map: 'School location on Google Maps',
  hours: 'Working hours',
  contactTitle: 'Let’s get rolling.',
  name: 'Your name',
  phone: 'Phone number',
  course: 'Course',
  phoneHint: 'Enter a valid phone number including the area or country code if needed.',
  chat: 'Chat on WhatsApp',
  send: 'Open WhatsApp',
  gmail: 'Compose in Gmail',
  mail: 'Email the school',
  call: 'Call the school',
  message: 'Hi! I’d like to ask about driving lessons and available slots.',
  enquiry: (name, phone, course) =>
    `Hi! I’m ${name}. I’m interested in ${course}. Can you share the fees and available slots? My phone number is ${phone}.`,
  unavailable: 'The school’s WhatsApp number hasn’t been added yet.',
  signoff: 'Mirror, signal, see you soon.',
  back: 'Back to top',
  chatUrl: 'https://wa.me/',
  gmailUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=',
}
