"use client";

import { useState } from "react";
import Link from "next/link";
import type { Plan } from "@/lib/plan-store";
import type { AdminProfile } from "@/lib/admin-data";

function initials(name: string | null, email: string) {
  const source = name?.trim() || email;
  return source
    .split(/\s+/)
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function AdminUserRow({ profile }: { profile: AdminProfile }) {
  const [plan, setPlan] = useState<Plan>(profile.plan);
  const [loading, setLoading] = useState(false);

  const toggle = async () => {
    const next: Plan = plan === "annual" ? "free" : "annual";
    setLoading(true);
    try {
      const res = await fetch("/api/admin/set-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: profile.email, plan: next }),
      });
      if (res.ok) setPlan(next);
    } finally {
      setLoading(false);
    }
  };

  return (
    <tr className="hover:bg-gray-900/50 transition-colors">
      <td className="px-4 py-3">
        <Link
          href={`/admin/users/${encodeURIComponent(profile.email)}`}
          className="flex items-center gap-3 group"
        >
          <div className="h-8 w-8 rounded-full bg-gray-800 flex items-center justify-center text-[11px] font-semibold text-gray-300 shrink-0">
            {initials(profile.name, profile.email)}
          </div>
          <div className="min-w-0">
            <div className="text-gray-200 group-hover:text-blue-400 transition-colors truncate">
              {profile.name || "—"}
            </div>
            <div className="text-xs text-gray-500 truncate">{profile.email}</div>
          </div>
        </Link>
      </td>
      <td className="px-4 py-3">
        <span
          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
            plan === "annual" ? "bg-green-900 text-green-300" : "bg-gray-800 text-gray-400"
          }`}
        >
          {plan}
        </span>
      </td>
      <td className="px-4 py-3 text-gray-300">{profile.downloadsUsed}</td>
      <td className="px-4 py-3 text-gray-400">
        {profile.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "—"}
      </td>
      <td className="px-4 py-3 text-right whitespace-nowrap">
        <Link
          href={`/admin/users/${encodeURIComponent(profile.email)}`}
          className="text-xs text-gray-400 hover:text-gray-200 mr-4"
        >
          View
        </Link>
        <button
          onClick={toggle}
          disabled={loading}
          className="text-xs text-blue-400 hover:text-blue-300 disabled:opacity-50"
        >
          {loading ? "…" : plan === "annual" ? "Set Free" : "Set Annual"}
        </button>
      </td>
    </tr>
  );
}
