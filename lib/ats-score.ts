import type { ResumeData } from "@/lib/resume-templates";

export interface AtsCheck {
  label: string;
  passed: boolean;
  tip: string;
}

export interface AtsResult {
  score: number;
  checks: AtsCheck[];
  matchedKeywords: string[];
  missingKeywords: string[];
}

const STOPWORDS = new Set([
  "the", "and", "for", "are", "with", "you", "your", "have", "will", "this",
  "that", "from", "our", "who", "will", "able", "not", "all", "can", "into",
  "such", "their", "they", "them", "any", "must", "using", "use", "role",
  "job", "work", "team", "years", "year", "including", "etc", "per", "about",
]);

const ACTION_VERBS = [
  "led", "managed", "built", "created", "improved", "increased", "developed",
  "designed", "launched", "drove", "delivered", "implemented", "reduced",
  "optimized", "streamlined", "achieved", "coordinated", "spearheaded",
  "mentored", "negotiated", "automated", "analyzed", "resolved",
];

function extractKeywords(text: string, limit = 25): string[] {
  const freq = new Map<string, number>();
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9+\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !STOPWORDS.has(w));

  for (const w of words) freq.set(w, (freq.get(w) ?? 0) + 1);

  return Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([w]) => w);
}

export function resumeDataToText(data: ResumeData): string {
  const p = data.personalInfo;
  return [
    p.fullName,
    p.title,
    p.email,
    p.phone,
    p.summary,
    ...data.experience.map((e) => `${e.role} ${e.company} ${e.description}`),
    ...data.education.map((e) => `${e.degree} ${e.field} ${e.institution}`),
    data.skills.join(" "),
    ...data.certifications.map((c) => `${c.name} ${c.issuer}`),
    ...data.projects.map((proj) => `${proj.name} ${proj.description}`),
  ]
    .filter(Boolean)
    .join("\n");
}

const PLACEHOLDER_TEXT = [
  "your name",
  "your job title",
  "city, country",
  "company name",
  "previous company",
  "university name",
  "you@email.com",
  "lorem ipsum",
];

