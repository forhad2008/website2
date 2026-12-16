export type ScheduleKey = 'foundation' | 'academic' | 'ielts';

export interface SampleNoteBlock {
  topic: string;
  explanation: string;
  examples: {english: string; bangla: string}[];
  syllabusTopics: string[];
}

export interface CourseTrack {
  id: string;
  index: string;
  title: string;
  meta: string;
  fee: string;
  seatsLeft: number;
  totalSeats: number;
  startDate: string;
  description: string;
  outcomes: string[];
  sampleNote: SampleNoteBlock;
}

export interface MethodPillar {
  number: string;
  title: string;
  detail: string;
}

export interface BatchSchedule {
  label: string;
  timing: string;
  days: string;
  mode: string;
  focus: string;
  cohortCap: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  institution: string;
  trackLabel: string;
  trackCategory: 'spoken' | 'academic' | 'admission-ielts';
  achievement: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CenterLocationInfo {
  cityLabel: string;
  areaDetail: string;
  landmarkNote: string;
  visitingHours: string;
  googleMapsUrl: string;
}

export interface SiteContent {
  noticeText: string;
  courses: CourseTrack[];
  schedules: Record<ScheduleKey, BatchSchedule>;
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  centerLocation: CenterLocationInfo;
}

export interface QuizQuestion {
  id: string;
  category: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const WHATSAPP_NUMBER_DISPLAY = '+880 1761-440629';
export const WHATSAPP_NUMBER_RAW = '8801761440629';
export const THEME_STORAGE_KEY = 'alauddin-theme-v2';
export const SITE_CONTENT_STORAGE_KEY = 'alauddin-site-content-v1';

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

export const METHOD_PILLARS: MethodPillar[] = [
  {
    number: '01.',
    title: 'বাক্য গঠনের মূল কাঠামো',
    detail:
      'শুধু নিয়ম মুখস্থ না করে কীভাবে Clause, Tense ও Modifier একসাথে যুক্ত হয়ে অর্থবহ বাক্য তৈরি করে, তা হাতে-কলমে শেখানো হয়।',
  },
  {
    number: '02.',
    title: 'প্রতিটি ক্লাসে স্পিকিং প্র্যাকটিস',
    detail:
      'প্রতিটি সেশনে নির্দিষ্ট সময় থাকে স্টোরিটেলিং, প্রশ্নোত্তর ও আলোচনার জন্য—যাতে কথা বলা অভ্যাসে পরিণত হয়।',
  },
  {
    number: '03.',
    title: 'লাইন-বাই-লাইন খাতা দেখা',
    detail:
      'আলাউদ্দিন স্যার নিজে শিক্ষার্থীদের ফ্রি-হ্যান্ড লেখা ও প্যারাগ্রাফের প্রতিটি ভুল চিহ্নিত করে সংশোধন করে দেন।',
  },
  {
    number: '04.',
    title: 'কুমিল্লায় সরাসরি গাইডলাইন ও হোয়াটসঅ্যাপ সাপোর্ট',
    detail:
      'সীমিত আসনের ব্যাচ হওয়ায় ক্লাসের পাশাপাশি হোয়াটসঅ্যাপেও দ্রুত প্রশ্নের উত্তর ও দিকনির্দেশনা পাওয়া যায়।',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'Subject-Verb Agreement',
    prompt: 'Neither of the two students ___ present in yesterday’s class.',
    options: ['were', 'was', 'have been', 'are'],
    correctIndex: 1,
    explanation:
      '"Neither of + plural noun"-এর পর সর্বদা singular verb বসে, তাই সঠিক উত্তর "was"।',
  },
  {
    id: 'q2',
    category: 'Appropriate Preposition',
    prompt: 'She is very good ___ explaining complex grammar rules clearly.',
    options: ['in', 'on', 'at', 'with'],
    correctIndex: 2,
    explanation:
      'কোনো বিষয়ে দক্ষতা বোঝাতে "good at" ব্যবহৃত হয় ("good in" নয়)।',
  },
  {
    id: 'q3',
    category: 'Conditional Sentence',
    prompt: 'If I ___ enough time last week, I would have revised every essay.',
    options: ['have', 'had', 'had had', 'would have'],
    correctIndex: 2,
    explanation:
      'Third Conditional অনুযায়ী main clause-এ "would have + V3" থাকলে if-clause-এ Past Perfect ("had had") বসে।',
  },
  {
    id: 'q4',
    category: 'Natural Spoken English',
    prompt: 'Which response sounds most natural when someone thanks you warmly?',
    options: [
      'No mention please, it is my duty.',
      'You are most welcome, glad I could help.',
      'Thanks to you also very much.',
      'It is ok for me.',
    ],
    correctIndex: 1,
    explanation:
      'দৈনন্দিন ইংরেজিতে "You are most welcome, glad I could help." সবচেয়ে স্বাভাবিক ও মার্জিত উত্তর।',
  },
  {
    id: 'q5',
    category: 'Academic Connectors',
    prompt: '___ the heavy rain in Cumilla, all evening batch students arrived on time.',
    options: ['Although', 'Despite', 'Because', 'However'],
    correctIndex: 1,
    explanation:
      'Noun phrase ("the heavy rain")-এর আগে বিপরীত অর্থ প্রকাশ করতে preposition হিসেবে "Despite" বসে; "Although"-এর পর full clause লাগে।',
  },
  {
    id: 'q6',
    category: 'Inversion & Correlatives',
    prompt: 'Scarcely had the teacher entered the room ___ the students stood up.',
    options: ['than', 'then', 'when', 'while'],
    correctIndex: 2,
    explanation:
      '"Scarcely / Hardly ... when" এবং "No sooner ... than" জোড়া হিসেবে ব্যবহৃত হয়।',
  },
  {
    id: 'q7',
    category: 'Gerund & Preposition',
    prompt: 'I look forward to ___ your written feedback on my essay soon.',
    options: ['receive', 'receiving', 'received', 'have received'],
    correctIndex: 1,
    explanation:
      '"Look forward to", "with a view to" বা "used to"-এর পর preposition থাকায় verb-এর সাথে "-ing" (receiving) বসে।',
  },
  {
    id: 'q8',
    category: 'Right Form of Verbs',
    prompt: 'It is high time we ___ practising spoken English every single day.',
    options: ['start', 'started', 'have started', 'will start'],
    correctIndex: 1,
    explanation:
      '"It is time / It is high time + subject"-এর পর অতীত-রূপ (Past Simple: started) ব্যবহৃত হয়।',
  },
  {
    id: 'q9',
    category: 'Tense & Time Sequence',
    prompt: 'By the time the train reaches Dhaka, we ___ our presentation slides.',
    options: ['finished', 'are finishing', 'will have finished', 'have finished'],
    correctIndex: 2,
    explanation:
      '"By the time + Present Simple" দিয়ে ভবিষ্যতের নির্দিষ্ট সময়ের আগে কাজ শেষ বোঝালে Future Perfect ("will have finished") বসে।',
  },
  {
    id: 'q10',
    category: 'Passive Verb Pattern',
    prompt: 'The classroom projector needs ___ before the morning lecture begins.',
    options: ['repair', 'repaired', 'repairing', 'repairs'],
    correctIndex: 2,
    explanation:
      'বস্তু বা যন্ত্রের ক্ষেত্রে "need + V-ing" (repairing) প্যাসিভ অর্থ ("to be repaired") প্রকাশ করে।',
  },
  {
    id: 'q11',
    category: 'Quantifier Agreement',
    prompt: 'The number of applicants for this scholarship ___ increased significantly this year.',
    options: ['have', 'has', 'are', 'were'],
    correctIndex: 1,
    explanation:
      '"The number of + plural noun"-এর পর সর্বদা singular verb ("has") বসে; "A number of"-এর পর plural verb বসে।',
  },
  {
    id: 'q12',
    category: 'Relative Pronoun',
    prompt: 'The mentor ___ guided me through my IELTS Writing preparation taught in Cumilla.',
    options: ['whom', 'who', 'which', 'whose'],
    correctIndex: 1,
    explanation:
      'এখানে পরের verb "guided"-এর subject হিসেবে ব্যক্তিকে নির্দেশ করছে, তাই "who" বসবে ("whom" object হিসেবে বসে)।',
  },
  {
    id: 'q13',
    category: 'Subjunctive Mood',
    prompt: 'The principal insisted that every candidate ___ on time for the mock test.',
    options: ['arrives', 'arrive', 'arriving', 'to arrive'],
    correctIndex: 1,
    explanation:
      '"Insist / suggest / demand that"-এর পর formal English-এ Subjunctive হিসেবে মূল verb-এর base form ("arrive") বসে।',
  },
  {
    id: 'q14',
    category: 'Vocabulary in Context',
    prompt: 'Even after several setbacks, her ___ determination helped her reach Band 7.5.',
    options: ['fragile', 'unwavering', 'reluctant', 'indifferent'],
    correctIndex: 1,
    explanation:
      '"Unwavering" অর্থ অবিচল বা দৃঢ়—যা বাধার পরও লক্ষ্য অর্জনের সাথে সামঞ্জস্যপূর্ণ।',
  },
  {
    id: 'q15',
    category: 'Parallelism & Precision',
    prompt: 'Which sentence is grammatically accurate and parallel in structure?',
    options: [
      'Success requires daily reading, to write carefully, and speaking practice.',
      'Success requires daily reading, careful writing, and consistent speaking practice.',
      'Success require reading daily, writing carefully, and to speak consistently.',
      'Success requires daily reading, write carefully, and consistent speaking.',
    ],
    correctIndex: 1,
    explanation:
      'Parallel structure অনুযায়ী তিনটি অংশই একই noun-phrase ফর্মে থাকা জরুরি: "daily reading, careful writing, and consistent speaking practice"।',
  },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  noticeText:
    'নতুন ব্যাচে ভর্তি চলছে · কুমিল্লা সেন্টারে ফ্রি লেভেল এসেসমেন্টের জন্য সরাসরি হোয়াটসঅ্যাপে যোগাযোগ করুন',
  courses: [
    {
      id: 'spoken',
      index: '01',
      title: 'Spoken English & Fluency',
      meta: '১২ সপ্তাহ · ছোট ব্যাচ · কুমিল্লা ও অনলাইন',
      fee: '৳২,৫০০ / মাস',
      seatsLeft: 5,
      totalSeats: 16,
      startDate: '১ জানুয়ারি ২০২৭',
      description:
        'জড়তা কাটিয়ে সাবলীলভাবে ইংরেজিতে কথা বলার জন্য নিয়মিত কনভার্সেশন ড্রিল, উচ্চারণ অনুশীলন এবং বাস্তব জীবনের ডায়ালগ প্র্যাকটিস।',
      outcomes: [
        'মনে মনে অনুবাদ না করে সরাসরি ইংরেজিতে চিন্তা ও কথা বলা',
        'প্রেজেন্টেশন, ডিবেট এবং ভাইভা ও ইন্টারভিউ প্রস্তুতি',
        'প্রতিটি ক্লাসে উচ্চারণ ও বাক্য গঠনের তাৎক্ষণিক সংশোধন',
      ],
      sampleNote: {
        topic: 'বাংলায় না ভেবে সরাসরি ইংরেজিতে বাক্য শুরুর ৩টি ফ্রেম',
        explanation:
          'কথা বলার সময় অনেকেই শব্দ খুঁজতে গিয়ে আটকে যান। নিচের ৩টি বাক্য-শুরুর ফ্রেম ব্যবহার করলে আপনার চিন্তা ও কথা বলার গতি তাৎক্ষণিক বাড়বে:',
        examples: [
          {
            english: 'From my perspective, the main challenge is...',
            bangla: 'আমার দৃষ্টিভঙ্গি থেকে মূল চ্যালেঞ্জটি হলো...',
          },
          {
            english: 'What I mean to say is that...',
            bangla: 'আমি আসলে যা বোঝাতে চাচ্ছি তা হলো...',
          },
          {
            english: 'To put it simply, we need to focus on...',
            bangla: 'সহজ কথায় বলতে গেলে, আমাদের গুরুত্ব দিতে হবে...',
          },
        ],
        syllabusTopics: [
          'Core Tense in Real Conversation (বাংলা থেকে অনুবাদ ছাড়া)',
          'Pronunciation & Connected Speech Basics',
          'Everyday Situations, Job Viva & Presentation Drills',
          '150 High-Frequency Spoken Collocations',
        ],
      },
    },
    {
      id: 'hsc',
      index: '02',
      title: 'HSC & Academic Grammar',
      meta: 'বোর্ড সিলেবাস · ফ্রি-হ্যান্ড রাইটিং · সাপ্তাহিক পরীক্ষা',
      fee: '৳২,০০০ / মাস',
      seatsLeft: 6,
      totalSeats: 20,
      startDate: '৫ জানুয়ারি ২০২৭',
      description:
        'Clause, Modifier, Connector এবং ফ্রি-হ্যান্ড রাইটিংয়ের শক্ত ভিত্তি গড়ে তুলুন, যাতে বোর্ড পরীক্ষায় পূর্ণ নম্বর পাওয়া সহজ হয়।',
      outcomes: [
        'SSC ও HSC ইংরেজি গ্রামার এবং কম্পোজিশনের সম্পূর্ণ প্রস্তুতি',
        'নিজের ভাষায় Paragraph, Letter এবং Report লেখার কৌশল',
        'প্রতি সপ্তাহে লিখিত পরীক্ষা ও আলাউদ্দিন স্যারের ব্যক্তিগত মূল্যায়ন',
      ],
      sampleNote: {
        topic: 'HSC Modifier ও Connector পূর্ণ নম্বরের কৌশল',
        explanation:
          'Modifier প্রশ্নে "Pre-modify the noun" মানে Noun-এর ঠিক আগে Adjective বসবে, আর "Use an infinitive" মানে "to + V1" ব্যবহার করতে হবে।',
        examples: [
          {
            english: 'Our country faces [severe] (pre-modify the noun) traffic congestion.',
            bangla: 'Noun-এর আগে বর্ণনামূলক Adjective (severe) বসেছে।',
          },
          {
            english: 'We must work together [to solve] (use an infinitive) this issue.',
            bangla: 'উদ্দেশ্য বোঝাতে to + verb-এর base form (to solve) বসেছে।',
          },
          {
            english: 'He worked hard; [consequently], he achieved A+ in English.',
            bangla: 'কারণের ফলাফল বোঝাতে Connector হিসেবে consequently বসেছে।',
          },
        ],
        syllabusTopics: [
          'Right Form of Verbs, Modifiers & Sentence Connectors',
          'Narration, Completing Sentences & Pronoun Reference',
          'Free-Hand Writing Architecture (Paragraph, Report, Email)',
          'Board Question Bank Analysis & Weekly Written Mock',
        ],
      },
    },
    {
      id: 'admission',
      index: '03',
      title: 'University Admission English',
      meta: 'ঢাবি, চবি ও মেডিকেল · প্রিসিশন গ্রামার · ভোকাবুলারি',
      fee: '৳৩,০০০ / মাস',
      seatsLeft: 4,
      totalSeats: 18,
      startDate: '১০ জানুয়ারি ২০২৭',
      description:
        'বিশ্ববিদ্যালয় ভর্তি পরীক্ষার কঠিন প্রশ্নপদ্ধতি, ভোকাবুলারি, এরর ডিটেকশন এবং আনসিন প্যাসেজ সমাধানের বিশেষায়িত প্রস্তুতি।',
      outcomes: [
        'ঢাকা, চট্টগ্রাম, রাজশাহী বিশ্ববিদ্যালয় ও গুচ্ছের বিগত প্রশ্ন বিশ্লেষণ',
        'প্রসঙ্গভিত্তিক Vocabulary, Idioms ও Appropriate Preposition',
        'সময় ধরে মডেল টেস্ট ও প্রতিটি শিক্ষার্থীর দুর্বলতা চিহ্নিতকরণ',
      ],
      sampleNote: {
        topic: 'ভর্তি পরীক্ষার ৩টি কমন ট্র্যাপ (Pinpoint Error)',
        explanation:
          'বিশ্ববিদ্যালয় ভর্তি পরীক্ষায় অনেক সময় একই রকম দেখতে শব্দ বা Inversion নিয়ে বিভ্রান্ত করা হয়। নিচের ৩টি নিয়ম মনে রাখুন:',
        examples: [
          {
            english: 'The number of students IS increasing vs. A number of students ARE present.',
            bangla: '"The number of"-এর পর Singular Verb, কিন্তু "A number of"-এর পর Plural Verb বসে।',
          },
          {
            english: 'I look forward to HEARING from you soon.',
            bangla: 'Prepositional phrase "look forward to / with a view to"-এর পর Verb+ing হয়।',
          },
          {
            english: 'Little DID he know about the upcoming test.',
            bangla: 'বাক্যের শুরুতে Negative adverb (Little, Seldom, Never) থাকলে Auxiliary verb আগে আসে।',
          },
        ],
        syllabusTopics: [
          'DU, CU, RU & GST Previous 15 Years Deep Solve',
          'Parallelism, Dangling Modifier & Subjunctive Rules',
          'Root-Based Vocabulary, Analogy & Appropriate Prepositions',
          'Written Segment Practice (DU Kha/Cha & BUP Focus)',
        ],
      },
    },
    {
      id: 'ielts',
      index: '04',
      title: 'IELTS Intensive Track',
      meta: 'টার্গেট ব্যান্ড ৭.৫+ · রাইটিং রিভিউ · মক স্পিকিং',
      fee: '৳১২,০০০ (পূর্ণ কোর্স)',
      seatsLeft: 3,
      totalSeats: 12,
      startDate: '১৫ জানুয়ারি ২০২৭',
      description:
        'বাংলাদেশি শিক্ষার্থীদের জন্য বিশেষভাবে সাজানো Listening, Reading, Writing Task 1 & 2 এবং ওয়ান-অন-ওয়ান Speaking মক টেস্ট।',
      outcomes: [
        'Academic ও General Writing টাস্কের লাইন-বাই-লাইন কারেকশন',
        'ব্যান্ড স্কোরসহ ৩ ধাপের পূর্ণাঙ্গ মক স্পিকিং ইন্টারভিউ',
        'কম সময়ে কঠিন প্যাসেজ সমাধানের কার্যকর Reading কৌশল',
      ],
      sampleNote: {
        topic: 'IELTS Writing Task 2: Band 7.5 Body Paragraph স্ট্রাকচার',
        explanation:
          'জটিল শব্দ মুখস্থ না করে স্পষ্ট যুক্তি (PEEL Method: Point → Explain → Example → Link) লিখলে Coherence ও Task Response স্কোর দ্রুত বাড়ে:',
        examples: [
          {
            english: 'Point: Investing in public transit directly reduces urban air pollution.',
            bangla: 'মূল পয়েন্টটি প্রথম বাক্যেই পরিষ্কারভাবে উপস্থাপন করুন।',
          },
          {
            english: 'Explain: When reliable buses are available, commuters rely less on private cars.',
            bangla: 'কেন এটি কাজ করে তা সহজ যুক্তিতে ব্যাখ্যা করুন।',
          },
          {
            english: 'Example: Cities that expanded metro lines saw measurable drops in peak emissions.',
            bangla: 'বাস্তবসম্মত একটি উদাহরণ দিয়ে যুক্তিটি প্রমাণ করুন।',
          },
        ],
        syllabusTopics: [
          'Reading: True/False/Not Given & Matching Headings Mastery',
          'Writing Task 1 (Academic Charts/Maps) & Task 2 Essay Types',
          'Speaking Part 1, Cue Card Fluency & Part 3 Abstract Discussion',
          '5 Full-Length Timed Mock Tests with Individual Score Feedback',
        ],
      },
    },
  ],
  schedules: {
    foundation: {
      label: 'Spoken & Foundation',
      timing: 'বিকেল ৪:০০ – ৫:৩০',
      days: 'শনিবার, সোমবার, বুধবার',
      mode: 'সরাসরি (কুমিল্লা) ও লাইভ অনলাইন',
      focus: 'বেসিক গ্রামার, দৈনন্দিন কথোপকথন, ভোকাবুলারি এবং জড়তা কাটানোর অনুশীলন।',
      cohortCap: 'প্রতি ব্যাচে সর্বোচ্চ ১৬ জন শিক্ষার্থী',
    },
    academic: {
      label: 'HSC & Admission',
      timing: 'সন্ধ্যা ৫:৪৫ – ৭:১৫',
      days: 'রবিবার, মঙ্গলবার, বৃহস্পতিবার',
      mode: 'সরাসরি (কুমিল্লা)',
      focus: 'বোর্ড ও ভর্তি পরীক্ষার গ্রামার, আনসিন প্যাসেজ, ফ্রি-হ্যান্ড রাইটিং ও সাপ্তাহিক টেস্ট।',
      cohortCap: 'প্রতি ব্যাচে সর্বোচ্চ ২০ জন শিক্ষার্থী',
    },
    ielts: {
      label: 'IELTS & Executive',
      timing: 'রাত ৭:৩০ – ৯:০০',
      days: 'শনিবার, সোমবার, বুধবার',
      mode: 'সরাসরি (কুমিল্লা) ও হাইব্রিড',
      focus: 'IELTS Writing Task 1 ও 2 ওয়ার্কশপ, রিডিং টেকনিক এবং ওয়ান-অন-ওয়ান স্পিকিং মক।',
      cohortCap: 'প্রতি ব্যাচে সর্বোচ্চ ১২ জন শিক্ষার্থী',
    },
  },
  testimonials: [
    {
      id: 't1',
      name: 'মাহমুদুল হাসান',
      institution: 'কুমিল্লা ভিক্টোরিয়া সরকারি কলেজ · HSC ’24',
      trackLabel: 'HSC & Academic Grammar',
      trackCategory: 'academic',
      achievement: 'HSC ইংরেজিতে ৯২% নম্বর ও A+',
      quote:
        'আগে রাইটিং পার্ট মুখস্থ করতাম বলে পরীক্ষায় কমন না পড়লে লিখতে পারতাম না। আলাউদ্দিন স্যারের ক্লাসে Clause ও ফ্রি-হ্যান্ড রাইটিং শেখার পর নিজেই গুছিয়ে প্যারাগ্রাফ ও রিপোর্ট লিখতে পারি।',
    },
    {
      id: 't2',
      name: 'নুসরাত জাহান তিশা',
      institution: 'কুমিল্লা বিশ্ববিদ্যালয় · স্নাতক শিক্ষার্থী',
      trackLabel: 'IELTS Intensive Track',
      trackCategory: 'admission-ielts',
      achievement: 'Overall Band 7.5 (Writing 7.0, Speaking 7.5)',
      quote:
        'Writing Task 2-তে আমার স্কোর ৫.৫-এ আটকে ছিল। স্যারের লাইন-বাই-লাইন খাতা দেখা এবং মক স্পিকিং সেশনগুলো আমাকে মাত্র ১০ সপ্তাহে ৭.৫ ব্যান্ড পেতে সাহায্য করেছে।',
    },
    {
      id: 't3',
      name: 'রাফিউল ইসলাম',
      institution: 'চাকরিপ্রার্থী ও কর্পোরেট শিক্ষার্থী · কুমিল্লা',
      trackLabel: 'Spoken English & Fluency',
      trackCategory: 'spoken',
      achievement: 'ভাইভা ও প্রেজেন্টেশনে সাবলীল ইংরেজি',
      quote:
        'গ্রামার জানলেও কথা বলার সময় খুব জড়তা কাজ করত। ছোট ব্যাচে প্রতিদিন কথা বলার অনুশীলন থাকায় এখন যেকোনো ইন্টারভিউ বা মিটিংয়ে আত্মবিশ্বাসের সাথে ইংরেজিতে কথা বলতে পারি।',
    },
  ],
  faqs: [
    {
      id: 'f1',
      question: 'কোনো কারণে ক্লাস মিস করলে ব্যাকআপ বা মেকআপ ক্লাসের ব্যবস্থা আছে কি?',
      answer:
        'হ্যাঁ, কোনো শিক্ষার্থী জরুরি কারণে ক্লাসে উপস্থিত থাকতে না পারলে পরবর্তী ব্যাচের সাথে মেকআপ ক্লাস এবং প্রয়োজনীয় লেকচার শিট সংগ্রহ করতে পারেন।',
    },
    {
      id: 'f2',
      question: 'কুমিল্লার বাইরে থেকে কি অনলাইনে ক্লাস করা যাবে?',
      answer:
        'হ্যাঁ, Spoken English ও IELTS-এর হাইব্রিড/অনলাইন ব্যাচে বাংলাদেশের যেকোনো প্রান্ত থেকে জুম/গুগল মিটের মাধ্যমে সরাসরি অংশ নেওয়া যায়।',
    },
    {
      id: 'f3',
      question: 'ভর্তির আগে কি একটি ফ্রি এসেসমেন্ট বা স্যারের সাথে কথা বলা যাবে?',
      answer:
        'অবশ্যই। +880 1761-440629 নম্বরে হোয়াটসঅ্যাপ করে অথবা এই পেজের ফ্রি লেভেল কুইজ দিয়ে আপনার উপযুক্ত ব্যাচ সম্পর্কে জেনে নিতে পারবেন।',
    },
    {
      id: 'f4',
      question: 'প্রতি ব্যাচে কতজন শিক্ষার্থী নেওয়া হয় এবং লেখার খাতা কে মূল্যায়ন করেন?',
      answer:
        'প্রতি ব্যাচে ১২ থেকে সর্বোচ্চ ২০ জন শিক্ষার্থী নেওয়া হয় যাতে সবার প্রতি নজর দেওয়া যায়। প্রতিটি রাইটিং ও সাপ্তাহিক পরীক্ষার খাতা আলাউদ্দিন স্যার নিজেই মূল্যায়ন করেন।',
    },
  ],
  centerLocation: {
    cityLabel: 'কুমিল্লা, বাংলাদেশ (Cumilla, Bangladesh)',
    areaDetail: 'কুমিল্লা শহর কেন্দ্র (বিস্তারিত ঠিকানা ও রুম নম্বর ভর্তির সময় নিশ্চিত করা হয়)',
    landmarkNote: 'কান্দিরপাড় ও সংলগ্ন এলাকা থেকে সহজেই যাতায়াতযোগ্য সরাসরি ক্লাসরুম।',
    visitingHours: 'শনিবার – বৃহস্পতিবার · বিকেল ৩:৩০ – রাত ৯:০০',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cumilla%2C+Bangladesh',
  },
};

export function loadSiteContent(): SiteContent {
  if (typeof window === 'undefined') {
    return DEFAULT_SITE_CONTENT;
  }
  try {
    const raw = window.localStorage.getItem(SITE_CONTENT_STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONTENT;
    const parsed = JSON.parse(raw) as Partial<SiteContent>;
    return {
      noticeText:
        typeof parsed.noticeText === 'string'
          ? parsed.noticeText
          : DEFAULT_SITE_CONTENT.noticeText,
      courses:
        Array.isArray(parsed.courses) && parsed.courses.length > 0
          ? parsed.courses
          : DEFAULT_SITE_CONTENT.courses,
      schedules:
        parsed.schedules &&
        parsed.schedules.foundation &&
        parsed.schedules.academic &&
        parsed.schedules.ielts
          ? parsed.schedules
          : DEFAULT_SITE_CONTENT.schedules,
      testimonials:
        Array.isArray(parsed.testimonials) && parsed.testimonials.length > 0
          ? parsed.testimonials
          : DEFAULT_SITE_CONTENT.testimonials,
      faqs:
        Array.isArray(parsed.faqs) && parsed.faqs.length > 0
          ? parsed.faqs
          : DEFAULT_SITE_CONTENT.faqs,
      centerLocation:
        parsed.centerLocation && parsed.centerLocation.cityLabel
          ? parsed.centerLocation
          : DEFAULT_SITE_CONTENT.centerLocation,
    };
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

export function saveSiteContent(content: SiteContent): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(SITE_CONTENT_STORAGE_KEY, JSON.stringify(content));
}

export function resetSiteContent(): SiteContent {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(SITE_CONTENT_STORAGE_KEY);
  }
  return DEFAULT_SITE_CONTENT;
}
