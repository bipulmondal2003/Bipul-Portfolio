/**
 * Single source of truth for every piece of content on the site.
 * Everything here comes from Bipul's CV and GitHub profile. Edit this file to
 * update the portfolio; no component contains hard-coded content.
 */

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Bipul Mondal",
  role: "Full Stack Web Developer",
  title: "Bipul Mondal | Full Stack Web Developer",
  description:
    "Bipul Mondal is a full stack web developer and B.Tech CSE student at Lovely Professional University. He builds AI-powered apps and real-time systems with Next.js, TypeScript, Node.js and MongoDB.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
  email: "rajmondal3503@gmail.com",
  github: "https://github.com/bipulmondal2003",
  githubUser: "bipulmondal2003",
  linkedin: "https://www.linkedin.com/in/bipul-mondal",
  resume: "/Bipul_Mondal_CV.pdf",
  university: "Lovely Professional University",
} as const;

export const navLinks = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "presence", label: "Online" },
  { id: "education", label: "Education" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * Availability badge in the hero. This is a statement about Bipul, so keep it
 * accurate: edit or set `show: false` to hide the badge.
 */
export const availability = {
  show: true,
  label: "Open to opportunities",
};

/** Rotating line under the name. Each item is something built in a CV project. */
export const roleWords = ["RAG chat apps", "real\u2011time platforms", "ML dashboards", "secure JWT APIs"];

export const hero = {
  headline: "I build full stack products around AI and real‑time systems.",
  intro:
    "Computer science student at Lovely Professional University. I've built a document chat app on vector search, a real-time carpooling platform with 45+ API endpoints, and a model that predicts student performance. All three have their code on GitHub.",
};

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type ProjectId = "rag" | "rideshare" | "analyzer";
export type AccentToken = "path" | "pin" | "glow";

export type Project = {
  id: ProjectId;
  name: string;
  period: string;
  summary: string;
  features: string[];
  stack: string[];
  github: string;
  live?: string;
  /** Colour tokens (see globals.css) for this project's gradient border and glow. */
  accent: [AccentToken, AccentToken];
  /**
   * Optional real screenshot, e.g. { src: "/projects/rag.png", alt: "..." }.
   * Put the file in public/projects/. When set it replaces the diagram preview
   * and zooms on hover.
   */
  image?: { src: string; alt: string; width: number; height: number };
};

export const projects: Project[] = [
  {
    id: "rag",
    name: "Chat with your Document",
    period: "Aug 2026 – Sep 2026",
    summary:
      "A retrieval-augmented generation (RAG) web app. Upload a PDF, DOCX or PPTX and ask questions about it, with each user's documents kept separate from everyone else's.",
    features: [
      "Hybrid retrieval: 768-dimension embeddings in MongoDB Atlas Vector Search combined with keyword search.",
      "Fetches 100+ candidate passages, then keeps the best 30 to build the answer.",
      "Answers stream from the Google Gemini API, and the last 6 chat turns are saved for context.",
      "Sign-in with NextAuth, with strict per-user document isolation.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB Atlas Vector Search",
      "Google Gemini API",
      "NextAuth",
    ],
    github: "https://github.com/bipulmondal2003/Chat-with-your-Document",
    accent: ["path", "glow"],
    live: "https://chat-with-documents-eight.vercel.app",
  },
  {
    id: "rideshare",
    name: "Carpooling & Ride-Sharing System",
    period: "Apr 2026 – May 2026",
    summary:
      "A full stack ride-sharing platform that handles multi-seat bookings, recurring rides and three kinds of users.",
    features: [
      "45+ JWT-secured API endpoints built with Node.js, Express and MongoDB.",
      "Socket.IO powers live seat availability and instant driver–passenger messaging.",
      "Admin tools for automated ride reporting and analytics.",
      "A 5-star trust-score rating system to track reliability and platform safety.",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Socket.IO",
      "JWT",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Jest",
    ],
    github: "https://github.com/bipulmondal2003/Carpooling-and-Ride-Sharing-Platform",
    accent: ["pin", "path"],
    live: "https://rideshare-kwyg.onrender.com/",
  },
  {
    id: "analyzer",
    name: "AI-Powered Student Performance Analyzer",
    period: "Mar 2026 – Apr 2026",
    summary:
      "An analytics tool that evaluates academic metrics to find individual learning gaps and forecast student outcomes.",
    features: [
      "Data pipeline built with Python, Pandas, NumPy and Scikit-learn.",
      "Interactive Streamlit dashboard, with data stored in MySQL.",
      "Tested on 600 student data points: 89% accuracy in performance predictions.",
      "Reduced manual evaluation time by 80% in testing.",
    ],
    stack: [
      "Python",
      "Streamlit",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "MySQL",
      "HTML5",
      "CSS3",
    ],
    github: "https://github.com/bipulmondal2003/Student_Performance_Analyzer",
    accent: ["glow", "pin"],
  },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  heading: "Third-year CSE student who learns by shipping.",
  intro:
    "I'm studying B.Tech in Computer Science and Engineering at Lovely Professional University, after a diploma in Computer Science and Technology at Nalhati Government Polytechnic. I work across the stack: React and Next.js on the front end, Node.js and Express on the back end, MongoDB and MySQL underneath.",
  focus:
    "AI and machine learning take a good share of my project time: a retrieval-augmented chat app over vector search, and a Scikit-learn model that predicts student performance.",
  interests: [
    "Full stack web development",
    "AI and machine learning",
    "Data structures and algorithms",
    "System design",
    "Operating systems",
    "Computer networks",
  ],
  /** Every number here appears in the CV. */
  stats: [
    { value: 250, suffix: "+", label: "competitive programming problems", detail: "LeetCode, Codeforces and GeeksforGeeks" },
    { value: 45, suffix: "+", label: "API endpoints in one project", detail: "JWT-secured, in the Ride-Sharing system" },
    { value: 3, suffix: "", label: "certificates earned", detail: "plus a DSA placement boot camp" },
  ],
  philosophy: [
    {
      title: "Practise the fundamentals daily",
      body: "250+ problems solved with consistent daily practice, plus a DSA placement boot camp in C++ and Java.",
    },
    {
      title: "Build it, test it, ship it",
      body: "Projects use Jest for tests and real hosting: Vercel and Render, not just localhost.",
    },
    {
      title: "Go deeper on the hard parts",
      body: "Vector search, real-time sockets and model evaluation: each project picks one hard problem to learn properly.",
    },
  ],
  goal: "Next, I want to join a team as a software engineer, build full stack products, and go deeper on system design and AI.",
  education: {
    school: "Lovely Professional University",
    degree: "B.Tech, Computer Science and Engineering",
    period: "Aug 2025 – Present",
    score: "CGPA 7.57",
    previous: "Diploma in Computer Science and Technology, Nalhati Government Polytechnic (CGPA 7.82)",
  },
};

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type Skill = {
  name: string;
  /** Project ids (or "dsa" for the boot camp) where this skill is used. */
  usedIn: (ProjectId | "dsa")[];
};

export type SkillGroup = {
  title: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: [
      { name: "C++", usedIn: ["dsa"] },
      { name: "Java", usedIn: ["dsa"] },
      { name: "Python", usedIn: ["analyzer"] },
      { name: "TypeScript", usedIn: ["rag"] },
      { name: "JavaScript", usedIn: ["rideshare"] },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", usedIn: ["rag"] },
      { name: "Next.js", usedIn: ["rag"] },
      { name: "Tailwind CSS", usedIn: ["rag"] },
      { name: "HTML5", usedIn: ["rideshare", "analyzer"] },
      { name: "CSS3", usedIn: ["rideshare", "analyzer"] },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", usedIn: ["rideshare"] },
      { name: "Express.js", usedIn: ["rideshare"] },
      { name: "Socket.IO", usedIn: ["rideshare"] },
      { name: "JWT auth", usedIn: ["rideshare"] },
      { name: "NextAuth", usedIn: ["rag"] },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", usedIn: ["rag", "rideshare"] },
      { name: "Mongoose", usedIn: ["rideshare"] },
      { name: "Atlas Vector Search", usedIn: ["rag"] },
      { name: "MySQL", usedIn: ["analyzer"] },
    ],
  },
  {
    title: "AI/ML & APIs",
    skills: [
      { name: "Google Gemini API", usedIn: ["rag"] },
      { name: "RAG pipelines", usedIn: ["rag"] },
      { name: "Scikit-learn", usedIn: ["analyzer"] },
      { name: "Pandas & NumPy", usedIn: ["analyzer"] },
      { name: "Streamlit", usedIn: ["analyzer"] },
      { name: "Matplotlib", usedIn: ["analyzer"] },
    ],
  },
  {
    title: "Tools & hosting",
    skills: [
      { name: "Jest", usedIn: ["rideshare"] },
      { name: "Vercel", usedIn: ["rag"] },
      { name: "Render", usedIn: ["rideshare"] },
    ],
  },
];

