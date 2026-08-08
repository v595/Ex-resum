import NextAuth, { type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import Facebook from "next-auth/providers/facebook";
import { verifyUser } from "@/lib/users-store";
import { getPlanRecord, type Plan } from "@/lib/plan-store";
import { supabase } from "@/lib/supabase";

declare module "next-auth" {
  interface Session {
    user: {
      plan: Plan;
    } & DefaultSession["user"];
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    GitHub({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    Facebook({
      clientId: process.env.FACEBOOK_CLIENT_ID,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    }),
    Credentials({
      name: "Email and Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const email = credentials?.email as string | undefined;
        const password = credentials?.password as string | undefined;
        if (!email || !password) return null;
        const user = await verifyUser(email, password);
        return user;
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/signin" },
  trustHost: true,
  callbacks: {
    async signIn({ user }) {
      // Make sure every sign-in (including OAuth) has a profile row, so
      // Supabase-backed installs can list/manage them from the admin page.
      // Never let a Supabase hiccup block sign-in itself.
      if (supabase && user.email) {
        try {
          const email = user.email.toLowerCase();
          const { data: existing } = await supabase
            .from("profiles")
            .select("email")
            .eq("email", email)
            .maybeSingle();
          if (!existing) {
            await supabase
              .from("profiles")
              .insert({ email, name: user.name ?? email.split("@")[0] });
          }
        } catch (err) {
          console.error("Supabase profile upsert failed during sign-in:", err);
        }
      }
      return true;
    },
    async jwt({ token }) {
      if (token.email) {
        try {
          token.plan = (await getPlanRecord(token.email)).plan;
        } catch (err) {
          console.error("getPlanRecord failed, defaulting to free plan:", err);
          token.plan = "free";
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.plan = (token.plan as Plan) ?? "free";
      }
      return session;
    },
  },
});
