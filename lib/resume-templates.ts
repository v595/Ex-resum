// ─── Types ────────────────────────────────────────────────────────────────────

export interface ResumeData {
  personalInfo: {
    photo: string;
    fullName: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    linkedin: string;
    github: string;
    dob: string;
    gender: string;
    summary: string;
  };
  experience: {
    id: string;
    company: string;
    role: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
  }[];
  education: {
    id: string;
    institution: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    gpa: string;
  }[];
  skills: string[];
  languages: { language: string; level: string }[];
  certifications: { name: string; issuer: string; year: string }[];
  projects: { id: string; name: string; description: string; link: string }[];
}

// Rich sample content used only for template gallery previews/mockups —
// never as the builder's starting point, so real users don't have to
// clear out fake data first.
export const sampleResumeData: ResumeData = {
  personalInfo: {
    photo: "",
    fullName: "Your Name",
    title: "Your Job Title",
    email: "you@email.com",
    phone: "+1 555-000-0000",
    location: "City, Country",
    website: "",
    linkedin: "linkedin.com/in/yourname",
    github: "github.com/yourname",
    dob: "15 Jan 1998",
    gender: "Prefer not to say",
    summary:
      "A passionate professional with experience in delivering results. Seeking a challenging role to leverage my skills and grow.",
  },
  experience: [
    {
      id: "1",
      company: "Company Name",
      role: "Job Title",
      startDate: "Jan 2022",
      endDate: "",
      current: true,
      description:
        "• Led key projects and collaborated with cross-functional teams.\n• Increased efficiency by 30% through process improvements.",
    },
    {
      id: "2",
      company: "Previous Company",
      role: "Previous Role",
      startDate: "Jun 2019",
      endDate: "Dec 2021",
      current: false,
      description:
        "• Managed client relationships and delivered on KPIs.\n• Contributed to a 20% revenue growth.",
    },
  ],
  education: [
    {
      id: "1",
      institution: "University Name",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2015",
      endDate: "2019",
      gpa: "3.8",
    },
  ],
  skills: ["Communication", "Leadership", "Problem Solving", "Team Work", "Microsoft Office", "Data Analysis"],
  languages: [
    { language: "English", level: "Native" },
    { language: "Spanish", level: "Conversational" },
  ],
  certifications: [
    { name: "Professional Certification", issuer: "Issuing Organization", year: "2023" },
  ],
  projects: [
    {
      id: "1",
      name: "Sample Project",
      description: "A project that demonstrates skills and achievements.",
      link: "",
    },
  ],
};

// Actual starting point for the builder — every field blank so users see
// real placeholders (not fake data they have to delete first).
export const emptyResumeData: ResumeData = {
  personalInfo: {
    photo: "",
    fullName: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    dob: "",
    gender: "",
    summary: "",
  },
  experience: [
    { id: "1", company: "", role: "", startDate: "", endDate: "", current: false, description: "" },
  ],
  education: [
    { id: "1", institution: "", degree: "", field: "", startDate: "", endDate: "", gpa: "" },
  ],
  skills: [],
  languages: [],
  certifications: [],
  projects: [],
};

// ─── Fonts ─────────────────────────────────────────────────────────────────────
// 50+ font choices for the builder's font picker. Each pairs a display name
// with a CSS font stack ending in a safe generic fallback, so the resume
// never renders blank if a given font isn't installed on the viewer's system.
export interface FontOption {
  name: string;
  stack: string;
}