/** Skills listed on the CV that don't map to one of the three featured projects. */
export const otherSkills = [
  "Spring Boot",
  "Git",
  "GitHub",
  "VS Code",
  "Netlify",
  "Figma",
  "Data Structures & Algorithms",
  "Operating Systems",
  "Computer Networks",
  "System Design",
];

export const projectNames: Record<ProjectId | "dsa", string> = {
  rag: "Chat with your Document",
  rideshare: "Ride-Sharing System",
  analyzer: "Performance Analyzer",
  dsa: "DSA boot camp",
};

/**
 * Coding-practice platforms named in the CV. The CV gives no profile URLs, so
 * none are linked. Add a `url` to any entry and it becomes a link on the site.
 */
export const practicePlatforms: { name: string; url?: string }[] = [
  { name: "LeetCode" },
  { name: "Codeforces" },
  { name: "GeeksforGeeks" },
];

/* ------------------------------------------------------------------ */
/* Education, certificates, journey                                    */
/* ------------------------------------------------------------------ */

export const education = [
  {
    school: "Lovely Professional University",
    place: "Phagwara, Punjab",
    degree: "Bachelor of Technology, Computer Science and Engineering",
    period: "Aug 2025 – Present",
    score: "CGPA 7.57",
  },
  {
    school: "Nalhati Government Polytechnic",
    place: "Nalhati, West Bengal",
    degree: "Diploma in Computer Science and Technology",
    period: "Aug 2022 – Jun 2025",
    score: "CGPA 7.82",
  },
  {
    school: "Chandpara High School",
    place: "Chandpara, West Bengal",
    degree: "Intermediate",
    period: "Mar 2021 – Apr 2022",
    score: "88.4%",
  },
];

