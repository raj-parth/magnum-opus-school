export interface AcademicWing {
  id: string;
  name: string;
  grades: string;
  ageRange: string;
  tagline: string;
  description: string;
  highlights: string[];
  ratio: string;
  image: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  category: 'Admissions' | 'Academics' | 'Events' | 'Circular';
  isNew?: boolean;
  summary: string;
  details: string;
}

export interface FeeTier {
  id: string;
  label: string;
  grades: string;
  nepAge: string;
  registrationFee: number;
  admissionFee: number;
  annualFee: number;
  monthlyTuition: number;
}

export interface TransportZone {
  id: string;
  label: string;
  routes: string;
  monthlyFee: number;
}

export const SCHOOL_INFO = {
  name: 'Magnum Opus School',
  shortName: 'Magnum Opus',
  tagline: 'Excellence in Character, Curiosity & Craft',
  address: 'Fardahani, Pachganwa, Gorakhpur, Uttar Pradesh — 273165',
  landmark: 'Fardahani, Pachganwa, Gorakhpur (PIN 273165)',
  established: '2013',
  session: '2026–27',
  phone: '+91 99353 20056',
  admissionsPhone: '+91 99353 20056',
  email: 'admissions@magnumopusschool.edu.in',
  timings: 'Mon – Sat • 9:00 AM to 3:00 PM (Sun Closed)',
  officeHours: 'Mon – Sat • 9:00 AM to 3:00 PM',
  googleMapsUrl: 'https://share.google/I7Q27LbJiLtZTn4ZE',
  whatsappNumber: '919935320056',
};

export const ANNOUNCEMENTS = [
  'Admissions Open for Academic Session 2026–27 (Nursery to Class XII)',
  'Magnum Opus Merit Scholarship Test — Register Online Before 25th March',
  'Smart Classrooms, Robotics & Composite Science Labs Now Operational at Fardahani Campus',
  'Safe GPS-Enabled Bus Fleet Covering Pachganwa, Fardahani & Gorakhpur Routes',
];

export const ACADEMIC_WINGS: AcademicWing[] = [
  {
    id: 'foundational',
    name: 'Foundational Wing',
    grades: 'Nursery – Class II',
    ageRange: '3 to 8 Years (NEP 2020)',
    tagline: 'Joyful Discovery & Language Fluency',
    description:
      'A warm, sensory-rich environment inspired by Montessori and NEP 2020 play-way pedagogy. Children build strong phonics, early numeracy, fine-motor skills, and social confidence without rote pressure.',
    highlights: [
      'Activity-based learning & storytelling corners',
      'Phonics, spoken English & Hindi foundation',
      'Dedicated indoor play studio & sandpit',
      'Trained mother-teachers with 1:15 care ratio',
    ],
    ratio: '1 : 15',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'preparatory',
    name: 'Preparatory Wing',
    grades: 'Class III – Class V',
    ageRange: '8 to 11 Years',
    tagline: 'Building Curiosity & Structured Thinking',
    description:
      'Transitioning from play to structured inquiry. Students explore science through hands-on experiments, sharpen mental math, and begin foundational computer literacy and creative expression.',
    highlights: [
      'Interactive smart-board visual lessons',
      'Weekly science discovery & reading clubs',
      'Foundational coding, art, music & yoga',
      'Continuous formative assessment (no exam fear)',
    ],
    ratio: '1 : 20',
    image: '/images/smart-classroom.jpg',
  },
  {
    id: 'middle',
    name: 'Middle Wing',
    grades: 'Class VI – Class VIII',
    ageRange: '11 to 14 Years',
    tagline: 'Experiential STEM, Languages & Leadership',
    description:
      'Critical thinking takes center stage. Students work in composite science and robotics labs, participate in Olympiads and debate clubs, and develop independent study habits.',
    highlights: [
      'Hands-on Physics, Chemistry, Biology & Robotics labs',
      'Olympiad, NTSE & logical reasoning enrichment',
      'House system, student council & sports leagues',
      'Skill modules in AI basics & financial literacy',
    ],
    ratio: '1 : 22',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'senior',
    name: 'Senior & Sr. Secondary',
    grades: 'Class IX – Class XII',
    ageRange: '14 to 18 Years',
    tagline: 'Board Mastery & Career Readiness',
    description:
      'Focused academic mentorship across Science, Commerce, and Humanities streams. Small batch sizes, regular mock boards, and career guidance prepare students for top universities and competitive exams.',
    highlights: [
      'Streams: Science (PCM/PCB), Commerce & Humanities',
      'Integrated JEE / NEET / CUET foundation support',
      'Personalized academic tracking & parent reviews',
      'Well-equipped senior labs & reference library',
    ],
    ratio: '1 : 25',
    image: '/images/library.jpg',
  },
];

