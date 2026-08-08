"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { resumeTemplates, emptyResumeData } from "@/lib/resume-templates";
import type { ResumeData } from "@/lib/resume-templates";
import { ResumeCanvas } from "@/components/ui/resume-canvas";
import { ResumeForm } from "@/components/ui/resume-form";
import { AtsScoreRing } from "@/components/ui/ats-score-ring";
import { DownloadMenu } from "@/components/ui/download-menu";
import { ResumeCheckModal } from "@/components/ui/resume-check-modal";
import { ColorPicker } from "@/components/ui/color-picker";
import { FontPicker } from "@/components/ui/font-picker";
import { scoreResumeData } from "@/lib/ats-score";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  LayoutTemplate,
  ChevronLeft,
  ChevronRight,
  Pencil,
  ScanSearch,
} from "lucide-react";

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

function useFitScale() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const available = el.clientWidth - 32; // padding allowance
      setScale(Math.min(1, Math.max(0.25, available / A4_WIDTH)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return { containerRef, scale };
}

export default function BuilderPage() {
  const params = useParams();
  const router = useRouter();
  const templateId = params.templateId as string;

  const { data: session } = useSession();
  const isAnnual = session?.user?.plan === "annual";
  const template = resumeTemplates.find((t) => t.id === templateId);
  const [resumeData, setResumeData] = useState<ResumeData>(emptyResumeData);
  const [previewMode, setPreviewMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");
  const [reportOpen, setReportOpen] = useState(false);
  const [scoreChecked, setScoreChecked] = useState(false);
  const [customColor, setCustomColor] = useState<string | null>(null);
  const [customFont, setCustomFont] = useState<string | null>(null);
  const [fontScale, setFontScale] = useState(1);
  const { containerRef: canvasContainerRef, scale } = useFitScale();

  // Recomputed fresh every time it's read — "genuine" means always up to date
  // with the current resume content, not a stale cached number.
  const atsResult = useMemo(() => scoreResumeData(resumeData), [resumeData]);
  const atsScore = atsResult.score;

  const checkScore = () => {
    setScoreChecked(true);
    setReportOpen(true);
  };

  if (!template) {
    return (
      <div className="flex items-center justify-center min-h-screen flex-col gap-4">
        <p className="text-gray-500 text-lg">Template not found.</p>
        <button
          onClick={() => router.push("/templates")}
          className="px-5 py-2 bg-blue-600 text-white rounded-full text-sm"
        >
          Browse Templates
        </button>
      </div>
    );
  }

  const effectiveTemplate = customColor
    ? { ...template, primaryColor: customColor, secondaryColor: customColor, accentBg: customColor }
    : template;

  return (
    <div className="flex flex-col md:flex-row h-[100dvh] md:h-screen w-full overflow-hidden bg-gray-100">

      {/* Mobile tab switcher */}
      <div className="flex md:hidden items-center gap-2 px-3 py-2 border-b border-gray-200 bg-white shrink-0">
        <button
          onClick={() => router.push("/templates")}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors shrink-0"
          title="Back to templates"
        >
          <ArrowLeft className="w-4 h-4 text-gray-600" />
        </button>
        <div className="flex flex-1 gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setMobileTab("edit")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              mobileTab === "edit" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"
            }`}
          >
            <Pencil className="w-3.5 h-3.5" /> Edit
          </button>
          <button
            onClick={() => setMobileTab("preview")}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              mobileTab === "preview" ? "bg-white shadow-sm text-gray-900" : "text-gray-500"
            }`}
          >
            <Eye className="w-3.5 h-3.5" /> Preview
          </button>
        </div>
        {scoreChecked ? (
          <button
            onClick={() => setReportOpen(true)}
            className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold shrink-0 hover:bg-gray-100 transition-colors"
            title="View Resume Check report"
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: atsScore >= 80 ? "#16a34a" : atsScore >= 50 ? "#f59e0b" : "#dc2626" }} />
            <span className="text-gray-600">{atsScore}</span>
          </button>
        ) : (
          <button
            onClick={checkScore}
            className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold shrink-0 text-blue-600 hover:bg-blue-50 transition-colors"
            title="Check your ATS score"
          >
            <ScanSearch className="w-3.5 h-3.5" />
          </button>
        )}
        <DownloadMenu resumeData={resumeData} template={effectiveTemplate} fontStack={customFont} fontScale={fontScale} compact className="shrink-0" />
      </div>

      {/* ── Left: Form Panel ───────────────────────────────────────────────── */}
      <div
        className={`${mobileTab === "edit" ? "flex" : "hidden"} md:flex flex-col bg-white border-r border-gray-200 transition-all duration-300 flex-1 md:flex-none min-h-0 ${
          sidebarOpen ? "md:w-[340px] md:min-w-[340px]" : "md:w-0 md:min-w-0 md:overflow-hidden"
        }`}
      >
        {/* Form header (desktop only, mobile has its own header above) */}
        <div className="hidden md:flex items-center justify-between px-4 py-3 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => router.push("/templates")}
              className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              title="Back to templates"
            >
              <ArrowLeft className="w-4 h-4 text-gray-600" />
            </button>
            <div>
              <div className="text-sm font-semibold text-gray-900">{template.name}</div>
              <div className="text-xs text-gray-400">{template.category}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ColorPicker color={customColor ?? template.primaryColor} onChange={setCustomColor} />
            <FontPicker fontStack={customFont} fontScale={fontScale} onFontChange={setCustomFont} onScaleChange={setFontScale} />
          </div>
        </div>

        {/* Scrollable form */}
        <div className="flex-1 overflow-y-auto px-4 py-3 min-h-0">
          <ResumeForm data={resumeData} onChange={setResumeData} />
        </div>

        {/* Actions footer */}
        <div className="px-4 py-3 border-t border-gray-100 flex flex-col gap-2 shrink-0">
          <DownloadMenu resumeData={resumeData} template={effectiveTemplate} fontStack={customFont} fontScale={fontScale} className="w-full" />
          <button
            onClick={() => router.push("/templates")}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-sm font-medium text-gray-600 border border-gray-200 hover:bg-gray-50 transition-all"
          >
            <LayoutTemplate className="w-4 h-4" />
            Change Template
          </button>
        </div>
      </div>

      {/* Sidebar toggle tab (desktop only) */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="hidden md:flex absolute top-1/2 -translate-y-1/2 z-20 items-center justify-center w-5 h-10 bg-white border border-gray-200 rounded-r-lg shadow-sm hover:bg-gray-50 transition-all"
        style={{ left: sidebarOpen ? 340 : 0 }}
        title={sidebarOpen ? "Hide form" : "Show form"}
      >
        {sidebarOpen ? <ChevronLeft className="w-3 h-3 text-gray-500" /> : <ChevronRight className="w-3 h-3 text-gray-500" />}
      </button>

      {/* ── Right: Preview Panel ───────────────────────────────────────────── */}
      <div className={`${mobileTab === "preview" ? "flex" : "hidden"} md:flex flex-1 flex-col overflow-hidden min-h-0`}>

        {/* Preview toolbar (desktop only) */}
        <div className="hidden md:flex items-center justify-between px-5 py-2.5 bg-white border-b border-gray-200 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-700">Live Preview</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">A4</span>
          </div>
          <div className="flex items-center gap-4">
            {scoreChecked ? (
              <button
                onClick={() => setReportOpen(true)}
                className="flex items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-gray-50 transition-colors"
                title="View Resume Check report"
              >
                <AtsScoreRing score={atsScore} size={34} strokeWidth={4} />
                <span className="text-xs font-medium text-gray-500">Resume Check</span>
              </button>
            ) : (
              <button
                onClick={checkScore}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-blue-600 border border-blue-200 hover:bg-blue-50 transition-colors"
              >
                <ScanSearch className="w-3.5 h-3.5" />
                Check ATS Score
              </button>
            )}
            <div className="h-6 w-px bg-gray-200" />
            <button
              onClick={() => setPreviewMode(!previewMode)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              {previewMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {previewMode ? "Exit Full Preview" : "Full Preview"}
            </button>
            <DownloadMenu resumeData={resumeData} template={effectiveTemplate} fontStack={customFont} fontScale={fontScale} compact />
          </div>
        </div>

        {/* Preview canvas */}
        <div
          ref={canvasContainerRef}
          className="flex-1 overflow-auto flex items-start justify-center p-4 md:p-6 bg-gray-200 min-h-0"
        >
          {/* A4 paper, scaled to fit the available width */}
          <div
            style={{
              width: A4_WIDTH * scale,
              height: A4_HEIGHT * scale,
            }}
          >
            <div
              className="shadow-2xl bg-white"
              style={{
                width: A4_WIDTH,
                height: A4_HEIGHT,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
            >
              <ResumeCanvas data={resumeData} tpl={effectiveTemplate} fontStack={customFont} fontScale={fontScale} />
            </div>
          </div>
        </div>
      </div>

      {/* Full screen preview overlay */}
      {previewMode && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setPreviewMode(false)}
        >
          <div
            className="bg-white shadow-2xl overflow-auto flex flex-col"
            style={{ width: "min(794px, 100%)", maxHeight: "95vh" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 bg-white sticky top-0 z-10 shrink-0">
              <span className="text-sm font-semibold text-gray-700">{template.name} Preview</span>
              <div className="flex gap-2">
                <DownloadMenu resumeData={resumeData} template={effectiveTemplate} fontStack={customFont} fontScale={fontScale} compact />
                <button
                  onClick={() => setPreviewMode(false)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-600 border border-gray-200 hover:bg-gray-50"
                >
                  Close
                </button>
              </div>
            </div>
            <div className="overflow-auto p-3 flex justify-center">
              <div style={{ width: A4_WIDTH * scale, height: A4_HEIGHT * scale }}>
                <div style={{ width: A4_WIDTH, height: A4_HEIGHT, transform: `scale(${scale})`, transformOrigin: "top left" }}>
                  <ResumeCanvas data={resumeData} tpl={effectiveTemplate} fontStack={customFont} fontScale={fontScale} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <ResumeCheckModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        result={atsResult}
        isAnnual={isAnnual}
      />
    </div>
  );
}
