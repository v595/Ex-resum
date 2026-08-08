"use client";

import { useRef, useState } from "react";
import type { ResumeData } from "@/lib/resume-templates";
import { Plus, Trash2, ChevronDown, ChevronUp, Upload, X } from "lucide-react";

interface Props {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

function SectionHeader({
  title,
  open,
  onToggle,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between py-2 px-3 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-semibold text-gray-700 transition-colors"
    >
      {title}
      {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
    </button>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border border-gray-200 rounded-md px-2.5 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
      />
    </div>
  );
}

function PhotoUpload({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setError("Image is too large (max 3MB).");
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500">Photo</label>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="relative h-14 w-14 rounded-full border border-gray-200 bg-gray-50 overflow-hidden flex items-center justify-center shrink-0 hover:border-blue-300 transition-colors"
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Profile" className="h-full w-full object-cover" />
          ) : (
            <Upload className="h-4 w-4 text-gray-400" />
          )}
        </button>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="text-xs font-medium text-blue-600 hover:underline text-left"
          >
            {value ? "Change photo" : "Upload photo"}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-500 text-left"
            >
              <X className="h-3 w-3" /> Remove
            </button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            e.target.value = "";
          }}
        />
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="border border-gray-200 rounded-md px-2.5 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white resize-none"
      />
    </div>
  );
}