export const certificates = [
  {
    name: "Full Stack Development with MERN",
    issuer: "Cisco thinkQbator",
    date: "May 2026",
    url: "https://drive.google.com/file/d/1AxND8FNW0KxkqrwMUPM7oo78wU5eljIc/view?usp=sharing",
  },
  {
    name: "Python Skill Up",
    issuer: "GeeksforGeeks",
    date: "Jan 2026",
    url: "https://drive.google.com/file/d/1VZ9wT_sGZ5MRlxTYHbmGhnO45vWEiV5Q/view?usp=sharing",
  },
  {
    name: "C++ Skill Up",
    issuer: "GeeksforGeeks",
    date: "Oct 2025",
    url: "https://drive.google.com/file/d/1EWpnCtuswDa30UpZnIuXKoWErX-LW3Xw/view?usp=sharing",
  },
];

export const training = {
  name: "Data Structures and Algorithms Placement Boot Camp",
  period: "Jun 2026 – Jul 2026",
  summary:
    "Industry-focused DSA training in C++ and Java. Solved problems on arrays, strings, sorting, searching, recursion and dynamic programming.",
  url: "https://drive.google.com/file/d/1eleyudXVUpFSC6aGvYSDTarf0vYVtZr-/view?usp=sharing",
};

export type JourneyItem = {
  date: string;
  title: string;
  kind: "education" | "cert" | "project" | "training";
  detail: string;
};

/** Oldest first. */
export const journey: JourneyItem[] = [
  {
    date: "Mar 2021 – Apr 2022",
    title: "Finished Intermediate at Chandpara High School",
    kind: "education",
    detail: "Scored 88.4%.",
  },
  {
    date: "Aug 2022 – Jun 2025",
    title: "Diploma in Computer Science and Technology",
    kind: "education",
    detail: "Nalhati Government Polytechnic. Graduated with a CGPA of 7.82.",
  },
  {
    date: "Aug 2025",
    title: "Started B.Tech CSE at Lovely Professional University",
    kind: "education",
    detail: "Currently in progress, CGPA 7.57.",
  },
  {
    date: "Oct 2025",
    title: "C++ Skill Up certificate",
    kind: "cert",
    detail: "GeeksforGeeks.",
  },
  {
    date: "Jan 2026",
    title: "Python Skill Up certificate",
    kind: "cert",
    detail: "GeeksforGeeks.",
  },
  {
    date: "Mar – Apr 2026",
    title: "Built the Student Performance Analyzer",
    kind: "project",
    detail: "Python, Scikit-learn and Streamlit, tested on 600 student data points.",
  },
  {
    date: "Apr – May 2026",
    title: "Built the Carpooling & Ride-Sharing System",
    kind: "project",
    detail: "45+ API endpoints and real-time messaging with Socket.IO.",
  },
  {
    date: "May 2026",
    title: "Full Stack Development with MERN certificate",
    kind: "cert",
    detail: "Cisco thinkQbator.",
  },
  {
    date: "Jun – Jul 2026",
    title: "DSA Placement Boot Camp",
    kind: "training",
    detail: "Arrays, strings, recursion, dynamic programming in C++ and Java.",
  },
  {
    date: "Aug – Sep 2026",
    title: "Built Chat with your Document",
    kind: "project",
    detail: "RAG app on MongoDB Atlas Vector Search and Gemini, deployed on Vercel.",
  },
];
