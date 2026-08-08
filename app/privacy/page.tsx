"use client";

import { ShieldCheck } from "lucide-react";
import { LegalPage } from "@/components/ui/legal-page";

export default function PrivacyPage() {
  return (
    <LegalPage
      icon={ShieldCheck}
      kicker="Privacy"
      title="Privacy Policy"
      updated="August 7, 2026"
      intro="ExResum ('we', 'us', or 'our') respects your privacy. This policy explains what information we collect when you use our resume builder, how we use it, and the choices you have."
      sections={[
        {
          heading: "1. Information We Collect",
          body: [
            "Account information: your name, email address, and password (stored securely, never in plain text) when you sign up, plus profile details from Google, Facebook, or GitHub if you sign in with those providers.",
            "Resume content: the work history, education, skills, and other details you enter into the builder, along with any resume file you upload for parsing or ATS checking.",
            "Usage data: pages visited, features used, and general device/browser information, collected automatically to help us improve the product.",
          ],
        },
        {
          heading: "2. How We Use Your Information",
          body: [
            "To provide and operate the resume builder, save your progress, and generate your downloads.",
            "To power AI-assisted writing suggestions and the ATS resume checker.",
            "To process payments for Pro and Annual plans, and to communicate with you about your account or billing.",
            "To monitor, secure, and improve the service.",
          ],
        },
        {
          heading: "3. How We Share Your Information",
          body: [
            "We do not sell your personal information. We share data only with service providers who help us run the product (such as hosting, database, and payment processors), and only to the extent needed for them to perform that service.",
            "We may disclose information if required by law or to protect the rights, safety, or property of ExResum or our users.",
          ],
        },
        {
          heading: "4. Data Retention",
          body: [
            "We keep your account and resume data for as long as your account is active. You can delete your resumes or your account at any time from your account settings; deleted data is removed from our active systems shortly after.",
          ],
        },
        {
          heading: "5. Your Rights",
          body: [
            "Depending on where you live, you may have the right to access, correct, export, or delete your personal data. You can manage most of this yourself from your account page, or contact us for help.",
          ],
        },
        {
          heading: "6. Cookies",
          body: [
            "We use essential cookies to keep you signed in and remember your preferences. We do not use third-party advertising cookies.",
          ],
        },
        {
          heading: "7. Changes to This Policy",
          body: [
            "We may update this policy from time to time. If we make material changes, we'll update the date at the top of this page and, where appropriate, notify you directly.",
          ],
        },
      ]}
    />
  );
}
