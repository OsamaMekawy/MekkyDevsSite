/**
 * ============================================================================
 *  MekkyDevs — SITE CONTENT (the only file you need to edit)
 * ============================================================================
 *
 *  Everything the site shows about the academy lives here: contact details,
 *  the WhatsApp number, courses and prices, instructors, testimonials and FAQ.
 *  Every text field has an Arabic (`ar`) and English (`en`) version.
 *
 *  Anything marked `PLACEHOLDER` is sample content and must be replaced with
 *  real details before launch. Search this file for "PLACEHOLDER" to find
 *  them all.
 * ============================================================================
 */

export type Localized = { ar: string; en: string };

export type Course = {
  /** Used in the URL: /ar/courses/<slug>. Lowercase letters, digits and dashes only. */
  slug: string;
  title: Localized;
  /** One or two sentences shown on the course card. */
  summary: Localized;
  /** Longer paragraph shown on the course details page. */
  description: Localized;
  level: "beginner" | "intermediate" | "advanced";
  format: "online" | "offline" | "hybrid";
  durationWeeks: number;
  sessionsPerWeek: number;
  hoursPerSession: number;
  /** Price in `academy.currency`. */
  price: number;
  /** Optional crossed-out price to show a discount. */
  oldPrice?: number;
  /** Highlights the card with a "Most popular" badge. */
  featured?: boolean;
  tags: string[];
  nextStart: Localized;
  prerequisites: Localized;
  outcomes: Localized[];
  syllabus: { title: Localized; topics: Localized }[];
};

export type Instructor = {
  name: Localized;
  role: Localized;
  bio: Localized;
  skills: string[];
  /** Optional photo path under /public, e.g. "/instructors/osama.jpg". Initials are shown when empty. */
  photo?: string;
  links?: { github?: string; linkedin?: string; youtube?: string };
};

export type Testimonial = {
  name: Localized;
  role: Localized;
  courseSlug: string;
  quote: Localized;
  rating: 1 | 2 | 3 | 4 | 5;
};

// ----------------------------------------------------------------------------
//  Academy details & contact
// ----------------------------------------------------------------------------
export const academy = {
  name: { ar: "ميكي ديفز", en: "MekkyDevs" },
  founder: { ar: "أسامة مكاوي", en: "Osama Mekawy" },
  tagline: {
    // PLACEHOLDER: replace with the academy's real tagline.
    ar: "تعلّم البرمجة بشكل عملي، وابدأ مسيرتك كمطوّر محترف",
    en: "Learn to code by building real projects and launch your developer career",
  },
  description: {
    // PLACEHOLDER: replace with a real description of the academy.
    ar: "أكاديمية برمجة عربية بيقودها أسامة مكاوي، بتقدّم كورسات عملية في تطوير الويب والموبايل والباك إند، بمجموعات صغيرة ومتابعة شخصية ومشاريع حقيقية من أول يوم.",
    en: "An Arabic-first coding academy led by Osama Mekawy, offering hands-on web, mobile and backend courses with small groups, personal mentoring and real projects from day one.",
  },
  /** ISO currency code used when formatting prices. */
  currency: "EGP",
  /**
   * WhatsApp number in international format, digits only, no "+" or leading zeros.
   * Example for Egypt: 20 + 1xxxxxxxxx → "201001234567".
   */
  whatsappNumber: "201000000000", // PLACEHOLDER
  phone: "+20 100 000 0000", // PLACEHOLDER
  email: "hello@mekkydevs.com", // PLACEHOLDER
  address: { ar: "القاهرة، مصر — وأونلاين", en: "Cairo, Egypt — and online" }, // PLACEHOLDER
  workingHours: { ar: "يوميًا من 10 صباحًا لـ 10 مساءً", en: "Daily, 10 AM – 10 PM" }, // PLACEHOLDER
  social: {
    // PLACEHOLDER: replace with real links, or delete the ones you don't use.
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    linkedin: "https://linkedin.com/",
  },
  /** Numbers shown in the hero section. PLACEHOLDER: replace with real figures. */
  stats: [
    { value: "500+", label: { ar: "طالب اتعلّموا معانا", en: "Students trained" } },
    { value: "6", label: { ar: "كورسات عملية", en: "Hands-on courses" } },
    { value: "4.9/5", label: { ar: "متوسط تقييم الطلاب", en: "Average student rating" } },
    { value: "70%", label: { ar: "اشتغلوا خلال 6 شهور", en: "Hired within 6 months" } },
  ],
};