export function ResumeForm({ data, onChange }: Props) {
  const [open, setOpen] = useState({
    personal: true,
    experience: false,
    education: false,
    skills: false,
    languages: false,
    certifications: false,
    projects: false,
  });

  const toggle = (key: keyof typeof open) =>
    setOpen((o) => ({ ...o, [key]: !o[key] }));

  const updatePersonal = (field: keyof ResumeData["personalInfo"], value: string) =>
    onChange({ ...data, personalInfo: { ...data.personalInfo, [field]: value } });

  // ── Experience ──────────────────────────────────────────────────────────────
  const addExp = () =>
    onChange({
      ...data,
      experience: [
        ...data.experience,
        { id: Date.now().toString(), company: "", role: "", startDate: "", endDate: "", current: false, description: "" },
      ],
    });

  const removeExp = (id: string) =>
    onChange({ ...data, experience: data.experience.filter((e) => e.id !== id) });

  const updateExp = (id: string, field: string, value: string | boolean) =>
    onChange({
      ...data,
      experience: data.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    });

  // ── Education ───────────────────────────────────────────────────────────────
  const addEdu = () =>
    onChange({
      ...data,
      education: [
        ...data.education,
        { id: Date.now().toString(), institution: "", degree: "", field: "", startDate: "", endDate: "", gpa: "" },
      ],
    });

  const removeEdu = (id: string) =>
    onChange({ ...data, education: data.education.filter((e) => e.id !== id) });

  const updateEdu = (id: string, field: string, value: string) =>
    onChange({
      ...data,
      education: data.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    });

  // ── Skills ───────────────────────────────────────────────────────────────────
  const updateSkills = (raw: string) =>
    onChange({ ...data, skills: raw.split(",").map((s) => s.trim()).filter(Boolean) });

  // ── Languages ────────────────────────────────────────────────────────────────
  const addLang = () =>
    onChange({ ...data, languages: [...data.languages, { language: "", level: "" }] });

  const removeLang = (i: number) =>
    onChange({ ...data, languages: data.languages.filter((_, idx) => idx !== i) });

  const updateLang = (i: number, field: string, value: string) =>
    onChange({
      ...data,
      languages: data.languages.map((l, idx) => (idx === i ? { ...l, [field]: value } : l)),
    });

  // ── Certifications ───────────────────────────────────────────────────────────
  const addCert = () =>
    onChange({ ...data, certifications: [...data.certifications, { name: "", issuer: "", year: "" }] });

  const removeCert = (i: number) =>
    onChange({ ...data, certifications: data.certifications.filter((_, idx) => idx !== i) });

  const updateCert = (i: number, field: string, value: string) =>
    onChange({
      ...data,
      certifications: data.certifications.map((c, idx) => (idx === i ? { ...c, [field]: value } : c)),
    });

  // ── Projects ──────────────────────────────────────────────────────────────────
  const addProject = () =>
    onChange({
      ...data,
      projects: [...data.projects, { id: Date.now().toString(), name: "", description: "", link: "" }],
    });

  const removeProject = (id: string) =>
    onChange({ ...data, projects: data.projects.filter((p) => p.id !== id) });

  const updateProject = (id: string, field: string, value: string) =>
    onChange({
      ...data,
      projects: data.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    });

  return (
    <div className="flex flex-col gap-3 text-sm">

      {/* Personal Info */}
      <SectionHeader title="Personal Information" open={open.personal} onToggle={() => toggle("personal")} />
      {open.personal && (
        <div className="flex flex-col gap-2 px-1">
          <PhotoUpload value={data.personalInfo.photo} onChange={(v) => updatePersonal("photo", v)} />
          <Field label="Full Name" value={data.personalInfo.fullName} onChange={(v) => updatePersonal("fullName", v)} placeholder="John Smith" />
          <Field label="Job Title" value={data.personalInfo.title} onChange={(v) => updatePersonal("title", v)} placeholder="Software Engineer" />
          <div className="grid grid-cols-2 gap-2">
            <Field label="Email" value={data.personalInfo.email} onChange={(v) => updatePersonal("email", v)} placeholder="you@email.com" type="email" />
            <Field label="Phone" value={data.personalInfo.phone} onChange={(v) => updatePersonal("phone", v)} placeholder="+1 555-0000" />
          </div>
          <Field label="Location" value={data.personalInfo.location} onChange={(v) => updatePersonal("location", v)} placeholder="New York, NY" />
          <div className="grid grid-cols-2 gap-2">
            <Field label="LinkedIn" value={data.personalInfo.linkedin} onChange={(v) => updatePersonal("linkedin", v)} placeholder="linkedin.com/in/you" />
            <Field label="Website" value={data.personalInfo.website} onChange={(v) => updatePersonal("website", v)} placeholder="yoursite.com" />
          </div>
          <Field label="GitHub" value={data.personalInfo.github} onChange={(v) => updatePersonal("github", v)} placeholder="github.com/you" />
          <div className="grid grid-cols-2 gap-2">
            <Field label="Date of Birth" value={data.personalInfo.dob} onChange={(v) => updatePersonal("dob", v)} placeholder="15 Jan 1998" />
            <div className="flex flex-col gap-0.5">
              <label className="text-xs font-medium text-gray-500">Gender</label>
              <select
                value={data.personalInfo.gender}
                onChange={(e) => updatePersonal("gender", e.target.value)}
                className="border border-gray-200 rounded-md px-2.5 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
              >
                <option value="">Select</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>
          </div>
          <TextArea label="Professional Summary" value={data.personalInfo.summary} onChange={(v) => updatePersonal("summary", v)} placeholder="Write a short professional summary..." rows={4} />
        </div>
      )}

      {/* Experience */}
      <SectionHeader title={`Work Experience (${data.experience.length})`} open={open.experience} onToggle={() => toggle("experience")} />
      {open.experience && (
        <div className="flex flex-col gap-3 px-1">
          {data.experience.map((exp) => (
            <div key={exp.id} className="border border-gray-200 rounded-lg p-3 flex flex-col gap-2 bg-gray-50">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{exp.role || "New Role"}</span>
                <button onClick={() => removeExp(exp.id)} className="text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Field label="Job Title" value={exp.role} onChange={(v) => updateExp(exp.id, "role", v)} placeholder="Software Engineer" />
                <Field label="Company" value={exp.company} onChange={(v) => updateExp(exp.id, "company", v)} placeholder="Company Inc." />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Field label="Start Date" value={exp.startDate} onChange={(v) => updateExp(exp.id, "startDate", v)} placeholder="Jan 2022" />
                <Field label="End Date" value={exp.endDate} onChange={(v) => updateExp(exp.id, "endDate", v)} placeholder="Present" />
              </div>
              <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
                <input type="checkbox" checked={exp.current} onChange={(e) => updateExp(exp.id, "current", e.target.checked)} className="rounded" />
                Currently working here
              </label>
              <TextArea label="Description (use • for bullet points)" value={exp.description} onChange={(v) => updateExp(exp.id, "description", v)} placeholder="• Describe your achievements and responsibilities..." rows={3} />
            </div>
          ))}
          <button onClick={addExp} className="flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-xs font-medium transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Experience
          </button>
        </div>
      )}

      {/* Education */}
      <SectionHeader title={`Education (${data.education.length})`} open={open.education} onToggle={() => toggle("education")} />
      {open.education && (
        <div className="flex flex-col gap-3 px-1">
          {data.education.map((edu) => (
            <div key={edu.id} className="border border-gray-200 rounded-lg p-3 flex flex-col gap-2 bg-gray-50">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{edu.institution || "Institution"}</span>
                <button onClick={() => removeEdu(edu.id)} className="text-red-400 hover:text-red-600 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <Field label="Institution" value={edu.institution} onChange={(v) => updateEdu(edu.id, "institution", v)} placeholder="University Name" />
              <div className="grid grid-cols-2 gap-2">
                <Field label="Degree" value={edu.degree} onChange={(v) => updateEdu(edu.id, "degree", v)} placeholder="Bachelor of Science" />
                <Field label="Field of Study" value={edu.field} onChange={(v) => updateEdu(edu.id, "field", v)} placeholder="Computer Science" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Field label="Start Year" value={edu.startDate} onChange={(v) => updateEdu(edu.id, "startDate", v)} placeholder="2018" />
                <Field label="End Year" value={edu.endDate} onChange={(v) => updateEdu(edu.id, "endDate", v)} placeholder="2022" />
                <Field label="GPA" value={edu.gpa} onChange={(v) => updateEdu(edu.id, "gpa", v)} placeholder="3.8" />
              </div>
            </div>
          ))}
          <button onClick={addEdu} className="flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-xs font-medium transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Education
          </button>
        </div>
      )}

      {/* Skills */}
      <SectionHeader title="Skills" open={open.skills} onToggle={() => toggle("skills")} />
      {open.skills && (
        <div className="px-1">
          <TextArea label="Skills (comma separated)" value={data.skills.join(", ")} onChange={updateSkills} placeholder="React, Node.js, Python, SQL, Leadership..." rows={2} />
          <div className="flex flex-wrap gap-1 mt-2">
            {data.skills.map((s) => (
              <span key={s} className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">{s}</span>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      <SectionHeader title={`Languages (${data.languages.length})`} open={open.languages} onToggle={() => toggle("languages")} />
      {open.languages && (
        <div className="flex flex-col gap-2 px-1">
          {data.languages.map((lang, i) => (
            <div key={i} className="grid grid-cols-2 gap-2 items-end">
              <Field label="Language" value={lang.language} onChange={(v) => updateLang(i, "language", v)} placeholder="English" />
              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <label className="text-xs font-medium text-gray-500">Level</label>
                  <select value={lang.level} onChange={(e) => updateLang(i, "level", e.target.value)}
                    className="w-full border border-gray-200 rounded-md px-2.5 py-1.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white">
                    <option value="">Select</option>
                    {["Native", "Fluent", "Advanced", "Intermediate", "Basic"].map((l) => <option key={l}>{l}</option>)}
                  </select>
                </div>
                <button onClick={() => removeLang(i)} className="text-red-400 hover:text-red-600 mb-1.5"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
          <button onClick={addLang} className="flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-xs font-medium transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Language
          </button>
        </div>
      )}

      {/* Certifications */}
      <SectionHeader title={`Certifications (${data.certifications.length})`} open={open.certifications} onToggle={() => toggle("certifications")} />
      {open.certifications && (
        <div className="flex flex-col gap-3 px-1">
          {data.certifications.map((cert, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-3 flex flex-col gap-2 bg-gray-50">
              <div className="flex justify-between">
                <span className="text-xs font-semibold text-gray-500">{cert.name || "Certification"}</span>
                <button onClick={() => removeCert(i)} className="text-red-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
              <Field label="Certification Name" value={cert.name} onChange={(v) => updateCert(i, "name", v)} placeholder="AWS Solutions Architect" />
              <div className="grid grid-cols-2 gap-2">
                <Field label="Issuing Organization" value={cert.issuer} onChange={(v) => updateCert(i, "issuer", v)} placeholder="Amazon Web Services" />
                <Field label="Year" value={cert.year} onChange={(v) => updateCert(i, "year", v)} placeholder="2024" />
              </div>
            </div>
          ))}
          <button onClick={addCert} className="flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-xs font-medium transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Certification
          </button>
        </div>
      )}

      {/* Projects */}
      <SectionHeader title={`Projects (${data.projects.length})`} open={open.projects} onToggle={() => toggle("projects")} />
      {open.projects && (
        <div className="flex flex-col gap-3 px-1">
          {data.projects.map((proj) => (
            <div key={proj.id} className="border border-gray-200 rounded-lg p-3 flex flex-col gap-2 bg-gray-50">
              <div className="flex justify-between">
                <span className="text-xs font-semibold text-gray-500">{proj.name || "Project"}</span>
                <button onClick={() => removeProject(proj.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
              <Field label="Project Name" value={proj.name} onChange={(v) => updateProject(proj.id, "name", v)} placeholder="My Awesome Project" />
              <Field label="Link (optional)" value={proj.link} onChange={(v) => updateProject(proj.id, "link", v)} placeholder="github.com/you/project" />
              <TextArea label="Description" value={proj.description} onChange={(v) => updateProject(proj.id, "description", v)} placeholder="Briefly describe what the project does and your role." rows={2} />
            </div>
          ))}
          <button onClick={addProject} className="flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-xs font-medium transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Project
          </button>
        </div>
      )}
    </div>
  );
}
