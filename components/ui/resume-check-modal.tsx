"use client";

import Link from "next/link";
import { CheckCircle2, Lock, XCircle } from "lucide-react";
import { AtsScoreRing } from "@/components/ui/ats-score-ring";
import type { AtsResult } from "@/lib/ats-score";

const FREE_VISIBLE_CHECKS = 3;

export function ResumeCheckModal({
  open,
  onClose,
  result,
  isAnnual,
}: {
  open: boolean;
  onClose: () => void;
  result: AtsResult;
  isAnnual: boolean;
}) {
  if (!open) return null;

  const visibleChecks = isAnnual ? result.checks : result.checks.slice(0, FREE_VISIBLE_CHECKS);
  const hiddenCount = result.checks.length - visibleChecks.length;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[85vh] overflow-y-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4 mb-5">
          <AtsScoreRing score={result.score} size={72} />
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">Resume Check</h3>
            <p className="text-sm text-gray-500">
              {isAnnual
                ? `${result.checks.length}-point structural review of your resume.`
                : `Free preview — ${FREE_VISIBLE_CHECKS} of ${result.checks.length} checks.`}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {visibleChecks.map((c) => (
            <div key={c.label} className="flex items-start gap-2 text-sm">
              {c.passed ? (
                <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
              )}
              <div>
                <span className="text-gray-700 font-medium">{c.label}</span>
                {!c.passed && <p className="text-xs text-gray-400">{c.tip}</p>}
              </div>
            </div>
          ))}
        </div>

        {!isAnnual && hiddenCount > 0 && (
          <div className="mt-5 rounded-xl border border-dashed border-gray-200 p-4 flex flex-col items-center text-center gap-2">
            <Lock className="h-5 w-5 text-amber-500" />
            <p className="text-sm text-gray-600">
              {hiddenCount} more checks are part of the full Resume Check on the Annual plan.
            </p>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              View Annual Plan
            </Link>
          </div>
        )}

        <button
          onClick={onClose}
          className="mt-5 w-full text-sm text-gray-500 hover:text-gray-700 text-center"
        >
          Close
        </button>
      </div>
    </div>
  );
}
