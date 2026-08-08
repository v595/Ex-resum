"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Plan } from "@/lib/plan-store";

export function PlanToggle({ email, initialPlan }: { email: string; initialPlan: Plan }) {
  const router = useRouter();
  const [plan, setPlan] = useState<Plan>(initialPlan);
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    const next: Plan = plan === "annual" ? "free" : "annual";
    setLoading(true);
    try {
      const res = await fetch("/api/admin/set-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, plan: next }),
      });
      if (res.ok) {
        setPlan(next);
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={toggle}
      disabled={loading}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-60 ${
        plan === "annual"
          ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
          : "bg-blue-600 text-white hover:bg-blue-700"
      }`}
    >
      {loading ? "Updating…" : plan === "annual" ? "Downgrade to Free" : "Upgrade to Annual"}
    </button>
  );
}