// ----------------------------------------------------------------------------
//  Courses & prices — PLACEHOLDER: every course below is sample content.
// ----------------------------------------------------------------------------
export const courses: Course[] = [
  {
    slug: "programming-fundamentals",
    title: { ar: "أساسيات البرمجة بـ Python", en: "Programming Fundamentals with Python" },
    summary: {
      ar: "أول خطوة ليك في عالم البرمجة: تفكير منطقي، حل مشكلات، وأساسيات Python.",
      en: "Your first step into programming: logical thinking, problem solving and Python basics.",
    },
    description: {
      ar: "كورس مصمم للمبتدئين تمامًا. هتتعلم إزاي تفكر زي المبرمج، وتكتب برامج حقيقية بلغة Python، وتبني أساس قوي يساعدك تكمّل في أي مسار بعد كده.",
      en: "Designed for complete beginners. You'll learn to think like a programmer, write real Python programs, and build a solid foundation for any track that comes next.",
    },
    level: "beginner",
    format: "hybrid",
    durationWeeks: 6,
    sessionsPerWeek: 2,
    hoursPerSession: 2,
    price: 2500,
    oldPrice: 3200,
    tags: ["Python", "Problem Solving", "Git"],
    nextStart: { ar: "أول فبراير 2027", en: "February 1, 2027" },
    prerequisites: { ar: "لا يوجد — مناسب لأي حد عنده لابتوب وشغف.", en: "None — just a laptop and curiosity." },
    outcomes: [
      { ar: "تفهم المتغيرات والشروط والتكرار والدوال", en: "Understand variables, conditions, loops and functions" },
      { ar: "تحل مسائل برمجية بأسلوب منظم", en: "Solve programming problems in a structured way" },
      { ar: "تستخدم Git و GitHub لحفظ شغلك", en: "Use Git and GitHub to save your work" },
      { ar: "تبني 3 مشاريع صغيرة كاملة", en: "Build 3 small complete projects" },
    ],
    syllabus: [
      { title: { ar: "مقدمة في البرمجة", en: "Intro to programming" }, topics: { ar: "إزاي الكمبيوتر بيفكر، تجهيز البيئة، أول برنامج", en: "How computers think, setup, your first program" } },
      { title: { ar: "أساسيات Python", en: "Python basics" }, topics: { ar: "المتغيرات، الأنواع، الشروط، التكرار", en: "Variables, types, conditions, loops" } },
      { title: { ar: "الدوال وهياكل البيانات", en: "Functions & data structures" }, topics: { ar: "Lists، Dictionaries، الدوال", en: "Lists, dictionaries, functions" } },
      { title: { ar: "مشروع التخرج", en: "Final project" }, topics: { ar: "مشروع عملي من الفكرة للتنفيذ", en: "A practical project from idea to delivery" } },
    ],
  },
  {
    slug: "web-fundamentals",
    title: { ar: "أساسيات تطوير الويب", en: "Web Development Fundamentals" },
    summary: {
      ar: "HTML و CSS و JavaScript من الصفر لحد ما تبني موقع متجاوب كامل.",
      en: "HTML, CSS and JavaScript from scratch to a complete responsive website.",
    },
    description: {
      ar: "هتتعلم إزاي تبني مواقع ويب حديثة ومتجاوبة مع كل الشاشات، وتضيف لها تفاعل بـ JavaScript، وتنشرها على الإنترنت.",
      en: "Learn to build modern websites that work on every screen, add interactivity with JavaScript, and publish them online.",
    },
    level: "beginner",
    format: "hybrid",
    durationWeeks: 8,
    sessionsPerWeek: 2,
    hoursPerSession: 2,
    price: 3500,
    oldPrice: 4500,
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    nextStart: { ar: "15 فبراير 2027", en: "February 15, 2027" },
    prerequisites: { ar: "معرفة أساسية باستخدام الكمبيوتر.", en: "Basic computer skills." },
    outcomes: [
      { ar: "تبني صفحات ويب متجاوبة باستخدام HTML و CSS", en: "Build responsive pages with HTML and CSS" },
      { ar: "تستخدم Flexbox و Grid باحتراف", en: "Use Flexbox and Grid confidently" },
      { ar: "تكتب JavaScript للتعامل مع الصفحة والبيانات", en: "Write JavaScript to work with the page and data" },
      { ar: "تنشر موقعك على الإنترنت", en: "Deploy your site to the internet" },
    ],
    syllabus: [
      { title: { ar: "HTML الحديث", en: "Modern HTML" }, topics: { ar: "الهيكلة، النماذج، إمكانية الوصول", en: "Structure, forms, accessibility" } },
      { title: { ar: "CSS والتصميم المتجاوب", en: "CSS & responsive design" }, topics: { ar: "Flexbox، Grid، Media Queries", en: "Flexbox, Grid, media queries" } },
      { title: { ar: "JavaScript", en: "JavaScript" }, topics: { ar: "الأساسيات، DOM، Fetch API", en: "Basics, DOM, Fetch API" } },
      { title: { ar: "مشروع: موقع Portfolio", en: "Project: portfolio site" }, topics: { ar: "تصميم وتنفيذ ونشر موقعك الشخصي", en: "Design, build and deploy your own site" } },
    ],
  },
  {
    slug: "frontend-react",
    title: { ar: "تطوير الواجهات بـ React", en: "Frontend Development with React" },
    summary: {
      ar: "ابني تطبيقات ويب احترافية بـ React و Next.js و TypeScript.",
      en: "Build professional web apps with React, Next.js and TypeScript.",
    },
    description: {
      ar: "كورس متقدم للي عنده أساس في JavaScript. هتبني تطبيقات حقيقية بـ React وتتعامل مع APIs وإدارة الحالة، وتتعلم أفضل الممارسات اللي الشركات بتدور عليها.",
      en: "For learners who know JavaScript. You'll build real React apps, work with APIs and state management, and learn the practices companies look for.",
    },
    level: "intermediate",
    format: "online",
    durationWeeks: 10,
    sessionsPerWeek: 2,
    hoursPerSession: 2.5,
    price: 5500,
    oldPrice: 6500,
    featured: true,
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    nextStart: { ar: "أول مارس 2027", en: "March 1, 2027" },
    prerequisites: { ar: "معرفة جيدة بـ HTML و CSS و JavaScript.", en: "Good knowledge of HTML, CSS and JavaScript." },
    outcomes: [
      { ar: "تبني واجهات بمكونات React قابلة لإعادة الاستخدام", en: "Build UIs from reusable React components" },
      { ar: "تتعامل مع APIs وإدارة الحالة", en: "Work with APIs and state management" },
      { ar: "تستخدم TypeScript و Next.js في مشاريع حقيقية", en: "Use TypeScript and Next.js in real projects" },
      { ar: "تجهّز Portfolio قوي للتقديم على الوظائف", en: "Prepare a strong portfolio for job applications" },
    ],
    syllabus: [
      { title: { ar: "أساسيات React", en: "React fundamentals" }, topics: { ar: "JSX، المكونات، Props، State", en: "JSX, components, props, state" } },
      { title: { ar: "Hooks وإدارة الحالة", en: "Hooks & state" }, topics: { ar: "useEffect، Context، Custom Hooks", en: "useEffect, context, custom hooks" } },
      { title: { ar: "TypeScript و Next.js", en: "TypeScript & Next.js" }, topics: { ar: "التوجيه، جلب البيانات، الأداء", en: "Routing, data fetching, performance" } },
      { title: { ar: "مشروع تخرج", en: "Capstone project" }, topics: { ar: "تطبيق كامل منشور على الإنترنت", en: "A complete app deployed online" } },
    ],
  },
  {
    slug: "backend-node",
    title: { ar: "تطوير الباك إند بـ Node.js", en: "Backend Development with Node.js" },
    summary: {
      ar: "صمّم APIs وقواعد بيانات وخدمات آمنة وقابلة للتوسع.",
      en: "Design secure, scalable APIs, databases and services.",
    },
    description: {
      ar: "هتتعلم تبني السيرفر اللي ورا أي تطبيق: REST APIs، قواعد بيانات SQL و NoSQL، التوثيق والصلاحيات، والنشر على السيرفرات.",
      en: "Learn to build the server behind any app: REST APIs, SQL and NoSQL databases, authentication and authorization, and deployment.",
    },
    level: "intermediate",
    format: "online",
    durationWeeks: 10,
    sessionsPerWeek: 2,
    hoursPerSession: 2.5,
    price: 5500,
    tags: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
    nextStart: { ar: "15 مارس 2027", en: "March 15, 2027" },
    prerequisites: { ar: "معرفة جيدة بـ JavaScript.", en: "Good knowledge of JavaScript." },
    outcomes: [
      { ar: "تبني REST APIs منظمة وموثقة", en: "Build well-structured, documented REST APIs" },
      { ar: "تصمم قواعد بيانات وتتعامل معاها", en: "Design and work with databases" },
      { ar: "تطبق التوثيق والصلاحيات بشكل آمن", en: "Implement secure authentication and authorization" },
      { ar: "تنشر تطبيقك على سيرفر حقيقي", en: "Deploy your app to a real server" },
    ],
    syllabus: [
      { title: { ar: "Node.js و Express", en: "Node.js & Express" }, topics: { ar: "السيرفر، التوجيه، Middleware", en: "Servers, routing, middleware" } },
      { title: { ar: "قواعد البيانات", en: "Databases" }, topics: { ar: "PostgreSQL، MongoDB، ORMs", en: "PostgreSQL, MongoDB, ORMs" } },
      { title: { ar: "الأمان والتوثيق", en: "Security & auth" }, topics: { ar: "JWT، الصلاحيات، أفضل الممارسات", en: "JWT, permissions, best practices" } },
      { title: { ar: "النشر والاختبار", en: "Testing & deployment" }, topics: { ar: "الاختبارات، Docker، النشر", en: "Testing, Docker, deployment" } },
    ],
  },
  {
    slug: "flutter-mobile",
    title: { ar: "تطبيقات الموبايل بـ Flutter", en: "Mobile Apps with Flutter" },
    summary: {
      ar: "ابني تطبيقات Android و iOS بكود واحد باستخدام Flutter و Dart.",
      en: "Build Android and iOS apps from a single codebase with Flutter and Dart.",
    },
    description: {
      ar: "من أول Widget لحد نشر التطبيق على المتاجر: تصميم واجهات جميلة، التعامل مع APIs، وتخزين البيانات.",
      en: "From your first widget to publishing on the stores: beautiful UIs, working with APIs, and storing data.",
    },
    level: "intermediate",
    format: "hybrid",
    durationWeeks: 10,
    sessionsPerWeek: 2,
    hoursPerSession: 2.5,
    price: 6000,
    tags: ["Flutter", "Dart", "Firebase"],
    nextStart: { ar: "أول أبريل 2027", en: "April 1, 2027" },
    prerequisites: { ar: "أساسيات البرمجة بأي لغة.", en: "Programming basics in any language." },
    outcomes: [
      { ar: "تبني واجهات موبايل احترافية", en: "Build professional mobile UIs" },
      { ar: "تتعامل مع APIs و Firebase", en: "Work with APIs and Firebase" },
      { ar: "تدير حالة التطبيق بشكل منظم", en: "Manage app state cleanly" },
      { ar: "تنشر تطبيقك على المتاجر", en: "Publish your app to the stores" },
    ],
    syllabus: [
      { title: { ar: "Dart", en: "Dart" }, topics: { ar: "أساسيات اللغة والبرمجة الكائنية", en: "Language basics and OOP" } },
      { title: { ar: "Widgets والتصميم", en: "Widgets & layout" }, topics: { ar: "بناء الواجهات والتنقل", en: "Building UIs and navigation" } },
      { title: { ar: "البيانات والحالة", en: "Data & state" }, topics: { ar: "APIs، Firebase، إدارة الحالة", en: "APIs, Firebase, state management" } },
      { title: { ar: "النشر", en: "Publishing" }, topics: { ar: "تجهيز ونشر التطبيق", en: "Preparing and releasing your app" } },
    ],
  },
  {
    slug: "fullstack-bootcamp",
    title: { ar: "بوتكامب Full-Stack المكثف", en: "Full-Stack Bootcamp" },
    summary: {
      ar: "برنامج مكثف 6 شهور يأهلك لأول وظيفة كمطوّر Full-Stack.",
      en: "An intensive 6-month program that prepares you for your first full-stack job.",
    },
    description: {
      ar: "المسار الكامل من الصفر للاحتراف: Frontend و Backend وقواعد بيانات، مع مشاريع حقيقية، ومراجعة كود، وتجهيز للمقابلات والـ CV.",
      en: "The complete path from zero to job-ready: frontend, backend and databases, with real projects, code reviews, and interview and CV preparation.",
    },
    level: "advanced",
    format: "hybrid",
    durationWeeks: 24,
    sessionsPerWeek: 3,
    hoursPerSession: 3,
    price: 15000,
    oldPrice: 18000,
    tags: ["React", "Node.js", "PostgreSQL", "DevOps"],
    nextStart: { ar: "أول مارس 2027", en: "March 1, 2027" },
    prerequisites: { ar: "التزام وقت كافٍ — مش محتاج خبرة سابقة.", en: "Time commitment — no prior experience required." },
    outcomes: [
      { ar: "تبني تطبيقات ويب كاملة من الألف للياء", en: "Build complete web apps end to end" },
      { ar: "تشتغل في فريق باستخدام Git ومراجعة الكود", en: "Work in a team with Git and code reviews" },
      { ar: "تملك Portfolio فيه 4 مشاريع حقيقية", en: "Own a portfolio with 4 real projects" },
      { ar: "تتجهز للمقابلات التقنية وسوق العمل", en: "Get ready for technical interviews and the job market" },
    ],
    syllabus: [
      { title: { ar: "أساسيات الويب والبرمجة", en: "Web & programming foundations" }, topics: { ar: "HTML، CSS، JavaScript، Git", en: "HTML, CSS, JavaScript, Git" } },
      { title: { ar: "Frontend", en: "Frontend" }, topics: { ar: "React، Next.js، TypeScript", en: "React, Next.js, TypeScript" } },
      { title: { ar: "Backend", en: "Backend" }, topics: { ar: "Node.js، قواعد البيانات، APIs", en: "Node.js, databases, APIs" } },
      { title: { ar: "التجهيز لسوق العمل", en: "Career readiness" }, topics: { ar: "مشروع تخرج، CV، مقابلات تجريبية", en: "Capstone, CV, mock interviews" } },
    ],
  },
];

