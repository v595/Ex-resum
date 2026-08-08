import type { Metadata } from "next";
import { Download, ShieldCheck, Sparkles, Users as UsersIcon } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { isAdminAuthed } from "@/lib/admin-auth";
import { getAdminProfiles } from "@/lib/admin-data";
import { AdminUserRow } from "./user-row";
import { AdminLogin } from "./admin-login";
import { LogoutButton } from "./logout-button";
import { PlanDistributionChart, DownloadsChart } from "./charts";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number | string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5 flex items-center gap-4">
      <div className="h-10 w-10 rounded-lg bg-gray-800 flex items-center justify-center shrink-0">{icon}</div>
      <div>
        <div className="text-2xl font-bold text-white leading-none">{value}</div>
        <div className="text-xs text-gray-400 mt-1.5">{label}</div>
      </div>
    </div>
  );
}

export default async function AdminPage() {
  if (!(await isAdminAuthed())) {
    return <AdminLogin />;
  }

  const { profiles, error } = await getAdminProfiles();
  const totalUsers = profiles.length;
  const annualUsers = profiles.filter((p) => p.plan === "annual").length;
  const freeUsers = totalUsers - annualUsers;
  const totalDownloads = profiles.reduce((sum, p) => sum + p.downloadsUsed, 0);

  const downloadsChartData = [...profiles]
    .filter((p) => p.downloadsUsed > 0)
    .sort((a, b) => b.downloadsUsed - a.downloadsUsed)
    .slice(0, 8)
    .map((p) => ({ label: p.name || p.email.split("@")[0], downloads: p.downloadsUsed }));

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">ExResum Admin</h1>
              <p className="text-sm text-gray-400 mt-0.5">
                {supabase ? "Connected to Supabase" : "Using local JSON store — Supabase isn't configured yet"}
              </p>
            </div>
          </div>
          <LogoutButton />
        </div>

        {error && (
          <div className="rounded-xl border border-red-900 bg-red-950/50 px-4 py-3 text-sm text-red-300">
            <span className="font-semibold">Database error:</span> {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Total Users" value={totalUsers} icon={<UsersIcon className="h-5 w-5 text-blue-400" />} />
          <StatCard
            label="Annual Plan Users"
            value={annualUsers}
            icon={<Sparkles className="h-5 w-5 text-amber-400" />}
          />
          <StatCard
            label="Total Downloads"
            value={totalDownloads}
            icon={<Download className="h-5 w-5 text-green-400" />}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <PlanDistributionChart free={freeUsers} annual={annualUsers} />
          <DownloadsChart data={downloadsChartData} />
        </div>

        <div>
          <h2 className="text-sm font-semibold text-gray-300 mb-3">All Users</h2>
          <div className="rounded-xl border border-gray-800 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-900 text-gray-400 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium">User</th>
                  <th className="px-4 py-3 font-medium">Plan</th>
                  <th className="px-4 py-3 font-medium">Downloads</th>
                  <th className="px-4 py-3 font-medium">Joined</th>
                  <th className="px-4 py-3 font-medium" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {profiles.map((p) => (
                  <AdminUserRow key={p.email} profile={p} />
                ))}
                {profiles.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                      No users yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