export const FONT_OPTIONS: FontOption[] = [
  { name: "Arial", stack: "Arial, Helvetica, sans-serif" },
  { name: "Helvetica", stack: "Helvetica, Arial, sans-serif" },
  { name: "Helvetica Neue", stack: "'Helvetica Neue', Helvetica, Arial, sans-serif" },
  { name: "Verdana", stack: "Verdana, Geneva, sans-serif" },
  { name: "Tahoma", stack: "Tahoma, Geneva, sans-serif" },
  { name: "Trebuchet MS", stack: "'Trebuchet MS', sans-serif" },
  { name: "Segoe UI", stack: "'Segoe UI', Tahoma, sans-serif" },
  { name: "Calibri", stack: "Calibri, Candara, sans-serif" },
  { name: "Candara", stack: "Candara, Calibri, sans-serif" },
  { name: "Corbel", stack: "Corbel, sans-serif" },
  { name: "Constantia", stack: "Constantia, serif" },
  { name: "Gill Sans", stack: "'Gill Sans', 'Gill Sans MT', sans-serif" },
  { name: "Century Gothic", stack: "'Century Gothic', sans-serif" },
  { name: "Franklin Gothic Medium", stack: "'Franklin Gothic Medium', 'Arial Narrow', sans-serif" },
  { name: "Lucida Sans", stack: "'Lucida Sans', 'Lucida Sans Unicode', sans-serif" },
  { name: "Lucida Console", stack: "'Lucida Console', Monaco, monospace" },
  { name: "Avenir", stack: "Avenir, 'Avenir Next', sans-serif" },
  { name: "Avenir Next", stack: "'Avenir Next', Avenir, sans-serif" },
  { name: "Futura", stack: "Futura, 'Century Gothic', sans-serif" },
  { name: "Optima", stack: "Optima, sans-serif" },
  { name: "Din Alternate", stack: "'DIN Alternate', sans-serif" },
  { name: "Arial Narrow", stack: "'Arial Narrow', Arial, sans-serif" },
  { name: "Arial Black", stack: "'Arial Black', Arial, sans-serif" },
  { name: "Georgia", stack: "Georgia, 'Times New Roman', serif" },
  { name: "Times New Roman", stack: "'Times New Roman', Times, serif" },
  { name: "Cambria", stack: "Cambria, Georgia, serif" },
  { name: "Garamond", stack: "Garamond, 'Times New Roman', serif" },
  { name: "Book Antiqua", stack: "'Book Antiqua', Palatino, serif" },
  { name: "Palatino", stack: "Palatino, 'Palatino Linotype', serif" },
  { name: "Baskerville", stack: "Baskerville, 'Times New Roman', serif" },
  { name: "Didot", stack: "Didot, Georgia, serif" },
  { name: "Bookman Old Style", stack: "'Bookman Old Style', serif" },
  { name: "Century Schoolbook", stack: "'Century Schoolbook', Georgia, serif" },
  { name: "Charter", stack: "Charter, Georgia, serif" },
  { name: "Rockwell", stack: "Rockwell, Georgia, serif" },
  { name: "Perpetua", stack: "Perpetua, Georgia, serif" },
  { name: "Hoefler Text", stack: "'Hoefler Text', Georgia, serif" },
  { name: "American Typewriter", stack: "'American Typewriter', Georgia, serif" },
  { name: "Big Caslon", stack: "'Big Caslon', Georgia, serif" },
  { name: "Copperplate", stack: "Copperplate, serif" },
  { name: "Consolas", stack: "Consolas, 'Courier New', monospace" },
  { name: "Courier New", stack: "'Courier New', Courier, monospace" },
  { name: "Monaco", stack: "Monaco, Consolas, monospace" },
  { name: "Menlo", stack: "Menlo, Consolas, monospace" },
  { name: "Source Code Pro", stack: "'Source Code Pro', Consolas, monospace" },
  { name: "Comic Sans MS", stack: "'Comic Sans MS', cursive, sans-serif" },
  { name: "Brush Script MT", stack: "'Brush Script MT', cursive" },
  { name: "Chalkboard", stack: "Chalkboard, cursive" },
  { name: "Marker Felt", stack: "'Marker Felt', cursive" },
  { name: "Bradley Hand", stack: "'Bradley Hand', cursive" },
  { name: "Snell Roundhand", stack: "'Snell Roundhand', cursive" },
  { name: "Apple Chancery", stack: "'Apple Chancery', cursive" },
  { name: "Papyrus", stack: "Papyrus, fantasy" },
  { name: "Impact", stack: "Impact, 'Arial Black', sans-serif" },
];

// ─── Layout types (6 distinct visual layouts) ────────────────────────────────
export type LayoutId =
  | "classic-sidebar"
  | "modern-top"
  | "executive-clean"
  | "tech-dark"
  | "creative-bold"
  | "minimal-ats"
  | "two-column-light"
  | "accent-left";

// ─── Top-level template categories (used for browsing/filtering) ──────────────
export type TemplateGroup = "Professional" | "Modern" | "Creative" | "ATS Resume";

export const templateGroups: TemplateGroup[] = ["Professional", "Modern", "Creative", "ATS Resume"];

