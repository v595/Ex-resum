import { Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx";
import type { ResumeData } from "@/lib/resume-templates";

export function resumeToText(data: ResumeData): string {
  const p = data.personalInfo;
  const lines: string[] = [];

  lines.push(p.fullName);
  if (p.title) lines.push(p.title);
  lines.push([p.email, p.phone, p.location, p.linkedin, p.website].filter(Boolean).join(" | "));
  lines.push("");

  if (p.summary) {
    lines.push("SUMMARY");
    lines.push(p.summary);
    lines.push("");
  }

  if (data.experience.length) {
    lines.push("EXPERIENCE");
    for (const e of data.experience) {
      lines.push(`${e.role} — ${e.company} (${e.startDate} - ${e.current ? "Present" : e.endDate})`);
      lines.push(e.description);
      lines.push("");
    }
  }

  if (data.education.length) {
    lines.push("EDUCATION");
    for (const e of data.education) {
      lines.push(
        `${e.degree} in ${e.field} — ${e.institution} (${e.startDate} - ${e.endDate})${e.gpa ? `, GPA: ${e.gpa}` : ""}`
      );
    }
    lines.push("");
  }

  if (data.skills.length) {
    lines.push("SKILLS");
    lines.push(data.skills.join(", "));
    lines.push("");
  }

  if (data.languages.length) {
    lines.push("LANGUAGES");
    lines.push(data.languages.map((l) => `${l.language} (${l.level})`).join(", "));
    lines.push("");
  }

  if (data.certifications.length) {
    lines.push("CERTIFICATIONS");
    for (const c of data.certifications) lines.push(`${c.name} — ${c.issuer} (${c.year})`);
    lines.push("");
  }

  if (data.projects.length) {
    lines.push("PROJECTS");
    for (const proj of data.projects) {
      lines.push(`${proj.name}${proj.link ? ` (${proj.link})` : ""}`);
      lines.push(proj.description);
    }
  }

  return lines.join("\n").trim() + "\n";
}

export async function resumeToDocxBlob(data: ResumeData): Promise<Blob> {
  const p = data.personalInfo;
  const children: Paragraph[] = [];

  children.push(new Paragraph({ text: p.fullName, heading: HeadingLevel.TITLE }));
  if (p.title) children.push(new Paragraph({ text: p.title, heading: HeadingLevel.HEADING_3 }));
  children.push(
    new Paragraph({ text: [p.email, p.phone, p.location, p.linkedin, p.website].filter(Boolean).join(" | ") })
  );

  if (p.summary) {
    children.push(new Paragraph({ text: "Summary", heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }));
    children.push(new Paragraph({ text: p.summary }));
  }

  if (data.experience.length) {
    children.push(new Paragraph({ text: "Experience", heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }));
    for (const e of data.experience) {
      children.push(
        new Paragraph({
          spacing: { before: 120 },
          children: [
            new TextRun({ text: `${e.role} — ${e.company}`, bold: true }),
            new TextRun({ text: `   ${e.startDate} - ${e.current ? "Present" : e.endDate}`, italics: true }),
          ],
        })
      );
      for (const line of e.description.split("\n").map((l) => l.trim()).filter(Boolean)) {
        children.push(new Paragraph({ text: line.replace(/^[•\-*]\s*/, ""), bullet: { level: 0 } }));
      }
    }
  }

  if (data.education.length) {
    children.push(new Paragraph({ text: "Education", heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }));
    for (const e of data.education) {
      children.push(
        new Paragraph({
          text: `${e.degree} in ${e.field} — ${e.institution} (${e.startDate} - ${e.endDate})${e.gpa ? `, GPA: ${e.gpa}` : ""}`,
        })
      );
    }
  }

  if (data.skills.length) {
    children.push(new Paragraph({ text: "Skills", heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }));
    children.push(new Paragraph({ text: data.skills.join(", ") }));
  }

  if (data.languages.length) {
    children.push(new Paragraph({ text: "Languages", heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }));
    children.push(new Paragraph({ text: data.languages.map((l) => `${l.language} (${l.level})`).join(", ") }));
  }

  if (data.certifications.length) {
    children.push(new Paragraph({ text: "Certifications", heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }));
    for (const c of data.certifications) {
      children.push(new Paragraph({ text: `${c.name} — ${c.issuer} (${c.year})` }));
    }
  }

  if (data.projects.length) {
    children.push(new Paragraph({ text: "Projects", heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }));
    for (const proj of data.projects) {
      children.push(new Paragraph({ children: [new TextRun({ text: proj.name, bold: true })] }));
      children.push(new Paragraph({ text: proj.description }));
    }
  }

  const doc = new Document({ sections: [{ children }] });
  return Packer.toBlob(doc);
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
