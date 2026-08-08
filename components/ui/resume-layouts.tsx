import type { ResumeData, ResumeTemplate } from "@/lib/resume-templates";

// ─── Shared helpers ────────────────────────────────────────────────────────────
function BulletLines({ text, textColor }: { text: string; textColor: string }) {
  return (
    <>
      {text.split("\n").filter(Boolean).map((line, i) => (
        <p key={i} style={{ color: textColor, fontSize: 12, margin: "1px 0" }}>{line}</p>
      ))}
    </>
  );
}

// Renders the uploaded photo when present, falling back to initials so
// layouts never show a blank circle.
function Avatar({
  photo,
  fullName,
  size,
  radius = "50%",
  background,
  textColor = "#fff",
  fontSize,
}: {
  photo: string;
  fullName: string;
  size: number;
  radius?: string;
  background: string;
  textColor?: string;
  fontSize: number;
}) {
  if (photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photo}
        alt={fullName}
        style={{ width: size, height: size, borderRadius: radius, objectFit: "cover", flexShrink: 0 }}
      />
    );
  }
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize,
        fontWeight: 700,
        color: textColor,
        flexShrink: 0,
      }}
    >
      {fullName.split(" ").map((n) => n[0]).slice(0, 2).join("")}
    </div>
  );
}

// Main-content section heading: label, a rule filling the remaining width,
// and a small colored mark at the far right end of that rule.
function SectionTitle({ label, color }: { label: string; color: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
      <span style={{ color, fontWeight: 700, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", whiteSpace: "nowrap" }}>{label}</span>
      <span style={{ flex: 1, height: 1.5, background: color, opacity: 0.35 }} />
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: color, flexShrink: 0 }} />
    </div>
  );
}

// Section label for use on a dark/colored sidebar. Always white-on-dark so it
// stays readable regardless of the template's accent color, with a short
// colored accent bar on the left and a full-width underline beneath so
// sections stay visually separated even when a section has little content.
function SidebarLabel({ label, accent }: { label: string; accent: string }) {
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
        <span style={{ display: "inline-block", width: 10, height: 2.5, background: accent, borderRadius: 2, flexShrink: 0 }} />
        <span style={{ fontSize: 10, fontWeight: 800, color: "#ffffff", textTransform: "uppercase", letterSpacing: 1.2 }}>{label}</span>
        <span style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.25)" }} />
        <span style={{ width: 4, height: 4, borderRadius: "50%", background: accent, flexShrink: 0 }} />
      </div>
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.18)" }} />
    </div>
  );
}

