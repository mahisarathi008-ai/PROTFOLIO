export interface DashboardStat {
  id: string;
  label: string;
  techLabel: string;
  value: number;
  decimals: number;
  suffix: string;
  progress: number;
}

export interface SkillCategory {
  category: string;
  focusLabel: string;
  skills: {
    name: string;
    tier: string;
    barWidth: number;
  }[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
}

export interface CompetitionItem {
  name: string;
  level: string;
  context: string;
}

export const PROFILE = {
  name: "SARATHI C M",
  displayTitle: "Sarathi C M",
  tagline: "Information Technology Undergraduate | AI, Cloud & Cybersecurity Enthusiast",
  degree: "B.Tech Information Technology",
  institution: "KPRIET, Coimbatore",
  batch: "2025–2029",
  year: "II Year",
  email: "mahisarathi008@gmail.com",
  phone: "9385974186",
  linkedin: "https://www.linkedin.com/in/sarathi-c-m-b520a2382",
  github: "https://github.com/mahisarathi008-ai",
  profileImagePath: "/assets/aistudio/file_0000000060c48208b629b04504d5c7a0_f3f3beac.jpg",
  summary:
    "Second-year Information Technology undergraduate at KPRIET with certifications in cloud, network security and generative AI. Experience in national-level hackathons and a published patent application on explainable multimodal AI for surgical risk assessment. Focused on turning ideas into working prototypes.",
  interests: [
    {
      title: "Artificial Intelligence & Generative AI",
      detail: "Explainable multimodal models, Google Gemini, and LLM-augmented algorithm design.",
    },
    {
      title: "Cloud Infrastructure",
      detail: "AWS fundamentals, scalable web architecture, and rapid prototype deployment.",
    },
    {
      title: "Cybersecurity & Networks",
      detail: "Network security principles, Fortinet NSE fundamentals, and resilient system design.",
    },
  ],
};

export const DASHBOARD_STATS: DashboardStat[] = [
  {
    id: "cgpa",
    label: "Academic CGPA",
    techLabel: "B.Tech IT Performance",
    value: 7.41,
    decimals: 2,
    suffix: "/10",
    progress: 74.1,
  },
  {
    id: "certs",
    label: "Certifications",
    techLabel: "Cloud, Security & AI",
    value: 6,
    decimals: 0,
    suffix: "",
    progress: 85,
  },
  {
    id: "competitions",
    label: "Competitions",
    techLabel: "National & College",
    value: 3,
    decimals: 0,
    suffix: "",
    progress: 75,
  },
  {
    id: "patent",
    label: "Patent Applications",
    techLabel: "Published Filing",
    value: 1,
    decimals: 0,
    suffix: "",
    progress: 100,
  },
  {
    id: "internship",
    label: "Internship",
    techLabel: "Onsite Industry Training",
    value: 1,
    decimals: 0,
    suffix: "",
    progress: 100,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Programming & Web",
    focusLabel: "Core Implementation Stack",
    skills: [
      { name: "Python", tier: "Primary Language", barWidth: 88 },
      { name: "HTML5", tier: "Semantic Markup", barWidth: 90 },
      { name: "CSS3", tier: "Responsive Styling", barWidth: 85 },
      { name: "JavaScript", tier: "Interactive Logic", barWidth: 84 },
    ],
  },
  {
    category: "Artificial Intelligence",
    focusLabel: "Applied GenAI & Algorithms",
    skills: [
      { name: "Google Gemini", tier: "Generative AI Workflows", barWidth: 86 },
      { name: "LLM-Augmented Algorithm Design", tier: "Automated Design", barWidth: 80 },
    ],
  },
  {
    category: "Cloud & Cybersecurity",
    focusLabel: "Infrastructure & Defense",
    skills: [
      { name: "AWS Fundamentals", tier: "Cloud Foundations", barWidth: 78 },
      { name: "Fortinet NSE 1", tier: "Threat Landscape", barWidth: 82 },
      { name: "Fortinet NSE 2", tier: "Security Evolution", barWidth: 80 },
      { name: "Network Security", tier: "Core Principles", barWidth: 78 },
    ],
  },
  {
    category: "Data & Analytics",
    focusLabel: "Statistical Computing",
    skills: [{ name: "MATLAB Statistics", tier: "Statistical Analysis", barWidth: 76 }],
  },
];

export const FEATURED_PROJECT = {
  index: "Project 01",
  title: "RouteIQ: AI-Powered Dynamic Public Transport Crowd Intelligence",
  meta: "Team of 4 members · Mini Project · Viva: 29-10-2026",
  description:
    "A web platform that predicts and explains bus crowding and helps commuters choose a less-crowded journey.",
  stages: [
    {
      name: "Predict",
      detail: "Forecasts bus crowding levels across scheduled departure windows and corridors.",
    },
    {
      name: "Explain",
      detail: "Surfaces clear, human-readable factors driving predicted passenger congestion.",
    },
    {
      name: "Compare",
      detail: "Contrasts alternative buses and routes side-by-side before boarding.",
    },
    {
      name: "Recommend",
      detail: "Ranks less-crowded travel options using the Smart Travel Score.",
    },
    {
      name: "Simulate",
      detail: "Powers the What-If Planner to test time shifts and alternate corridor choices.",
    },
    {
      name: "Optimize",
      detail: "Balances commuter distribution and supports transport authority fleet planning.",
    },
  ],
  additionalFeatures: [
    "Smart Travel Score",
    "What-If Planner",
    "32-District Tamil Nadu Map",
    "Voice AI",
  ],
  dashboards: [
    {
      role: "Passenger Dashboard",
      summary:
        "View predicted crowd levels, compare routes with Smart Travel Scores, and plan quieter commutes via What-If Planner and Voice AI.",
    },
    {
      role: "Transport Authority Dashboard – City Crowd Map",
      summary:
        "Monitor district-wide congestion hotspots across the 32-district Tamil Nadu map to coordinate dispatch decisions.",
    },
    {
      role: "Admin Dashboard",
      summary:
        "Manage structured trip records, inspect model outputs, and test crowd prediction scenarios.",
    },
  ],
  technologies: ["HTML5", "CSS3", "JavaScript", "Google AI Studio"],
  githubUrl: "https://github.com/akshayaabk29-ui/routeiq-tamilnadu",
  // Configurable live demo URL: set to a deployed URL string when available, or leave null to open the interactive preview modal.
  liveDemoUrl: null as string | null,
};

export const PATENT_DATA = {
  title:
    "Explainable Multimodal AI-Based Dynamic Preoperative Readiness Assessment and Counterfactual Surgical Risk Optimization System",
  applicationNumber: "202641102446 A",
  filedDate: "25/08/2026",
  publishedDate: "04/09/2026",
  journalNumber: "36/2026",
  role: "Co-inventor and Co-applicant",
  team: "Team of 8 members",
  faculty: "Asst. Prof. Aman Tomar",
  department: "Department of Information Technology, KPRIET",
  description:
    "The system generates a patient-specific surgical risk and readiness score from multimodal clinical data, using an explainability engine and counterfactual optimization of modifiable risk factors.",
  highlights: [
    "Multimodal Clinical Fusion",
    "Explainability Engine",
    "Counterfactual Optimization",
    "Preoperative Readiness Scoring",
  ],
};

export const EXPERIENCE_DATA = [
  {
    position: "Python Intern – Training Program",
    company: "Emergewiz Technologies",
    location: "Coimbatore",
    duration: "03 June 2026 – 29 June 2026",
    mode: "Onsite",
    points: [
      "Attended structured Python training covering foundational and intermediate programming workflows.",
      "Learned core Python programming concepts, data structures, and problem-solving patterns.",
      "Completed hands-on practical exercises in an onsite engineering training environment.",
      "Worked on assigned technical tasks and code implementation milestones.",
    ],
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    title: "AWS Training",
    issuer: "Amazon Web Services",
    category: "Cloud Computing",
  },
  {
    title: "Fortinet NSE 1",
    issuer: "Fortinet",
    category: "Cybersecurity",
  },
  {
    title: "Fortinet NSE 2",
    issuer: "Fortinet",
    category: "Network Security",
  },
  {
    title: "Cisco Course",
    issuer: "Cisco",
    category: "Networking",
  },
  {
    title: "MATLAB Statistics",
    issuer: "MathWorks",
    category: "Data & Analytics",
  },
  {
    title: "Introduction to Google Gemini",
    issuer: "Google",
    category: "Generative AI",
  },
  {
    title: "LLM-Augmented Automated Algorithm Design",
    issuer: "Coursework & Research",
    category: "AI & Algorithms",
  },
];

export const COMPETITIONS_DATA: CompetitionItem[] = [
  {
    name: "Adobe Hackathon",
    level: "National Level",
    context: "National-level problem-solving & prototype competition",
  },
  {
    name: "TECHKATHON 2K26",
    level: "National Level",
    context: "National-level technology hackathon",
  },
  {
    name: "IEEE Web Vision",
    level: "College Level",
    context: "Collegiate web design & engineering competition",
  },
];

// Optional contact form endpoint (e.g., Formspree or backend API route).
// Leave empty to prompt direct email fallback without faking a sent status.
export const CONTACT_ENDPOINT = "";
