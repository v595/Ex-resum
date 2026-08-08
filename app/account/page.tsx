"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Download,
  Loader2,
  Mail,
  Phone,
  Save,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Navbar1 } from "@/components/ui/navbar-1";
import { Footer } from "@/components/ui/footer-section";
import { FooterRevealWrapper } from "@/components/ui/footer-reveal-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AdminProfile } from "@/lib/admin-data";

function initials(name: string | null | undefined, email: string) {
  const source = name?.trim() || email;
  return source.split(/\s+/).map((s) => s[0]).slice(0, 2).join("").toUpperCase();
}

export default function AccountPage() {
  const router = useRouter();
  const { data: session, status, update } = useSession();

  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [planLoading, setPlanLoading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/signin?callbackUrl=/account");
    }
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;
    fetch("/api/account/update")
      .then((r) => r.json())
      .then((data) => {
        if (data.profile) {
          setProfile(data.profile);
          setName(data.profile.name ?? "");
          setPhone(data.profile.phone ?? "");
          setGender(data.profile.gender ?? "");
        }
      })
      .finally(() => setLoading(false));
  }, [status]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await fetch("/api/account/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, gender }),
      });
      await update();
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  const togglePlan = async () => {
    const isPro = profile?.plan === "annual";
    setPlanLoading(true);
    try {
      await fetch(isPro ? "/api/plan/downgrade" : "/api/plan/activate", { method: "POST" });
      await update();
      setProfile((p) => (p ? { ...p, plan: isPro ? "free" : "annual" } : p));
    } finally {
      setPlanLoading(false);
    }
  };

  if (status !== "authenticated" || loading) {
    return (
      <div className="min-h-svh flex items-center justify-center bg-[#F8FAFC]">
        <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-svh flex items-center justify-center bg-[#F8FAFC] px-4">
        <div className="text-center max-w-sm">
          <p className="text-gray-700 font-medium mb-1">Couldn&apos;t load your profile</p>
          <p className="text-sm text-gray-500">
            There was a problem reading your account data. Please try refreshing, or contact support if this
            keeps happening.
          </p>
        </div>
      </div>
    );
  }

  const isPro = profile.plan === "annual";

  return (
    <div className="relative flex min-h-svh flex-col bg-[#F8FAFC]">
      <FooterRevealWrapper>
        <Navbar1 />

        <section className="px-4 py-12 max-w-3xl mx-auto w-full flex flex-col gap-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center gap-5"
          >
            <div className="h-16 w-16 rounded-full bg-blue-600 flex items-center justify-center text-lg font-semibold text-white shrink-0">
              {initials(session?.user?.name, profile.email)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xl font-semibold text-gray-900 truncate">{profile.name || "Your Account"}</div>
              <div className="text-sm text-gray-500 truncate">{profile.email}</div>
              <span
                className={`inline-flex mt-2 px-2 py-0.5 rounded-full text-xs font-medium ${
                  isPro ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                }`}
              >
                {isPro ? "Pro Plan" : "Free Plan"}
              </span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Editable profile form */}
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              onSubmit={handleSave}
              className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-4"
            >
              <h2 className="text-sm font-semibold text-gray-700">Profile Details</h2>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input id="email" value={profile.email} disabled className="pl-9 bg-gray-50 text-gray-500" />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="phone">Phone</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="gender">Gender</Label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  <select
                    id="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="">Select</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
              </div>

              <Button type="submit" disabled={saving} className="mt-2 gap-2 bg-blue-600 hover:bg-blue-700 text-white">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <CheckCircle2 className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                {saved ? "Saved" : "Save Changes"}
              </Button>
            </motion.form>

            {/* Plan + downloads */}
            <div className="flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-2xl border border-gray-100 p-6"
              >
                <h2 className="text-sm font-semibold text-gray-700 mb-4">Plan &amp; Purchase Details</h2>
                <div className="flex items-center gap-3 mb-2">
                  <div className="h-9 w-9 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {isPro ? "Pro Plan" : "Free Plan"}
                    </div>
                    <div className="text-xs text-gray-400">
                      {isPro && profile.planActivatedAt
                        ? `Activated ${new Date(profile.planActivatedAt).toLocaleDateString()}`
                        : "No purchase yet"}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mb-4">
                  No real payment gateway is connected yet — plan changes here are instant and free for demo purposes.
                </p>
                <Button
                  onClick={togglePlan}
                  disabled={planLoading}
                  className={`w-full gap-2 ${isPro ? "bg-gray-100 text-gray-700 hover:bg-gray-200" : "bg-blue-600 text-white hover:bg-blue-700"}`}
                >
                  {planLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isPro ? "Cancel Pro Plan" : "Upgrade to Pro"}
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-4"
              >
                <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                  <Download className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 leading-none">{profile.downloadsUsed}</div>
                  <div className="text-xs text-gray-400 mt-1.5">
                    Resume{profile.downloadsUsed === 1 ? "" : "s"} downloaded
                    {!isPro && " (1 free download total)"}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-3"
              >
                <ShieldCheck className="h-4 w-4 text-gray-400 shrink-0" />
                <p className="text-xs text-gray-500">
                  Signed in with {profile.hasPassword ? "email & password" : "a social account"}.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      </FooterRevealWrapper>

      <Footer />
    </div>
  );
}
