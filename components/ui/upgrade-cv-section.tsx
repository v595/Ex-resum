"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AtsScoreRing } from "@/components/ui/ats-score-ring";
import { scoreResume, type AtsResult } from "@/lib/ats-score";
import { downloadBlob } from "@/lib/export";
import {
  CheckCircle2,
  Loader2,
  RefreshCw,
  ScanSearch,
  Sparkles,
  UploadCloud,
  Download,
  XCircle,
} from "lucide-react";

type Stage = "upload" | "editing";

export function UpgradeCvSection() {
  const [stage, setStage] = useState<Stage>("upload");
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<AtsResult | null>(null);
  const [isScoring, setIsScoring] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setFileName(file.name);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/ats/extract-text", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Couldn't read that file.");
        return;
      }

      setText(data.text);
      setResult(null);
      setStage("editing");
    } catch {
      setError("Something went wrong reading that file. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  };

  const handleCheckScore = () => {
    setIsScoring(true);
    setTimeout(() => {
      setResult(scoreResume(text, jobDescription.trim() || undefined));
      setIsScoring(false);
    }, 400);
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    downloadBlob(blob, `${(fileName?.replace(/\.[^.]+$/, "") || "upgraded-resume")}.txt`);
  };

  const startOver = () => {
    setStage("upload");
    setText("");
    setJobDescription("");
    setResult(null);
    setError(null);
    setFileName(null);
  };

  return (
    <section id="upgrade-cv" className="py-20 px-4 bg-white scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600 mb-4"
          >
            <Sparkles className="h-4 w-4" /> Already Have a CV?
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Upgrade It Instead of Starting Over
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-500 max-w-xl mx-auto"
          >
            Upload your existing CV, add or enhance the content, and check your ATS score before you download.
          </motion.p>
        </div>

        {stage === "upload" ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`flex flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-10 text-center cursor-pointer transition-colors min-h-[240px] max-w-2xl mx-auto ${
              isDragging ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-[#F8FAFC] hover:border-blue-300"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={handleFileSelect}
              className="hidden"
            />

            {isLoading ? (
              <Loader2 className="h-10 w-10 text-blue-500 animate-spin" />
            ) : (
              <UploadCloud className="h-10 w-10 text-blue-400" />
            )}

            <p className="font-semibold text-gray-900">
              {isLoading ? "Reading your CV…" : "Drop your CV to start upgrading it"}
            </p>
            <p className="text-sm text-gray-400">or click to browse — PDF, DOCX, or TXT</p>

            {error && <p className="text-sm text-red-500 mt-1 max-w-xs">{error}</p>}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {/* Left — editable content */}
            <div className="bg-[#F8FAFC] rounded-2xl border border-gray-100 p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Your CV Content</h3>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {fileName ? `Loaded from ${fileName}` : "Edit freely"} — add sections, rewrite bullets, or paste new content.
                  </p>
                </div>
                <button
                  onClick={startOver}
                  className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 shrink-0"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Start over
                </button>
              </div>

              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={14}
                className="w-full rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-700 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-200 resize-y"
              />

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Job description (optional)
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={3}
                  placeholder="Paste a job description to match keywords against"
                  className="mt-1.5 w-full rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-200 resize-y"
                />
              </div>

              <Button
                onClick={handleCheckScore}
                disabled={isScoring || !text.trim()}
                className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full"
              >
                {isScoring ? <Loader2 className="h-4 w-4 animate-spin" /> : <ScanSearch className="h-4 w-4" />}
                Check ATS Score
              </Button>
            </div>

            {/* Right — score + download */}
            <div className="bg-[#F8FAFC] rounded-2xl border border-gray-100 p-6 flex flex-col">
              {!result ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-400 gap-3 py-10">
                  <ScanSearch className="h-10 w-10 text-gray-300" />
                  <p className="text-sm max-w-xs">
                    Edit your CV on the left, then check your ATS score before downloading the upgraded version.
                  </p>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-5"
                >
                  <div className="flex items-center gap-4">
                    <AtsScoreRing score={result.score} size={88} />
                    <div>
                      <div className="font-semibold text-gray-900">
                        {result.score >= 80 ? "Great shape!" : result.score >= 50 ? "Needs some work" : "Needs improvement"}
                      </div>
                      <p className="text-xs text-gray-500 mt-1 max-w-[220px]">
                        Based on structure{result.matchedKeywords.length || result.missingKeywords.length ? " and keyword match with the job description" : ""}.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
                    {result.checks.map((c) => (
                      <div key={c.label} className="flex items-start gap-2 text-sm">
                        {c.passed ? (
                          <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <span className={c.passed ? "text-gray-700" : "text-gray-700 font-medium"}>{c.label}</span>
                          {!c.passed && <p className="text-xs text-gray-400">{c.tip}</p>}
                        </div>
                      </div>
                    ))}
                  </div>

                  {result.missingKeywords.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                        Missing keywords from the job description
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {result.missingKeywords.map((k) => (
                          <span key={k} className="text-xs px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <Button onClick={handleDownload} className="w-full gap-2 bg-gray-900 hover:bg-gray-800 text-white rounded-full">
                    <Download className="h-4 w-4" /> Download Upgraded CV (.txt)
                  </Button>

                  <p className="text-xs text-gray-400 text-center">
                    Want a designed PDF too?{" "}
                    <Link href="/templates" className="text-blue-600 font-medium hover:underline">
                      Paste this content into a template
                    </Link>
                    .
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