export const FACILITIES = [
  {
    id: 'smart-class',
    title: 'Smart Digital Classrooms',
    tag: 'Interactive Learning',
    description:
      'Airy, sunlit classrooms equipped with 4K interactive panels, ergonomic furniture, and acoustic comfort.',
    image: '/images/smart-classroom.jpg',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'stem-lab',
    title: 'STEM, Science & Robotics Lab',
    tag: 'Hands-on Innovation',
    description:
      'Modern Physics, Chemistry, Biology, and AI-Robotics workstations for experiential discovery.',
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80',
    span: 'md:col-span-1',
  },
  {
    id: 'library',
    title: 'Central Library & Reading Lounge',
    tag: '6,500+ Volumes',
    description:
      'Quiet reading spaces stocked with curated fiction, encyclopedias, periodicals, and digital e-resources.',
    image: '/images/library.jpg',
    span: 'md:col-span-1',
  },
  {
    id: 'sports',
    title: 'Sports Complex & Yoga Lawn',
    tag: 'Physical Vitality',
    description:
      'Expansive green playground for cricket, football, athletics, badminton, kho-kho, and morning yoga.',
    image:
      'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=80',
    span: 'md:col-span-1',
  },
  {
    id: 'safety',
    title: 'GPS Transport & 24×7 CCTV',
    tag: 'Child-Safe Campus',
    description:
      'Live-tracked buses across Fardahani, Pachganwa & Gorakhpur with female attendants and full campus CCTV.',
    image:
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80',
    span: 'md:col-span-1',
  },
];

export const FEE_TIERS: FeeTier[] = [
  {
    id: 'nursery-kg',
    label: 'Pre-Primary (Nursery, LKG, UKG)',
    grades: 'Nursery – UKG',
    nepAge: '3+ to 5+ Years as on 31 March',
    registrationFee: 500,
    admissionFee: 8500,
    annualFee: 4500,
    monthlyTuition: 1850,
  },
  {
    id: 'primary',
    label: 'Primary (Class I – V)',
    grades: 'Class I – V',
    nepAge: '6+ to 10+ Years as on 31 March',
    registrationFee: 500,
    admissionFee: 10500,
    annualFee: 5500,
    monthlyTuition: 2250,
  },
  {
    id: 'middle',
    label: 'Middle School (Class VI – VIII)',
    grades: 'Class VI – VIII',
    nepAge: '11+ to 13+ Years',
    registrationFee: 500,
    admissionFee: 12000,
    annualFee: 6500,
    monthlyTuition: 2650,
  },
  {
    id: 'secondary',
    label: 'Secondary (Class IX – X)',
    grades: 'Class IX – X',
    nepAge: '14+ to 15+ Years',
    registrationFee: 750,
    admissionFee: 14000,
    annualFee: 7500,
    monthlyTuition: 3100,
  },
  {
    id: 'sr-secondary',
    label: 'Senior Secondary (Class XI – XII)',
    grades: 'Class XI – XII (Sci / Com / Hum)',
    nepAge: '16+ to 17+ Years',
    registrationFee: 750,
    admissionFee: 15500,
    annualFee: 8500,
    monthlyTuition: 3600,
  },
];