// ----------------------------------------------------------------------------
//  Instructors — PLACEHOLDER: bios, skills and links are sample content.
// ----------------------------------------------------------------------------
export const instructors: Instructor[] = [
  {
    name: { ar: "أسامة مكاوي", en: "Osama Mekawy" },
    role: { ar: "المؤسس والمدرب الرئيسي", en: "Founder & Lead Instructor" },
    bio: {
      ar: "مهندس برمجيات بخبرة سنين في بناء تطبيقات الويب، ومؤسس ميكي ديفز. شغوف بتبسيط البرمجة ومساعدة الطلاب يوصلوا لأول وظيفة.",
      en: "Software engineer with years of experience building web applications, and the founder of MekkyDevs. Passionate about making programming approachable and helping students land their first job.",
    },
    skills: ["JavaScript", "React", "Node.js", "System Design"],
    links: { github: "https://github.com/", linkedin: "https://linkedin.com/" },
  },
  {
    name: { ar: "كريم عادل", en: "Karim Adel" }, // PLACEHOLDER name
    role: { ar: "مدرب Frontend", en: "Frontend Instructor" },
    bio: {
      ar: "نبذة قصيرة عن المدرب وخبراته والشركات اللي اشتغل فيها.",
      en: "A short bio about the instructor, their experience and the companies they worked with.",
    },
    skills: ["React", "TypeScript", "UI/UX"],
    links: { linkedin: "https://linkedin.com/" },
  },
  {
    name: { ar: "منة سمير", en: "Menna Samir" }, // PLACEHOLDER name
    role: { ar: "مدرب Backend وموبايل", en: "Backend & Mobile Instructor" },
    bio: {
      ar: "نبذة قصيرة عن المدرب وخبراته والشركات اللي اشتغل فيها.",
      en: "A short bio about the instructor, their experience and the companies they worked with.",
    },
    skills: ["Node.js", "Flutter", "Databases"],
    links: { linkedin: "https://linkedin.com/" },
  },
];