export function scoreResume(resumeText: string, jobDescription?: string): AtsResult {
  const text = resumeText.toLowerCase();
  const wordCount = resumeText.trim().split(/\s+/).filter(Boolean).length;

  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(resumeText);
  const hasPhone = /(\+?\d[\d\s\-()]{7,}\d)/.test(resumeText);
  const hasLinkedIn = /linkedin\.com|github\.com|portfolio/i.test(resumeText);
  const hasSummary = /\b(summary|profile|objective|about me)\b/i.test(text);
  const hasExperienceSection =
    /\b(experience|employment|work history)\b/i.test(text) ||
    /\b(20\d{2}|19\d{2})\s*(-|–|to)\s*(present|current|20\d{2}|19\d{2})/i.test(resumeText);
  const hasEducationSection = /\b(education|bachelor|master|b\.?s\.?c?|m\.?s\.?c?|university|college|degree)\b/i.test(text);
  const hasSkillsSection = /\bskills\b/i.test(text);
  const hasQuantified = /\d+(%|\+|k\b|x\b)|\$\d/.test(text);
  const hasBullets = /[•\-*]/.test(resumeText);
  const matchedVerbs = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`, "i").test(text));
  const goodLength = wordCount >= 120 && wordCount <= 1200;
  const noPlaceholders = !PLACEHOLDER_TEXT.some((s) => text.includes(s));
  const pronounCount = (text.match(/\b(i|me|my|myself)\b/g) ?? []).length;
  const lowPronounUse = pronounCount <= 3;

  const checks: AtsCheck[] = [
    { label: "Contact email present", passed: hasEmail, tip: "Add a professional email address so recruiters can reach you." },
    { label: "Phone number present", passed: hasPhone, tip: "Add a phone number — many ATS systems flag resumes without one." },
    { label: "LinkedIn or portfolio link present", passed: hasLinkedIn, tip: "Add your LinkedIn URL or portfolio link — most recruiters check it before reaching out." },
    { label: "Has a summary or profile", passed: hasSummary, tip: "Add a 2-3 sentence summary at the top highlighting your experience." },
    { label: "Work experience section detected", passed: hasExperienceSection, tip: "Add a clear \"Experience\" section with role titles and date ranges." },
    { label: "Education section detected", passed: hasEducationSection, tip: "Add an \"Education\" section with your degree and institution." },
    { label: "Skills section detected", passed: hasSkillsSection, tip: "Add a dedicated \"Skills\" section — ATS parsers scan for it specifically." },
    { label: "Uses bullet points", passed: hasBullets, tip: "Use bullet points for experience — ATS parsers and recruiters both prefer scannable lists." },
    { label: "Includes measurable results", passed: hasQuantified, tip: "Add numbers (%, $, counts) to show impact, e.g. \"increased revenue by 20%\"." },
    { label: "Uses strong action verbs", passed: matchedVerbs.length >= 3, tip: "Start bullet points with action verbs like \"led\", \"built\", \"improved\"." },
    { label: "Avoids excessive personal pronouns", passed: lowPronounUse, tip: "Cut \"I\", \"me\", and \"my\" — resume bullets read stronger without them." },
    { label: "No leftover placeholder text", passed: noPlaceholders, tip: "Replace sample text like \"Your Name\" or \"Company Name\" with your real details." },
    { label: "Appropriate resume length", passed: goodLength, tip: "Aim for roughly 300-700 words — enough detail without overwhelming a recruiter." },
  ];

  const structuralScore = Math.round(
    (checks.filter((c) => c.passed).length / checks.length) * 100
  );

  if (!jobDescription || jobDescription.trim().length < 20) {
    return { score: structuralScore, checks, matchedKeywords: [], missingKeywords: [] };
  }

  const jdKeywords = extractKeywords(jobDescription);
  const matchedKeywords = jdKeywords.filter((k) => text.includes(k));
  const missingKeywords = jdKeywords.filter((k) => !text.includes(k));
  const keywordScore = jdKeywords.length
    ? Math.round((matchedKeywords.length / jdKeywords.length) * 100)
    : 0;

  const score = Math.round(structuralScore * 0.6 + keywordScore * 0.4);

  return { score, checks, matchedKeywords, missingKeywords: missingKeywords.slice(0, 12) };
}

const PLACEHOLDER_STRINGS = [
  "your name",
  "your job title",
  "city, country",
  "company name",
  "previous company",
  "university name",
  "you@email.com",
];

// ─── Full structured Resume Check (paid feature) ────────────────────────────
// Operates directly on the builder's structured ResumeData for a more
// thorough, ~15-point report than the plain-text quick check above.
export function scoreResumeData(data: ResumeData): AtsResult {
  const p = data.personalInfo;
  const text = resumeDataToText(data);
  const lowerText = text.toLowerCase();
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(p.email);
  const hasPhone = /(\+?\d[\d\s\-()]{7,}\d)/.test(p.phone);
  const hasLinkedIn = /linkedin\.com/i.test(p.linkedin);
  const hasLocation = p.location.trim().length > 0;
  const hasTitle = p.title.trim().length > 0;
  const hasSummary = p.summary.trim().length >= 40;
  const hasEnoughExperience = data.experience.length >= 2;
  const descriptions = data.experience.map((e) => e.description).join("\n");
  const hasBullets = /[•\-*]/.test(descriptions);
  const hasQuantified = /\d+(%|\+|k\b|x\b)|\$\d/i.test(descriptions);
  const matchedVerbs = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`, "i").test(lowerText));
  const hasEnoughSkills = data.skills.length >= 5;
  const hasEducation = data.education.length > 0;
  const hasExtraSection = data.certifications.length > 0 || data.projects.length > 0;
  const goodLength = wordCount >= 150 && wordCount <= 1200;
  const noPlaceholders = !PLACEHOLDER_STRINGS.some((s) => lowerText.includes(s));

  const checks: AtsCheck[] = [
    { label: "Valid contact email", passed: hasEmail, tip: "Add a professional email address in a standard format." },
    { label: "Valid phone number", passed: hasPhone, tip: "Add a phone number — many ATS systems flag resumes without one." },
    { label: "LinkedIn profile linked", passed: hasLinkedIn, tip: "Add your LinkedIn URL — most recruiters check it before reaching out." },
    { label: "Location included", passed: hasLocation, tip: "Add your city/region so recruiters know where you're based." },
    { label: "Job title / headline present", passed: hasTitle, tip: "Add a clear headline (e.g. \"Senior Product Designer\") under your name." },
    { label: "Professional summary present", passed: hasSummary, tip: "Add a 2-3 sentence summary at the top highlighting your experience." },
    { label: "At least 2 work experience entries", passed: hasEnoughExperience, tip: "List at least two roles — recruiters expect to see career progression." },
    { label: "Uses bullet points", passed: hasBullets, tip: "Use bullet points for experience — ATS parsers and recruiters both prefer scannable lists." },
    { label: "Includes measurable results", passed: hasQuantified, tip: "Add numbers (%, $, counts) to show impact, e.g. \"increased revenue by 20%\"." },
    { label: "Uses strong action verbs", passed: matchedVerbs.length >= 3, tip: "Start bullet points with action verbs like \"led\", \"built\", \"improved\"." },
    { label: "5+ skills listed", passed: hasEnoughSkills, tip: "List at least 5 relevant skills so ATS keyword matching has more to work with." },
    { label: "Education section present", passed: hasEducation, tip: "Add your degree, institution, and graduation year." },
    { label: "Certifications or projects included", passed: hasExtraSection, tip: "Add a certification or project to round out your resume." },
    { label: "Appropriate resume length", passed: goodLength, tip: "Aim for roughly 350-700 words — enough detail without overwhelming a recruiter." },
    { label: "No leftover placeholder text", passed: noPlaceholders, tip: "Replace sample text like \"Your Name\" or \"Company Name\" with your real details." },
  ];

  const score = Math.round((checks.filter((c) => c.passed).length / checks.length) * 100);

  return { score, checks, matchedKeywords: [], missingKeywords: [] };
}