export const TRANSPORT_ZONES: TransportZone[] = [
  {
    id: 'none',
    label: 'Self / Parent Drop (No School Bus)',
    routes: 'Campus gate drop & pickup',
    monthlyFee: 0,
  },
  {
    id: 'zone-a',
    label: 'Zone A — Local (0–5 km)',
    routes: 'Fardahani, Pachganwa & nearby villages',
    monthlyFee: 850,
  },
  {
    id: 'zone-b',
    label: 'Zone B — Extended (5–12 km)',
    routes: 'Kauriram Road, Pipraich Link, Chauri Chaura Belt',
    monthlyFee: 1250,
  },
  {
    id: 'zone-c',
    label: 'Zone C — Gorakhpur City (12+ km)',
    routes: 'Gorakhpur City & Major Nodal Points',
    monthlyFee: 1650,
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: 'n1',
    title: 'Admissions Open for Session 2026–27 (Nursery to Class XII)',
    date: '15 Dec 2026',
    category: 'Admissions',
    isNew: true,
    summary:
      'Registration forms are now available online and at the Fardahani campus admission desk from 8:30 AM to 4:00 PM.',
    details:
      'Parents seeking admission for Academic Session 2026–27 may submit the online inquiry form or visit the school office at Fardahani, Pachganwa, Gorakhpur. Sibling discount and early-bird registration benefits apply.',
  },
  {
    id: 'n2',
    title: 'Magnum Opus Merit & Scholarship Assessment 2026',
    date: '10 Dec 2026',
    category: 'Academics',
    isNew: true,
    summary:
      'Up to 50% tuition fee waiver for meritorious students entering Classes V to XI.',
    details:
      'The scholarship assessment tests conceptual clarity in Mathematics, Science, and English. Register at the campus desk or via the online inquiry modal to receive your admit slip.',
  },
  {
    id: 'n3',
    title: 'Annual Science & Innovation Exhibition — "Srijan 2026"',
    date: '02 Dec 2026',
    category: 'Events',
    summary:
      'Students from Classes III to XI will showcase working robotics, solar energy, and water-conservation models.',
    details:
      'All parents and community members from Pachganwa and Gorakhpur are warmly invited to visit the exhibition between 10:00 AM and 1:30 PM at the Main Auditorium.',
  },
  {
    id: 'n4',
    title: 'Winter Uniform & Revised Morning Assembly Schedule',
    date: '25 Nov 2026',
    category: 'Circular',
    summary:
      'Winter school timings (8:30 AM – 2:30 PM) effective from December 1st across all wings.',
    details:
      'In view of morning fog, school buses will operate 30 minutes later than summer timings. Students are requested to wear full winter uniform including school blazer.',
  },
];

export const DISCLOSURE_ITEMS = [
  { label: 'Name of the School', value: 'Magnum Opus School' },
  { label: 'Year of Establishment', value: '2013 (13+ Years of Academic Trust)' },
  { label: 'Location & Address', value: 'Fardahani, Pachganwa, Gorakhpur, U.P. — 273165' },
  { label: 'Curriculum Pattern', value: 'CBSE Pattern (English Medium • Co-Educational)' },
  { label: 'Classes Offered', value: 'Nursery to Class XII (Science, Commerce & Humanities)' },
  { label: 'Campus Safety & Accessibility', value: '100% CCTV, Fire NOC, RO Water & Wheelchair-Accessible Campus' },
  { label: 'Building & Transport Safety', value: 'Certified Earthquake-Resistant Structure & GPS Fleet' },
];

export const TESTIMONIALS = [
  {
    name: 'Dr. Arvind Pandey',
    role: 'Parent of Class VII Student • Pachganwa',
    quote:
      'We used to send our children far into Gorakhpur city for quality schooling. Magnum Opus School right near Fardahani has given us modern smart classrooms, disciplined teachers, and complete peace of mind.',
  },
  {
    name: 'Sunita Tripathi',
    role: 'Parent of Class III Student • Fardahani',
    quote:
      'The teachers here know every child personally. My daughter looks forward to going to school every morning—her spoken English and confidence have transformed in just one year.',
  },
  {
    name: 'Raghavendra Singh',
    role: 'Parent of Class X Student • Gorakhpur',
    quote:
      'The regular weekly assessments, science practicals, and transparent communication from the Principal’s desk make Magnum Opus stand apart from every other school in the belt.',
  },
];