// ----------------------------------------------------------------------------
//  Testimonials — PLACEHOLDER: replace with real student reviews (with consent).
// ----------------------------------------------------------------------------
export const testimonials: Testimonial[] = [
  {
    name: { ar: "أحمد محمود", en: "Ahmed Mahmoud" },
    role: { ar: "Frontend Developer", en: "Frontend Developer" },
    courseSlug: "frontend-react",
    quote: {
      ar: "الكورس كان عملي جدًا، وكل أسبوع كنا بنبني حاجة حقيقية. بعد 3 شهور من التخرج اشتغلت أول وظيفة.",
      en: "The course was extremely practical — every week we built something real. I landed my first job three months after graduating.",
    },
    rating: 5,
  },
  {
    name: { ar: "سارة علي", en: "Sara Ali" },
    role: { ar: "طالبة هندسة", en: "Engineering student" },
    courseSlug: "web-fundamentals",
    quote: {
      ar: "أول مرة أحس إن البرمجة سهلة ومفهومة. الشرح بسيط والمتابعة الشخصية فرقت معايا جدًا.",
      en: "For the first time programming felt clear and approachable. The simple explanations and personal follow-up made a huge difference.",
    },
    rating: 5,
  },
  {
    name: { ar: "محمد حسن", en: "Mohamed Hassan" },
    role: { ar: "Full-Stack Developer", en: "Full-Stack Developer" },
    courseSlug: "fullstack-bootcamp",
    quote: {
      ar: "البوتكامب غيّر مساري بالكامل. مراجعة الكود والمقابلات التجريبية جهزوني لسوق العمل بجد.",
      en: "The bootcamp changed my career. Code reviews and mock interviews genuinely prepared me for the job market.",
    },
    rating: 5,
  },
  {
    name: { ar: "نور الدين", en: "Nour Eldin" },
    role: { ar: "Backend Developer", en: "Backend Developer" },
    courseSlug: "backend-node",
    quote: {
      ar: "فهمت إزاي أبني API بشكل احترافي وآمن. المشاريع كانت قريبة جدًا من الشغل الحقيقي.",
      en: "I finally understood how to build professional, secure APIs. The projects were very close to real-world work.",
    },
    rating: 4,
  },
  {
    name: { ar: "مريم خالد", en: "Mariam Khaled" },
    role: { ar: "Mobile Developer", en: "Mobile Developer" },
    courseSlug: "flutter-mobile",
    quote: {
      ar: "نشرت أول تطبيق ليا على Google Play قبل ما الكورس يخلص! تجربة رائعة.",
      en: "I published my first app on Google Play before the course even ended! A fantastic experience.",
    },
    rating: 5,
  },
  {
    name: { ar: "يوسف إبراهيم", en: "Youssef Ibrahim" },
    role: { ar: "طالب ثانوي", en: "High-school student" },
    courseSlug: "programming-fundamentals",
    quote: {
      ar: "بدأت من الصفر ودلوقتي بحل مسائل وببني مشاريع صغيرة لوحدي. شكرًا ميكي ديفز!",
      en: "I started from zero and now I solve problems and build small projects on my own. Thank you MekkyDevs!",
    },
    rating: 5,
  },
];

