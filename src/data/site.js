// ============================================================
// SITE CONTENT — edit text here, not inside components.
// 🖼 / 🎬 / 📄 markers = places where you upload your own assets.
// See /public/ASSET_GUIDE.md for exact filenames & folders.
// ============================================================

export const profile = {
  name: "Đoàn Thị Minh Hằng",
  displayName: "Hang Doan",
  role: "Marketing Specialist & Project Leader",
  tagline: "Driven by Data · Powered by Creativity · Executed with Ownership",
  email: "minhhang123.hd@gmail.com",
  phone: "0389 191 122",
  location: "Cầu Giấy, Hanoi, Vietnam",
  linkedin: "#", // 🔗 replace with your LinkedIn URL
  zalo: "#", // 🔗 replace with your Zalo link
  cvFile: "/cv/Hang-Doan-CV.pdf", // 📄 upload your CV PDF to /public/cv/ with this exact name
  avatar: "/images/profile/avatar.jpg", // 🖼 upload to /public/images/profile/
  heroPortrait: "/images/profile/hero-portrait.jpg", // 🖼 full-length or editorial photo
};

export const stats = [
  { value: "3.8/4.0", label: "GPA — Foreign Trade University" },
  { value: "29+", label: "Team members led" },
  { value: "150K+", label: "Highest video views" },
  { value: "3", label: "Co-authored research papers" },
];

export const timeline = [
  {
    period: "Feb 2026 – Jun 2026",
    role: "Marketing Lead",
    org: "Sky Pacific Education",
  },
  {
    period: "Jan 2026 – Feb 2026",
    role: "Project Leader",
    org: 'Workshop "Sắc – Chạm Màu Việt"',
  },
  {
    period: "Jun 2025 – Oct 2025",
    role: "Lead, Multimedia & Event",
    org: "TEDxFTU Hanoi 2025",
  },
  {
    period: "Aug 2024 – Sep 2025",
    role: "Vice Head of Communication",
    org: "FTU Student Union",
  },
];

export const education = {
  degree: "B.A. International Business",
  school: "Foreign Trade University (FTU)",
  period: "2023 – 2027",
  gpa: "3.8 / 4.0",
  scholarships: ["LOTTE Corporate Scholarship", "SCG Corporate Scholarship", "Academic Excellence Scholarship"],
  topCourses: [
    { name: "Project Management", score: "4.0" },
    { name: "Principles of Management", score: "4.0" },
    { name: "Branding in IB", score: "4.0" },
    { name: "International Marketing", score: "4.0" },
  ],
  awards: [
    "Top 32 — IC Master: The Communication Talent 2026",
    "Top 5 — CE Hackathon 2024 (Circular Economy)",
    "Runner-up — Freshman Reportage Contest 2023",
    "City-level '5 Merits' Student, 2024–2025",
  ],
};

export const skills = {
  core: [
    "Project Management",
    "Cross-functional Alignment",
    "Content Strategy",
    "Brand Design",
    "Event Execution",
    "Market Research",
  ],
  tools: {
    Management: ["Notion", "Trello", "Excel (Gantt Chart)", "Google Workspace"],
    "Design & Edit": ["Illustrator", "Photoshop", "Canva", "CapCut"],
  },
  languages: [
    { name: "English", level: "B2 — reading/report translation, working toward C1" },
    { name: "Chinese", level: "HSK 4" },
  ],
};

export const contactCTA = {
  heading: "Let's build something worth showing up for.",
  sub: "Open to Marketing, Project Management & Communication roles — internship or full-time.",
};