// ─── 1. CLASSIC SIDEBAR ────────────────────────────────────────────────────────
export function ClassicSidebarLayout({ data, tpl }: { data: ResumeData; tpl: ResumeTemplate }) {
  const p = data.personalInfo;
  return (
    <div style={{ display: "flex", height: "100%", fontFamily: tpl.fontStyle === "serif" ? "Georgia,serif" : tpl.fontStyle === "mono" ? "monospace" : "Arial,sans-serif", background: "#fff" }}>
      {/* Sidebar */}
      <div style={{ width: "33%", background: tpl.accentBg, color: "#fff", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ margin: "0 auto 6px", display: "flex", justifyContent: "center" }}>
            <Avatar photo={p.photo} fullName={p.fullName} size={52} background={tpl.secondaryColor} fontSize={21} />
          </div>
          <div style={{ fontWeight: 700, fontSize: 15.5, color: "#fff" }}>{p.fullName}</div>
          <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.85)", marginTop: 2 }}>{p.title}</div>
        </div>
        <div>
          <SidebarLabel label="Contact" accent={tpl.secondaryColor} />
          {[p.email, p.phone, p.location, p.linkedin, p.website, p.github, p.dob && `DOB: ${p.dob}`, p.gender && `Gender: ${p.gender}`].filter(Boolean).map((t) => (
            <div key={t} style={{ fontSize: 9.5, color: "#e2e8f0", marginBottom: 2, wordBreak: "break-all" }}>{t}</div>
          ))}
        </div>
        {data.skills.length > 0 && (
          <div>
            <SidebarLabel label="Skills" accent={tpl.secondaryColor} />
            {data.skills.map((s) => (
              <div key={s} style={{ fontSize: 9.5, color: "#e2e8f0", marginBottom: 3 }}>
                <div style={{ height: 4, background: "rgba(255,255,255,0.15)", borderRadius: 2, marginBottom: 1 }}>
                  <div style={{ height: 4, background: tpl.secondaryColor, borderRadius: 2, width: "75%" }} />
                </div>
                {s}
              </div>
            ))}
          </div>
        )}
        {data.languages.length > 0 && (
          <div>
            <SidebarLabel label="Languages" accent={tpl.secondaryColor} />
            {data.languages.map((l) => (
              <div key={l.language} style={{ fontSize: 9.5, color: "#e2e8f0", marginBottom: 2 }}>{l.language} – {l.level}</div>
            ))}
          </div>
        )}
        {data.education.length > 0 && (
          <div>
            <SidebarLabel label="Education" accent={tpl.secondaryColor} />
            {data.education.map((e) => (
              <div key={e.id} style={{ marginBottom: 6 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#fff" }}>{e.degree}</div>
                <div style={{ fontSize: 9, color: "#e2e8f0" }}>{e.field}</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.85)" }}>{e.institution}</div>
                <div style={{ fontSize: 8.5, color: "#94a3b8" }}>{e.startDate}{e.endDate ? ` – ${e.endDate}` : ""}</div>
              </div>
            ))}
          </div>
        )}
        {data.certifications.length > 0 && (
          <div>
            <SidebarLabel label="Certifications" accent={tpl.secondaryColor} />
            {data.certifications.map((c, i) => (
              <div key={i} style={{ fontSize: 9, color: "#e2e8f0", marginBottom: 2 }}>{c.name} · {c.year}</div>
            ))}
          </div>
        )}
      </div>
      {/* Main */}
      <div style={{ flex: 1, padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
        {p.summary && (
          <div>
            <SectionTitle label="Summary" color={tpl.primaryColor} />
            <p style={{ fontSize: 11, color: "#374151", lineHeight: 1.5 }}>{p.summary}</p>
          </div>
        )}
        {data.experience.length > 0 && (
          <div>
            <SectionTitle label="Experience" color={tpl.primaryColor} />
            {data.experience.map((e) => (
              <div key={e.id} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontWeight: 700, fontSize: 12, color: tpl.textColor }}>{e.role}</span>
                  <span style={{ fontSize: 9.5, color: "#9ca3af" }}>{e.startDate}{e.current ? " – Present" : e.endDate ? ` – ${e.endDate}` : ""}</span>
                </div>
                <div style={{ fontSize: 10.5, color: tpl.secondaryColor, fontWeight: 600, marginBottom: 3 }}>{e.company}</div>
                <BulletLines text={e.description} textColor="#4b5563" />
              </div>
            ))}
          </div>
        )}
        {data.projects.length > 0 && (
          <div>
            <SectionTitle label="Projects" color={tpl.primaryColor} />
            {data.projects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: 8 }}>
                <div style={{ fontWeight: 700, fontSize: 12, color: tpl.textColor }}>{proj.name}{proj.link && <span style={{ fontSize: 9.5, color: tpl.secondaryColor, fontWeight: 400, marginLeft: 6 }}>{proj.link}</span>}</div>
                <p style={{ fontSize: 10.5, color: "#4b5563", margin: "2px 0" }}>{proj.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── 2. MODERN TOP ─────────────────────────────────────────────────────────────
export function ModernTopLayout({ data, tpl }: { data: ResumeData; tpl: ResumeTemplate }) {
  const p = data.personalInfo;
  return (
    <div style={{ height: "100%", fontFamily: tpl.fontStyle === "serif" ? "Georgia,serif" : "Arial,sans-serif", background: "#fff", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ background: tpl.accentBg, padding: "14px 18px 10px", display: "flex", alignItems: "center", gap: 12 }}>
        {p.photo && <Avatar photo={p.photo} fullName={p.fullName} size={54} background="rgba(255,255,255,0.25)" fontSize={20} />}
        <div>
          <div style={{ fontWeight: 800, fontSize: 23.5, color: "#fff", letterSpacing: -0.5 }}>{p.fullName}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginTop: 2 }}>{p.title}</div>
          <div style={{ display: "flex", gap: 12, marginTop: 6, flexWrap: "wrap" }}>
            {[p.email, p.phone, p.location, p.linkedin, p.github, p.dob && `DOB: ${p.dob}`, p.gender && `Gender: ${p.gender}`].filter(Boolean).map((t) => (
              <span key={t} style={{ fontSize: 9.5, color: "rgba(255,255,255,0.75)" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      {/* Body */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Main */}
        <div style={{ flex: 1, padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
          {p.summary && (
            <div>
              <SectionTitle label="About Me" color={tpl.primaryColor} />
              <p style={{ fontSize: 11, color: "#374151", lineHeight: 1.5 }}>{p.summary}</p>
            </div>
          )}
          {data.experience.length > 0 && (
            <div>
              <SectionTitle label="Experience" color={tpl.primaryColor} />
              {data.experience.map((e) => (
                <div key={e.id} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 700, fontSize: 12, color: tpl.textColor }}>{e.role} · {e.company}</span>
                    <span style={{ fontSize: 9.5, color: "#9ca3af" }}>{e.startDate}{e.current ? " – Present" : e.endDate ? ` – ${e.endDate}` : ""}</span>
                  </div>
                  <BulletLines text={e.description} textColor="#4b5563" />
                </div>
              ))}
            </div>
          )}
          {data.education.length > 0 && (
            <div>
              <SectionTitle label="Education" color={tpl.primaryColor} />
              {data.education.map((e) => (
                <div key={e.id} style={{ marginBottom: 6 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 700, fontSize: 12, color: tpl.textColor }}>{e.degree} in {e.field}</span>
                    <span style={{ fontSize: 9.5, color: "#9ca3af" }}>{e.startDate} – {e.endDate}</span>
                  </div>
                  <div style={{ fontSize: 10.5, color: tpl.primaryColor }}>{e.institution}{e.gpa ? ` · GPA: ${e.gpa}` : ""}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Right sidebar */}
        <div style={{ width: "30%", background: "#f8fafc", padding: "12px 10px", display: "flex", flexDirection: "column", gap: 10 }}>
          {data.skills.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Skills</div>
              {data.skills.map((s) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 3 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: tpl.primaryColor, flexShrink: 0 }} />
                  <span style={{ fontSize: 10, color: "#374151" }}>{s}</span>
                </div>
              ))}
            </div>
          )}
          {data.languages.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Languages</div>
              {data.languages.map((l) => (
                <div key={l.language} style={{ fontSize: 10, color: "#374151", marginBottom: 2 }}>{l.language} <span style={{ color: "#9ca3af" }}>({l.level})</span></div>
              ))}
            </div>
          )}
          {data.certifications.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Certifications</div>
              {data.certifications.map((c, i) => (
                <div key={i} style={{ marginBottom: 4 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: "#374151" }}>{c.name}</div>
                  <div style={{ fontSize: 9, color: "#9ca3af" }}>{c.issuer} · {c.year}</div>
                </div>
              ))}
            </div>
          )}
          {data.projects.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Projects</div>
              {data.projects.map((proj) => (
                <div key={proj.id} style={{ marginBottom: 5 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: "#374151" }}>{proj.name}</div>
                  <div style={{ fontSize: 9, color: "#6b7280" }}>{proj.description}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── 3. EXECUTIVE CLEAN ────────────────────────────────────────────────────────
export function ExecutiveCleanLayout({ data, tpl }: { data: ResumeData; tpl: ResumeTemplate }) {
  const p = data.personalInfo;
  return (
    <div style={{ height: "100%", fontFamily: tpl.fontStyle === "serif" ? "Georgia,serif" : "Arial,sans-serif", background: "#fff", display: "flex", flexDirection: "column" }}>
      <div style={{ height: 3, background: tpl.primaryColor }} />
      <div style={{ padding: "12px 18px 8px", borderBottom: `1px solid #e5e7eb`, display: "flex", alignItems: "center", gap: 14 }}>
        {p.photo && <Avatar photo={p.photo} fullName={p.fullName} size={56} background={tpl.primaryColor} fontSize={20} />}
        <div>
          <div style={{ fontWeight: 800, fontSize: 26, color: tpl.textColor, letterSpacing: -1 }}>{p.fullName.toUpperCase()}</div>
          <div style={{ fontSize: 12, color: tpl.primaryColor, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginTop: 2 }}>{p.title}</div>
          <div style={{ display: "flex", gap: 16, marginTop: 5, flexWrap: "wrap" }}>
            {[p.email, p.phone, p.location, p.linkedin, p.github, p.dob && `DOB: ${p.dob}`, p.gender && `Gender: ${p.gender}`].filter(Boolean).map((t) => (
              <span key={t} style={{ fontSize: 10, color: "#6b7280" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", overflow: "hidden", padding: "10px 18px", gap: 16 }}>
        {/* Left */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          {p.summary && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 4 }}>Executive Profile</div>
              <p style={{ fontSize: 11, color: "#374151", lineHeight: 1.6 }}>{p.summary}</p>
            </div>
          )}
          {data.experience.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 4 }}>Career History</div>
              {data.experience.map((e) => (
                <div key={e.id} style={{ marginBottom: 10, paddingLeft: 8, borderLeft: `2px solid ${tpl.secondaryColor}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 700, fontSize: 12, color: tpl.textColor }}>{e.role}, {e.company}</span>
                    <span style={{ fontSize: 9.5, color: "#9ca3af" }}>{e.startDate}{e.current ? " – Present" : e.endDate ? ` – ${e.endDate}` : ""}</span>
                  </div>
                  <BulletLines text={e.description} textColor="#374151" />
                </div>
              ))}
            </div>
          )}
        </div>
        {/* Right */}
        <div style={{ width: "32%", display: "flex", flexDirection: "column", gap: 10 }}>
          {data.skills.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 4 }}>Core Competencies</div>
              {data.skills.map((s) => (
                <div key={s} style={{ fontSize: 10, color: "#374151", marginBottom: 2, display: "flex", gap: 4 }}>
                  <span style={{ color: tpl.primaryColor }}>▸</span>{s}
                </div>
              ))}
            </div>
          )}
          {data.education.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 4 }}>Education</div>
              {data.education.map((e) => (
                <div key={e.id} style={{ marginBottom: 6 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: tpl.textColor }}>{e.degree}</div>
                  <div style={{ fontSize: 10, color: "#6b7280" }}>{e.field}</div>
                  <div style={{ fontSize: 10, color: tpl.primaryColor }}>{e.institution}</div>
                  <div style={{ fontSize: 9, color: "#9ca3af" }}>{e.startDate} – {e.endDate}</div>
                </div>
              ))}
            </div>
          )}
          {data.certifications.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 4 }}>Certifications</div>
              {data.certifications.map((c, i) => (
                <div key={i} style={{ fontSize: 10, color: "#374151", marginBottom: 2 }}>{c.name} · {c.year}</div>
              ))}
            </div>
          )}
          {data.languages.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 4 }}>Languages</div>
              {data.languages.map((l) => (
                <div key={l.language} style={{ fontSize: 10, color: "#374151", marginBottom: 2 }}>{l.language} – {l.level}</div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div style={{ height: 2, background: tpl.primaryColor, marginTop: "auto" }} />
    </div>
  );
}

// ─── 4. TECH DARK ──────────────────────────────────────────────────────────────
export function TechDarkLayout({ data, tpl }: { data: ResumeData; tpl: ResumeTemplate }) {
  const p = data.personalInfo;
  return (
    <div style={{ height: "100%", fontFamily: "monospace", background: tpl.bgColor, color: tpl.textColor, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "12px 16px 8px", borderBottom: `1px solid ${tpl.accentBg}`, display: "flex", alignItems: "center", gap: 12 }}>
        {p.photo && <Avatar photo={p.photo} fullName={p.fullName} size={50} radius="8px" background={tpl.accentBg} textColor={tpl.primaryColor} fontSize={18} />}
        <div>
          <div style={{ fontWeight: 700, fontSize: 21, color: tpl.primaryColor }}>{p.fullName}</div>
          <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{p.title}</div>
          <div style={{ display: "flex", gap: 12, marginTop: 5, flexWrap: "wrap" }}>
            {[p.email, p.phone, p.location, p.linkedin, p.github, p.dob && `DOB: ${p.dob}`, p.gender && `Gender: ${p.gender}`].filter(Boolean).map((t) => (
              <span key={t} style={{ fontSize: 9.5, color: tpl.primaryColor, opacity: 0.8 }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <div style={{ flex: 1, padding: "10px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
          {p.summary && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 4 }}>// ABOUT</div>
              <p style={{ fontSize: 10.5, color: "#94a3b8", lineHeight: 1.6 }}>{p.summary}</p>
            </div>
          )}
          {data.experience.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 4 }}>// EXPERIENCE</div>
              {data.experience.map((e) => (
                <div key={e.id} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 700, fontSize: 12, color: tpl.textColor }}>{e.role} @ {e.company}</span>
                    <span style={{ fontSize: 9.5, color: "#64748b" }}>{e.startDate}{e.current ? " – Now" : e.endDate ? ` – ${e.endDate}` : ""}</span>
                  </div>
                  <BulletLines text={e.description} textColor="#94a3b8" />
                </div>
              ))}
            </div>
          )}
          {data.projects.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 4 }}>// PROJECTS</div>
              {data.projects.map((proj) => (
                <div key={proj.id} style={{ marginBottom: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 11, color: tpl.textColor }}>{proj.name}</span>
                  {proj.link && <span style={{ fontSize: 9.5, color: tpl.primaryColor, marginLeft: 8 }}>{proj.link}</span>}
                  <p style={{ fontSize: 10, color: "#94a3b8", margin: "2px 0" }}>{proj.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ width: "30%", background: tpl.accentBg, padding: "10px 10px", display: "flex", flexDirection: "column", gap: 10 }}>
          {data.skills.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5 }}>// STACK</div>
              {data.skills.map((s) => (
                <div key={s} style={{ fontSize: 10, color: tpl.textColor, marginBottom: 2, display: "flex", gap: 4 }}>
                  <span style={{ color: tpl.primaryColor }}>▹</span>{s}
                </div>
              ))}
            </div>
          )}
          {data.education.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5 }}>// EDUCATION</div>
              {data.education.map((e) => (
                <div key={e.id} style={{ marginBottom: 5 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: tpl.textColor }}>{e.degree}</div>
                  <div style={{ fontSize: 9.5, color: "#94a3b8" }}>{e.institution} · {e.endDate}</div>
                </div>
              ))}
            </div>
          )}
          {data.certifications.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5 }}>// CERTS</div>
              {data.certifications.map((c, i) => (
                <div key={i} style={{ fontSize: 9.5, color: "#94a3b8", marginBottom: 2 }}>{c.name}</div>
              ))}
            </div>
          )}
          {data.languages.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5 }}>// LANGUAGES</div>
              {data.languages.map((l) => (
                <div key={l.language} style={{ fontSize: 9.5, color: "#94a3b8", marginBottom: 2 }}>{l.language} ({l.level})</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── 5. CREATIVE BOLD ──────────────────────────────────────────────────────────
export function CreativeBoldLayout({ data, tpl }: { data: ResumeData; tpl: ResumeTemplate }) {
  const p = data.personalInfo;
  return (
    <div style={{ height: "100%", fontFamily: "Arial,sans-serif", background: "#fff", display: "flex" }}>
      {/* Colored left strip */}
      <div style={{ width: "36%", background: tpl.accentBg, padding: "16px 12px", display: "flex", flexDirection: "column", gap: 10, color: "#fff" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ margin: "0 auto 8px", display: "flex", justifyContent: "center" }}>
            <Avatar photo={p.photo} fullName={p.fullName} size={52} radius="12px" background="rgba(255,255,255,0.25)" fontSize={21} />
          </div>
          <div style={{ fontWeight: 800, fontSize: 15.5, color: "#fff", lineHeight: 1.2 }}>{p.fullName}</div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.75)", marginTop: 3 }}>{p.title}</div>
        </div>
        <div style={{ background: "rgba(0,0,0,0.15)", borderRadius: 8, padding: 8 }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.6)", marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>Contact</div>
          {[p.email, p.phone, p.location, p.linkedin, p.github, p.dob && `DOB: ${p.dob}`, p.gender && `Gender: ${p.gender}`].filter(Boolean).map((t) => (
            <div key={t} style={{ fontSize: 9, color: "rgba(255,255,255,0.85)", marginBottom: 2, wordBreak: "break-all" }}>{t}</div>
          ))}
        </div>
        {data.skills.length > 0 && (
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.6)", marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Expertise</div>
            {data.skills.map((s, i) => (
              <div key={s} style={{ marginBottom: 4 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9.5, color: "rgba(255,255,255,0.85)", marginBottom: 1 }}>
                  <span>{s}</span>
                </div>
                <div style={{ height: 3, background: "rgba(255,255,255,0.2)", borderRadius: 2 }}>
                  <div style={{ height: 3, background: "#fff", borderRadius: 2, width: `${70 + (i % 3) * 10}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
        {data.languages.length > 0 && (
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.6)", marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>Languages</div>
            {data.languages.map((l) => (
              <div key={l.language} style={{ fontSize: 9.5, color: "rgba(255,255,255,0.85)", marginBottom: 2 }}>{l.language} · {l.level}</div>
            ))}
          </div>
        )}
        {data.education.length > 0 && (
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.6)", marginBottom: 4, textTransform: "uppercase", letterSpacing: 1 }}>Education</div>
            {data.education.map((e) => (
              <div key={e.id} style={{ marginBottom: 5 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#fff" }}>{e.degree}</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.7)" }}>{e.institution} · {e.endDate}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Right content */}
      <div style={{ flex: 1, padding: "16px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
        {p.summary && (
          <div>
            <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.accentBg, textTransform: "uppercase", letterSpacing: 1.5, borderBottom: `2px solid ${tpl.secondaryColor}`, paddingBottom: 2, marginBottom: 5 }}>Profile</div>
            <p style={{ fontSize: 11, color: "#374151", lineHeight: 1.5 }}>{p.summary}</p>
          </div>
        )}
        {data.experience.length > 0 && (
          <div>
            <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.accentBg, textTransform: "uppercase", letterSpacing: 1.5, borderBottom: `2px solid ${tpl.secondaryColor}`, paddingBottom: 2, marginBottom: 5 }}>Experience</div>
            {data.experience.map((e) => (
              <div key={e.id} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 700, fontSize: 12, color: tpl.textColor }}>{e.role}</span>
                  <span style={{ fontSize: 9.5, color: "#9ca3af" }}>{e.startDate}{e.current ? " – Present" : e.endDate ? ` – ${e.endDate}` : ""}</span>
                </div>
                <div style={{ fontSize: 10, color: tpl.accentBg, fontWeight: 600, marginBottom: 3 }}>{e.company}</div>
                <BulletLines text={e.description} textColor="#4b5563" />
              </div>
            ))}
          </div>
        )}
        {data.certifications.length > 0 && (
          <div>
            <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.accentBg, textTransform: "uppercase", letterSpacing: 1.5, borderBottom: `2px solid ${tpl.secondaryColor}`, paddingBottom: 2, marginBottom: 5 }}>Certifications</div>
            {data.certifications.map((c, i) => (
              <div key={i} style={{ fontSize: 10.5, color: "#374151", marginBottom: 3 }}>{c.name} · {c.issuer} · {c.year}</div>
            ))}
          </div>
        )}
        {data.projects.length > 0 && (
          <div>
            <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.accentBg, textTransform: "uppercase", letterSpacing: 1.5, borderBottom: `2px solid ${tpl.secondaryColor}`, paddingBottom: 2, marginBottom: 5 }}>Projects</div>
            {data.projects.map((proj) => (
              <div key={proj.id} style={{ marginBottom: 6 }}>
                <div style={{ fontWeight: 700, fontSize: 11, color: tpl.textColor }}>{proj.name}</div>
                <p style={{ fontSize: 10, color: "#6b7280", margin: "2px 0" }}>{proj.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── 6. MINIMAL ATS ────────────────────────────────────────────────────────────
export function MinimalATSLayout({ data, tpl }: { data: ResumeData; tpl: ResumeTemplate }) {
  const p = data.personalInfo;
  return (
    <div style={{ height: "100%", fontFamily: tpl.fontStyle === "serif" ? "Georgia,serif" : tpl.fontStyle === "mono" ? "monospace" : "Arial,sans-serif", background: "#fff", padding: "14px 18px", display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ borderBottom: `2px solid ${tpl.textColor}`, paddingBottom: 8 }}>
        <div style={{ fontWeight: 800, fontSize: 23.5, color: tpl.textColor }}>{p.fullName}</div>
        <div style={{ fontSize: 12, color: tpl.primaryColor, fontWeight: 600, marginTop: 2 }}>{p.title}</div>
        <div style={{ display: "flex", gap: 14, marginTop: 4, flexWrap: "wrap" }}>
          {[p.email, p.phone, p.location, p.linkedin, p.github, p.dob && `DOB: ${p.dob}`, p.gender && `Gender: ${p.gender}`].filter(Boolean).map((t) => (
            <span key={t} style={{ fontSize: 10, color: "#6b7280" }}>{t}</span>
          ))}
        </div>
      </div>
      {p.summary && (
        <div>
          <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.textColor, textTransform: "uppercase", letterSpacing: 2, marginBottom: 3 }}>Summary</div>
          <p style={{ fontSize: 11, color: "#374151", lineHeight: 1.5 }}>{p.summary}</p>
        </div>
      )}
      {data.experience.length > 0 && (
        <div>
          <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.textColor, textTransform: "uppercase", letterSpacing: 2, borderTop: `1px solid #e5e7eb`, paddingTop: 5, marginBottom: 5 }}>Experience</div>
          {data.experience.map((e) => (
            <div key={e.id} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, fontSize: 12, color: tpl.textColor }}>{e.role}</span>
                <span style={{ fontSize: 9.5, color: "#9ca3af" }}>{e.startDate}{e.current ? " – Present" : e.endDate ? ` – ${e.endDate}` : ""}</span>
              </div>
              <div style={{ fontSize: 10.5, color: "#6b7280" }}>{e.company}</div>
              <BulletLines text={e.description} textColor="#374151" />
            </div>
          ))}
        </div>
      )}
      {data.education.length > 0 && (
        <div>
          <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.textColor, textTransform: "uppercase", letterSpacing: 2, borderTop: `1px solid #e5e7eb`, paddingTop: 5, marginBottom: 5 }}>Education</div>
          {data.education.map((e) => (
            <div key={e.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 12, color: tpl.textColor }}>{e.degree} in {e.field}</div>
                <div style={{ fontSize: 10.5, color: "#6b7280" }}>{e.institution}{e.gpa ? ` · GPA: ${e.gpa}` : ""}</div>
              </div>
              <span style={{ fontSize: 9.5, color: "#9ca3af" }}>{e.startDate} – {e.endDate}</span>
            </div>
          ))}
        </div>
      )}
      {data.skills.length > 0 && (
        <div>
          <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.textColor, textTransform: "uppercase", letterSpacing: 2, borderTop: `1px solid #e5e7eb`, paddingTop: 5, marginBottom: 4 }}>Skills</div>
          <div style={{ fontSize: 10.5, color: "#374151" }}>{data.skills.join(" · ")}</div>
        </div>
      )}
      {(data.certifications.length > 0 || data.projects.length > 0 || data.languages.length > 0) && (
        <div style={{ borderTop: `1px solid #e5e7eb`, paddingTop: 5, display: "flex", gap: 20 }}>
          {data.certifications.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.textColor, textTransform: "uppercase", letterSpacing: 2, marginBottom: 3 }}>Certifications</div>
              {data.certifications.map((c, i) => (
                <div key={i} style={{ fontSize: 10, color: "#374151" }}>{c.name} · {c.year}</div>
              ))}
            </div>
          )}
          {data.languages.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.textColor, textTransform: "uppercase", letterSpacing: 2, marginBottom: 3 }}>Languages</div>
              {data.languages.map((l) => (
                <div key={l.language} style={{ fontSize: 10, color: "#374151" }}>{l.language} ({l.level})</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── 7. TWO COLUMN LIGHT ───────────────────────────────────────────────────────
export function TwoColumnLightLayout({ data, tpl }: { data: ResumeData; tpl: ResumeTemplate }) {
  const p = data.personalInfo;
  return (
    <div style={{ height: "100%", fontFamily: "Arial,sans-serif", background: "#fff", display: "flex", flexDirection: "column" }}>
      <div style={{ background: tpl.accentBg, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {p.photo && <Avatar photo={p.photo} fullName={p.fullName} size={46} background={tpl.primaryColor} fontSize={17} />}
          <div>
            <div style={{ fontWeight: 800, fontSize: 22.5, color: tpl.primaryColor }}>{p.fullName}</div>
            <div style={{ fontSize: 11, color: tpl.textColor, marginTop: 2 }}>{p.title}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2, alignItems: "flex-end" }}>
          {[p.email, p.phone, p.location, p.github, p.dob && `DOB: ${p.dob}`, p.gender && `Gender: ${p.gender}`].filter(Boolean).map((t) => (
            <span key={t} style={{ fontSize: 9.5, color: tpl.textColor }}>{t}</span>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        <div style={{ flex: 1, padding: "10px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
          {p.summary && (
            <div>
              <SectionTitle label="Summary" color={tpl.primaryColor} />
              <p style={{ fontSize: 11, color: "#374151", lineHeight: 1.5 }}>{p.summary}</p>
            </div>
          )}
          {data.experience.length > 0 && (
            <div>
              <SectionTitle label="Work Experience" color={tpl.primaryColor} />
              {data.experience.map((e) => (
                <div key={e.id} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 700, fontSize: 12, color: tpl.textColor }}>{e.role}</span>
                    <span style={{ fontSize: 9.5, color: "#9ca3af" }}>{e.startDate}{e.current ? " – Present" : e.endDate ? ` – ${e.endDate}` : ""}</span>
                  </div>
                  <div style={{ fontSize: 10.5, color: tpl.primaryColor, fontWeight: 600, marginBottom: 3 }}>{e.company}</div>
                  <BulletLines text={e.description} textColor="#4b5563" />
                </div>
              ))}
            </div>
          )}
          {data.projects.length > 0 && (
            <div>
              <SectionTitle label="Projects" color={tpl.primaryColor} />
              {data.projects.map((proj) => (
                <div key={proj.id} style={{ marginBottom: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: tpl.textColor }}>{proj.name}</div>
                  <p style={{ fontSize: 10, color: "#6b7280", margin: "2px 0" }}>{proj.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ width: "32%", background: tpl.accentBg, padding: "10px 10px", display: "flex", flexDirection: "column", gap: 10 }}>
          {data.education.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Education</div>
              {data.education.map((e) => (
                <div key={e.id} style={{ marginBottom: 6 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: tpl.textColor }}>{e.degree}</div>
                  <div style={{ fontSize: 9.5, color: tpl.primaryColor }}>{e.institution}</div>
                  <div style={{ fontSize: 9, color: "#9ca3af" }}>{e.startDate} – {e.endDate}</div>
                </div>
              ))}
            </div>
          )}
          {data.skills.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Skills</div>
              {data.skills.map((s) => (
                <span key={s} style={{ display: "inline-block", background: tpl.secondaryColor, color: tpl.primaryColor, fontSize: 9, padding: "2px 6px", borderRadius: 10, marginRight: 3, marginBottom: 3, fontWeight: 600 }}>{s}</span>
              ))}
            </div>
          )}
          {data.languages.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Languages</div>
              {data.languages.map((l) => (
                <div key={l.language} style={{ fontSize: 10, color: tpl.textColor, marginBottom: 2 }}>{l.language} · {l.level}</div>
              ))}
            </div>
          )}
          {data.certifications.length > 0 && (
            <div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: tpl.primaryColor, marginBottom: 5, textTransform: "uppercase", letterSpacing: 1 }}>Certifications</div>
              {data.certifications.map((c, i) => (
                <div key={i} style={{ marginBottom: 4 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: tpl.textColor }}>{c.name}</div>
                  <div style={{ fontSize: 9, color: "#6b7280" }}>{c.issuer} · {c.year}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── ROUTER ────────────────────────────────────────────────────────────────────
import type { LayoutId } from "@/lib/resume-templates";

export function ResumeLayout({ data, tpl }: { data: ResumeData; tpl: ResumeTemplate }) {
  switch (tpl.layoutId as LayoutId) {
    case "modern-top":          return <ModernTopLayout data={data} tpl={tpl} />;
    case "executive-clean":     return <ExecutiveCleanLayout data={data} tpl={tpl} />;
    case "tech-dark":           return <TechDarkLayout data={data} tpl={tpl} />;
    case "creative-bold":       return <CreativeBoldLayout data={data} tpl={tpl} />;
    case "minimal-ats":         return <MinimalATSLayout data={data} tpl={tpl} />;
    case "two-column-light":    return <TwoColumnLightLayout data={data} tpl={tpl} />;
    default:                    return <ClassicSidebarLayout data={data} tpl={tpl} />;
  }
}