// ----------------------------------------------------------------------------
//  FAQ — PLACEHOLDER: adjust answers to match the academy's real policies.
// ----------------------------------------------------------------------------
export const faqs: { q: Localized; a: Localized }[] = [
  {
    q: { ar: "هل الكورسات أونلاين ولا حضوري؟", en: "Are the courses online or in person?" },
    a: {
      ar: "عندنا الاتنين. كل كورس مكتوب جنبه نظامه (أونلاين، حضوري، أو مدمج)، والمحاضرات الأونلاين بتكون لايف ومتسجلة.",
      en: "Both. Each course lists its format (online, in person or hybrid), and online sessions are live and recorded.",
    },
  },
  {
    q: { ar: "محتاج خبرة سابقة؟", en: "Do I need prior experience?" },
    a: {
      ar: "لأ لكورسات المبتدئين. ولو مش متأكد تبدأ منين، كلمنا على واتساب ونساعدك تختار.",
      en: "Not for beginner courses. If you're unsure where to start, message us on WhatsApp and we'll help you choose.",
    },
  },
  {
    q: { ar: "هل في شهادة؟", en: "Do I get a certificate?" },
    a: {
      ar: "أيوه، بتاخد شهادة إتمام بعد تسليم مشروع التخرج بنجاح.",
      en: "Yes, you receive a certificate of completion after successfully delivering the final project.",
    },
  },
  {
    q: { ar: "ينفع أدفع بالتقسيط؟", en: "Can I pay in installments?" },
    a: {
      ar: "أيوه، متاح التقسيط على دفعتين أو تلاتة لأغلب الكورسات. تواصل معانا للتفاصيل.",
      en: "Yes, most courses can be paid in two or three installments. Contact us for details.",
    },
  },
  {
    q: { ar: "إيه اللي بيحصل بعد ما أسجل؟", en: "What happens after I register?" },
    a: {
      ar: "فريقنا هيتواصل معاك خلال 24 ساعة على واتساب لتأكيد الحجز وتفاصيل الدفع وميعاد البداية.",
      en: "Our team will contact you on WhatsApp within 24 hours to confirm your seat, payment details and start date.",
    },
  },
];
