import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Download, Mail, Phone, ShieldCheck, Sparkles, Users, KeyRound } from "lucide-react";
import { isAdminAuthed } from "@/lib/admin-auth";
import { getAdminProfile } from "@/lib/admin-data";
import { AdminLogin } from "@/app/admin/admin-login";
import { PlanToggle } from "./plan-toggle";

export const metadata: Metadata = {
  title: "User — Admin",
  robots: { index: false, follow: false },
};

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="h-8 w-8 rounded-lg bg-gray-800 flex items-center justify-center shrink-0">{icon}</div>
      <div className="min-w-0">
        <div className="text-xs text-gray-500">{label}</div>
        <div className="text-sm text-gray-200 truncate">{value}</div>
      </div>
    </div>
  );
}

function initials(name: string | null, email: string) {
  const source = name?.trim() || email;
  return source.split(/\s+/).map((s) => s[0]).slice(0, 2).join("").toUpperCase();
}

export default async function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ email: string }>;
}) {
  if (!(await isAdminAuthed())) {
    return <AdminLogin />;
  }

  const { email: encodedEmail } = await params;
  const email = decodeURIComponent(encodedEmail);
  const profile = await getAdminProfile(email);

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center p-6">
        <div className="text-center">
          <p className="text-gray-400 mb-4">No user found for {email}</p>
          <Link href="/admin" className="text-blue-400 hover:text-blue-300 text-sm">
            ← Back to Admin
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6 md:p-10">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        <Link href="/admin" className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-200 w-fit">
          <ArrowLeft className="h-4 w-4" /> Back to Admin
        </Link>

        {/* Profile header */}
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="h-16 w-16 rounded-full bg-blue-600 flex items-center justify-center text-lg font-semibold text-white shrink-0">
            {initials(profile.name, profile.email)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xl font-semibold text-white truncate">{profile.name || "Unnamed User"}</div>
            <div className="text-sm text-gray-400 truncate">{profile.email}</div>
            <div className="flex items-center gap-2 mt-2">
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  profile.plan === "annual" ? "bg-green-900 text-green-300" : "bg-gray-800 text-gray-400"
                }`}
              >
                {profile.plan === "annual" ? "Annual Plan" : "Free Plan"}
              </span>
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-800 text-gray-400">
                {profile.hasPassword ? "Email/Password" : "OAuth Sign-in"}
              </span>
            </div>
          </div>
          <PlanToggle email={profile.email} initialPlan={profile.plan} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Contact info */}
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <h2 className="text-sm font-semibold text-gray-300 mb-1">Profile Details</h2>
            <div className="divide-y divide-gray-800">
              <InfoRow icon={<Mail className="h-4 w-4 text-blue-400" />} label="Email" value={profile.email} />
              <InfoRow
                icon={<Phone className="h-4 w-4 text-blue-400" />}
                label="Phone"
                value={profile.phone || "Not provided"}
              />
              <InfoRow
                icon={<Users className="h-4 w-4 text-blue-400" />}
                label="Gender"
                value={profile.gender || "Not provided"}
              />
              <InfoRow
                icon={<Calendar className="h-4 w-4 text-blue-400" />}
                label="Joined"
                value={profile.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "Unknown"}
              />
            </div>
          </div>

          {/* Plan / payment + downloads */}
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
              <h2 className="text-sm font-semibold text-gray-300 mb-1">Plan &amp; Payment</h2>
              <div className="divide-y divide-gray-800">
                <InfoRow
                  icon={<Sparkles className="h-4 w-4 text-amber-400" />}
                  label="Current Plan"
                  value={profile.plan === "annual" ? "Annual (₹499/mo)" : "Free"}
                />
                <InfoRow
                  icon={<ShieldCheck className="h-4 w-4 text-amber-400" />}
                  label="Plan Activated"
                  value={
                    profile.planActivatedAt
                      ? new Date(profile.planActivatedAt).toLocaleString()
                      : "Never purchased Annual"
                  }
                />
                <InfoRow
                  icon={<KeyRound className="h-4 w-4 text-amber-400" />}
                  label="Sign-in Method"
                  value={profile.hasPassword ? "Email & Password" : "Google / GitHub / Facebook"}
                />
              </div>
              <p className="text-xs text-gray-500 mt-3">
                No real payment gateway is connected — this reflects mock plan activation only.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 flex items-center gap-4">
              <div className="h-10 w-10 rounded-lg bg-gray-800 flex items-center justify-center shrink-0">
                <Download className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white leading-none">{profile.downloadsUsed}</div>
                <div className="text-xs text-gray-400 mt-1.5">Resumes downloaded</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
