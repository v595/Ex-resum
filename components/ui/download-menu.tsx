"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { ChevronDown, Download, Loader2, Lock } from "lucide-react";
import { ResumeCanvas } from "@/components/ui/resume-canvas";
import { isPremiumTemplate, type ResumeData, type ResumeTemplate } from "@/lib/resume-templates";
import { downloadBlob, resumeToDocxBlob, resumeToText } from "@/lib/export";

const A4_WIDTH = 794;
const A4_HEIGHT = 1123;

type Format = "txt" | "pdf" | "docx";
type ModalState = null | "auth" | { reason: string };

interface Props {
  resumeData: ResumeData;
  template: ResumeTemplate;
  compact?: boolean;
  className?: string;
  fontStack?: string | null;
  fontScale?: number;
}

export function DownloadMenu({ resumeData, template, compact = false, className = "", fontStack, fontScale = 1 }: Props) {
  const router = useRouter();
  const { status, data: session } = useSession();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<Format | null>(null);
  const [modal, setModal] = useState<ModalState>(null);
  const printRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const isAnnual = session?.user?.plan === "annual";
  const premiumTemplate = isPremiumTemplate(template.id);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const printPdf = () => {
    if (!printRef.current) return;
    const content = printRef.current.innerHTML;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${resumeData.personalInfo.fullName} – Resume</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { width: 210mm; min-height: 297mm; }
            @page { size: A4; margin: 0; }
            @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
          </style>
        </head>
        <body>${content}</body>
      </html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => {
      win.print();
      win.close();
    }, 300);
  };

  const handleSelect = async (format: Format) => {
    setOpen(false);

    if (status !== "authenticated") {
      setModal("auth");
      return;
    }
    if (premiumTemplate && !isAnnual) {
      setModal({ reason: "This is a Premium template. Upgrade to Annual to build and download it." });
      return;
    }
    if (format === "docx" && !isAnnual) {
      setModal({ reason: "Word (.docx) export is part of the Pro plan. TXT and PDF export are free." });
      return;
    }

    setBusy(format);
    try {
      const res = await fetch("/api/plan/download", { method: "POST" });
      const data = await res.json();
      if (!data.allowed) {
        setModal({ reason: "You've used your free download. Upgrade to Annual for unlimited downloads." });
        return;
      }

      const filename = resumeData.personalInfo.fullName.trim() || "resume";
      if (format === "txt") {
        const blob = new Blob([resumeToText(resumeData)], { type: "text/plain;charset=utf-8" });
        downloadBlob(blob, `${filename}.txt`);
      } else if (format === "pdf") {
        printPdf();
      } else {
        const blob = await resumeToDocxBlob(resumeData);
        downloadBlob(blob, `${filename}.docx`);
      }
    } finally {
      setBusy(null);
    }
  };

  const options: { format: Format; label: string; locked: boolean }[] = [
    { format: "txt", label: "Download as TXT", locked: false },
    { format: "pdf", label: "Download as PDF", locked: false },
    { format: "docx", label: "Download as Word (.docx)", locked: !isAnnual },
  ];

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      {/* Hidden full-resolution render used to capture the PDF print HTML */}
      <div style={{ position: "fixed", top: -99999, left: -99999, width: A4_WIDTH, height: A4_HEIGHT }} aria-hidden>
        <div ref={printRef} style={{ width: A4_WIDTH, height: A4_HEIGHT }}>
          <ResumeCanvas data={resumeData} tpl={template} fontStack={fontStack} fontScale={fontScale} />
        </div>
      </div>

      <button
        onClick={() => setOpen((v) => !v)}
        className={
          compact
            ? "flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-white shrink-0"
            : "flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
        }
        style={{ backgroundColor: template.primaryColor }}
      >
        <Download className="w-4 h-4" />
        {!compact && "Download"}
        <ChevronDown className="w-3.5 h-3.5" />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-60 rounded-xl border border-gray-200 bg-white shadow-xl z-30 overflow-hidden">
          {options.map((opt) => (
            <button
              key={opt.format}
              onClick={() => handleSelect(opt.format)}
              disabled={busy !== null}
              className="w-full flex items-center justify-between gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-60"
            >
              <span className="flex items-center gap-2">
                {busy === opt.format ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-gray-400" />
                )}
                {opt.label}
              </span>
              {opt.locked && <Lock className="w-3.5 h-3.5 text-amber-500" />}
            </button>
          ))}
        </div>
      )}

      {/* Sign-in required modal */}
      {modal === "auth" && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 flex flex-col items-center text-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center">
              <Lock className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 text-lg">Sign in to download</h3>
            <p className="text-sm text-gray-500">
              Create a free account or sign in to download your resume. Your progress on this template stays
              right here.
            </p>
            <button
              onClick={() => router.push(`/signin?callbackUrl=/builder/${template.id}`)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all mt-2"
              style={{ backgroundColor: template.primaryColor }}
            >
              Sign In / Sign Up
            </button>
            <button onClick={() => setModal(null)} className="text-sm text-gray-500 hover:text-gray-700">
              Not now
            </button>
          </div>
        </div>
      )}

      {/* Upgrade modal */}
      {modal && modal !== "auth" && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 flex flex-col items-center text-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-12 w-12 rounded-full bg-amber-50 flex items-center justify-center">
              <Lock className="h-5 w-5 text-amber-500" />
            </div>
            <h3 className="font-semibold text-gray-900 text-lg">Upgrade to Annual</h3>
            <p className="text-sm text-gray-500">{modal.reason}</p>
            <button
              onClick={() => router.push("/pricing")}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all mt-2"
            >
              View Annual Plan
            </button>
            <button onClick={() => setModal(null)} className="text-sm text-gray-500 hover:text-gray-700">
              Not now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