const layoutGroup: Record<LayoutId, TemplateGroup> = {
  "classic-sidebar": "Professional",
  "executive-clean": "Professional",
  "modern-top": "Modern",
  "two-column-light": "Modern",
  "tech-dark": "Creative",
  "creative-bold": "Creative",
  "minimal-ats": "ATS Resume",
  "accent-left": "Professional",
};

// ─── Template definition ──────────────────────────────────────────────────────
export interface ResumeTemplate {
  id: string;
  name: string;
  category: string;
  group: TemplateGroup;
  badge: string;
  badgeColor: string;
  rating: number;
  downloads: string;
  layoutId: LayoutId;
  primaryColor: string;
  secondaryColor: string;
  bgColor: string;
  textColor: string;
  accentBg: string;
  fontStyle: "sans" | "serif" | "mono";
}

// ─── 52 Templates ─────────────────────────────────────────────────────────────
const baseResumeTemplates: Omit<ResumeTemplate, "group">[] = [
  // ── CLASSIC SIDEBAR ──────────────────────────────────────────────────────
  { id: "t01", name: "Navy Professional", category: "Corporate", badge: "Most Popular", badgeColor: "bg-blue-100 text-blue-700", rating: 4.9, downloads: "12.4k", layoutId: "classic-sidebar", primaryColor: "#1e3a5f", secondaryColor: "#2563EB", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#1e3a5f", fontStyle: "sans" },
  { id: "t02", name: "Forest Green", category: "General", badge: "Fresh", badgeColor: "bg-green-100 text-green-700", rating: 4.7, downloads: "8.2k", layoutId: "classic-sidebar", primaryColor: "#14532d", secondaryColor: "#16a34a", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#14532d", fontStyle: "sans" },
  { id: "t03", name: "Royal Purple", category: "Creative", badge: "Trending", badgeColor: "bg-purple-100 text-purple-700", rating: 4.8, downloads: "9.1k", layoutId: "classic-sidebar", primaryColor: "#4c1d95", secondaryColor: "#7c3aed", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#4c1d95", fontStyle: "sans" },
  { id: "t04", name: "Ruby Red", category: "Sales", badge: "Bold", badgeColor: "bg-red-100 text-red-700", rating: 4.6, downloads: "6.5k", layoutId: "classic-sidebar", primaryColor: "#7f1d1d", secondaryColor: "#dc2626", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#7f1d1d", fontStyle: "sans" },
  { id: "t05", name: "Slate Gray", category: "Corporate", badge: "Classic", badgeColor: "bg-gray-100 text-gray-700", rating: 4.5, downloads: "11.0k", layoutId: "classic-sidebar", primaryColor: "#1e293b", secondaryColor: "#475569", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#1e293b", fontStyle: "sans" },
  { id: "t06", name: "Ocean Teal", category: "Tech", badge: "Modern", badgeColor: "bg-teal-100 text-teal-700", rating: 4.7, downloads: "7.8k", layoutId: "classic-sidebar", primaryColor: "#134e4a", secondaryColor: "#0d9488", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#134e4a", fontStyle: "sans" },
  { id: "t07", name: "Burnt Orange", category: "Design", badge: "Creative", badgeColor: "bg-orange-100 text-orange-700", rating: 4.6, downloads: "5.9k", layoutId: "classic-sidebar", primaryColor: "#7c2d12", secondaryColor: "#ea580c", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#7c2d12", fontStyle: "sans" },
  { id: "t08", name: "Deep Indigo", category: "Tech", badge: "Dev Fav", badgeColor: "bg-indigo-100 text-indigo-700", rating: 4.8, downloads: "10.3k", layoutId: "classic-sidebar", primaryColor: "#1e1b4b", secondaryColor: "#4f46e5", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#1e1b4b", fontStyle: "sans" },

  // ── MODERN TOP ────────────────────────────────────────────────────────────
  { id: "t09", name: "Modern Violet", category: "Creative", badge: "Trending", badgeColor: "bg-purple-100 text-purple-700", rating: 4.8, downloads: "9.1k", layoutId: "modern-top", primaryColor: "#7c3aed", secondaryColor: "#a78bfa", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#7c3aed", fontStyle: "sans" },
  { id: "t10", name: "Sky Blue", category: "General", badge: "Popular", badgeColor: "bg-blue-100 text-blue-700", rating: 4.7, downloads: "8.5k", layoutId: "modern-top", primaryColor: "#0369a1", secondaryColor: "#38bdf8", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#0369a1", fontStyle: "sans" },
  { id: "t11", name: "Rose Gold", category: "Design", badge: "Elegant", badgeColor: "bg-pink-100 text-pink-700", rating: 4.6, downloads: "7.2k", layoutId: "modern-top", primaryColor: "#9d174d", secondaryColor: "#f472b6", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#9d174d", fontStyle: "sans" },
  { id: "t12", name: "Emerald", category: "Finance", badge: "Professional", badgeColor: "bg-green-100 text-green-700", rating: 4.7, downloads: "6.8k", layoutId: "modern-top", primaryColor: "#065f46", secondaryColor: "#10b981", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#065f46", fontStyle: "sans" },
  { id: "t13", name: "Warm Amber", category: "Executive", badge: "Premium", badgeColor: "bg-amber-100 text-amber-700", rating: 4.8, downloads: "5.5k", layoutId: "modern-top", primaryColor: "#92400e", secondaryColor: "#f59e0b", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#92400e", fontStyle: "sans" },
  { id: "t14", name: "Coral Pink", category: "Marketing", badge: "Vibrant", badgeColor: "bg-red-100 text-red-700", rating: 4.5, downloads: "4.9k", layoutId: "modern-top", primaryColor: "#be123c", secondaryColor: "#fb7185", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#be123c", fontStyle: "sans" },
  { id: "t15", name: "Midnight Blue", category: "Corporate", badge: "Sleek", badgeColor: "bg-blue-100 text-blue-700", rating: 4.9, downloads: "13.1k", layoutId: "modern-top", primaryColor: "#1e3a8a", secondaryColor: "#60a5fa", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#1e3a8a", fontStyle: "sans" },
  { id: "t16", name: "Sage Green", category: "Healthcare", badge: "Calm", badgeColor: "bg-green-100 text-green-700", rating: 4.6, downloads: "6.1k", layoutId: "modern-top", primaryColor: "#3f6212", secondaryColor: "#84cc16", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#3f6212", fontStyle: "sans" },

  // ── EXECUTIVE CLEAN ───────────────────────────────────────────────────────
  { id: "t17", name: "Executive Gold", category: "Executive", badge: "Premium", badgeColor: "bg-amber-100 text-amber-700", rating: 4.7, downloads: "7.3k", layoutId: "executive-clean", primaryColor: "#d97706", secondaryColor: "#fbbf24", bgColor: "#ffffff", textColor: "#1c1917", accentBg: "#fffbeb", fontStyle: "serif" },
  { id: "t18", name: "Executive Silver", category: "Executive", badge: "Elegant", badgeColor: "bg-gray-100 text-gray-700", rating: 4.8, downloads: "8.0k", layoutId: "executive-clean", primaryColor: "#374151", secondaryColor: "#9ca3af", bgColor: "#ffffff", textColor: "#111827", accentBg: "#f9fafb", fontStyle: "serif" },
  { id: "t19", name: "Executive Navy", category: "Corporate", badge: "Authoritative", badgeColor: "bg-blue-100 text-blue-700", rating: 4.9, downloads: "9.4k", layoutId: "executive-clean", primaryColor: "#1e3a5f", secondaryColor: "#3b82f6", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#eff6ff", fontStyle: "serif" },
  { id: "t20", name: "Executive Crimson", category: "Leadership", badge: "Bold", badgeColor: "bg-red-100 text-red-700", rating: 4.6, downloads: "5.8k", layoutId: "executive-clean", primaryColor: "#991b1b", secondaryColor: "#f87171", bgColor: "#ffffff", textColor: "#1c1917", accentBg: "#fff1f2", fontStyle: "serif" },
  { id: "t21", name: "Executive Olive", category: "Government", badge: "Formal", badgeColor: "bg-green-100 text-green-700", rating: 4.5, downloads: "4.2k", layoutId: "executive-clean", primaryColor: "#365314", secondaryColor: "#65a30d", bgColor: "#ffffff", textColor: "#1c1917", accentBg: "#f7fee7", fontStyle: "serif" },
  { id: "t22", name: "Executive Teal", category: "Healthcare", badge: "Trusted", badgeColor: "bg-teal-100 text-teal-700", rating: 4.7, downloads: "6.6k", layoutId: "executive-clean", primaryColor: "#0f766e", secondaryColor: "#2dd4bf", bgColor: "#ffffff", textColor: "#1c1917", accentBg: "#f0fdfa", fontStyle: "serif" },
  { id: "t23", name: "Executive Brown", category: "Legal", badge: "Classic", badgeColor: "bg-amber-100 text-amber-700", rating: 4.6, downloads: "5.1k", layoutId: "executive-clean", primaryColor: "#78350f", secondaryColor: "#d97706", bgColor: "#ffffff", textColor: "#1c1917", accentBg: "#fffbeb", fontStyle: "serif" },
  { id: "t24", name: "Executive Plum", category: "Education", badge: "Academic", badgeColor: "bg-purple-100 text-purple-700", rating: 4.7, downloads: "7.0k", layoutId: "executive-clean", primaryColor: "#581c87", secondaryColor: "#a855f7", bgColor: "#ffffff", textColor: "#1c1917", accentBg: "#faf5ff", fontStyle: "serif" },

  // ── TECH DARK ─────────────────────────────────────────────────────────────
  { id: "t25", name: "Terminal Green", category: "Tech", badge: "Best for Tech", badgeColor: "bg-green-100 text-green-700", rating: 4.9, downloads: "15.2k", layoutId: "tech-dark", primaryColor: "#4ade80", secondaryColor: "#86efac", bgColor: "#0f172a", textColor: "#e2e8f0", accentBg: "#1e293b", fontStyle: "mono" },
  { id: "t26", name: "Neon Blue", category: "Tech", badge: "Hacker", badgeColor: "bg-blue-100 text-blue-700", rating: 4.8, downloads: "11.7k", layoutId: "tech-dark", primaryColor: "#38bdf8", secondaryColor: "#7dd3fc", bgColor: "#0c1a2e", textColor: "#e2e8f0", accentBg: "#0f2744", fontStyle: "mono" },
  { id: "t27", name: "Cyber Purple", category: "Tech", badge: "Futuristic", badgeColor: "bg-purple-100 text-purple-700", rating: 4.7, downloads: "9.3k", layoutId: "tech-dark", primaryColor: "#a78bfa", secondaryColor: "#c4b5fd", bgColor: "#0d0d1a", textColor: "#e2e8f0", accentBg: "#1a0d2e", fontStyle: "mono" },
  { id: "t28", name: "Amber Glow", category: "Tech", badge: "Warm Dark", badgeColor: "bg-amber-100 text-amber-700", rating: 4.6, downloads: "7.4k", layoutId: "tech-dark", primaryColor: "#fbbf24", secondaryColor: "#fcd34d", bgColor: "#1c1400", textColor: "#fef9c3", accentBg: "#2d2000", fontStyle: "mono" },
  { id: "t29", name: "Matrix Red", category: "Tech", badge: "Intense", badgeColor: "bg-red-100 text-red-700", rating: 4.5, downloads: "6.1k", layoutId: "tech-dark", primaryColor: "#f87171", secondaryColor: "#fca5a5", bgColor: "#0d0000", textColor: "#fee2e2", accentBg: "#1a0000", fontStyle: "mono" },
  { id: "t30", name: "Teal Hacker", category: "Tech", badge: "DevOps", badgeColor: "bg-teal-100 text-teal-700", rating: 4.8, downloads: "10.5k", layoutId: "tech-dark", primaryColor: "#2dd4bf", secondaryColor: "#5eead4", bgColor: "#001a1a", textColor: "#ccfbf1", accentBg: "#002626", fontStyle: "mono" },
  { id: "t31", name: "Pink Neon", category: "Tech", badge: "Y2K", badgeColor: "bg-pink-100 text-pink-700", rating: 4.5, downloads: "5.9k", layoutId: "tech-dark", primaryColor: "#f472b6", secondaryColor: "#f9a8d4", bgColor: "#0d0014", textColor: "#fce7f3", accentBg: "#1a0028", fontStyle: "mono" },
  { id: "t32", name: "White on Black", category: "Tech", badge: "Minimal Dark", badgeColor: "bg-gray-100 text-gray-700", rating: 4.7, downloads: "8.8k", layoutId: "tech-dark", primaryColor: "#ffffff", secondaryColor: "#d1d5db", bgColor: "#111111", textColor: "#f9fafb", accentBg: "#222222", fontStyle: "mono" },

  // ── CREATIVE BOLD ─────────────────────────────────────────────────────────
  { id: "t33", name: "Hot Pink", category: "Design", badge: "For Designers", badgeColor: "bg-pink-100 text-pink-700", rating: 4.6, downloads: "6.8k", layoutId: "creative-bold", primaryColor: "#db2777", secondaryColor: "#fbcfe8", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#db2777", fontStyle: "sans" },
  { id: "t34", name: "Electric Orange", category: "Marketing", badge: "Energetic", badgeColor: "bg-orange-100 text-orange-700", rating: 4.7, downloads: "7.5k", layoutId: "creative-bold", primaryColor: "#ea580c", secondaryColor: "#fed7aa", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#ea580c", fontStyle: "sans" },
  { id: "t35", name: "Vivid Indigo", category: "Creative", badge: "Artistic", badgeColor: "bg-indigo-100 text-indigo-700", rating: 4.8, downloads: "8.3k", layoutId: "creative-bold", primaryColor: "#4338ca", secondaryColor: "#c7d2fe", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#4338ca", fontStyle: "sans" },
  { id: "t36", name: "Lime Burst", category: "Startup", badge: "Fun", badgeColor: "bg-lime-100 text-lime-700", rating: 4.4, downloads: "4.5k", layoutId: "creative-bold", primaryColor: "#4d7c0f", secondaryColor: "#d9f99d", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#4d7c0f", fontStyle: "sans" },
  { id: "t37", name: "Fuchsia Pop", category: "Social Media", badge: "Gen Z", badgeColor: "bg-fuchsia-100 text-fuchsia-700", rating: 4.6, downloads: "6.2k", layoutId: "creative-bold", primaryColor: "#a21caf", secondaryColor: "#f0abfc", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#a21caf", fontStyle: "sans" },
  { id: "t38", name: "Tangerine", category: "Hospitality", badge: "Warm", badgeColor: "bg-orange-100 text-orange-700", rating: 4.5, downloads: "5.3k", layoutId: "creative-bold", primaryColor: "#c2410c", secondaryColor: "#fdba74", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#c2410c", fontStyle: "sans" },
  { id: "t39", name: "Sky Lavender", category: "Education", badge: "Soft", badgeColor: "bg-purple-100 text-purple-700", rating: 4.6, downloads: "6.9k", layoutId: "creative-bold", primaryColor: "#6d28d9", secondaryColor: "#ddd6fe", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#6d28d9", fontStyle: "sans" },
  { id: "t40", name: "Crimson Bold", category: "Sales", badge: "Assertive", badgeColor: "bg-red-100 text-red-700", rating: 4.7, downloads: "7.1k", layoutId: "creative-bold", primaryColor: "#b91c1c", secondaryColor: "#fecaca", bgColor: "#ffffff", textColor: "#1e293b", accentBg: "#b91c1c", fontStyle: "sans" },

  // ── MINIMAL ATS ───────────────────────────────────────────────────────────
  { id: "t41", name: "ATS Classic", category: "General", badge: "ATS-Friendly", badgeColor: "bg-gray-100 text-gray-700", rating: 4.5, downloads: "11.0k", layoutId: "minimal-ats", primaryColor: "#374151", secondaryColor: "#6b7280", bgColor: "#ffffff", textColor: "#111827", accentBg: "#f9fafb", fontStyle: "sans" },
  { id: "t42", name: "ATS Blue", category: "Finance", badge: "Bank-Ready", badgeColor: "bg-blue-100 text-blue-700", rating: 4.6, downloads: "9.7k", layoutId: "minimal-ats", primaryColor: "#1d4ed8", secondaryColor: "#3b82f6", bgColor: "#ffffff", textColor: "#111827", accentBg: "#f9fafb", fontStyle: "sans" },
  { id: "t43", name: "ATS Green", category: "Healthcare", badge: "Clean", badgeColor: "bg-green-100 text-green-700", rating: 4.5, downloads: "8.2k", layoutId: "minimal-ats", primaryColor: "#15803d", secondaryColor: "#22c55e", bgColor: "#ffffff", textColor: "#111827", accentBg: "#f9fafb", fontStyle: "sans" },
  { id: "t44", name: "ATS Mono", category: "Tech", badge: "Developer", badgeColor: "bg-gray-100 text-gray-700", rating: 4.7, downloads: "10.1k", layoutId: "minimal-ats", primaryColor: "#111827", secondaryColor: "#374151", bgColor: "#ffffff", textColor: "#111827", accentBg: "#f9fafb", fontStyle: "mono" },
  { id: "t45", name: "ATS Serif", category: "Legal", badge: "Formal", badgeColor: "bg-amber-100 text-amber-700", rating: 4.6, downloads: "7.4k", layoutId: "minimal-ats", primaryColor: "#78350f", secondaryColor: "#92400e", bgColor: "#ffffff", textColor: "#111827", accentBg: "#f9fafb", fontStyle: "serif" },

  // ── TWO COLUMN LIGHT ──────────────────────────────────────────────────────
  { id: "t46", name: "Light Breeze", category: "General", badge: "Airy", badgeColor: "bg-sky-100 text-sky-700", rating: 4.6, downloads: "7.8k", layoutId: "two-column-light", primaryColor: "#0284c7", secondaryColor: "#bae6fd", bgColor: "#ffffff", textColor: "#0c4a6e", accentBg: "#f0f9ff", fontStyle: "sans" },
  { id: "t47", name: "Lavender Mist", category: "Education", badge: "Soft", badgeColor: "bg-purple-100 text-purple-700", rating: 4.5, downloads: "6.4k", layoutId: "two-column-light", primaryColor: "#7c3aed", secondaryColor: "#ede9fe", bgColor: "#ffffff", textColor: "#3b0764", accentBg: "#faf5ff", fontStyle: "sans" },
  { id: "t48", name: "Mint Fresh", category: "Healthcare", badge: "Clean", badgeColor: "bg-green-100 text-green-700", rating: 4.6, downloads: "7.1k", layoutId: "two-column-light", primaryColor: "#059669", secondaryColor: "#d1fae5", bgColor: "#ffffff", textColor: "#064e3b", accentBg: "#ecfdf5", fontStyle: "sans" },
  { id: "t49", name: "Peach Glow", category: "Hospitality", badge: "Warm", badgeColor: "bg-orange-100 text-orange-700", rating: 4.4, downloads: "5.7k", layoutId: "two-column-light", primaryColor: "#ea580c", secondaryColor: "#ffedd5", bgColor: "#ffffff", textColor: "#431407", accentBg: "#fff7ed", fontStyle: "sans" },
  { id: "t50", name: "Steel Blue", category: "Engineering", badge: "Structured", badgeColor: "bg-blue-100 text-blue-700", rating: 4.7, downloads: "8.9k", layoutId: "two-column-light", primaryColor: "#1d4ed8", secondaryColor: "#dbeafe", bgColor: "#ffffff", textColor: "#1e3a8a", accentBg: "#eff6ff", fontStyle: "sans" },
  { id: "t51", name: "Dusty Rose", category: "Creative", badge: "Romantic", badgeColor: "bg-pink-100 text-pink-700", rating: 4.5, downloads: "5.2k", layoutId: "two-column-light", primaryColor: "#be185d", secondaryColor: "#fce7f3", bgColor: "#ffffff", textColor: "#500724", accentBg: "#fdf2f8", fontStyle: "sans" },
  { id: "t52", name: "Graphite", category: "Corporate", badge: "Sleek", badgeColor: "bg-gray-100 text-gray-700", rating: 4.8, downloads: "9.5k", layoutId: "two-column-light", primaryColor: "#374151", secondaryColor: "#e5e7eb", bgColor: "#ffffff", textColor: "#111827", accentBg: "#f3f4f6", fontStyle: "sans" },
];

export const resumeTemplates: ResumeTemplate[] = baseResumeTemplates.map((t) => ({
  ...t,
  group: layoutGroup[t.layoutId],
}));

// ─── Plan gating ────────────────────────────────────────────────────────────
// Free plan gets one template per category as a taste; everything else
// requires the Annual plan.
export const FREE_TEMPLATE_IDS = ["t01", "t09", "t25", "t41"];

export function isPremiumTemplate(templateId: string): boolean {
  return !FREE_TEMPLATE_IDS.includes(templateId);
}
